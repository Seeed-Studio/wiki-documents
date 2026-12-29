'use strict';

const fs = require('fs');
const path = require('path');

const MAX_SUMMARY_LENGTH = 180;

const XIAO_PREFIXES = [
  '@site/docs/Sensor/SeeedStudio_XIAO/',
  '@site/docs/Sensor/SeeedStudio_XIAO_Gadgets/',
  '@site/docs/FAQ/XIAO/',
];
const GROVE_PREFIXES = ['@site/docs/Sensor/Grove/'];
const DISPLAY_PREFIXES = [
  '@site/docs/Sensor/ePaper_Displays/',
  '@site/docs/Sensor/LCD_Displays/',
];
const JETSON_PREFIXES = ['@site/docs/Edge/NVIDIA_Jetson/', '@site/docs/FAQ/Jetson/'];
// Directory name under Edge/NVIDIA_Jetson/ -> section heading, in page order.
const JETSON_SECTIONS = [
  ['reComputer_Jetson_Series', 'reComputer J Series'],
  ['reServer_Jetson_Series', 'reServer J Series'],
  ['Carrier_Boards', 'Carrier Boards'],
  ['Other_Devices', 'Other Jetson Devices'],
  ['JetPack_7_2', 'JetPack 7.2'],
  ['Jetson_DevelopTool', 'Jetson DevelopTool'],
  ['Technical_Deep_Dives', 'Technical Deep Dives'],
  ['Application', 'Applications & Tutorials'],
  ['Mobile_Robot_Full_Stack_Course', 'Mobile Robot Full-Stack Course'],
  ['FAQs', 'Troubleshooting & FAQ'],
  ['FAQ', 'Troubleshooting & FAQ'],
];
const MCU_SENSOR_PREFIXES = [
  '@site/docs/Sensor/Wio_Terminal/',
  '@site/docs/FAQ/wio_terminal/',
  '@site/docs/Sensor/Seeeduino_Series/',
  '@site/docs/Sensor/mmWave_radar_sensor/',
  '@site/docs/Sensor/IOT_Button_for_ESPHOME/',
];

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
const PLACEHOLDER_DESC_RE =
  /^(?:Create a doc page with rich content\.?|This (?:article|page|wiki) (?:will guide|is a collection|is the navigation|explains how|provides instructions)\b)/i;
const ECHO_DESC_RE = /^(?:(?:Getting|Get)\s+Started|Pin Multiplexing)\s+(?:with|on)\b/i;
const GENERIC_SUBPAGE_TITLE_RE =
  /^(?:BLE|Wi-Fi|Button|LoRa®?|Buzzer|MicroSD|Grove ADC|Grove IIC|Native Firmware|Arduino Cookbook|ESPHome Cookbook|PlatformIO Cookbook|Play and Record|Overview|Introduction|Audio System Design Tool)$/i;

const SPEC_KEY_PATTERNS = [
  /^(?:Processor|Chipset|CPU|MCU|Main Chip|IC|Sensor|Sensor Chip|Driver IC)$/i,
  /^(?:Wireless|Wireless Connectivity|Interface|Communication Interface|Protocol|Communication)$/i,
  /^(?:Operating Voltage|Supply Voltage|Working Voltage|Power Supply|Input Voltage|I2C Address|Resolution|Screen Size|Display)$/i,
];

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

function matchesAnyPrefix(source, prefixes) {
  const value = String(source || '');
  return prefixes.some((prefix) => value.startsWith(prefix));
}

function isUsefulDescription(description, title) {
  const desc = cleanSingleLine(description);
  if (!desc) return false;
  if (PLACEHOLDER_DESC_RE.test(desc)) return false;

  const normDesc = desc.replace(/[.!?。！？]+$/, '').toLowerCase();
  const normTitle = cleanSingleLine(title).replace(/[.!?。！？]+$/, '').toLowerCase();
  if (normDesc === normTitle) return false;

  const words = desc.split(/\s+/).length;
  if (ECHO_DESC_RE.test(desc) && words <= 12 && !/[—:]|\s-\s/.test(desc)) {
    return false;
  }
  if (words <= 3 && desc.length < 25) return false;
  return true;
}

function extractSpecTableSummary(markdownText) {
  const slots = ['', '', ''];
  const seen = new Set();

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
    if (!key || !value) continue;
    if (/^:?-{3,}:?$/.test(key) || /^:?-{3,}:?$/.test(value)) continue;
    if (/^(?:\/|-|N\/A)$/i.test(value)) continue;

    for (let i = 0; i < SPEC_KEY_PATTERNS.length; i += 1) {
      if (slots[i]) continue;
      if (!SPEC_KEY_PATTERNS[i].test(key)) continue;
      const norm = value.toLowerCase();
      if (!seen.has(norm)) {
        seen.add(norm);
        slots[i] = value;
      }
      break;
    }
    if (slots.every(Boolean)) break;
  }

  const parts = slots.filter(Boolean);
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
    const clean = stripInlineMarkdown(
      line.replace(/^>\s*/, '').replace(/^[-*]\s+/, '').replace(/^\d+\.\s+/, ''),
    );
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
  const preferSpec =
    options.preferSpec || /getting started|seeeduino-xiao|xiao rp2040/i.test(title);
  if (preferSpec) {
    const specSummary = extractSpecTableSummary(markdownText);
    if (specSummary) return specSummary;
  }
  const prose = extractFirstProseSentence(markdownText, title);
  if (prose) return prose;
  return truncateText(title || 'Seeed Studio hardware documentation');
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

