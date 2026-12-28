#!/usr/bin/env node
/**
 * 比较 gen-giscus-dup.mjs 的预览结果和现有映射。
 * 只写回不会改挂历史评论的变化；扫描不完整时不覆盖原文件。
 *
 * node .github/scripts/giscus/guard-giscus-dup.mjs \
 *   --base src/utils/giscus-dup.json \
 *   --preview tmp/giscus-dup.preview.json \
 *   --scan tmp/giscus-scan.json \
 *   --out src/utils/giscus-dup.json \
 *   --summary tmp/giscus-summary.json \
 *   --markdown tmp/giscus-summary.md
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

export const LOCALES = ["en", "cn", "ja", "es", "pt-br"];
export const MIN_LOCALE_URLS = 2000;
export const MIN_TITLED_PAGES = 10000;
export const MAX_MISSING_RATIO = 0.05;
export const MIN_DUP_RATIO = 0.5;
export const MAX_MISSING_TERM_RATIO = 0.3;
export const MAX_TERM_GROWTH = 3;

export function normalizePathname(p) {
  if (typeof p !== "string") return "";
  let out = p.trim();
  if (!out) return "";
  if (!out.startsWith("/")) out = `/${out}`;
  if (!out.endsWith("/")) out = `${out}/`;
  return out;
}

function uniq(list) {
  const out = [];
  const seen = new Set();
  for (const item of list || []) {
    const p = normalizePathname(item);
    if (!p || seen.has(p)) continue;
    seen.add(p);
    out.push(p);
  }
  return out;
}

function sameMembers(a, b) {
  const sa = new Set((a || []).map(normalizePathname).filter(Boolean));
  const sb = new Set((b || []).map(normalizePathname).filter(Boolean));
  if (sa.size !== sb.size) return false;
  for (const item of sa) {
    if (!sb.has(item)) return false;
  }
  return true;
}

export function findBuiltPages(buildDir, pathnames) {
  const found = [];
  const seen = new Set();
  for (const raw of pathnames || []) {
    const pathname = normalizePathname(raw);
    if (!pathname || seen.has(pathname)) continue;
    const rel = pathname.replace(/^\/+/, "").replace(/\/$/, "");
    const indexFile = path.join(buildDir, rel, "index.html");
    const flatFile = path.join(buildDir, `${rel}.html`);
    if (fs.existsSync(indexFile) || fs.existsSync(flatFile)) {
      seen.add(pathname);
      found.push(pathname);
    }
  }
  return found;
}

export function groupsEquivalent(a, b) {
  if (!a || !b) return false;
  if (a.title !== b.title) return false;
  if (normalizePathname(a.keepPathname) !== normalizePathname(b.keepPathname)) return false;
  return sameMembers(a.pages, b.pages) && sameMembers(a.others, b.others);
}

function limitsFrom(options) {
  return {
    minTitledPages: options.minTitledPages ?? MIN_TITLED_PAGES,
    minLocaleUrls: options.minLocaleUrls ?? MIN_LOCALE_URLS,
    maxMissingRatio: options.maxMissingRatio ?? MAX_MISSING_RATIO,
    minDupRatio: options.minDupRatio ?? MIN_DUP_RATIO,
    maxMissingTermRatio: options.maxMissingTermRatio ?? MAX_MISSING_TERM_RATIO,
    maxTermGrowth: options.maxTermGrowth ?? MAX_TERM_GROWTH,
  };
}

function validate(base, preview, scan, limits) {
  const errors = [];
  if (!Array.isArray(base?.usePathnameTerm) || !Array.isArray(base?.report)) {
    return ["现有映射文件缺少 usePathnameTerm 或 report"];
  }
  if (!Array.isArray(preview?.usePathnameTerm) || !Array.isArray(preview?.report)) {
    return ["预览映射缺少 usePathnameTerm 或 report"];
  }
  if (!scan?.present || !scan?.locales || !Array.isArray(scan?.pathnames)) {
    return ["扫描结果不完整，缺少语言统计或页面列表"];
  }

  for (const locale of LOCALES) {
    if (!scan.present[locale]) errors.push(`未找到 ${locale} 的 sitemap`);
    const count = Number(scan.locales[locale] || 0);
    if (count < limits.minLocaleUrls) {
      errors.push(`${locale} sitemap 只有 ${count} 条 URL，低于下限 ${limits.minLocaleUrls}`);
    }
  }

  const titled = Number(scan.pagesWithTitle || 0);
  const missing = Number(scan.missing || 0);
  const pageUrls = Number(scan.pageUrls || 0);
  if (pageUrls <= 0) errors.push("sitemap 没有读到页面 URL");
  if (titled < limits.minTitledPages || scan.pathnames.length < limits.minTitledPages) {
    errors.push(`读到标题的页面只有 ${titled}（路径 ${scan.pathnames.length}），低于下限 ${limits.minTitledPages}`);
  }
  if (scan.pathnames.length !== titled) {
    errors.push(`扫描路径数 ${scan.pathnames.length} 与标题页数 ${titled} 不一致`);
  }
  if (pageUrls > 0 && missing / pageUrls > limits.maxMissingRatio) {
    errors.push(`有 ${missing}/${pageUrls} 个页面没有读到标题，超过 ${(limits.maxMissingRatio * 100).toFixed(0)}%`);
  }
  if (preview.owner !== base.owner || preview.repo !== base.repo || preview.category !== base.category) {
    errors.push("预览映射的 owner、repo 或 category 与现有文件不一致");
  }
  if (Number(preview.duplicateTitles) !== preview.report.length) {
    errors.push(`duplicateTitles (${preview.duplicateTitles}) 与 report 条数 (${preview.report.length}) 不一致`);
  }

  const oldDups = Number(base.duplicateTitles || base.report.length);
  if (oldDups > 0 && preview.report.length < oldDups * limits.minDupRatio) {
    errors.push(`重复标题组从 ${oldDups} 降到 ${preview.report.length}，降幅过大`);
  }
  if (preview.usePathnameTerm.length === 0 && base.usePathnameTerm.length > 0) {
    errors.push("预览映射的特殊页面数量为 0");
  }
  if (
    base.usePathnameTerm.length > 0 &&
    preview.usePathnameTerm.length > base.usePathnameTerm.length * limits.maxTermGrowth
  ) {
    errors.push(
      `特殊映射页从 ${base.usePathnameTerm.length} 增到 ${preview.usePathnameTerm.length}，增幅过大`
    );
  }

  const seenPaths = new Map();
  const seenTitles = new Set();
  for (const group of preview.report) {
    if (!group || typeof group.title !== "string" || !group.title) {
      errors.push("预览 report 存在缺少标题的分组");
      break;
    }
    if (seenTitles.has(group.title)) {
      errors.push(`预览中出现重复标题分组：${group.title}`);
      break;
    }
    seenTitles.add(group.title);
    const pages = uniq(group.pages);
    const keep = normalizePathname(group.keepPathname);
    if (!keep || !pages.includes(keep)) {
      errors.push(`预览分组「${group.title}」的保留页不在页面列表中`);
      break;
    }
    for (const page of pages) {
      if (seenPaths.has(page)) {
        errors.push(`页面 ${page} 同时出现在多个预览分组`);
        break;
      }
      seenPaths.set(page, group.title);
    }
  }

  return errors;
}

function indexByTitle(report) {
  const map = new Map();
  for (const group of report || []) map.set(group.title, group);
  return map;
}

function orderedUnique(seeds, allowed) {
  const out = [];
  const seen = new Set();
  for (const raw of seeds) {
    const page = normalizePathname(raw);
    if (!allowed.has(page) || seen.has(page)) continue;
    seen.add(page);
    out.push(page);
  }
  for (const page of allowed) {
    if (!seen.has(page)) out.push(page);
  }
  return out;
}

function sampleLines(items, limit = 40) {
  const list = items || [];
  const lines = list.slice(0, limit).map((item) => `- \`${item}\``);
  if (list.length > limit) lines.push(`- …另有 ${list.length - limit} 条`);
  return lines.length ? lines.join("\n") : "- （无）";
}

function renderMarkdown(result) {
  if (!result.ok) {
    return [
      "## Giscus 映射未更新",
      "",
      "扫描或预览结果未通过检查，**没有覆盖**现有映射文件。",
      "",
      ...result.errors.map((error) => `- ${error}`),
      "",
    ].join("\n");
  }

  const stats = result.stats;
  const lines = [
    "## Giscus 映射比较",
    "",
    `| 项目 | 现有 | 脚本预览 | 实际写回 |`,
    `| --- | ---: | ---: | ---: |`,
    `| 重复标题组 | ${stats.oldDuplicateTitles} | ${stats.previewDuplicateTitles} | ${stats.duplicateTitles} |`,
    `| 特殊映射页 | ${stats.oldPathnameTermCount} | ${stats.previewPathnameTermCount} | ${stats.pathnameTermCount} |`,
    "",
    "### 五语言扫描",
    "",
    ...LOCALES.map((locale) => `- ${locale}: ${stats.locales?.[locale] ?? 0} 条 sitemap URL`),
    `- 读到标题的页面：${stats.pagesWithTitle}`,
    `- 未读到标题的页面：${stats.missing} / ${stats.pageUrls}`,
    "",
    `映射文件${result.changed ? "有实际变化" : "没有实际变化"}。只因生成时间或数组顺序不同时，不会更新文件。`,
    "",
    "### 写回的特殊映射页",
    "",
    `新增 ${stats.addedPathnames.length} 个：`,
    "",
    sampleLines(stats.addedPathnames),
    "",
    `移除 ${stats.removedPathnames.length} 个：`,
    "",
    sampleLines(stats.removedPathnames),
    "",
    "### 新写入的标题组",
    "",
    "只有 Discussion 已指明保留页，或该标题确认没有任何 Discussion 时，才拆分不影响旧映射的新页面。有同标题 Discussion 但正文对不上页面时，保持旧映射。",
    "",
  ];

  if (!stats.appliedNewGroups.length) {
    lines.push("- （无）", "");
  } else {
    const confirmed = stats.appliedNewGroups.filter((group) => group.basis === "discussion").length;
    const fallback = stats.appliedNewGroups.length - confirmed;
    lines.push(`- Discussion 确认：${confirmed} 组`, `- 无旧映射、按最短路径：${fallback} 组`, "");
    for (const group of stats.appliedNewGroups.slice(0, 30)) {
      const basis = group.basis === "discussion" ? "Discussion" : "最短路径";
      lines.push(`- \`${group.title}\` → 保留 \`${group.keepPathname}\`（${basis}）`);
    }
    if (stats.appliedNewGroups.length > 30) {
      lines.push(`- …另有 ${stats.appliedNewGroups.length - 30} 组`);
    }
    lines.push("");
  }

  lines.push(
    "### 未自动应用的历史评论风险",
    "",
    "这些条目仍沿用旧映射。需要人工确认后才能改。",
    ""
  );
  if (!result.risks.length) {
    lines.push("- （无）", "");
  } else {
    const grouped = new Map();
    for (const risk of result.risks) {
      const list = grouped.get(risk.type) || [];
      list.push(risk);
      grouped.set(risk.type, list);
    }
    for (const [type, risks] of grouped) {
      lines.push(`#### ${type}（${risks.length}）`, "");
      for (const risk of risks.slice(0, 20)) {
        const title = risk.title ? `\`${risk.title}\`` : "（无标题）";
        const detail = [risk.oldKeep && `旧保留页 \`${risk.oldKeep}\``, risk.proposedKeep && `预览保留页 \`${risk.proposedKeep}\``]
          .filter(Boolean)
          .join("，");
        lines.push(`- ${title}${detail ? `：${detail}` : ""}。${risk.reason || ""}`);
      }
      if (risks.length > 20) lines.push(`- …另有 ${risks.length - 20} 条`);
      lines.push("");
    }
  }

  if (stats.previewKeepChanges?.length) {
    lines.push("### 预览中保留页发生变化的标题组", "", `共 ${stats.previewKeepChanges.length} 组。旧保留页仍在扫描结果中时，本次不会改挂。`, "");
    for (const change of stats.previewKeepChanges.slice(0, 30)) {
      lines.push(`- \`${change.title}\`：\`${change.oldKeep}\` → \`${change.proposedKeep}\``);
    }
    if (stats.previewKeepChanges.length > 30) {
      lines.push(`- …另有 ${stats.previewKeepChanges.length - 30} 组`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

export function guardMapping(base, preview, scan, options = {}) {
  const limits = limitsFrom(options);
  const errors = validate(base, preview, scan, limits);
  if (errors.length) {
    const failed = { ok: false, changed: false, errors, risks: [], out: null, stats: { locales: scan?.locales || {} } };
    failed.markdown = renderMarkdown(failed);
    return failed;
  }

  const scanned = new Set(scan.pathnames.map(normalizePathname).filter(Boolean));
  const unreadable = new Set((scan.unreadablePathnames || []).map(normalizePathname).filter(Boolean));
  const exists = (page) => {
    const normalized = normalizePathname(page);
    return Boolean(normalized) && (scanned.has(normalized) || unreadable.has(normalized));
  };

  const oldTerms = new Set(base.usePathnameTerm.map(normalizePathname).filter(Boolean));
  const missingOldTerms = [...oldTerms].filter((page) => !exists(page));
  if (oldTerms.size > 0 && missingOldTerms.length / oldTerms.size > limits.maxMissingTermRatio) {
    const failed = {
      ok: false,
      changed: false,
      errors: [
        `有 ${missingOldTerms.length}/${oldTerms.size} 个旧特殊映射页不在本次扫描中，超过 ${(limits.maxMissingTermRatio * 100).toFixed(0)}%，已中止`,
      ],
      risks: [],
      out: null,
      stats: { locales: scan.locales },
    };
    failed.markdown = renderMarkdown(failed);
    return failed;
  }

  const oldByTitle = indexByTitle(base.report);
  const newByTitle = indexByTitle(preview.report);
  const decision = new Map();
  const risks = [];
  const appliedNewGroups = [];

  for (const group of base.report) {
    const title = group.title;
    const keep = normalizePathname(group.keepPathname);
    const pages = uniq([...(group.pages || []), ...(group.others || []), keep]);
    for (const page of pages) {
      if (!exists(page) || decision.has(page)) continue;
      if (oldTerms.has(page)) decision.set(page, { mode: "pathname", title });
      else if (page === keep) decision.set(page, { mode: "title", title });
    }
  }

  for (const oldGroup of base.report) {
    const title = oldGroup.title;
    const fresh = newByTitle.get(title);
    const oldKeep = normalizePathname(oldGroup.keepPathname);
    if (!fresh) {
      const retained = uniq(oldGroup.pages).filter(exists);
      const retainedTerms = uniq(oldGroup.others).filter(exists);
      if (retained.length > 1 || retainedTerms.length) {
        risks.push({
          type: "group-dissolved",
          title,
          oldKeep,
          action: "preserved-old-mapping",
          reason: "这次扫描不再把该标题判为重复组。已保留仍存在页面的旧映射。",
        });
      }
      continue;
    }

    const freshKeep = normalizePathname(fresh.keepPathname);
    const freshPages = uniq(fresh.pages).filter(exists);
    const discussionCount = Number(fresh.discussionCount);
    const discussionKnown = Number.isInteger(discussionCount);
    const unreliableDiscussion = discussionKnown && discussionCount > 0 && !fresh.keepDiscussionUrl;
    if (exists(oldKeep) && !oldTerms.has(oldKeep)) {
      if (freshKeep !== oldKeep) {
        risks.push({
          type: "keep-changed",
          title,
          oldKeep,
          proposedKeep: freshKeep,
          action: "preserved-old-keep",
          reason: "保留页发生变化。已保留旧保留页，没有把历史标题讨论改挂到其他页面。",
        });
      }
    } else if (!exists(oldKeep)) {
      risks.push({
        type: "keep-missing",
        title,
        oldKeep,
        proposedKeep: freshKeep,
        action: "rejected-new-keep",
        reason: "旧保留页已不在本次扫描中。没有采用新的保留页，避免历史标题讨论改挂到其他页面。",
      });
    }

    const undecided = freshPages.filter(
      (page) => !decision.has(page) && !(page === oldKeep && exists(oldKeep) && !oldTerms.has(oldKeep))
    );
    if (discussionKnown && !unreliableDiscussion) {
      for (const page of freshPages) {
        if (page === oldKeep && exists(oldKeep) && !oldTerms.has(oldKeep)) continue;
        if (!decision.has(page)) decision.set(page, { mode: "pathname", title });
      }
    } else if (!exists(oldKeep)) {
      for (const page of freshPages) {
        if (!decision.has(page)) decision.set(page, { mode: "pathname", title });
      }
    } else if (undecided.length) {
      risks.push({
        type: "new-group-unconfirmed",
        title,
        oldKeep,
        proposedKeep: freshKeep,
        pages: undecided,
        action: "not-applied",
        reason: unreliableDiscussion
          ? "该标题已有 Discussion，但正文没有能对上的页面，因此不把新页面改成 pathname。"
          : "无法确认该标题是否已有 Discussion，因此不把新页面改成 pathname。",
      });
    }

    const freshSet = new Set(freshPages);
    const dropped = uniq(oldGroup.others).filter((page) => exists(page) && !freshSet.has(page));
    if (dropped.length) {
      risks.push({
        type: "page-missing-from-group",
        title,
        pathnames: dropped,
        action: "preserved-pathname-term",
        reason: "这些页面已从该重复组消失，但仍保留 pathname 映射，避免改回标题讨论。",
      });
    }
  }

  for (const fresh of preview.report) {
    if (oldByTitle.has(fresh.title)) continue;
    const freshKeep = normalizePathname(fresh.keepPathname);
    const freshPages = uniq(fresh.pages).filter(exists);
    const unlockedPages = freshPages.filter((page) => !decision.has(page));
    const lockedPages = freshPages.filter((page) => decision.has(page));

    // 没有可靠页面链接时：
    // - 查询确认该标题没有任何 Discussion：按原脚本拆分尚未映射的页面。
    // - 有同标题 Discussion，或本次结果没有讨论计数：保持旧映射。
    if (!fresh.keepDiscussionUrl) {
      const discussionCount = Number(fresh.discussionCount);
      const noHistoricalDiscussion = Number.isInteger(discussionCount) && discussionCount === 0;
      if (!noHistoricalDiscussion) {
        risks.push({
          type: "new-group-unconfirmed",
          title: fresh.title,
          proposedKeep: freshKeep,
          pages: freshPages,
          action: "not-applied",
          reason: Number.isInteger(discussionCount) && discussionCount > 0
            ? "存在同标题 Discussion，但正文没有能对上的 Wiki 页面，因此保持旧映射。"
            : "无法确认是否存在历史 Discussion，因此保持旧映射。",
        });
        continue;
      }
      if (lockedPages.length) {
        const added = [];
        for (const page of unlockedPages) {
          if (page === freshKeep || decision.has(page)) continue;
          decision.set(page, { mode: "pathname", title: fresh.title });
          added.push(page);
        }
        if (exists(freshKeep) && !decision.has(freshKeep)) {
          decision.set(freshKeep, { mode: "title", title: fresh.title });
        }
        if (added.length) {
          appliedNewGroups.push({
            title: fresh.title,
            keepPathname: decision.get(freshKeep)?.mode === "title" ? freshKeep : null,
            pages: freshPages,
            keepDiscussionUrl: null,
            basis: "no-discussion",
          });
        }
        risks.push({
          type: "new-group-partial",
          title: fresh.title,
          proposedKeep: freshKeep,
          pages: added,
          action: added.length ? "added-new-pages-only" : "not-applied",
          reason: "该标题没有历史 Discussion。已有映射保持不变，只按原脚本拆分尚未映射的新页面。",
        });
        continue;
      }
    }

    const keepLocked = decision.get(freshKeep);
    const lockedTitlePages = freshPages.filter((page) => page !== freshKeep && decision.get(page)?.mode === "title");
    if ((keepLocked && keepLocked.mode !== "title") || lockedTitlePages.length) {
      for (const page of unlockedPages) decision.set(page, { mode: "pathname", title: fresh.title });
      risks.push({
        type: "new-group-locked",
        title: fresh.title,
        proposedKeep: freshKeep,
        keepDiscussionUrl: fresh.keepDiscussionUrl || null,
        action: unlockedPages.length ? "added-new-pages-only" : "not-applied",
        reason: "新标题组与已有页面的映射冲突。已锁定的页面保持原映射，新页面使用 pathname。",
      });
      continue;
    }

    if (exists(freshKeep) && !decision.has(freshKeep)) {
      decision.set(freshKeep, { mode: "title", title: fresh.title });
    }
    for (const page of freshPages) {
      if (page === freshKeep) continue;
      if (!decision.has(page)) decision.set(page, { mode: "pathname", title: fresh.title });
    }
    appliedNewGroups.push({
      title: fresh.title,
      keepPathname: freshKeep,
      pages: freshPages,
      keepDiscussionUrl: fresh.keepDiscussionUrl || null,
      basis: fresh.keepDiscussionUrl ? "discussion" : "no-discussion",
    });
  }

  function emitGroup(title) {
    const entries = [...decision.entries()].filter(([, item]) => item.title === title);
    const titlePages = entries.filter(([, item]) => item.mode === "title").map(([page]) => page);
    const pathPages = entries.filter(([, item]) => item.mode === "pathname").map(([page]) => page);
    if (!pathPages.length) return null;

    const oldGroup = oldByTitle.get(title);
    const fresh = newByTitle.get(title);
    const oldKeep = oldGroup ? normalizePathname(oldGroup.keepPathname) : "";
    const freshKeep = fresh ? normalizePathname(fresh.keepPathname) : "";
    let keep = "";
    if (oldKeep && titlePages.includes(oldKeep)) keep = oldKeep;
    else if (freshKeep && titlePages.includes(freshKeep)) keep = freshKeep;
    else if (titlePages.length === 1) keep = titlePages[0];
    else if (titlePages.length > 1) {
      keep = titlePages[0];
      risks.push({
        type: "multiple-title-owners",
        title,
        keepPathname: keep,
        titlePages,
        action: "preserved-title-terms",
        reason: "同一标题下有多个页面继续使用标题讨论。",
      });
    }

    const pageSet = new Set([...titlePages, ...pathPages]);
    const pathSet = new Set(pathPages.filter((page) => page !== keep));
    const group = {
      title,
      keepPathname: keep || null,
      keepDiscussionUrl:
        (keep && oldGroup && keep === oldKeep ? oldGroup.keepDiscussionUrl : fresh?.keepDiscussionUrl) ?? null,
      keepDiscussionNumber:
        (keep && oldGroup && keep === oldKeep ? oldGroup.keepDiscussionNumber : fresh?.keepDiscussionNumber) ?? null,
      pages: orderedUnique([...(oldGroup?.pages || []), ...(fresh?.pages || [])], pageSet),
      others: orderedUnique([...(oldGroup?.others || []), ...pathPages], pathSet),
    };
    if (oldGroup && groupsEquivalent(oldGroup, group)) return oldGroup;
    return group;
  }

  const titleOrder = [];
  const seenTitles = new Set();
  for (const group of base.report) {
    if (seenTitles.has(group.title)) continue;
    seenTitles.add(group.title);
    titleOrder.push(group.title);
  }
  for (const group of preview.report) {
    if (seenTitles.has(group.title)) continue;
    seenTitles.add(group.title);
    titleOrder.push(group.title);
  }

  const nextReport = [];
  for (const title of titleOrder) {
    const group = emitGroup(title);
    if (group) nextReport.push(group);
  }

  const termSet = new Set();
  for (const [page, item] of decision) {
    if (item.mode === "pathname") termSet.add(page);
  }

  const integrityErrors = [];
  const reportedTerms = new Set();
  for (const group of nextReport) {
    const keep = normalizePathname(group.keepPathname);
    const pages = new Set(uniq(group.pages));
    for (const page of uniq(group.others)) {
      reportedTerms.add(page);
      if (!pages.has(page)) integrityErrors.push(`分组「${group.title}」的特殊页 ${page} 不在 pages 中`);
      if (keep && page === keep) integrityErrors.push(`分组「${group.title}」的保留页同时在特殊映射中`);
    }
    if (keep && !pages.has(keep)) integrityErrors.push(`分组「${group.title}」的保留页不在 pages 中`);
  }
  if (!sameMembers([...reportedTerms], [...termSet])) {
    integrityErrors.push("特殊映射页与 report.others 不一致");
  }
  for (const group of base.report) {
    const keep = normalizePathname(group.keepPathname);
    if (!keep || !exists(keep) || oldTerms.has(keep)) continue;
    if (termSet.has(keep)) integrityErrors.push(`旧保留页 ${keep} 被改成了 pathname 映射`);
    const output = nextReport.find((item) => item.title === group.title);
    if (output && normalizePathname(output.keepPathname) !== keep) {
      integrityErrors.push(`标题「${group.title}」的旧保留页没有被保住`);
    }
  }
  if (integrityErrors.length) {
    const failed = {
      ok: false,
      changed: false,
      errors: integrityErrors,
      risks,
      out: null,
      stats: { locales: scan.locales },
    };
    failed.markdown = renderMarkdown(failed);
    return failed;
  }

  const usePathnameTerm = sameMembers([...termSet], base.usePathnameTerm)
    ? base.usePathnameTerm
    : [...termSet].sort();
  const reportUnchanged =
    nextReport.length === base.report.length && nextReport.every((group, index) => group === base.report[index]);
  const changed = !(reportUnchanged && usePathnameTerm === base.usePathnameTerm);

  const addedPathnames = [...termSet].filter((page) => !oldTerms.has(page)).sort();
  const removedPathnames = [...oldTerms].filter((page) => !termSet.has(page)).sort();
  const previewKeepChanges = [];
  for (const oldGroup of base.report) {
    const fresh = newByTitle.get(oldGroup.title);
    if (!fresh) continue;
    const oldKeep = normalizePathname(oldGroup.keepPathname);
    const proposedKeep = normalizePathname(fresh.keepPathname);
    if (oldKeep !== proposedKeep) {
      previewKeepChanges.push({ title: oldGroup.title, oldKeep, proposedKeep });
    }
  }

  const stats = {
    oldDuplicateTitles: base.report.length,
    previewDuplicateTitles: preview.report.length,
    duplicateTitles: nextReport.length,
    oldPathnameTermCount: base.usePathnameTerm.length,
    previewPathnameTermCount: preview.usePathnameTerm.length,
    pathnameTermCount: usePathnameTerm.length,
    addedPathnames,
    removedPathnames,
    appliedNewGroups,
    previewKeepChanges,
    locales: scan.locales,
    pagesWithTitle: scan.pagesWithTitle,
    missing: scan.missing,
    pageUrls: scan.pageUrls,
  };

  const out = changed
    ? {
        generatedAt: preview.generatedAt || new Date().toISOString(),
        owner: base.owner,
        repo: base.repo,
        category: base.category,
        duplicateTitles: nextReport.length,
        pathnameTermCount: usePathnameTerm.length,
        usePathnameTerm,
        report: nextReport,
      }
    : base;

  const result = { ok: true, changed, errors: [], risks, out, stats };
  result.markdown = renderMarkdown(result);
  return result;
}

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith("--")) continue;
    const key = arg.slice(2);
    const val = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
    args[key] = val;
  }
  return args;
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  return path.resolve(entry).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase();
}

function main() {
  const args = parseArgs(process.argv);
  if (!args.base || !args.preview || !args.scan) {
    console.error("Usage: node .github/scripts/giscus/guard-giscus-dup.mjs --base <old> --preview <new> --scan <scan> [--out <file>]");
    process.exit(1);
  }

  const base = readJson(args.base);
  const scan = readJson(args.scan);
  if (args["build-dir"]) {
    const buildDir = path.resolve(String(args["build-dir"]));
    const candidates = [
      ...(base.usePathnameTerm || []),
      ...(base.report || []).flatMap((group) => [...(group.pages || []), group.keepPathname]),
    ];
    const known = new Set(
      [...(scan.pathnames || []), ...(scan.unreadablePathnames || [])].map(normalizePathname).filter(Boolean)
    );
    const extra = findBuiltPages(buildDir, candidates).filter((page) => !known.has(page));
    if (extra.length) {
      scan.unreadablePathnames = [...(scan.unreadablePathnames || []), ...extra];
      console.log(`Retained ${extra.length} HTML pages that are absent from the sitemap`);
    }
  }
  const result = guardMapping(base, readJson(args.preview), scan);
  if (args.summary) {
    const summaryPath = path.resolve(String(args.summary));
    fs.mkdirSync(path.dirname(summaryPath), { recursive: true });
    fs.writeFileSync(summaryPath, `${JSON.stringify({ ...result, out: undefined }, null, 2)}\n`, "utf8");
  }
  if (args.markdown) {
    const markdownPath = path.resolve(String(args.markdown));
    fs.mkdirSync(path.dirname(markdownPath), { recursive: true });
    fs.writeFileSync(markdownPath, result.markdown, "utf8");
  }
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, result.markdown);
  }

  const warnings = result.ok && result.changed ? result.risks : [];
  for (const risk of warnings.slice(0, 20)) {
    const text = `${risk.type}: ${risk.title || ""} ${risk.reason || ""}`.replaceAll("\n", " ");
    console.log(`::warning::${text}`);
  }
  if (result.ok && !result.changed && result.risks.length) {
    console.log(`::notice::有 ${result.risks.length} 条历史映射风险未自动应用，映射文件无变化`);
  }

  if (!result.ok) {
    for (const error of result.errors) console.error(error);
    console.error("Refused to update the mapping file.");
    process.exit(2);
  }

  console.log(
    `Groups ${result.stats.oldDuplicateTitles} -> ${result.stats.duplicateTitles} (preview ${result.stats.previewDuplicateTitles})`
  );
  console.log(
    `Pathname terms ${result.stats.oldPathnameTermCount} -> ${result.stats.pathnameTermCount} (preview ${result.stats.previewPathnameTermCount})`
  );
  console.log(`Added ${result.stats.addedPathnames.length}, removed ${result.stats.removedPathnames.length}, risks ${result.risks.length}`);
  console.log(result.changed ? "Mapping has meaningful changes." : "No meaningful mapping changes.");

  if (result.changed && args.out) {
    const outPath = path.resolve(String(args.out));
    const baseRaw = fs.readFileSync(path.resolve(String(args.base)), "utf8");
    const newline = baseRaw.includes("\r\n") ? "\r\n" : "\n";
    const text = `${JSON.stringify(result.out, null, 2).replaceAll("\n", newline)}${newline}`;
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, text, "utf8");
    console.log(`Wrote ${outPath}`);
  }

  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(
      process.env.GITHUB_OUTPUT,
      `changed=${result.changed ? "true" : "false"}\nrisk_count=${result.risks.length}\n`
    );
  }
}

if (isDirectRun()) main();
