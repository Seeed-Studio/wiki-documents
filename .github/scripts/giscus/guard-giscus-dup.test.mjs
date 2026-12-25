import test from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import os from "os";
import path from "path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "url";
import { findBuiltPages, guardMapping } from "./guard-giscus-dup.mjs";

const OPTS = { minTitledPages: 1, minLocaleUrls: 1, maxMissingTermRatio: 1, maxTermGrowth: 100 };
const scriptPath = fileURLToPath(new URL("./guard-giscus-dup.mjs", import.meta.url));

function scanOf(pathnames, patch = {}) {
  return {
    present: { en: true, cn: true, ja: true, es: true, "pt-br": true },
    locales: { en: 10, cn: 10, ja: 10, es: 10, "pt-br": 10 },
    pagesWithTitle: pathnames.length,
    missing: 0,
    pageUrls: pathnames.length,
    pathnames,
    unreadablePathnames: [],
    ...patch,
  };
}

function group(title, keep, others, extra = {}) {
  return {
    title,
    keepPathname: keep,
    keepDiscussionUrl: extra.keepDiscussionUrl ?? null,
    keepDiscussionNumber: extra.keepDiscussionNumber ?? null,
    discussionCount: extra.discussionCount,
    pages: [keep, ...others],
    others: [...others],
  };
}

function doc(groups, generatedAt = "2026-07-21T00:00:00.000Z") {
  const terms = groups.flatMap((item) => item.others);
  return {
    generatedAt,
    owner: "Seeed-Studio",
    repo: "wiki-documents",
    category: "Q&A",
    duplicateTitles: groups.length,
    pathnameTermCount: terms.length,
    usePathnameTerm: [...terms].sort(),
    report: groups,
  };
}

test("ignores timestamp and page order when mapping is unchanged", () => {
  const base = doc([group("Same", "/a/", ["/b/", "/c/"])]);
  const preview = doc(
    [
      {
        ...group("Same", "/a/", ["/c/", "/b/"]),
        pages: ["/c/", "/a/", "/b/"],
        keepDiscussionUrl: "https://example.invalid/new",
      },
    ],
    "2026-12-17T00:00:00.000Z"
  );
  const result = guardMapping(base, preview, scanOf(["/a/", "/b/", "/c/"]), OPTS);
  assert.equal(result.ok, true);
  assert.equal(result.changed, false);
  assert.equal(result.out, base);
  assert.equal(result.risks.length, 0);
});

test("adds a new sibling without moving the existing keep page", () => {
  const base = doc([group("Same", "/a/", ["/b/"])]);
  const preview = doc([group("Same", "/a/", ["/b/", "/c/"], { discussionCount: 0 })], "2026-12-17T00:00:00.000Z");
  const result = guardMapping(base, preview, scanOf(["/a/", "/b/", "/c/"]), OPTS);
  assert.equal(result.ok, true);
  assert.equal(result.changed, true);
  assert.deepEqual(result.stats.addedPathnames, ["/c/"]);
  assert.deepEqual(result.stats.removedPathnames, []);
  assert.equal(result.out.report[0].keepPathname, "/a/");
  assert.deepEqual(result.out.report[0].others, ["/b/", "/c/"]);
  assert.equal(result.risks.length, 0);
});

test("does not split a new sibling when the title has an unmatched discussion", () => {
  const base = doc([group("Same", "/a/", ["/b/"])]);
  const preview = doc([group("Same", "/c/", ["/a/", "/b/"], { discussionCount: 1 })], "2026-12-17T00:00:00.000Z");
  const result = guardMapping(base, preview, scanOf(["/a/", "/b/", "/c/"]), OPTS);
  assert.equal(result.ok, true);
  assert.equal(result.changed, false);
  assert.equal(result.out.report[0].keepPathname, "/a/");
  assert.deepEqual(result.out.usePathnameTerm, ["/b/"]);
  assert.equal(result.risks.some((risk) => risk.reason.includes("已有 Discussion")), true);
});

test("keeps the old keep page when the preview wants another page", () => {
  const base = doc([group("Same", "/a/", ["/b/"], { keepDiscussionNumber: 7 })]);
  const preview = doc(
    [group("Same", "/b/", ["/a/"], { keepDiscussionUrl: "https://example.invalid/2", keepDiscussionNumber: 8 })],
    "2026-12-17T00:00:00.000Z"
  );
  const result = guardMapping(base, preview, scanOf(["/a/", "/b/"]), OPTS);
  assert.equal(result.ok, true);
  assert.equal(result.changed, false);
  assert.equal(result.out.report[0].keepPathname, "/a/");
  assert.deepEqual(result.out.usePathnameTerm, ["/b/"]);
  assert.equal(result.risks[0].type, "keep-changed");
  assert.equal(result.risks[0].action, "preserved-old-keep");
});

