'use strict';

const crypto = require('crypto');

function isEscaped(text, index) {
  let slashes = 0;
  for (let i = index - 1; i >= 0 && text[i] === '\\'; i--) slashes++;
  return slashes % 2 === 1;
}

function isPriceShaped(value) {
  const match = String(value).trim().match(/^(\d[\d,]*(?:\.\d+)?)\s*\/\s*(\S+)$/);
  if (!match || /[\\^_=]/.test(value)) return false;
  const integer = /^\d[\d,]*$/;
  // 0/0、1/2、3/4 这类两侧都是整数的分式不是价格。
  // 4.99/month、4.99/月 的右侧含单位，仍然是价格。
  if (integer.test(match[1]) && integer.test(match[2])) return false;
  return true;
}

function proseWordCount(raw) {
  const without = String(raw)
    .replace(/\\(?:begin|end)\{[^{}]*\}/g, ' ')
    .replace(/\\(?:text|mathrm|textrm|mbox|operatorname|textit|textbf)\{([^{}]*)\}/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ');
  return (without.match(/\b[A-Za-z]{4,}\b/g) || []).length;
}

/**
 * 判断成对美元符号内部是不是应冻结的公式。
 * 价格、Shell 变量名和普通英文单词会返回 false。
 */
function isMathInterior(raw) {
  const spaced = String(raw).replace(/[ \t]+/g, ' ').trim();
  if (!spaced || /\n[ \t]*\n/.test(raw)) return false;
  if (isPriceShaped(spaced)) return false;
  if (/^[A-Z][A-Z0-9_]{2,}$/.test(spaced)) return false;
  if (/<\/?(?:br|div|span|p|a|img|table|tr|td|th|sup|sub|html|body)\b/i.test(spaced)) return false;
  if (proseWordCount(raw) >= 8) return false;
  if (/[\\^_=<>]/.test(spaced)) return true;
  if (/^[A-Za-z]$/.test(spaced) || /^[A-Z]{2}$/.test(spaced)) return true;
  if (/^-?\d+(?:\.\d+)?$/.test(spaced)) return true;
  if (/^\d+['′]$/.test(spaced)) return true;
  if (!/^[0-9A-Za-z+\-*/()[\].,\s×·−'<>]+$/.test(spaced)) return false;
  if (/[A-Za-z]{4,}/.test(spaced)) return false;
  if (/[+\-*/()[\]×·−<>]/.test(spaced) || /\d[A-Za-z]|[A-Za-z]\d/.test(spaced)) return true;
  if (/^\d+(?:\s*,\s*\d+)+$/.test(spaced)) return true;
  if (/^[A-Za-z](?:\s*,\s*[A-Za-z])+$/.test(spaced)) return true;
  if (/^\([A-Za-z](?:\s*,\s*[A-Za-z])*\)$/.test(spaced)) return true;
  return false;
}

function splitFences(content, startsInsideCodeBlock = false) {
  const lines = content.split('\n');
  const parts = [];
  let current = [];
  let inFence = Boolean(startsInsideCodeBlock);
  let fenceChar = startsInsideCodeBlock ? '`' : '';

  function flush() {
    if (!current.length) return;
    parts.push({ code: inFence, text: current.join('\n') });
    current = [];
  }

  for (const line of lines) {
    const trimmed = line.trim();
    const mark = trimmed.startsWith('```') ? '`' : trimmed.startsWith('~~~') ? '~' : '';
    if (!inFence && mark) {
      flush();
      inFence = true;
      fenceChar = mark;
      current.push(line);
      continue;
    }
    if (inFence && mark === fenceChar) {
      current.push(line);
      const saved = current;
      current = [];
      parts.push({ code: true, text: saved.join('\n') });
      inFence = false;
      fenceChar = '';
      continue;
    }
    current.push(line);
  }
  if (current.length) parts.push({ code: inFence, text: current.join('\n') });
  return parts;
}

function inlineCodeRanges(text) {
  const ranges = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] !== '`') {
      i++;
      continue;
    }
    const start = i;
    let ticks = 0;
    while (i < text.length && text[i] === '`') {
      ticks++;
      i++;
    }
    const marker = '`'.repeat(ticks);
    const close = text.indexOf(marker, i);
    if (close < 0) break;
    ranges.push({ start, end: close + ticks });
    i = close + ticks;
  }
  return ranges;
}

function inRanges(index, ranges) {
  return ranges.some((range) => index >= range.start && index < range.end);
}

function findSpans(text) {
  const ranges = inlineCodeRanges(text);
  const spans = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] !== '$' || isEscaped(text, i) || inRanges(i, ranges)) {
      i++;
      continue;
    }
    let open = 0;
    while (
      i + open < text.length &&
      text[i + open] === '$' &&
      !isEscaped(text, i + open) &&
      !inRanges(i + open, ranges)
    ) {
      open++;
    }
    if (open === 0 || open >= 3) {
      i += Math.max(open, 1);
      continue;
    }
    const interiorStart = i + open;
    let j = interiorStart;
    let close = -1;
    while (j < text.length) {
      if (text[j] === '\n' && /^\n[ \t]*\n/.test(text.slice(j))) break;
      if (text[j] === '\\' && text[j + 1] === '$') {
        j += 2;
        continue;
      }
      if (text[j] === '$' && !isEscaped(text, j) && !inRanges(j, ranges)) {
        let size = 0;
        while (
          j + size < text.length &&
          text[j + size] === '$' &&
          !isEscaped(text, j + size) &&
          !inRanges(j + size, ranges)
        ) {
          size++;
        }
        if (size === open) {
          close = j;
          break;
        }
        j += size;
        continue;
      }
      j++;
    }
    if (close < 0) {
      i += 1;
      continue;
    }
    const interior = text.slice(interiorStart, close);
    if (/\n[ \t]*\n/.test(interior) || !isMathInterior(interior)) {
      i += 1;
      continue;
    }
    spans.push({ start: i, end: close + open });
    i = close + open;
  }
  return spans;
}

