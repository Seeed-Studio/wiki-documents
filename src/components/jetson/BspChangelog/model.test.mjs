import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {getChangelogPage, getDateRange} from './model.mjs';

const data = JSON.parse(readFileSync(new URL('../../../data/jetson/bspChangelog.json', import.meta.url), 'utf8'));

test('the snapshot opens with the latest ten entries and preserves same-day source order', () => {
  const result = getChangelogPage(data.entries, undefined, undefined, '2026-12-08');
  assert.deepEqual(result.range, {start: '2025-12-08', end: '2026-12-08'});
  assert.equal(result.total, 12);
  assert.equal(result.pageCount, 2);
  assert.equal(result.entries.length, 10);
  assert.equal(result.first, 1);
  assert.equal(result.last, 10);
  assert.equal(result.entries[0].id, 't264-dram-pcn');
  assert.deepEqual(result.entries.filter(({date}) => date === '2026-11-19').map(({id}) => id), [
    'j601-pca9535-i2s2', 'j6014-can-spi-timing', 'j601-uart-dma-streams',
  ]);
  assert.equal(result.entries[9].id, 'max96712-four-camera-pipelines');
  const second = getChangelogPage(data.entries, 'year', 2, '2026-12-08');
  assert.deepEqual(second.entries.map(({id}) => id), ['zedx-nito-badge-matching', 'mini-v2-hdmi-4k']);
  assert.equal(second.first, 11);
  assert.equal(second.last, 12);
});

test('30-day filtering uses inclusive UTC dates and clamps an obsolete page', () => {
  const result = getChangelogPage(data.entries, 'month', 2, '2026-12-08');
  assert.deepEqual(result.range, {start: '2026-11-09', end: '2026-12-08'});
  assert.equal(result.total, 8);
  assert.equal(result.currentPage, 1);
  const boundary = getChangelogPage([
    {date: '2026-11-08'}, {date: '2026-11-09'}, {date: '2026-12-08'}, {date: '2026-12-09'},
  ], 'month', 1, '2026-12-08');
  assert.deepEqual(boundary.entries.map(({date}) => date), ['2026-12-08', '2026-11-09']);
});

test('calendar periods handle leap days and short months', () => {
  assert.equal(getDateRange('year', '2024-02-29').start, '2023-02-28');
  assert.equal(getDateRange('quarter', '2026-05-31').start, '2026-02-28');
  assert.equal(getDateRange('halfYear', '2026-08-31').start, '2026-02-28');
});

test('pagination expands to pages 3 and 4 as real entries are added', () => {
  const entries = Array.from({length: 40}, (_, index) => ({id: index, date: '2026-11-01'}));
  for (let page = 1; page <= 4; page += 1) {
    const result = getChangelogPage(entries, 'year', page, '2026-12-08');
    assert.equal(result.pageCount, 4);
    assert.equal(result.currentPage, page);
    assert.equal(result.entries.length, 10);
    assert.deepEqual(result.entries.map(({id}) => id), Array.from({length: 10}, (_, index) => (page - 1) * 10 + index));
  }
  assert.equal(getChangelogPage(entries, 'all', 5, '2026-12-08').currentPage, 4);
});

test('rolling periods advance with today and the archive remains available', () => {
  const empty = getChangelogPage(data.entries, 'year', 4, '2028-12-08');
  assert.equal(empty.total, 0);
  assert.equal(empty.first, 0);
  assert.equal(empty.last, 0);
  assert.equal(empty.currentPage, 1);
  assert.deepEqual(empty.entries, []);
  assert.equal(getChangelogPage(data.entries, 'all', 1, '2028-12-08').total, 12);
});

