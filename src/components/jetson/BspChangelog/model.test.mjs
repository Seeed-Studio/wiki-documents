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
    assert.doesNotMatch(JSON.stringify(entry), /[\u3400-\u9fff]/u);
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