function formatEntryTitle(doc, markdownText, contextLabel, brandPattern = /xiao/i) {
  const baseTitle = cleanSingleLine(doc.title || extractH1FromMd(markdownText) || doc.id);
  if (!contextLabel) return baseTitle;
  const words = baseTitle.split(/\s+/).length;
  const matchesBrand = brandPattern ? brandPattern.test(baseTitle) : false;
  const isGeneric = GENERIC_SUBPAGE_TITLE_RE.test(baseTitle) || (words <= 4 && !matchesBrand);
  if (isGeneric || !matchesBrand) {
    if (baseTitle.toLowerCase().includes(contextLabel.toLowerCase())) {
      return baseTitle;
    }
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
      currentSubcategory ||
      OPTIONAL_SUBCATEGORIES.has(String(item.label || '').trim().toLowerCase());
    if (Array.isArray(item.items)) {
      for (const child of item.items) {
        collectSidebarDocRefs(child, isOpt, results);
      }
    }
  }
  return results;
}

function collectSidebarOrder(items, out = []) {
  if (!Array.isArray(items)) return out;
  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    if (item.type === 'doc' && item.id) {
      out.push(item.id);
    } else if (item.type === 'category') {
      if (item.link && item.link.type === 'doc' && item.link.id) {
        out.push(item.link.id);
      }
      collectSidebarOrder(item.items, out);
    }
  }
  return out;
}

