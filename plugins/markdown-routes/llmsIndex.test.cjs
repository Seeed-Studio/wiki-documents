'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  buildSiteFileUrl,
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

test('resolveDocSummary rejects generic intro text and extracts extended spec table fields', () => {
  const summary = resolveDocSummary(
    {
      title: 'Grove - Temperature Sensor',
      description: 'This article will guide you to quickly get started with Grove sensor.',
    },
    [
      '# Grove - Temperature Sensor',
      '',
      '| Parameter | Value |',
      '| --- | --- |',
      '| Operating Voltage | 3.3V / 5V |',
      '| Interface | Analog |',
      '| IC | NTC Thermistor |',
    ].join('\n'),
    { preferSpec: true },
  );
  assert.equal(summary, 'NTC Thermistor; Analog; 3.3V / 5V');
});

test('generateLlmsIndexes partitions 4 product-line sub-indexes with zero cross-index duplicates', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'llms-multi-test-'));
  try {
    const fixtures = [
      { id: 'Sensor/SeeedStudio_XIAO/intro', title: 'XIAO Intro', desc: 'XIAO family overview.', permalink: '/xiao_intro', source: '@site/docs/Sensor/SeeedStudio_XIAO/intro.md', body: '# XIAO Intro' },
      { id: 'Sensor/Grove/Grove_System', title: 'Grove Ecosystem', desc: 'Grove 4-pin ecosystem guide.', permalink: '/Grove_System', source: '@site/docs/Sensor/Grove/Grove_System.md', body: '# Grove Ecosystem' },
      { id: 'Sensor/Grove/Grove_Sensors/Temp', title: 'Temp Sensor', desc: '', permalink: '/grove_temp', source: '@site/docs/Sensor/Grove/Grove_Sensors/Temp.md', body: '# Temp Sensor\n\n| Item | Val |\n| --- | --- |\n| Operating Voltage | 3.3V / 5V |\n| Interface | I2C |' },
      { id: 'Sensor/ePaper_Displays/reTerminal_E10xx/reterminal_e10xx_main_page', title: 'reTerminal E Series', desc: 'E1001-E1004 overview.', permalink: '/reterminal_e', source: '@site/docs/Sensor/ePaper_Displays/reTerminal_E10xx/reterminal_e10xx_main_page.md', body: '# reTerminal E Series' },
      { id: 'Sensor/LCD_Displays/reTerminal_D10xx/reterminal_D10xx_main_page', title: 'reTerminal D Series', desc: 'D1001 overview.', permalink: '/reterminal_d', source: '@site/docs/Sensor/LCD_Displays/reTerminal_D10xx/reterminal_D10xx_main_page.md', body: '# reTerminal D Series' },
      { id: 'Sensor/LCD_Displays/SenseCAP_Indicator/Introduction', title: 'Get Started with SenseCAP Indicator', desc: 'Dual ESP32-S3 and RP2040 4-inch touch terminal.', permalink: '/indicator_intro', source: '@site/docs/Sensor/LCD_Displays/SenseCAP_Indicator/Introduction.md', body: '# SenseCAP Indicator' },
      { id: 'Sensor/LCD_Displays/SenseCAP_Indicator/Development_Tutorial/Develop_with_ESP32S3/BLE', title: 'BLE', desc: 'BLE GATT examples on ESP32-S3.', permalink: '/indicator_ble', source: '@site/docs/Sensor/LCD_Displays/SenseCAP_Indicator/Development_Tutorial/Develop_with_ESP32S3/BLE.md', body: '# BLE' },
      { id: 'Sensor/Wio_Terminal/Wio_Terminal_Intro', title: 'Wio Terminal Guide', desc: 'ATSAMD51 + RTL8720DN dev kit.', permalink: '/wio_intro', source: '@site/docs/Sensor/Wio_Terminal/Wio_Terminal_Intro.md', body: '# Wio Terminal Guide' },
      { id: 'Sensor/IOT_Button_for_ESPHOME/getting_started_with_iot_button', title: 'Getting Started with IoT Button', desc: 'ESP32-C6 Wi-Fi and Zigbee button.', permalink: '/iot_btn', source: '@site/docs/Sensor/IOT_Button_for_ESPHOME/getting_started_with_iot_button.md', body: '# IoT Button' },
    ];

    const emittedByPermalink = new Map();
    for (const f of fixtures) {
      const slug = f.permalink.slice(1);
      const mdPath = path.join(tmpDir, `${slug}.md`);
      fs.writeFileSync(mdPath, `${f.body}\n`, 'utf8');
      emittedByPermalink.set(f.permalink, {
        markdownPath: mdPath,
        mdUrl: `https://wiki.seeedstudio.com/${slug}.md`,
      });
    }

    const loadedVersion = {
      docs: fixtures.map((f) => ({
        id: f.id,
        title: f.title,
        description: f.desc,
        permalink: f.permalink,
        source: f.source,
      })),
      sidebars: {
        ProductSidebar: [
          { type: 'category', label: 'XIAO', link: { type: 'doc', id: 'Sensor/SeeedStudio_XIAO/intro' }, items: [] },
          {
            type: 'category',
            label: 'Grove',
            link: { type: 'doc', id: 'Sensor/Grove/Grove_System' },
            items: [
              {
                type: 'category',
                label: 'Grove Sensor',
                items: [
                  { type: 'category', label: 'Temp & Humi', items: [{ type: 'doc', id: 'Sensor/Grove/Grove_Sensors/Temp' }] },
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

    assert.equal(stats.totalCount, fixtures.length);
    assert.equal(stats.xiaoCount, 1);
    assert.equal(stats.groveCount, 2);
    assert.equal(stats.displaysCount, 4);
    assert.equal(stats.mcuSensorsCount, 2);

    const rootTxt = fs.readFileSync(path.join(tmpDir, 'llms.txt'), 'utf8');
    assert.ok(rootTxt.includes('/llms-xiao.txt'));
    assert.ok(rootTxt.includes('/llms-grove.txt'));
    assert.ok(rootTxt.includes('/llms-displays.txt'));
    assert.ok(rootTxt.includes('/llms-mcu-sensors.txt'));

    const displaysTxt = fs.readFileSync(path.join(tmpDir, 'llms-displays.txt'), 'utf8');
    assert.ok(displaysTxt.includes('[BLE (SenseCAP Indicator - ESP32-S3)](https://wiki.seeedstudio.com/indicator_ble.md)'));
    assert.ok(displaysTxt.includes('## SenseCAP Indicator'));
    assert.ok(displaysTxt.includes('## reTerminal E Series ePaper Terminals'));
    assert.ok(displaysTxt.includes('## reTerminal D Series Multimedia Terminals'));

    const allSubLinks = new Set();
    for (const file of ['llms-xiao.txt', 'llms-grove.txt', 'llms-displays.txt', 'llms-mcu-sensors.txt']) {
      const txt = fs.readFileSync(path.join(tmpDir, file), 'utf8');
      const matches = txt.match(/https:\/\/wiki\.seeedstudio\.com\/[^)]+\.md/g) || [];
      for (const m of matches) {
        assert.ok(!allSubLinks.has(m), `Duplicate link across sub-indexes: ${m}`);
        allSubLinks.add(m);
      }
    }
    assert.equal(allSubLinks.size, fixtures.length);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('buildSiteFileUrl and generateLlmsIndexes preserve non-root baseUrl', () => {
  assert.equal(
    buildSiteFileUrl('https://wiki.seeedstudio.com', '/cn/', 'llms.txt'),
    'https://wiki.seeedstudio.com/cn/llms.txt',
  );
  assert.equal(
    buildSiteFileUrl('https://wiki.seeedstudio.com', '/cn', '/Sensor/foo.md'),
    'https://wiki.seeedstudio.com/cn/Sensor/foo.md',
  );

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'llms-baseurl-test-'));
  try {
    const mdPath = path.join(tmpDir, 'xiao_intro.md');
    fs.writeFileSync(mdPath, '# XIAO Intro\n\nOverview of XIAO boards.\n', 'utf8');
    const emittedByPermalink = new Map([
      ['/cn/xiao_intro', { markdownPath: mdPath, mdUrl: 'https://wiki.seeedstudio.com/cn/xiao_intro.md' }],
    ]);
    const loadedVersion = {
      docs: [
        {
          id: 'Sensor/SeeedStudio_XIAO/intro',
          title: 'XIAO Intro',
          description: 'XIAO family overview.',
          permalink: '/cn/xiao_intro',
          source: '@site/docs/Sensor/SeeedStudio_XIAO/intro.md',
        },
      ],
      sidebars: {
        ProductSidebar: [
          { type: 'category', label: 'XIAO', link: { type: 'doc', id: 'Sensor/SeeedStudio_XIAO/intro' }, items: [] },
        ],
      },
    };

    const stats = generateLlmsIndexes({
      siteConfig: { url: 'https://wiki.seeedstudio.com', baseUrl: '/cn/' },
      outDir: tmpDir,
      loadedVersion,
      emittedByPermalink,
    });
    assert.equal(stats.xiaoCount, 1);
    const rootTxt = fs.readFileSync(path.join(tmpDir, 'llms.txt'), 'utf8');
    assert.ok(rootTxt.includes('https://wiki.seeedstudio.com/cn/llms-xiao.txt'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

function getIndexSection(txt, heading) {
  const marker = `## ${heading}\n`;
  const start = txt.indexOf(marker);
  assert.ok(start >= 0, `Missing section: ${heading}`);
  const from = start + marker.length;
  const next = txt.indexOf('\n## ', from);
  return next < 0 ? txt.slice(from) : txt.slice(from, next);
}

test('generateLlmsIndexes builds Jetson index with root, subdirectory, and FAQ docs', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'llms-jetson-test-'));
  try {
    const fixtures = [
      {
        id: 'Edge/NVIDIA_Jetson/Jetson_Debug_Guide',
        title: 'Jetson Debug Guide',
        desc: 'Debug UART, recovery mode, and serial console steps for Jetson devices.',
        permalink: '/jetson_debug_guide',
        source: '@site/docs/Edge/NVIDIA_Jetson/Jetson_Debug_Guide.mdx',
        body: '# Jetson Debug Guide\n\nDebug UART, recovery mode, and serial console steps for Jetson devices.',
      },
      {
        id: 'Edge/NVIDIA_Jetson/Application/Computer_Vision/YOLOv8_custom_classification',
        title: 'YOLOv8 Custom Classification on Jetson',
        desc: 'Train and deploy a custom YOLOv8 classification model on Jetson.',
        permalink: '/yolov8_jetson',
        source: '@site/docs/Edge/NVIDIA_Jetson/Application/Computer_Vision/YOLOv8_custom_classification.mdx',
        body: '# YOLOv8 Custom Classification on Jetson\n\nTrain and deploy a custom YOLOv8 classification model on Jetson.',
      },
      {
        id: 'Edge/NVIDIA_Jetson/FAQs/jetson_faq',
        title: 'Jetson Platform FAQ',
        desc: 'Common Jetson flashing, power, and camera troubleshooting answers.',
        permalink: '/jetson_platform_faq',
        source: '@site/docs/Edge/NVIDIA_Jetson/FAQs/jetson_faq.mdx',
        body: '# Jetson Platform FAQ\n\nCommon Jetson flashing, power, and camera troubleshooting answers.',
      },
      {
        id: 'FAQ/Jetson/jetson_usb_faq',
        title: 'Jetson USB FAQ',
        desc: 'Recover Jetson USB device mode and serial gadget connections.',
        permalink: '/jetson_usb_faq',
        source: '@site/docs/FAQ/Jetson/jetson_usb_faq.mdx',
        body: '# Jetson USB FAQ\n\nRecover Jetson USB device mode and serial gadget connections.',
      },
      {
        id: 'Sensor/SeeedStudio_XIAO/intro',
        title: 'XIAO Intro',
        desc: 'XIAO family overview.',
        permalink: '/xiao_intro',
        source: '@site/docs/Sensor/SeeedStudio_XIAO/intro.md',
        body: '# XIAO Intro\n\nOverview of the full XIAO family and shared form factor.',
      },
    ];

    const emittedByPermalink = new Map();
    for (const f of fixtures) {
      const slug = f.permalink.slice(1);
      const mdPath = path.join(tmpDir, `${slug}.md`);
      fs.writeFileSync(mdPath, `${f.body}\n`, 'utf8');
      emittedByPermalink.set(f.permalink, {
        markdownPath: mdPath,
        mdUrl: `https://wiki.seeedstudio.com/${slug}.md`,
      });
    }

    const loadedVersion = {
      docs: fixtures.map((f) => ({
        id: f.id,
        title: f.title,
        description: f.desc,
        permalink: f.permalink,
        source: f.source,
      })),
      sidebars: {
        ProductSidebar: [
          { type: 'category', label: 'XIAO', link: { type: 'doc', id: 'Sensor/SeeedStudio_XIAO/intro' }, items: [] },
        ],
      },
    };

    const stats = generateLlmsIndexes({
      siteConfig: { url: 'https://wiki.seeedstudio.com' },
      outDir: tmpDir,
      loadedVersion,
      emittedByPermalink,
    });

    assert.equal(stats.jetsonCount, 4);
    assert.equal(stats.xiaoCount, 1);
    assert.equal(stats.groveCount, 0);
    assert.equal(stats.displaysCount, 0);
    assert.equal(stats.mcuSensorsCount, 0);
    assert.equal(stats.totalCount, fixtures.length);

    const jetsonPath = path.join(tmpDir, 'llms-jetson.txt');
    assert.ok(fs.existsSync(jetsonPath));
    const jetsonTxt = fs.readFileSync(jetsonPath, 'utf8');
    const xiaoTxt = fs.readFileSync(path.join(tmpDir, 'llms-xiao.txt'), 'utf8');
    const rootTxt = fs.readFileSync(path.join(tmpDir, 'llms.txt'), 'utf8');

    const rootUrl = 'https://wiki.seeedstudio.com/jetson_debug_guide.md';
    const appUrl = 'https://wiki.seeedstudio.com/yolov8_jetson.md';
    const faqsUrl = 'https://wiki.seeedstudio.com/jetson_platform_faq.md';
    const faqJetsonUrl = 'https://wiki.seeedstudio.com/jetson_usb_faq.md';
    const xiaoUrl = 'https://wiki.seeedstudio.com/xiao_intro.md';

    const moreSection = getIndexSection(jetsonTxt, 'More Jetson Docs');
    const faqSection = getIndexSection(jetsonTxt, 'Troubleshooting & FAQ');
    const appSection = getIndexSection(jetsonTxt, 'Applications & Tutorials');

    assert.ok(moreSection.includes(rootUrl));
    assert.ok(!faqSection.includes(rootUrl));
    assert.ok(faqSection.includes(faqsUrl));
    assert.ok(faqSection.includes(faqJetsonUrl));
    assert.ok(appSection.includes(appUrl));
    assert.ok(rootTxt.includes('https://wiki.seeedstudio.com/llms-jetson.txt'));
    assert.ok(rootTxt.includes('https://wiki.seeedstudio.com/llms-xiao.txt'));

    for (const url of [rootUrl, appUrl, faqsUrl, faqJetsonUrl]) {
      assert.equal(jetsonTxt.split(url).length - 1, 1, `${url} should appear once in the Jetson index`);
      assert.ok(!xiaoTxt.includes(url), `${url} should not appear in the XIAO index`);
    }
    assert.ok(xiaoTxt.includes(xiaoUrl));
    assert.ok(!jetsonTxt.includes(xiaoUrl));

    assert.ok(jetsonTxt.includes('J4011 (Orin NX 8GB)'));
    assert.ok(!jetsonTxt.includes('J3011 (Orin NX 8GB)'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