test("applies a new group only when a discussion identifies the keep page", () => {
  const base = doc([group("Old", "/a/", ["/b/"])]);
  const confirmed = group("New", "/n/", ["/m/"], { keepDiscussionUrl: "https://example.invalid/9", keepDiscussionNumber: 9 });
  const preview = doc([group("Old", "/a/", ["/b/"]), confirmed], "2026-12-17T00:00:00.000Z");
  const applied = guardMapping(base, preview, scanOf(["/a/", "/b/", "/n/", "/m/"]), OPTS);
  assert.equal(applied.changed, true);
  assert.deepEqual(applied.stats.addedPathnames, ["/m/"]);
  assert.equal(applied.out.report[1].keepPathname, "/n/");
  assert.equal(applied.stats.appliedNewGroups[0].basis, "discussion");

  const unmatched = doc(
    [group("Old", "/a/", ["/b/"]), group("New", "/n/", ["/m/"], { discussionCount: 2 })],
    "2026-12-17T00:00:00.000Z"
  );
  const held = guardMapping(base, unmatched, scanOf(["/a/", "/b/", "/n/", "/m/"]), OPTS);
  assert.equal(held.changed, false);
  assert.equal(held.out.usePathnameTerm.includes("/m/"), false);
  assert.equal(held.risks.some((risk) => risk.type === "new-group-unconfirmed" && risk.reason.includes("同标题")), true);

  const unknown = doc(
    [group("Old", "/a/", ["/b/"]), group("New", "/n/", ["/m/"])],
    "2026-12-17T00:00:00.000Z"
  );
  const unknownResult = guardMapping(base, unknown, scanOf(["/a/", "/b/", "/n/", "/m/"]), OPTS);
  assert.equal(unknownResult.changed, false);
  assert.equal(unknownResult.risks.some((risk) => risk.reason.includes("无法确认")), true);

  const empty = doc(
    [group("Old", "/a/", ["/b/"]), group("New", "/n/", ["/m/"], { discussionCount: 0 })],
    "2026-12-17T00:00:00.000Z"
  );
  const split = guardMapping(base, empty, scanOf(["/a/", "/b/", "/n/", "/m/"]), OPTS);
  assert.equal(split.changed, true);
  assert.equal(split.out.report[1].keepPathname, "/n/");
  assert.deepEqual(split.out.report[1].others, ["/m/"]);
  assert.equal(split.out.report[1].discussionCount, undefined);
  assert.equal(split.stats.appliedNewGroups[0].basis, "no-discussion");
  assert.equal(split.out.report[0].keepPathname, "/a/");
});

test("does not promote a locked page when a title has no discussion", () => {
  const base = doc([group("Old", "/a/", ["/b/"])]);
  const preview = doc([group("Mixed", "/b/", ["/c/"], { discussionCount: 0 })], "2026-12-17T00:00:00.000Z");
  const result = guardMapping(base, preview, scanOf(["/a/", "/b/", "/c/"]), OPTS);
  assert.equal(result.ok, true);
  assert.equal(result.out.report[0].keepPathname, "/a/");
  assert.deepEqual(result.out.report[0].others, ["/b/"]);
  assert.ok(result.out.usePathnameTerm.includes("/c/"));
  assert.equal(result.out.usePathnameTerm.includes("/a/"), false);
});

test("does not retarget an existing mapped page when a new title has no discussion link", () => {
  const base = doc([group("Old", "/a/", ["/b/"])]);
  const preview = doc([group("Mixed", "/m/", ["/b/", "/c/"])], "2026-12-17T00:00:00.000Z");
  const result = guardMapping(base, preview, scanOf(["/a/", "/b/", "/c/", "/m/"]), OPTS);
  assert.equal(result.ok, true);
  assert.equal(result.out.report[0].keepPathname, "/a/");
  assert.deepEqual(result.out.report[0].others, ["/b/"]);
  assert.equal(result.out.usePathnameTerm.includes("/c/"), false);
  assert.equal(result.out.usePathnameTerm.includes("/m/"), false);
  assert.equal(result.out.usePathnameTerm.includes("/a/"), false);
  assert.equal(result.risks.some((risk) => risk.type === "new-group-unconfirmed"), true);
});

