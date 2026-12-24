'use strict';

const fs = require('fs');
const path = require('path');

const MAX_SUMMARY_LENGTH = 180;
const OVERVIEW_DOC_IDS = new Set([
  'Sensor/SeeedStudio_XIAO/SeeedStudio_XIAO_Series_Introduction',
  'Sensor/SeeedStudio_XIAO/PCB_Design_XIAO',
  'Sensor/SeeedStudio_XIAO/XIAO_ESPNOW',
]);
const OVERVIEW_CATEGORIES = new Set(['XIAO + ESP-IDF + ESP-Matter']);
const EXPANSION_CATEGORIES = new Set(['Expansion Boards for XIAO', 'XIAO Debug Mate']);
const OPTIONAL_TOP_CATEGORIES = new Set(['Kit with Courses']);
const OPTIONAL_DOC_IDS = new Set(['Sensor/SeeedStudio_XIAO/SeeedStudio_XIAO_Series_Projects']);
const FAQ_DOC_IDS = new Set(['Sensor/SeeedStudio_XIAO/XIAO_FAQ']);
const OPTIONAL_SUBCATEGORIES = new Set(['application', 'embedded ml', 'tutorial']);
const BOILERPLATE_RE =
  /^(?:Seeed Studio XIAO Series are diminutive development boards|Before everything starts, it is|To enable you to get started with|In this tutorial, we will|This wiki introduces how to|Welcome to|Here is|In this wiki)/i;
const PLACEHOLDER_DESC_RE = /^Create a doc page with rich content\.?$/i;
const ECHO_DESC_RE = /^(?:Getting Started|Pin Multiplexing)\s+(?:with|on)\b/i;

function normalizePermalink(permalink) {
  const clean = String(permalink || '/')
    .split('?')[0]
    .split('#')[0]
    .replace(/\/+$/, '');
  if (!clean) return '/';
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function cleanSingleLine(text) {
  return String(text || '')
    .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, '')
    .replace(/\u00A0/g, ' ')
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateText(text, maxLen = MAX_SUMMARY_LENGTH) {
  const cleaned = cleanSingleLine(text);
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[,;:\-\s]+$/, '')}...`;
}

function stripInlineMarkdown(text) {
  return cleanSingleLine(
    String(text || '')
      .replace(/<br\s*\/?>/gi, ', ')
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1'),
  );
}

function extractH1FromMd(markdownText) {
  const match = String(markdownText || '').match(/^#\s+(.+)$/m);
  return match ? cleanSingleLine(match[1]) : '';
}

function isUsefulDescription(description, title) {
  const desc = cleanSingleLine(description);
  if (!desc) return false;
  if (PLACEHOLDER_DESC_RE.test(desc)) return false;

  const normDesc = desc.replace(/[.!?。！？]+$/, '').toLowerCase();
  const normTitle = cleanSingleLine(title).replace(/[.!?。！？]+$/, '').toLowerCase();
  if (normDesc === normTitle) return false;

  const words = desc.split(/\s+/).length;
  if (ECHO_DESC_RE.test(desc) && words <= 10) return false;
  return true;
}

function extractSpecTableSummary(markdownText) {
  let mcu = '';
  let wireless = '';
  for (const rawLine of String(markdownText || '').split('\n')) {
    const line = rawLine.trim();
    if (!line.startsWith('|')) continue;
    const cols = line
      .split(/(?<!\\)\|/)
      .slice(1, -1)
      .map((cell) => stripInlineMarkdown(cell.replace(/\\\|/g, '|')));
    if (cols.length < 2) continue;
    const key = cols[0];
    const value = cols[1];
    if (!value || value === '---' || value === '/' || value === '-') continue;
    if (!mcu && /^(?:Processor|Chipset|CPU|MCU)$/i.test(key)) {
      mcu = value;
    } else if (!wireless && /^(?:Wireless|Wireless Connectivity)$/i.test(key)) {
      wireless = value;
    }
  }
  const parts = [mcu, wireless].filter(Boolean);
  return parts.length > 0 ? truncateText(parts.join('; ')) : '';
}

function extractFirstProseSentence(markdownText, title) {
  const lines = String(markdownText || '').split('\n');
  let inFence = false;
  let fenceLen = 0;
  const candidates = [];
  const normTitle = cleanSingleLine(title).replace(/[.!?]+$/, '').toLowerCase();

  for (const raw of lines) {
    const line = raw.trim();
    const fenceMatch = line.match(/^(`{3,}|~{3,})/);
    if (fenceMatch) {
      const len = fenceMatch[1].length;
      if (!inFence) {
        inFence = true;
        fenceLen = len;
      } else if (len >= fenceLen) {
        inFence = false;
        fenceLen = 0;
      }
      continue;
    }
    if (inFence || !line) continue;
    if (
      /^(?:#|URL:\s|\||!\[|\[\*\*(?:Get One Now|Download)|\[Explore the Interactive Pinout|\*\*\[Tab:|>\s*\*\*(?:TIP|NOTE|INFO|CAUTION|DANGER)|<details|<\/details|<summary|---$)/i.test(
        line,
      )
    ) {
      continue;
    }
    const clean = stripInlineMarkdown(line.replace(/^>\s*/, '').replace(/^[-*]\s+/, '').replace(/^\d+\.\s+/, ''));
    if (clean.length < 25) continue;
    if (clean.replace(/[.!?]+$/, '').toLowerCase() === normTitle) continue;
    candidates.push(clean);
    if (candidates.length >= 6) break;
  }

  const chosen = candidates.find((c) => !BOILERPLATE_RE.test(c)) || candidates[0] || '';
  if (!chosen) return '';
  const firstSentence = chosen.split(/(?<=[.!?])\s+/)[0] || chosen;
  return truncateText(firstSentence);
}