function chooseNonce(content) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const hex = crypto.randomBytes(4).toString('hex');
    const nonce = `__WIKI_MATH_${hex}_`;
    if (!content.includes(nonce)) return nonce;
  }
  throw new Error('无法生成与原文不冲突的公式占位符');
}

function maskMath(content, options = {}) {
  const source = String(content);
  const startsInsideCodeBlock = Boolean(options.startsInsideCodeBlock);
  const nonce = chooseNonce(source);
  const entries = [];
  let serial = 0;
  const pieces = [];

  for (const part of splitFences(source, startsInsideCodeBlock)) {
    if (part.code) {
      pieces.push(part.text);
      continue;
    }
    const spans = findSpans(part.text);
    let cursor = 0;
    let segment = '';
    for (const span of spans) {
      segment += part.text.slice(cursor, span.start);
      const raw = part.text.slice(span.start, span.end);
      const lines = raw.split('\n');
      const parts = lines.map((line) => ({ id: `${nonce}${serial++}__`, raw: line }));
      entries.push({ raw, parts });
      segment += parts.map((item) => item.id).join('\n');
      cursor = span.end;
    }
    segment += part.text.slice(cursor);
    pieces.push(segment);
  }

  return { text: pieces.join('\n'), entries, nonce };
}

function flattenParts(entries) {
  return entries.flatMap((entry) => entry.parts);
}

function countOf(text, token) {
  let count = 0;
  let from = 0;
  while (from <= text.length) {
    const at = text.indexOf(token, from);
    if (at < 0) break;
    count++;
    from = at + token.length;
  }
  return count;
}

function nonceFrom(entries) {
  const parts = flattenParts(entries);
  if (!parts.length) return '';
  return parts[0].id.replace(/\d+__$/, '');
}

function tokenPattern(nonce) {
  return new RegExp(`${nonce.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\d+__`, 'g');
}

function verifyTokens(text, entries) {
  const issues = [];
  const parts = flattenParts(entries || []);
  const known = new Set(parts.map((part) => part.id));
  for (const part of parts) {
    const count = countOf(text, part.id);
    if (count !== 1) {
      issues.push({
        code: count === 0 ? 'missing' : 'duplicated',
        message: `公式占位符 ${part.id} 出现 ${count} 次`,
      });
    }
  }
  const nonce = nonceFrom(entries || []);
  if (nonce) {
    const found = String(text).match(tokenPattern(nonce)) || [];
    for (const token of new Set(found)) {
      if (!known.has(token)) {
        issues.push({ code: 'unknown', message: `出现未知公式占位符 ${token}` });
      }
    }
  }
  return issues;
}

function restoreMath(text, entries) {
  let out = String(text);
  const parts = flattenParts(entries || []).sort((a, b) => b.id.length - a.id.length);
  for (const part of parts) out = out.split(part.id).join(part.raw);
  return out;
}

function findMathRaws(content, options = {}) {
  const raws = [];
  for (const part of splitFences(String(content), Boolean(options.startsInsideCodeBlock))) {
    if (part.code) continue;
    for (const span of findSpans(part.text)) raws.push(part.text.slice(span.start, span.end));
  }
  return raws;
}

function verifyRestored(restored, entries, options = {}) {
  const issues = [];
  const text = String(restored);
  const nonce = nonceFrom(entries || []);
  if (nonce && tokenPattern(nonce).test(text)) {
    issues.push({ code: 'leftover', message: '存在未恢复的公式占位符' });
  }
  const found = findMathRaws(text, options);
  const expected = (entries || []).map((entry) => entry.raw);
  if (found.length !== expected.length || found.some((raw, index) => raw !== expected[index])) {
    issues.push({
      code: 'mismatch',
      message: `公式恢复结果不一致: 期望 ${expected.length} 个，实际识别 ${found.length} 个`,
    });
  }
  return issues;
}

function resolveMathAttempt(issues, attempt, maxRetries) {
  if (!issues || issues.length === 0) return 'ok';
  if (attempt < maxRetries) return 'retry';
  return 'abort';
}

function glueAfterLines(content) {
  const glue = new Set();
  let offset = 0;
  const source = String(content);
  for (const part of splitFences(source)) {
    if (!part.code) {
      for (const span of findSpans(part.text)) {
        const startLine = source.slice(0, offset + span.start).split('\n').length - 1;
        const endLine = source.slice(0, offset + Math.max(span.start, span.end - 1)).split('\n').length - 1;
        for (let line = startLine; line < endLine; line++) glue.add(line);
      }
    }
    offset += part.text.length;
    if (offset < source.length && source[offset] === '\n') offset++;
  }
  return glue;
}

module.exports = {
  isMathInterior,
  maskMath,
  restoreMath,
  verifyTokens,
  verifyRestored,
  resolveMathAttempt,
  glueAfterLines,
  findMathRaws,
};