test("drops deleted pathname pages and retains a dissolved page that still exists", () => {
  const base = doc([group("Stay", "/s/", ["/t/"]), group("Gone", "/a/", ["/b/"])]);
  const preview = doc([group("Stay", "/s/", ["/t/"])], "2026-12-17T00:00:00.000Z");
  const deleted = guardMapping(base, preview, scanOf(["/s/", "/t/", "/a/"]), OPTS);
  assert.equal(deleted.ok, true);
  assert.equal(deleted.changed, true);
  assert.deepEqual(deleted.stats.removedPathnames, ["/b/"]);
  assert.equal(deleted.out.report.length, 1);
  assert.equal(deleted.out.report[0].title, "Stay");

  const retained = guardMapping(base, preview, scanOf(["/s/", "/t/", "/a/", "/b/"]), OPTS);
  assert.equal(retained.changed, false);
  assert.deepEqual(retained.out.usePathnameTerm, ["/b/", "/t/"]);
  assert.equal(retained.risks.some((risk) => risk.type === "group-dissolved"), true);
});

test("does not adopt a new keep page when the old keep page disappeared", () => {
  const base = doc([group("Same", "/a/", ["/b/"])]);
  const preview = doc([group("Same", "/c/", ["/b/"])], "2026-12-17T00:00:00.000Z");
  const result = guardMapping(base, preview, scanOf(["/b/", "/c/"]), OPTS);
  assert.equal(result.ok, true);
  assert.equal(result.out.report[0].keepPathname, null);
  assert.ok(result.out.usePathnameTerm.includes("/b/"));
  assert.ok(result.out.usePathnameTerm.includes("/c/"));
  assert.equal(result.out.usePathnameTerm.includes("/a/"), false);
  assert.equal(result.risks.some((risk) => risk.type === "keep-missing"), true);
});

test("refuses an incomplete scan and an implausible collapse", () => {
  const base = doc([group("Same", "/a/", ["/b/"])]);
  base.duplicateTitles = 10;
  const incomplete = guardMapping(
    base,
    doc([group("Same", "/a/", ["/b/"])]),
    scanOf(["/a/", "/b/"], { present: { en: true, cn: false, ja: true, es: true, "pt-br": true } })
  );
  assert.equal(incomplete.ok, false);
  assert.equal(incomplete.out, null);

  const collapsed = guardMapping(base, doc([group("Same", "/a/", ["/b/"])], "2026-12-17T00:00:00.000Z"), scanOf(["/a/", "/b/"]), {
    ...OPTS,
    minDupRatio: 0.5,
  });
  assert.equal(collapsed.ok, false);
  assert.match(collapsed.errors.join("\n"), /降幅过大/);
});

test("stops when too many existing pathname pages disappear from the scan", () => {
  const others = Array.from({ length: 10 }, (_, index) => `/p${index}/`);
  const base = doc([group("Same", "/keep/", others)]);
  const scan = scanOf(["/keep/", ...others.slice(0, 6)]);
  const preview = doc([group("Same", "/keep/", others.slice(0, 6))], "2026-12-17T00:00:00.000Z");
  const result = guardMapping(base, preview, scan, { ...OPTS, maxMissingTermRatio: 0.3 });
  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /已中止/);
});

test("finds HTML that is no longer listed in the sitemap", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "giscus-html-"));
  fs.mkdirSync(path.join(dir, "old-page"), { recursive: true });
  fs.writeFileSync(path.join(dir, "old-page", "index.html"), "<title>Old</title>");
  assert.deepEqual(findBuiltPages(dir, ["/old-page/", "/missing/"]), ["/old-page/"]);
});

test("cli exits without writing when the scan is below the production threshold", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "giscus-guard-"));
  const base = doc([group("Same", "/a/", ["/b/"])]);
  const preview = doc([group("Same", "/a/", ["/b/"])], "2026-12-17T00:00:00.000Z");
  const scan = scanOf(["/a/", "/b/"]);
  const basePath = path.join(dir, "base.json");
  const previewPath = path.join(dir, "preview.json");
  const scanPath = path.join(dir, "scan.json");
  const outPath = path.join(dir, "out.json");
  fs.writeFileSync(basePath, JSON.stringify(base));
  fs.writeFileSync(previewPath, JSON.stringify(preview));
  fs.writeFileSync(scanPath, JSON.stringify(scan));

  const run = spawnSync(
    process.execPath,
    [scriptPath, "--base", basePath, "--preview", previewPath, "--scan", scanPath, "--out", outPath],
    { encoding: "utf8" }
  );
  assert.equal(run.status, 2);
  assert.equal(fs.existsSync(outPath), false);
  assert.match(run.stderr, /没有覆盖|低于下限|Refused/);
});