test('every imported entry has English content, valid metadata, and usable commit paths', () => {
  assert.equal(new Set(data.entries.map(({id}) => id)).size, data.entries.length);
  let references = 0;
  for (const entry of data.entries) {
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(entry.date).toISOString().slice(0, 10), entry.date);
    assert.ok(['high', 'medium', 'low'].includes(entry.importance));
    assert.ok(['fix', 'feature', 'compatibility', 'other'].includes(entry.type));
    assert.ok(entry.versions.length > 0);
    entry.versions.forEach((version) => assert.match(version, /^R\d+\.\d+\.\d+$/));
    assert.ok(entry.title && entry.summary && entry.validation);
    const {translations, ...englishEntry} = entry;
    assert.doesNotMatch(JSON.stringify(englishEntry), /[\u3400-\u9fff]/u);
    assert.ok(entry.commits.length > 0);
    assert.equal(new Set(entry.commits.map(({repository, sha}) => `${repository}/${sha}`)).size, entry.commits.length);
    for (const {repository, sha} of entry.commits) {
      assert.ok(['linux_for_tegra', 'hardware/t23x', 'hardware/t264', 'nvidia-oot'].includes(repository));
      assert.match(sha, /^[a-f0-9]{40}$/);
      const url = new URL(`${data.commitBaseUrl}/${repository}/-/commit/${sha}`);
      assert.ok(url.pathname.endsWith(`/commit/${sha}`));
      references += 1;
    }
  }
  assert.equal(references, 33);
});

const CURRENT_TRANSLATED_ENTRY_IDS = [
  'mini-v2-ssd-act-and-fan',
  'orbbec-335lg-g300-driver',
  't234-dram-pcn',
  'mini-v2-act-timer-integration',
  'mini-v2-kernel-act-timer',
  'max96712-four-camera-pipelines',
  'zedx-nito-badge-matching',
  'j601-pca9535-i2s2',
  'j6014-can-spi-timing',
  'j601-uart-dma-streams',
  'mini-v2-hdmi-4k',
  't264-dram-pcn',
];
const TRANSLATION_LOCALES = ['cn', 'ja', 'es', 'pt-br'];
const TRANSLATABLE_FIELDS = ['title', 'summary', 'changes', 'validation', 'note'];

function technicalTokens(text) {
  const patterns = [
    /\b(?=[a-f0-9]{7,40}\b)(?=[a-f]*\d)[a-f0-9]{7,40}\b/g,
    /"[^"]+"/g,
    /\b(?:source\/hardware\/nvidia\/t23x\/nv-public|drivers\/media\/i2c\/stereolabs\/max96712\/sl_max96712\.c|bootloader\/[\w.-]+|t23x\/nv-public)\b/g,
    /\b[\w.-]+\.(?:dtsi|dtbo|conf|c|tbz2|nito)\b/g,
    /\b[A-Za-z][A-Za-z0-9_]*=(?:"[^"]+"|[A-Za-z0-9_.-]+)/g,
    /\b[A-Za-z][A-Za-z0-9]*(?:_[A-Za-z0-9]+)+\b/g,
    /\b(?:PH|PQ)\.\d+\b/g,
    /\bP1[34]\b/g,
    /\bT\d{2,3}x?\b/g,
    /\bR\d+(?:\.\d+)*\b/g,
    /\bv\d+(?:\.\d+)+\b/g,
    /\b\d+\.\d+\.\d+(?:\.\d+)?\b/g,
    /\b0x[0-9A-Fa-f]+\b/g,
    /\bPCN\d+\b/g,
    /\bP\d{4}(?:-\d+)?\b/g,
    /\bJ\d+\b/g,
    /\bRC\d+\b/g,
    /\bMT62F2G64D8EK-023\b/g,
    /\b(?:I\/O|B\/C\/D|C\/D|X\/Y|Z\/U|RS232\/RS485|R38\/R39|MTTCAN2\/3)\b/g,
    /\b(?:can[01]|mttcan[23]|g300|j401|nvme0n1|335Lg|G300|4K|1080p|DP-1|7\.x)\b/g,
    /\bM\.2\b/g,
    /\bKey [BE]\b/g,
    /\b\d+\s?(?:Hz|ms|MHz|GB)\b/g,
    /\b1,400\b/g,
    /\b(?:12|13|15|19|23|2026)\b/g,
    /\b(?:NVMe|SSD|ACT|RPM|LED|MB1|BCT|Linux|GPIO|SoM|TACH0|PCA9535|I2S2|CAN|SPI|UART|GPCDMA|DTB|USB|NVIDIA|DRAM|PCN|BPMP|SDRAM|EMC|MC|ECC|DTSI|Micron|LPDDR5|HDMI|EDID|DCE|DCB|NITO|CI|MD5|JetPack|L4T|Orbbec|Gemini|GMSL|SerDes|Stereolabs|MAX96712|MCP2518FD|MTTCAN|IOMMU|PL011|ZED|I2C|systemd|namespace|pinmux|codec|diff|badge|reComputer|Robotics|Mini-v2|device-tree|chip-select|seeed-ssd-act|jetson-io|gpio-leds|j40mini-v2|hdr40-pin16|nvidia-oot|nv-public|system:act|EPROBE_DEFER)\b/g,
    /\boverlays?\b/g,
    /\bprobes?\b/g,
  ];
  const found = new Set();
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) found.add(match[0]);
  }
  return [...found];
}