function buildEntry(doc, emittedByPermalink, contextLabel, options = {}) {
  const permalink = normalizePermalink(doc.permalink);
  const emitted = emittedByPermalink.get(permalink);
  if (!emitted) return null;

  const mdText = fs.existsSync(emitted.markdownPath)
    ? fs.readFileSync(emitted.markdownPath, 'utf8')
    : '';
  const title = formatEntryTitle(doc, mdText, contextLabel, options.brandPattern);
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

function appendGuardrailLines(lines, pageGuardrails) {
  for (const group of pageGuardrails) {
    for (const item of group.items) {
      lines.push(`- [${group.title}](${group.mdUrl}): ${item}`);
    }
  }
}

function appendSection(lines, heading, entries) {
  if (entries.length === 0) return;
  lines.push('', `## ${heading}`, '');
  for (const entry of entries) {
    lines.push(entry.line);
  }
}

function getEmittedDocsForPrefixes(loadedVersion, emittedByPermalink, prefixes, sidebarOrderMap) {
  const matched = [];
  for (const doc of loadedVersion.docs) {
    if (!matchesAnyPrefix(doc.source, prefixes)) continue;
    const permalink = normalizePermalink(doc.permalink);
    if (!emittedByPermalink.has(permalink)) continue;
    matched.push(doc);
  }
  matched.sort((a, b) => {
    const orderA = sidebarOrderMap.has(a.id) ? sidebarOrderMap.get(a.id) : Number.MAX_SAFE_INTEGER;
    const orderB = sidebarOrderMap.has(b.id) ? sidebarOrderMap.get(b.id) : Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
    return String(a.source || '').localeCompare(String(b.source || ''));
  });
  return matched;
}

function buildDisplayContext(source) {
  const src = String(source || '');
  if (src.includes('/reTerminal_E10xx/')) {
    return { contextLabel: 'reTerminal E Series', brandPattern: /reterminal|e100[1-4]/i };
  }
  if (src.includes('/trmnl_7inch5_diy_kit/')) {
    return { contextLabel: 'TRMNL 7.5" DIY Kit', brandPattern: /trmnl/i };
  }
  if (src.includes('/xiao_075inch_epaper_panel/')) {
    return { contextLabel: 'XIAO 7.5" ePaper Panel', brandPattern: /xiao\s*7\.5|epaper\s*panel/i };
  }
  if (src.includes('/7inch09_High_Resolution_Color_ePaper_DIY_Kit/')) {
    return { contextLabel: '7.09" Color ePaper DIY Kit', brandPattern: /7\.09/i };
  }
  if (src.includes('/Expansion_Board_Series/ESP32_Series/')) {
    return { contextLabel: 'XIAO ePaper Board EE0x', brandPattern: /ee0[2-5]/i };
  }
  if (src.includes('/Expansion_Board_Series/nRF52840_Series/')) {
    return { contextLabel: 'XIAO ePaper Board EN0x', brandPattern: /en0[4-5]/i };
  }
  if (src.includes('/XIAO_EN0x_EPaper_Kit/')) {
    return { contextLabel: 'XIAO EN0x ePaper Kit', brandPattern: /en0[4-5]/i };
  }
  if (src.includes('/reTerminal_D10xx/')) {
    return { contextLabel: 'reTerminal D1001', brandPattern: /reterminal|d1001/i };
  }
  if (src.includes('/SenseCAP_Indicator/Development_Tutorial/Develop_with_ESP32S3/')) {
    return { contextLabel: 'SenseCAP Indicator - ESP32-S3', brandPattern: /sensecap|indicator/i };
  }
  if (src.includes('/SenseCAP_Indicator/Development_Tutorial/Develop_with_RP2040/')) {
    return { contextLabel: 'SenseCAP Indicator - RP2040', brandPattern: /sensecap|indicator/i };
  }
  if (src.includes('/SenseCAP_Indicator/')) {
    return { contextLabel: 'SenseCAP Indicator', brandPattern: /sensecap|indicator/i };
  }
  if (src.includes('/Round-display-for-XIAO/')) {
    return { contextLabel: 'Round Display for XIAO', brandPattern: /round\s*display/i };
  }
  if (src.includes('/Display_Gadgets/')) {
    return { contextLabel: 'XIAO Display Gadgets', brandPattern: /xiao/i };
  }
  if (src.includes('/Grove_Series/')) {
    return { contextLabel: 'Grove Displays', brandPattern: /grove/i };
  }
  return { contextLabel: '', brandPattern: /reterminal|xiao|grove|sensecap|indicator|epaper|lcd/i };
}

function createClaimer(docsById, emittedByPermalink, usedPermalinks, pageGuardrails) {
  return function claimById(docId, contextLabel, options = {}) {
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
  };
}

function buildSiteFileUrl(siteUrl, baseUrl, relFilePath) {
  const cleanBase = String(baseUrl || '/')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
  const cleanRel = String(relFilePath || '').replace(/^\/+/, '');
  const joined = [cleanBase, cleanRel].filter(Boolean).join('/');
  const pathname = `/${joined}`;
  if (!siteUrl) {
    return pathname;
  }
  return new URL(pathname, siteUrl).toString();
}

function generateXiaoIndex({ siteUrl, baseUrl, outDir, productSidebar, docsById, emittedByPermalink, loadedVersion, sidebarOrderMap }) {
  const usedPermalinks = new Set();
  const pageGuardrails = [];
  const claimById = createClaimer(docsById, emittedByPermalink, usedPermalinks, pageGuardrails);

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

  // Sweep remaining emitted docs belonging strictly to the XIAO prefixes.
  const xiaoDocs = getEmittedDocsForPrefixes(loadedVersion, emittedByPermalink, XIAO_PREFIXES, sidebarOrderMap);
  for (const doc of xiaoDocs) {
    const entry = claimById(doc.id, '');
    if (!entry) continue;
    if (String(doc.source || '').startsWith('@site/docs/FAQ/XIAO/')) {
      faqEntries.push(entry);
    } else if (String(doc.source || '').startsWith('@site/docs/Sensor/SeeedStudio_XIAO_Gadgets/')) {
      gadgetEntries.push(entry);
    } else {
      optionalEntries.push(entry);
    }
  }

  if (usedPermalinks.size === 0) return null;

  const lines = [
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
  appendGuardrailLines(lines, pageGuardrails);

  appendSection(lines, 'Overview & Cross-Series Guides', overviewEntries);

  if (boardSections.length > 0) {
    lines.push('', '## XIAO Boards');
    for (const section of boardSections) {
      lines.push('', `### ${section.label}`, '');
      for (const e of section.entries) lines.push(e.line);
    }
  }

  appendSection(lines, 'Expansion Boards & Debug Tools', expansionEntries);
  appendSection(lines, 'XIAO Gadgets', gadgetEntries);
  appendSection(lines, 'Troubleshooting & FAQ', faqEntries);
  appendSection(lines, 'Optional', optionalEntries);

  const content = `${lines.join('\n')}\n`;
  const filename = 'llms-xiao.txt';
  fs.writeFileSync(path.join(outDir, filename), content, 'utf8');

  const quickStart = [];
  if (overviewEntries.length > 0) quickStart.push(overviewEntries[0]);
  for (const section of boardSections) {
    if (section.entries.length > 0) quickStart.push(section.entries[0]);
  }

  return {
    filename,
    url: buildSiteFileUrl(siteUrl, baseUrl, filename),
    count: usedPermalinks.size,
    bytes: Buffer.byteLength(content, 'utf8'),
    guardrailSources: pageGuardrails.length,
    quickStart,
    permalinks: usedPermalinks,
  };
}

function generateGroveIndex({ siteUrl, baseUrl, outDir, productSidebar, docsById, emittedByPermalink, loadedVersion, sidebarOrderMap }) {
  const usedPermalinks = new Set();
  const pageGuardrails = [];
  const claimById = createClaimer(docsById, emittedByPermalink, usedPermalinks, pageGuardrails);

  const groveCategory = findCategoryByLabel(productSidebar, 'Grove');
  const overviewEntries = [];
  const branches = [
    { sidebarLabel: 'Grove Sensor', heading: 'Grove Sensors', groups: [] },
    { sidebarLabel: 'Grove Network Module', heading: 'Grove Network Modules', groups: [] },
    { sidebarLabel: 'Grove Accessories', heading: 'Grove Accessories', groups: [] },
  ];
  const additionalEntries = [];

  if (groveCategory && groveCategory.link && groveCategory.link.type === 'doc') {
    const e = claimById(groveCategory.link.id, '', { brandPattern: /grove/i });
    if (e) overviewEntries.push(e);
  }

  if (groveCategory && Array.isArray(groveCategory.items)) {
    for (const branch of branches) {
      const cat = groveCategory.items.find((it) => it && it.type === 'category' && it.label === branch.sidebarLabel);
      if (!cat) continue;
      if (cat.link && cat.link.type === 'doc') {
        const e = claimById(cat.link.id, '', { brandPattern: /grove/i });
        if (e) overviewEntries.push(e);
      }
      if (!Array.isArray(cat.items)) continue;
      for (const sub of cat.items) {
        if (sub.type === 'doc') {
          const e = claimById(sub.id, 'Grove', { preferSpec: true, brandPattern: /grove/i });
          if (e) additionalEntries.push(e);
          continue;
        }
        if (sub.type !== 'category') continue;
        const normalizedLabel =
          String(sub.label || '').trim() === 'Soli Humidity' ? 'Soil Humidity' : String(sub.label || '').trim();
        const refs = collectSidebarDocRefs(sub, false);
        const entries = [];
        for (const ref of refs) {
          const e = claimById(ref.id, 'Grove', { preferSpec: true, brandPattern: /grove/i });
          if (e) entries.push(e);
        }
        if (entries.length > 0) {
          branch.groups.push({ label: normalizedLabel, entries });
        }
      }
    }
  }

  const groveDocs = getEmittedDocsForPrefixes(loadedVersion, emittedByPermalink, GROVE_PREFIXES, sidebarOrderMap);
  for (const doc of groveDocs) {
    const entry = claimById(doc.id, 'Grove', { preferSpec: true, brandPattern: /grove/i });
    if (entry) additionalEntries.push(entry);
  }

  if (usedPermalinks.size === 0) return null;

  const lines = [
    '# Seeed Studio Grove Ecosystem Documentation Index',
    '',
    '> Structured index of Seeed Studio Grove English documentation covering sensors, wireless/bus network modules, and actuators/accessories. Every link points to a clean static Markdown (.md) mirror.',
    '',
    '## Hardware Guardrails',
    '',
    '- Verify operating voltage compatibility (3.3 V vs 5 V) before connecting a Grove module to a 3.3 V host MCU such as XIAO or Wio Terminal.',
    '- Always check the module hardware revision and sensor IC (for example, Grove - I2C Color Sensor V2.0 uses `TCS3472`, which requires the V2 library rather than legacy V1 drivers).',
    '- Check the default I2C address of each Grove module before chaining multiple sensors on the same Grove I2C bus to avoid address collisions.',
  ];
  appendGuardrailLines(lines, pageGuardrails);

  appendSection(lines, 'Overview', overviewEntries);

  for (const branch of branches) {
    if (branch.groups.length === 0) continue;
    lines.push('', `## ${branch.heading}`);
    for (const group of branch.groups) {
      lines.push('', `### ${group.label}`, '');
      for (const e of group.entries) lines.push(e.line);
    }
  }

  appendSection(lines, 'Additional Grove Modules', additionalEntries);

  const content = `${lines.join('\n')}\n`;
  const filename = 'llms-grove.txt';
  fs.writeFileSync(path.join(outDir, filename), content, 'utf8');

  return {
    filename,
    url: buildSiteFileUrl(siteUrl, baseUrl, filename),
    count: usedPermalinks.size,
    bytes: Buffer.byteLength(content, 'utf8'),
    guardrailSources: pageGuardrails.length,
    quickStart: overviewEntries.slice(0, 4),
    permalinks: usedPermalinks,
  };
}

function generateDisplaysIndex({ siteUrl, baseUrl, outDir, docsById, emittedByPermalink, loadedVersion, sidebarOrderMap }) {
  const usedPermalinks = new Set();
  const pageGuardrails = [];
  const claimById = createClaimer(docsById, emittedByPermalink, usedPermalinks, pageGuardrails);

  const reTerminalEEntries = [];
  const epaperOtherEntries = [];
  const reTerminalDEntries = [];
  const indicatorEntries = [];
  const lcdOtherEntries = [];

  const displayDocs = getEmittedDocsForPrefixes(loadedVersion, emittedByPermalink, DISPLAY_PREFIXES, sidebarOrderMap);

  function sortScore(doc) {
    const src = String(doc.source || '');
    if (src.endsWith('/reterminal_e10xx_main_page.md')) return 0;
    if (/getting_started_with_reterminal_e100\d\.md$/i.test(src)) return 1;
    if (src.endsWith('/seeed_epaper_displays.md')) return 0;
    if (src.endsWith('/epaper_driver_board_main_page.md')) return 1;
    if (src.endsWith('/reterminal_D10xx_main_page.md')) return 0;
    if (src.endsWith('/getting_started_with_reterminal_D1001.md')) return 1;
    if (src.endsWith('/SenseCAP_Indicator/Introduction.md')) return 0;
    if (src.endsWith('/Dive_into_the_Hardware.md')) return 1;
    if (src.endsWith('/How_To_Flash_The_Default_Firmware.md')) return 2;
    if (src.includes('/SenseCAP_Indicator/Setup_Guide/')) return 3;
    if (src.includes('/SenseCAP_Indicator/Development_Tutorial/')) return 4;
    if (src.includes('/SenseCAP_Indicator/Application/')) return 5;
    if (src.includes('/cookbooks/')) return 4;
    return 3;
  }

  const orderedDocs = [...displayDocs].sort((a, b) => {
    const scoreDiff = sortScore(a) - sortScore(b);
    if (scoreDiff !== 0) return scoreDiff;
    const orderA = sidebarOrderMap.has(a.id) ? sidebarOrderMap.get(a.id) : Number.MAX_SAFE_INTEGER;
    const orderB = sidebarOrderMap.has(b.id) ? sidebarOrderMap.get(b.id) : Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
    return String(a.source || '').localeCompare(String(b.source || ''));
  });

  for (const doc of orderedDocs) {
    const src = String(doc.source || '');
    const { contextLabel, brandPattern } = buildDisplayContext(src);
    const entry = claimById(doc.id, contextLabel, { preferSpec: true, brandPattern });
    if (!entry) continue;

    if (src.includes('/ePaper_Displays/reTerminal_E10xx/')) {
      reTerminalEEntries.push(entry);
    } else if (src.startsWith('@site/docs/Sensor/ePaper_Displays/')) {
      epaperOtherEntries.push(entry);
    } else if (src.includes('/LCD_Displays/reTerminal_D10xx/')) {
      reTerminalDEntries.push(entry);
    } else if (src.includes('/LCD_Displays/SenseCAP_Indicator/')) {
      indicatorEntries.push(entry);
    } else {
      lcdOtherEntries.push(entry);
    }
  }

  if (usedPermalinks.size === 0) return null;

  const lines = [
    '# Seeed Studio Displays & HMI Terminals Documentation Index',
    '',
    '> Structured index of Seeed Studio ePaper displays, LCD displays, reTerminal E/D Series terminals, and SenseCAP Indicator English documentation. Every link points to a clean static Markdown (.md) mirror.',
    '',
    '## Hardware Guardrails',
    '',
    '- reTerminal E Series (`E1001`-`E1004`, `ESP32-S3`): compile with OPI PSRAM enabled; use `Seeed_GxEPD2` or `Seeed_GFX` (with matching `driver.h` board ID `520`=`E1001`, `521`=`E1002`, `522`=`E1003`, `523`=`E1004`) instead of upstream `GxEPD2`. The onboard CH340 UART uses `Serial1` (`RX=GPIO44`, `TX=GPIO43`, `115200` baud). Spectra 6 color models (`E1002`, `E1004`) require full-screen refresh, and `E1004` has no microphone.',
    '- reTerminal D Series (`D1001`, `ESP32-P4` + `ESP32-C6`): `ESP32-P4` relies on `ESP32-C6` over SDIO for Wi-Fi 6 / BLE. Always run `idf.py set-target esp32p4 && idf.py build` inside a specific example subdirectory rather than the repository root.',
    '- SenseCAP Indicator (`ESP32-S3` + `RP2040` Dual-MCU): `ESP32-S3` drives the 4-inch `480x480` RGB touch display, Wi-Fi/BLE, and optional `SX1262` LoRa; `RP2040` manages the built-in `SCD41` CO2 / `SGP40` tVOC sensors, passive buzzer (`GPIO19`), microSD slot, and rear Grove `I2C`/`ADC` ports over the internal UART bridge.',
  ];
  appendGuardrailLines(lines, pageGuardrails);

  appendSection(lines, 'reTerminal E Series ePaper Terminals', reTerminalEEntries);
  appendSection(lines, 'ePaper Displays, Driver Boards & DIY Kits', epaperOtherEntries);
  appendSection(lines, 'reTerminal D Series Multimedia Terminals', reTerminalDEntries);
  appendSection(lines, 'SenseCAP Indicator', indicatorEntries);
  appendSection(lines, 'LCD Displays, XIAO Display Gadgets & Grove Displays', lcdOtherEntries);

  const content = `${lines.join('\n')}\n`;
  const filename = 'llms-displays.txt';
  fs.writeFileSync(path.join(outDir, filename), content, 'utf8');

  const quickStart = [];
  for (const e of reTerminalEEntries.slice(0, 5)) quickStart.push(e);
  for (const e of reTerminalDEntries.slice(0, 2)) quickStart.push(e);
  for (const e of indicatorEntries.slice(0, 2)) quickStart.push(e);
  if (epaperOtherEntries.length > 0) quickStart.push(epaperOtherEntries[0]);

  return {
    filename,
    url: buildSiteFileUrl(siteUrl, baseUrl, filename),
    count: usedPermalinks.size,
    bytes: Buffer.byteLength(content, 'utf8'),
    guardrailSources: pageGuardrails.length,
    quickStart,
    permalinks: usedPermalinks,
  };
}

function generateMcuSensorsIndex({ siteUrl, baseUrl, outDir, docsById, emittedByPermalink, loadedVersion, sidebarOrderMap }) {
  const usedPermalinks = new Set();
  const pageGuardrails = [];
  const claimById = createClaimer(docsById, emittedByPermalink, usedPermalinks, pageGuardrails);

  const wioEntries = [];
  const seeeduinoEntries = [];
  const mmwaveEntries = [];
  const iotButtonEntries = [];
  const optionalEntries = [];

  const docs = getEmittedDocsForPrefixes(loadedVersion, emittedByPermalink, MCU_SENSOR_PREFIXES, sidebarOrderMap);

  function sortScore(doc) {
    const src = String(doc.source || '');
    if (src.endsWith('/Wio_Terminal_Intro.md')) return 0;
    if (src.endsWith('/Wio-Terminal-Getting-Started.md')) return 1;
    if (src.endsWith('/Getting_Started_with_Seeeduino.md')) return 0;
    if (src.endsWith('/Seeed_Arduino_Boards.md')) return 1;
    if (src.endsWith('/Seeeduino_Buying_Guide.md')) return 2;
    if (src.endsWith('/mmwave_radar_Intro.md')) return 0;
    if (src.endsWith('/getting_started_with_iot_button.md')) return 0;
    return 3;
  }

  const orderedDocs = [...docs].sort((a, b) => {
    const scoreDiff = sortScore(a) - sortScore(b);
    if (scoreDiff !== 0) return scoreDiff;
    const orderA = sidebarOrderMap.has(a.id) ? sidebarOrderMap.get(a.id) : Number.MAX_SAFE_INTEGER;
    const orderB = sidebarOrderMap.has(b.id) ? sidebarOrderMap.get(b.id) : Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
    return String(a.source || '').localeCompare(String(b.source || ''));
  });

  for (const doc of orderedDocs) {
    const src = String(doc.source || '');
    if (src.startsWith('@site/docs/Sensor/Wio_Terminal/')) {
      const isOptional = /\/(?:Application|ArduPy|Kit_with_Courses|Tutorial)\//.test(src);
      const entry = claimById(doc.id, 'Wio Terminal', {
        preferSpec: true,
        brandPattern: /wio\s*terminal/i,
      });
      if (entry) (isOptional ? optionalEntries : wioEntries).push(entry);
    } else if (src.startsWith('@site/docs/FAQ/wio_terminal/')) {
      const entry = claimById(doc.id, 'Wio Terminal', { brandPattern: /wio\s*terminal/i });
      if (entry) wioEntries.push(entry);
    } else if (src.startsWith('@site/docs/Sensor/Seeeduino_Series/')) {
      const isOptional = /\/(?:Application|Kit_with_Courses)\//.test(src);
      const entry = claimById(doc.id, 'Seeeduino', {
        preferSpec: true,
        brandPattern: /seeeduino|seeed\s*boards/i,
      });
      if (entry) (isOptional ? optionalEntries : seeeduinoEntries).push(entry);
    } else if (src.startsWith('@site/docs/Sensor/mmWave_radar_sensor/')) {
      const entry = claimById(doc.id, 'mmWave Radar', {
        preferSpec: true,
        brandPattern: /mmwave|mr24|mr60/i,
      });
      if (entry) mmwaveEntries.push(entry);
    } else if (src.startsWith('@site/docs/Sensor/IOT_Button_for_ESPHOME/')) {
      const entry = claimById(doc.id, 'IoT Button', {
        preferSpec: true,
        brandPattern: /iot\s*button/i,
      });
      if (entry) iotButtonEntries.push(entry);
    }
  }

  if (usedPermalinks.size === 0) return null;

  const lines = [
    '# Seeed Studio Wio Terminal, Seeeduino & Smart Sensors Documentation Index',
    '',
    '> Structured index of Wio Terminal, Seeeduino Series, mmWave Radar Sensors, and Seeed Studio IoT Button English documentation. Every link points to a clean static Markdown (.md) mirror.',
    '',
    '## Hardware Guardrails',
    '',
    '- Wio Terminal (`ATSAMD51P19` + `RTL8720DN`): all 40-pin header and Grove GPIOs use 3.3 V logic; wireless features require updated `RTL8720DN` co-processor firmware and are supported in Arduino.',
    '- Seeeduino Series: confirm the onboard `3.3 V`/`5 V` logic selector switch position on AVR boards (e.g., Seeeduino v4.2, Mega, Lite), and treat SAMD21/GD32 boards as strictly 3.3 V logic.',
    '- mmWave Radar & IoT Button: match UART baud rates and frame protocols between `24 GHz` (`MR24*`) and `60 GHz` (`MR60*`) radar modules; on ESP32-C6 IoT Button, choose either Wi-Fi (ESPHome) or Zigbee firmware before flashing.',
  ];
  appendGuardrailLines(lines, pageGuardrails);

  appendSection(lines, 'Wio Terminal', wioEntries);
  appendSection(lines, 'Seeeduino Series', seeeduinoEntries);
  appendSection(lines, 'mmWave Radar Sensors', mmwaveEntries);
  appendSection(lines, 'Seeed Studio IoT Button for ESPHome', iotButtonEntries);
  appendSection(lines, 'Optional', optionalEntries);

  const content = `${lines.join('\n')}\n`;
  const filename = 'llms-mcu-sensors.txt';
  fs.writeFileSync(path.join(outDir, filename), content, 'utf8');

  const quickStart = [];
  if (wioEntries.length > 0) quickStart.push(wioEntries[0]);
  if (wioEntries.length > 1) quickStart.push(wioEntries[1]);
  if (seeeduinoEntries.length > 0) quickStart.push(seeeduinoEntries[0]);
  if (mmwaveEntries.length > 0) quickStart.push(mmwaveEntries[0]);
  if (iotButtonEntries.length > 0) quickStart.push(iotButtonEntries[0]);

  return {
    filename,
    url: buildSiteFileUrl(siteUrl, baseUrl, filename),
    count: usedPermalinks.size,
    bytes: Buffer.byteLength(content, 'utf8'),
    guardrailSources: pageGuardrails.length,
    quickStart,
    permalinks: usedPermalinks,
  };
}

function generateJetsonIndex({ siteUrl, baseUrl, outDir, docsById, emittedByPermalink, loadedVersion, sidebarOrderMap }) {
  const usedPermalinks = new Set();
  const pageGuardrails = [];
  const claimById = createClaimer(docsById, emittedByPermalink, usedPermalinks, pageGuardrails);

  const docs = getEmittedDocsForPrefixes(
    loadedVersion,
    emittedByPermalink,
    JETSON_PREFIXES,
    sidebarOrderMap,
  );

  const buckets = new Map(JETSON_SECTIONS.map(([, heading]) => [heading, []]));
  const ungrouped = [];

  for (const doc of docs) {
    const entry = claimById(doc.id, 'Jetson', {
      preferSpec: true,
      brandPattern: /jetson|recomputer|reserver|orin|agx|thor|jetpack/i,
    });
    if (!entry) continue;
    const rel = String(doc.id || '')
      .replace(/^Edge\/NVIDIA_Jetson\//, '')
      .replace(/^FAQ\/Jetson\//, 'FAQ/');
    const top = rel.includes('/') ? rel.split('/')[0] : 'FAQ';
    const match = JETSON_SECTIONS.find(([dir]) => dir === top);
    if (match) {
      buckets.get(match[1]).push(entry);
    } else {
      ungrouped.push(entry);
    }
  }

  if (usedPermalinks.size === 0) return null;

  const lines = [
    '# Seeed Studio NVIDIA Jetson Documentation Index',
    '',
    '> Structured index of Seeed Studio English documentation for the NVIDIA Jetson platform: reComputer and reServer J series, carrier boards, other Jetson devices, the JetPack 7.2 stack, and full-stack robotics courses. Every link points to a clean static Markdown (.md) mirror.',
    '',
    '## Hardware Guardrails',
    '',
    '- Jetson Orin Nano / Orin NX ship as either a Developer Kit (module + carrier board + NVMe support) or a module-only part that needs a third-party carrier; confirm which one the page describes before following a flashing guide.',
    '- JetPack pins the L4T kernel, CUDA, TensorRT and DeepStream versions together. Match the JetPack/L4T pair stated on the product page before installing any SDK; mixing a 5.x package into a 6.x image breaks the driver stack.',
    '- reComputer J4012 (Orin NX 16GB) and J3011 (Orin NX 8GB) share a carrier but not a power budget; check the DC jack rating and barrel-plug polarity on the getting-started page before powering an NVMe plus GMSL camera build.',
    '- GMSL cameras need a matching deserializer board and the `argus` / `nvarguscamerasrc` pipeline; USB or MIPI CSI examples do not transfer directly.',
  ];
  appendGuardrailLines(lines, pageGuardrails);

  const writtenHeadings = new Set();
  for (const [, heading] of JETSON_SECTIONS) {
    if (writtenHeadings.has(heading)) continue;
    writtenHeadings.add(heading);
    appendSection(lines, heading, buckets.get(heading));
  }
  appendSection(lines, 'More Jetson Docs', ungrouped);

  const content = `${lines.join('\n')}\n`;
  const filename = 'llms-jetson.txt';
  fs.writeFileSync(path.join(outDir, filename), content, 'utf8');

  const quickStart = [];
  for (const heading of writtenHeadings) {
    const entries = buckets.get(heading) || [];
    if (entries.length > 0) quickStart.push(entries[0]);
  }

  return {
    filename,
    url: buildSiteFileUrl(siteUrl, baseUrl, filename),
    count: usedPermalinks.size,
    bytes: Buffer.byteLength(content, 'utf8'),
    guardrailSources: pageGuardrails.length,
    quickStart,
    permalinks: usedPermalinks,
  };
}

function generateLlmsIndexes({ siteConfig, outDir, loadedVersion, emittedByPermalink }) {
  if (
    !loadedVersion ||
    !Array.isArray(loadedVersion.docs) ||
    !emittedByPermalink ||
    emittedByPermalink.size === 0
  ) {
    return null;
  }

  fs.mkdirSync(outDir, { recursive: true });

  const siteUrl = siteConfig.url || 'https://wiki.seeedstudio.com';
  const baseUrl = siteConfig.baseUrl || '/';
  const docsById = new Map();
  for (const doc of loadedVersion.docs) {
    docsById.set(doc.id, doc);
  }

  const productSidebar = (loadedVersion.sidebars && loadedVersion.sidebars.ProductSidebar) || [];
  const sidebarOrder = collectSidebarOrder(productSidebar, []);
  const sidebarOrderMap = new Map();
  sidebarOrder.forEach((id, idx) => {
    if (!sidebarOrderMap.has(id)) {
      sidebarOrderMap.set(id, idx);
    }
  });

  const ctx = {
    siteUrl,
    baseUrl,
    outDir,
    productSidebar,
    docsById,
    emittedByPermalink,
    loadedVersion,
    sidebarOrderMap,
  };

  const xiao = generateXiaoIndex(ctx);
  const grove = generateGroveIndex(ctx);
  const displays = generateDisplaysIndex(ctx);
  const mcuSensors = generateMcuSensorsIndex(ctx);
  const jetson = generateJetsonIndex(ctx);

  const subIndexes = [
    xiao && {
      ...xiao,
      title: 'Seeed Studio XIAO Documentation Index',
      desc: `${xiao.count} English docs covering XIAO boards, pin multiplexing, expansion boards, gadgets, and FAQs.`,
      quickHeading: 'XIAO Series',
    },
    grove && {
      ...grove,
      title: 'Seeed Studio Grove Ecosystem Documentation Index',
      desc: `${grove.count} English docs covering Grove sensors, network modules, and actuators/accessories.`,
      quickHeading: 'Grove Ecosystem',
    },
    displays && {
      ...displays,
      title: 'Seeed Studio Displays & HMI Terminals Documentation Index',
      desc: `${displays.count} English docs covering reTerminal E/D Series, SenseCAP Indicator, ePaper driver boards/kits, and LCD displays.`,
      quickHeading: 'Displays, reTerminal E/D & SenseCAP Indicator',
    },
    mcuSensors && {
      ...mcuSensors,
      title: 'Seeed Studio Wio Terminal, Seeeduino & Smart Sensors Index',
      desc: `${mcuSensors.count} English docs covering Wio Terminal, Seeeduino boards, mmWave radar sensors, and IoT Button for ESPHome.`,
      quickHeading: 'Wio Terminal, Seeeduino, mmWave Radar & IoT Button',
    },
    jetson && {
      ...jetson,
      title: 'Seeed Studio NVIDIA Jetson Documentation Index',
      desc: `${jetson.count} English docs covering reComputer and reServer J series, carrier boards, other Jetson devices, the JetPack 7.2 stack, and robotics courses.`,
      quickHeading: 'NVIDIA Jetson',
    },
  ].filter(Boolean);

  if (subIndexes.length === 0) return null;

  const allPermalinks = new Set();
  for (const idx of subIndexes) {
    for (const p of idx.permalinks) allPermalinks.add(p);
  }

  const rootLines = [
    '# Seeed Studio Wiki',
    '',
    '> Official technical documentation for Seeed Studio hardware. Indexed English product-line pages expose clean static Markdown (.md) mirrors alongside their HTML pages.',
    '',
    'To fetch clean Markdown for any indexed page, replace the trailing slash with `.md` (for example, `/xiao_esp32c5_getting_started/` -> `/xiao_esp32c5_getting_started.md`).',
    '',
    '## Hardware Guardrails',
    '',
    '- XIAO Series: all general-purpose I/O pins are 3.3 V logic; confirm FQBN with `arduino-cli board listall XIAO` and check ADC/strapping/battery-sense enable pins on the board Pin Multiplexing `.md` page.',
    '- Grove Ecosystem: verify 3.3 V vs 5 V operating voltage, hardware revision / sensor IC (e.g., Color Sensor V2.0 `TCS3472`), and I2C address before wiring or installing libraries.',
    '- reTerminal E Series (`E1001`-`E1004`): enable OPI PSRAM on `ESP32-S3`, use `Seeed_GxEPD2` or `Seeed_GFX` (`driver.h` IDs `520`-`523`) instead of upstream `GxEPD2`, use `Serial1` (`RX=GPIO44`, `TX=GPIO43`, `115200`) for CH340 UART; Spectra 6 color panels (`E1002`, `E1004`) do not support partial refresh.',
    '- reTerminal D1001 (`ESP32-P4` + `ESP32-C6`): wireless runs through `ESP32-C6` over SDIO; run `idf.py set-target esp32p4 && idf.py build` inside an example subdirectory, not the repository root.',
    '- SenseCAP Indicator (`ESP32-S3` + `RP2040`): `ESP32-S3` handles the 4-inch `480x480` RGB touch display, Wi-Fi/BLE, and `SX1262` LoRa; `RP2040` handles `SCD41` CO2, `SGP40` tVOC, passive buzzer (`GPIO19`), microSD, and Grove `I2C`/`ADC` ports over the internal UART bridge.',
    '- Wio Terminal / Seeeduino / mmWave / IoT Button: Wio Terminal GPIOs are 3.3 V and require updated `RTL8720DN` firmware for Wi-Fi/BLE; check Seeeduino `3.3 V`/`5 V` switch positions; match `24 GHz`/`60 GHz` mmWave UART protocols and ESP32-C6 IoT Button firmware mode (Wi-Fi ESPHome vs Zigbee).',
    '',
    '## Product Line Indexes',
    '',
  ];

  for (const idx of subIndexes) {
    rootLines.push(`- [${idx.title}](${idx.url}): ${idx.desc}`);
  }

  rootLines.push('', '## Quick Start (.md)');
  for (const idx of subIndexes) {
    if (idx.quickStart.length === 0) continue;
    rootLines.push('', `### ${idx.quickHeading}`, '');
    for (const entry of idx.quickStart) {
      rootLines.push(entry.line);
    }
  }

  const rootContent = `${rootLines.join('\n')}\n`;
  fs.writeFileSync(path.join(outDir, 'llms.txt'), rootContent, 'utf8');

  return {
    totalCount: allPermalinks.size,
    rootBytes: Buffer.byteLength(rootContent, 'utf8'),
    xiaoCount: xiao ? xiao.count : 0,
    xiaoBytes: xiao ? xiao.bytes : 0,
    groveCount: grove ? grove.count : 0,
    groveBytes: grove ? grove.bytes : 0,
    displaysCount: displays ? displays.count : 0,
    displaysBytes: displays ? displays.bytes : 0,
    mcuSensorsCount: mcuSensors ? mcuSensors.count : 0,
    mcuSensorsBytes: mcuSensors ? mcuSensors.bytes : 0,
    jetsonCount: jetson ? jetson.count : 0,
    jetsonBytes: jetson ? jetson.bytes : 0,
    guardrailSources:
      (xiao ? xiao.guardrailSources : 0) +
      (grove ? grove.guardrailSources : 0) +
      (displays ? displays.guardrailSources : 0) +
      (mcuSensors ? mcuSensors.guardrailSources : 0) +
      (jetson ? jetson.guardrailSources : 0),
  };
}

module.exports = {
  buildSiteFileUrl,
  normalizePermalink,
  resolveDocSummary,
  extractGuardrailsFromMd,
  formatEntryTitle,
  generateLlmsIndexes,
  generateJetsonIndex,
};