function resolveDocSummary(doc, markdownText, options = {}) {
  const title = cleanSingleLine(doc.title || extractH1FromMd(markdownText));
  if (isUsefulDescription(doc.description, title)) {
    return truncateText(doc.description);
  }
  const preferSpec = options.preferSpec || /getting started|seeeduino-xiao|xiao rp2040/i.test(title);
  if (preferSpec) {
    const specSummary = extractSpecTableSummary(markdownText);
    if (specSummary) return specSummary;
  }
  const prose = extractFirstProseSentence(markdownText, title);
  if (prose) return prose;
  return truncateText(title || 'Seeed Studio XIAO documentation');
}

function extractGuardrailsFromMd(markdownText) {
  const lines = String(markdownText || '').split('\n');
  let inSection = false;
  let inFence = false;
  let fenceLen = 0;
  const items = [];
  const seen = new Set();

  for (const raw of lines) {
    const trimmed = raw.trim();
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fenceMatch) {
      const len = fenceMatch[1].length;
      if (!inFence) {
        inFence = true;
        fenceLen = len;
      } else if (len >= fenceLen) {
        inFence = false;
        fenceLen = 0;
      }
      continue;
    }
    if (inFence) continue;

    if (/^##\s+Hardware Guardrails\s*$/i.test(trimmed)) {
      inSection = true;
      continue;
    }
    if (inSection && /^##\s+/.test(trimmed)) {
      break;
    }
    if (!inSection || !trimmed) continue;

    const unwrapped = trimmed.replace(/^>\s?/, '').trim();
    if (!unwrapped) continue;
    if (/^\*\*(?:DANGER|CAUTION|WARNING|NOTE|TIP|INFO)(?::[^*]*)?\*\*:?$/i.test(unwrapped)) {
      continue;
    }
    const bulletMatch = unwrapped.match(/^(?:[-*]|\d+\.)\s+(.+)$/);
    const candidate = bulletMatch
      ? bulletMatch[1]
      : unwrapped.replace(/^\*\*(?:DANGER|CAUTION|WARNING|NOTE|TIP|INFO)(?::[^*]*)?\*\*:\s*/i, '');
    const clean = stripInlineMarkdown(candidate);
    if (clean.length < 8) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      items.push(truncateText(clean, 240));
    }
  }
  return items;
}

function formatEntryTitle(doc, markdownText, contextLabel) {
  const baseTitle = cleanSingleLine(doc.title || extractH1FromMd(markdownText) || doc.id);
  if (contextLabel && !/xiao/i.test(baseTitle)) {
    return `${baseTitle} (${contextLabel})`;
  }
  return baseTitle;
}

function findCategoryByLabel(items, label) {
  if (!Array.isArray(items)) return null;
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    if (item.type === 'category' && item.label === label) return item;
    if (Array.isArray(item.items)) {
      const nested = findCategoryByLabel(item.items, label);
      if (nested) return nested;
    }
  }
  return null;
}

function collectSidebarDocRefs(item, currentSubcategory, results = []) {
  if (!item || typeof item !== 'object') return results;
  if (item.type === 'doc' && item.id) {
    results.push({ id: item.id, isOptionalSub: currentSubcategory });
    return results;
  }
  if (item.type === 'category') {
    if (item.link && item.link.type === 'doc' && item.link.id) {
      results.push({ id: item.link.id, isOptionalSub: currentSubcategory });
    }
    const isOpt =
      currentSubcategory || OPTIONAL_SUBCATEGORIES.has(String(item.label || '').trim().toLowerCase());
    if (Array.isArray(item.items)) {
      for (const child of item.items) {
        collectSidebarDocRefs(child, isOpt, results);
      }
    }
  }
  return results;
}