test('the current twelve entries have complete translations that do not replace shared data', () => {
  assert.equal(data.snapshotDate, '2026-12-08');
  assert.equal(data.commitBaseUrl, 'http://192.168.1.77:1080/awesome-se/jetson/jetpack7');
  assert.equal(new Set(CURRENT_TRANSLATED_ENTRY_IDS).size, 12);
  const entriesById = new Map(data.entries.map((entry) => [entry.id, entry]));
  const missingTokens = [];
  for (const id of CURRENT_TRANSLATED_ENTRY_IDS) {
    const entry = entriesById.get(id);
    assert.ok(entry, id);
    assert.deepEqual(Object.keys(entry.translations).sort(), [...TRANSLATION_LOCALES].sort());
    for (const locale of TRANSLATION_LOCALES) {
      const translated = entry.translations[locale];
      assert.equal(typeof translated.title, 'string');
      assert.ok(translated.title.trim());
      assert.notEqual(translated.title, entry.title);
      assert.equal(typeof translated.summary, 'string');
      assert.ok(translated.summary.trim());
      assert.notEqual(translated.summary, entry.summary);
      assert.ok(Array.isArray(translated.changes));
      assert.equal(translated.changes.length, entry.changes.length);
      translated.changes.forEach((change, index) => {
        assert.equal(typeof change, 'string');
        if (entry.changes[index]) {
          assert.ok(change.trim());
          assert.notEqual(change, entry.changes[index]);
        }
      });
      assert.equal(typeof translated.validation, 'string');
      assert.ok(translated.validation.trim());
      assert.notEqual(translated.validation, entry.validation);
      if (entry.note) {
        assert.equal(typeof translated.note, 'string');
        assert.ok(translated.note.trim());
        assert.notEqual(translated.note, entry.note);
      } else {
        assert.equal(Object.hasOwn(translated, 'note'), false);
      }
      for (const field of Object.keys(translated)) {
        assert.ok(TRANSLATABLE_FIELDS.includes(field), `${id} ${locale} ${field}`);
      }
      const fields = [
        ['title', entry.title, translated.title],
        ['summary', entry.summary, translated.summary],
        ['validation', entry.validation, translated.validation],
      ];
      if (entry.note) fields.push(['note', entry.note, translated.note]);
      entry.changes.forEach((change, index) => fields.push([`changes[${index}]`, change, translated.changes[index]]));
      for (const [label, source, target] of fields) {
        for (const token of technicalTokens(source)) {
          if (!String(target).includes(token)) missingTokens.push(`${id} ${locale} ${label}: ${token}`);
        }
      }
      const serialized = JSON.stringify(translated);
      if (locale === 'cn' || locale === 'ja') assert.match(serialized, /[\u3400-\u9fff]/u);
      else assert.doesNotMatch(serialized, /[\u3400-\u9fff]/u);
    }
  }
  assert.deepEqual(missingTokens, []);
});

test('a later entry may omit translations without losing its English record', () => {
  const futureEntry = {
    id: 'future-untranslated',
    date: '2026-12-08',
    title: 'English title',
    summary: 'English summary',
    changes: ['English change'],
    validation: 'English validation',
  };
  const result = getChangelogPage([futureEntry], 'all', 1, '2026-12-08');
  assert.equal(result.total, 1);
  assert.equal(result.entries[0].title, 'English title');
  assert.equal(result.entries[0].summary, 'English summary');
  assert.deepEqual(result.entries[0].changes, ['English change']);
  assert.equal(result.entries[0].validation, 'English validation');
  assert.equal(result.entries[0].translations, undefined);
  const {translations, ...englishEntry} = futureEntry;
  assert.equal(translations, undefined);
  assert.doesNotMatch(JSON.stringify(englishEntry), /[\u3400-\u9fff]/u);
});
