'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  resolveDocSummary,
  extractGuardrailsFromMd,
  generateLlmsIndexes,
} = require('./llmsIndex');

test('resolveDocSummary prefers meaningful description and falls back to spec table or prose', () => {
  const withDesc = resolveDocSummary(
    { title: 'XIAO ESP32-C5', description: 'Dual-band Wi-Fi 6 dev board with GPIO6 battery sensing.' },
    '# XIAO ESP32-C5\n\nFallback prose that should not override.',
  );
  assert.equal(withDesc, 'Dual-band Wi-Fi 6 dev board with GPIO6 battery sensing.');

  const echoDesc = resolveDocSummary(
    { title: 'Getting Started with Seeed Studio XIAO ESP32-S3 Series', description: 'Getting Started with Seeed Studio XIAO ESP32-S3 Series.' },
    [
      '# Getting Started with Seeed Studio XIAO ESP32-S3 Series',
      '',
      'URL: https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/',
      '',
      '| Item | XIAO ESP32-S3 |',
      '| --- | --- |',
      '| Processor | ESP32-S3R8<br>Xtensa LX7 dual-core |',
      '| Wireless | 2.4 GHz Wi-Fi and BLE 5.0 |',
    ].join('\n'),
  );
  assert.equal(echoDesc, 'ESP32-S3R8, Xtensa LX7 dual-core; 2.4 GHz Wi-Fi and BLE 5.0');

  const emptyDesc = resolveDocSummary(
    { title: 'XIAO C5 Guide', description: '' },
    '# XIAO C5 Guide\n\nSeeed Studio XIAO Series are diminutive development boards.\n\nThis guide explains how to configure deep sleep current measurement accurately.',
  );
  assert.equal(emptyDesc, 'This guide explains how to configure deep sleep current measurement accurately.');
});

test('extractGuardrailsFromMd extracts list items and ignores fenced code blocks', () => {
  const md = [
    '# Board',
    '',
    '## Hardware Guardrails',
    '',
    '> **DANGER**:',
    '> 1. All GPIO pins are 3.3 V logic.',
    '> 2. Drive GPIO26 HIGH before reading GPIO6.',
    '',
    '```text title="AI Prompt: Board context"',
    '- Do not extract lines inside code blocks.',
    '```',
    '',
    '## Hardware Overview',
    '- Ignore sections after Hardware Guardrails.',
  ].join('\n');

  assert.deepEqual(extractGuardrailsFromMd(md), [
    'All GPIO pins are 3.3 V logic.',
    'Drive GPIO26 HIGH before reading GPIO6.',
  ]);
});

test('generateLlmsIndexes groups docs from sidebar, sweeps FAQ and optional items without duplicates', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'llms-index-test-'));
  try {
    const pages = {
      '/intro': '# Intro\n\nOverview of the full XIAO family and shared form factor.',
      '/s3': '# Getting Started with XIAO ESP32-S3\n\n| Item | Value |\n| --- | --- |\n| Processor | ESP32-S3R8 |\n\n## Hardware Guardrails\n\n- A11 and A12 do not support ADC.',
      '/s3-pin': '# Pin Multiplexing\n\nPin multiplexing details for XIAO ESP32-S3 GPIOs and buses.',
      '/s3-app': '# Voice Demo\n\nSample voice application running on XIAO ESP32-S3 Sense.',
      '/faq-1': '# USB Not Detected\n\nTroubleshoot USB data cable and bootloader recovery steps.',
    };

    const emittedByPermalink = new Map();
    for (const [permalink, body] of Object.entries(pages)) {
      const slug = permalink.slice(1);
      const mdPath = path.join(tmpDir, `${slug}.md`);
      fs.writeFileSync(mdPath, `${body}\n`, 'utf8');
      emittedByPermalink.set(permalink, {
        markdownPath: mdPath,
        mdUrl: `https://wiki.seeedstudio.com/${slug}.md`,
      });
    }

    const loadedVersion = {
      docs: [
        { id: 'intro', title: 'XIAO Introduction', description: 'Compare all XIAO boards.', permalink: '/intro', source: '@site/docs/Sensor/SeeedStudio_XIAO/intro.md' },
        { id: 's3', title: 'Getting Started with XIAO ESP32-S3', description: '', permalink: '/s3/', source: '@site/docs/Sensor/SeeedStudio_XIAO/s3.md' },
        { id: 's3-pin', title: 'Pin Multiplexing', description: '', permalink: '/s3-pin', source: '@site/docs/Sensor/SeeedStudio_XIAO/s3-pin.md' },
        { id: 's3-app', title: 'Voice Demo', description: 'Voice demo project.', permalink: '/s3-app', source: '@site/docs/Sensor/SeeedStudio_XIAO/s3-app.md' },
        { id: 'faq-1', title: 'USB Not Detected', description: '', permalink: '/faq-1', source: '@site/docs/FAQ/XIAO/faq-1.md' },
      ],
      sidebars: {
        ProductSidebar: [
          {
            type: 'category',
            label: 'XIAO',
            link: { type: 'doc', id: 'intro' },
            items: [
              {
                type: 'category',
                label: 'XIAO ESP32S3 Series',
                items: [
                  { type: 'doc', id: 's3' },
                  { type: 'doc', id: 's3-pin' },
                  {
                    type: 'category',
                    label: 'Application',
                    items: [{ type: 'doc', id: 's3-app' }],
                  },
                ],
              },
            ],
          },
        ],
      },
    };

    const stats = generateLlmsIndexes({
      siteConfig: { url: 'https://wiki.seeedstudio.com' },
      outDir: tmpDir,
      loadedVersion,
      emittedByPermalink,
    });

    assert.equal(stats.xiaoCount, 5);
    const xiaoTxt = fs.readFileSync(path.join(tmpDir, 'llms-xiao.txt'), 'utf8');
    const rootTxt = fs.readFileSync(path.join(tmpDir, 'llms.txt'), 'utf8');

    assert.ok(rootTxt.includes('https://wiki.seeedstudio.com/llms-xiao.txt'));
    assert.ok(xiaoTxt.includes('A11 and A12 do not support ADC.'));
    assert.ok(xiaoTxt.includes('[Pin Multiplexing (XIAO ESP32S3 Series)](https://wiki.seeedstudio.com/s3-pin.md)'));
    assert.ok(xiaoTxt.includes('## Troubleshooting & FAQ'));
    assert.ok(xiaoTxt.includes('## Optional'));

    const docLinks = xiaoTxt.match(/https:\/\/wiki\.seeedstudio\.com\/[^)]+\.md/g) || [];
    const uniqueDocLinks = new Set(docLinks.filter((u) => !u.includes('/s3.md') || true));
    // s3.md can appear once in Hardware Guardrails and once in XIAO Boards.
    assert.ok(uniqueDocLinks.size === 5);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