function buildEntry(doc, emittedByPermalink, contextLabel, options = {}) {
  const permalink = normalizePermalink(doc.permalink);
  const emitted = emittedByPermalink.get(permalink);
  if (!emitted) return null;

  const mdText = fs.existsSync(emitted.markdownPath)
    ? fs.readFileSync(emitted.markdownPath, 'utf8')
    : '';
  const title = formatEntryTitle(doc, mdText, contextLabel);
  const summary = resolveDocSummary(doc, mdText, options);
  const guardrails = extractGuardrailsFromMd(mdText);
  return {
    permalink,
    mdUrl: emitted.mdUrl,
    title,
    summary,
    guardrails,
    line: `- [${title}](${emitted.mdUrl}): ${summary}`,
  };
}

function generateLlmsIndexes({ siteConfig, outDir, loadedVersion, emittedByPermalink }) {
  if (!loadedVersion || !Array.isArray(loadedVersion.docs) || !emittedByPermalink || emittedByPermalink.size === 0) {
    return null;
  }

  const siteUrl = siteConfig.url || 'https://wiki.seeedstudio.com';
  const docsById = new Map();
  const docsByPermalink = new Map();
  for (const doc of loadedVersion.docs) {
    docsById.set(doc.id, doc);
    docsByPermalink.set(normalizePermalink(doc.permalink), doc);
  }

  const usedPermalinks = new Set();
  const pageGuardrails = [];

  function claimById(docId, contextLabel, options = {}) {
    const doc = docsById.get(docId);
    if (!doc) return null;
    const permalink = normalizePermalink(doc.permalink);
    if (usedPermalinks.has(permalink)) return null;
    const entry = buildEntry(doc, emittedByPermalink, contextLabel, options);
    if (!entry) return null;
    usedPermalinks.add(permalink);
    if (entry.guardrails.length > 0) {
      pageGuardrails.push({ title: entry.title, mdUrl: entry.mdUrl, items: entry.guardrails });
    }
    return entry;
  }

  const productSidebar = (loadedVersion.sidebars && loadedVersion.sidebars.ProductSidebar) || [];
  const xiaoCategory = findCategoryByLabel(productSidebar, 'XIAO');
  const gadgetsCategory = findCategoryByLabel(productSidebar, 'XIAO Gadgets');

  const overviewEntries = [];
  const boardSections = [];
  const expansionEntries = [];
  const gadgetEntries = [];
  const faqEntries = [];
  const optionalEntries = [];

  if (xiaoCategory && xiaoCategory.link && xiaoCategory.link.type === 'doc') {
    const e = claimById(xiaoCategory.link.id, '', { preferSpec: false });
    if (e) overviewEntries.push(e);
  }

  for (const docId of OVERVIEW_DOC_IDS) {
    const e = claimById(docId, '', { preferSpec: false });
    if (e) overviewEntries.push(e);
  }

  if (xiaoCategory && Array.isArray(xiaoCategory.items)) {
    for (const child of xiaoCategory.items) {
      if (child.type === 'doc') {
        if (FAQ_DOC_IDS.has(child.id)) {
          const e = claimById(child.id, '');
          if (e) faqEntries.push(e);
        } else if (OPTIONAL_DOC_IDS.has(child.id)) {
          const e = claimById(child.id, '');
          if (e) optionalEntries.push(e);
        } else {
          const e = claimById(child.id, '');
          if (e) overviewEntries.push(e);
        }
        continue;
      }

      if (child.type !== 'category') continue;

      const refs = collectSidebarDocRefs(child, false);
      if (OVERVIEW_CATEGORIES.has(child.label)) {
        for (const ref of refs) {
          const e = claimById(ref.id, '');
          if (e) (ref.isOptionalSub ? optionalEntries : overviewEntries).push(e);
        }
      } else if (EXPANSION_CATEGORIES.has(child.label)) {
        for (const ref of refs) {
          const e = claimById(ref.id, child.label === 'XIAO Debug Mate' ? 'XIAO Debug Mate' : '');
          if (e) (ref.isOptionalSub ? optionalEntries : expansionEntries).push(e);
        }
      } else if (OPTIONAL_TOP_CATEGORIES.has(child.label)) {
        for (const ref of refs) {
          const e = claimById(ref.id, '');
          if (e) optionalEntries.push(e);
        }
      } else {
        const core = [];
        for (let i = 0; i < refs.length; i += 1) {
          const ref = refs[i];
          const e = claimById(ref.id, child.label, { preferSpec: i === 0 });
          if (!e) continue;
          if (ref.isOptionalSub) {
            optionalEntries.push(e);
          } else {
            core.push(e);
          }
        }
        if (core.length > 0) {
          boardSections.push({ label: child.label, entries: core });
        }
      }
    }
  }

  if (gadgetsCategory) {
    const refs = collectSidebarDocRefs(gadgetsCategory, false);
    for (const ref of refs) {
      const e = claimById(ref.id, 'XIAO Gadgets');
      if (e) gadgetEntries.push(e);
    }
  }

  // Sweep remaining emitted XIAO docs (including FAQ/XIAO/* and unlisted items).
  const remainingPermalinks = Array.from(emittedByPermalink.keys()).sort();
  for (const permalink of remainingPermalinks) {
    if (usedPermalinks.has(permalink)) continue;
    const doc = docsByPermalink.get(permalink);
    if (!doc) continue;
    const entry = claimById(doc.id, '');
    if (!entry) continue;
    if (String(doc.source || '').startsWith('@site/docs/FAQ/XIAO/')) {
      faqEntries.push(entry);
    } else {
      optionalEntries.push(entry);
    }
  }

  const xiaoLines = [
    '# Seeed Studio XIAO Documentation Index',
    '',
    '> Structured index of Seeed Studio XIAO English documentation. Every link points directly to a clean static Markdown (.md) mirror generated from the published Wiki pages.',
    '',
    '## Hardware Guardrails',
    '',
    '- All Seeed Studio XIAO general-purpose I/O pins use 3.3 V logic; verify board power guidelines before connecting 5 V signals or external batteries.',
    '- Always confirm the exact board FQBN and options with `arduino-cli board listall XIAO` and `arduino-cli board details -b <fqbn>` before compiling firmware.',
    '- Verify ADC availability, strapping pins, and battery-voltage enable pins on the target board Pin Multiplexing `.md` page before assigning GPIOs.',
  ];

  for (const group of pageGuardrails) {
    for (const item of group.items) {
      xiaoLines.push(`- [${group.title}](${group.mdUrl}): ${item}`);
    }
  }

  function appendSection(heading, entries) {
    if (entries.length === 0) return;
    xiaoLines.push('', `## ${heading}`, '');
    for (const e of entries) xiaoLines.push(e.line);
  }

  appendSection('Overview & Cross-Series Guides', overviewEntries);

  if (boardSections.length > 0) {
    xiaoLines.push('', '## XIAO Boards');
    for (const section of boardSections) {
      xiaoLines.push('', `### ${section.label}`, '');
      for (const e of section.entries) xiaoLines.push(e.line);
    }
  }

  appendSection('Expansion Boards & Debug Tools', expansionEntries);
  appendSection('XIAO Gadgets', gadgetEntries);
  appendSection('Troubleshooting & FAQ', faqEntries);
  appendSection('Optional', optionalEntries);

  const xiaoContent = `${xiaoLines.join('\n')}\n`;
  const xiaoCount = usedPermalinks.size;

  const xiaoIndexUrl = new URL('/llms-xiao.txt', siteUrl).toString();
  const rootLines = [
    '# Seeed Studio Wiki',
    '',
    '> Official technical documentation for Seeed Studio hardware. During the current pilot, XIAO English documentation pages expose static Markdown (.md) mirrors alongside their HTML pages.',
    '',
    'To fetch clean Markdown for any pilot page, replace the trailing slash with `.md` (for example, `/xiao_esp32c5_getting_started/` -> `/xiao_esp32c5_getting_started.md`).',
    '',
    '## Product Line Indexes',
    '',
    `- [Seeed Studio XIAO Documentation Index](${xiaoIndexUrl}): ${xiaoCount} English docs covering XIAO boards, pin multiplexing, expansion boards, gadgets, and FAQs.`,
    '',
    '## XIAO Quick Start (.md)',
    '',
  ];

  if (overviewEntries.length > 0) {
    rootLines.push(overviewEntries[0].line);
  }
  for (const section of boardSections) {
    if (section.entries.length > 0) {
      rootLines.push(section.entries[0].line);
    }
  }

  const rootContent = `${rootLines.join('\n')}\n`;

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'llms-xiao.txt'), xiaoContent, 'utf8');
  fs.writeFileSync(path.join(outDir, 'llms.txt'), rootContent, 'utf8');

  return {
    xiaoCount,
    rootBytes: Buffer.byteLength(rootContent, 'utf8'),
    xiaoBytes: Buffer.byteLength(xiaoContent, 'utf8'),
    guardrailSources: pageGuardrails.length,
  };
}

module.exports = {
  normalizePermalink,
  resolveDocSummary,
  extractGuardrailsFromMd,
  generateLlmsIndexes,
};
