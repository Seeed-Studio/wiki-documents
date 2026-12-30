import {evidenceMarker} from '../../api/linkify.mjs';
import {
  citationIndex,
  confirmedKnowledgeCitation,
  confirmedPublicCitation,
  groupBlockCitations,
} from '../../api/citationIndex.mjs';

const SKIPPED = new Set(['code', 'inlineCode', 'linkReference', 'definition', 'image', 'imageReference', 'html']);
const BLOCKS = new Set(['paragraph', 'heading', 'tableCell']);
const PHRASING_PARENTS = new Set(['paragraph', 'heading', 'tableCell', 'emphasis', 'strong', 'delete', 'link']);
const SEPARATOR_TEXT = /^[\s,;:，；、]*$/;
const TRAIL_PUNCTUATION = /^[。．.，,；;：:！!？?、）】」]/;

function nodeLabel(node) {
  if (!node || !Array.isArray(node.children)) {
    return '';
  }
  return node.children
    .map((child) => (child && child.type === 'text' && typeof child.value === 'string' ? child.value : ''))
    .join('');
}

function isConfirmedLink(node, byId) {
  if (!node || node.type !== 'link') {
    return null;
  }
  const marker = evidenceMarker(nodeLabel(node));
  if (!marker) {
    return null;
  }
  const source = confirmedPublicCitation(marker.id, node.url, byId);
  return source ? {kind: 'public', source} : null;
}

function isKnowledgeNode(node) {
  return Boolean(node && node.type === 'wikiKnowledgeCite' && node.data && node.data.citation);
}

function splitKnowledgeText(value, byId) {
  if (typeof value !== 'string' || value.indexOf('[') === -1) {
    return null;
  }
  const parts = [];
  let cursor = 0;
  let index = 0;
  let found = false;
  while (index < value.length) {
    if (value[index] !== '[') {
      index += 1;
      continue;
    }
    const close = value.indexOf(']', index + 1);
    if (close === -1) {
      break;
    }
    const label = value.slice(index + 1, close);
    if (!confirmedKnowledgeCitation(label, byId) || value[close + 1] === '(') {
      index += 1;
      continue;
    }
    found = true;
    if (index > cursor) {
      parts.push({type: 'text', value: value.slice(cursor, index)});
    }
    parts.push({
      type: 'wikiKnowledgeCite',
      data: {citation: {kind: 'knowledge-base', source: confirmedKnowledgeCitation(label, byId)}},
      children: [{type: 'text', value: label}],
    });
    index = close + 1;
    cursor = index;
  }
  if (!found) {
    return null;
  }
  if (cursor < value.length) {
    parts.push({type: 'text', value: value.slice(cursor)});
  }
  return parts;
}

function expandKnowledge(children, byId) {
  if (!Array.isArray(children)) {
    return [];
  }
  const next = [];
  for (const child of children) {
    if (!child || typeof child !== 'object') {
      continue;
    }
    if (SKIPPED.has(child.type)) {
      next.push(child);
      continue;
    }
    if (child.type === 'text') {
      const parts = splitKnowledgeText(child.value, byId);
      if (parts) {
        next.push(...parts);
        continue;
      }
    }
    if (Array.isArray(child.children) && child.type !== 'link') {
      child.children = expandKnowledge(child.children, byId);
    }
    next.push(child);
  }
  return next;
}

function extractCitations(children, byId, collected) {
  const next = [];
  for (const child of children) {
    if (!child || typeof child !== 'object') {
      continue;
    }
    if (SKIPPED.has(child.type)) {
      next.push(child);
      continue;
    }
    const linked = isConfirmedLink(child, byId);
    if (linked) {
      collected.push(linked);
      next.push({type: 'wikiCiteRemoved'});
      continue;
    }
    if (isKnowledgeNode(child)) {
      collected.push(child.data.citation);
      next.push({type: 'wikiCiteRemoved'});
      continue;
    }
    if (child.type === 'link') {
      next.push(child);
      continue;
    }
    if (Array.isArray(child.children) && PHRASING_PARENTS.has(child.type)) {
      child.children = extractCitations(child.children, byId, collected);
    }
    next.push(child);
  }
  return next;
}

function isRemoved(node) {
  return Boolean(node && node.type === 'wikiCiteRemoved');
}

function isEmptyPhrasing(node) {
  if (!node || !Array.isArray(node.children)) {
    return false;
  }
  if (node.type !== 'emphasis' && node.type !== 'strong' && node.type !== 'delete') {
    return false;
  }
  return node.children.every((child) => !child || (child.type === 'text' && !String(child.value || '').trim()));
}

function joinAroundRemoval(before, after) {
  let left = typeof before === 'string' ? before : '';
  let right = typeof after === 'string' ? after : '';
  if (/^[ \t]*$/.test(left)) {
    return right.replace(/^[ \t]+/, '');
  }
  if (/[ \t]+$/.test(left)) {
    if (right === '' || TRAIL_PUNCTUATION.test(right)) {
      left = left.replace(/[ \t]+$/, '');
    } else if (/^[ \t]+/.test(right)) {
      left = left.replace(/[ \t]+$/, '');
      right = right.replace(/^[ \t]+/, ' ');
    }
  } else if (TRAIL_PUNCTUATION.test(right)) {
    left = left.replace(/[ \t]+$/, '');
  }
  return left + right;
}

function stitchChildren(children) {
  const items = [];
  for (const child of children) {
    if (!child) {
      continue;
    }
    if (isEmptyPhrasing(child)) {
      continue;
    }
    items.push(child);
  }
  const stitched = [];
  let index = 0;
  while (index < items.length) {
    const current = items[index];
    if (!isRemoved(current)) {
      stitched.push(current);
      index += 1;
      continue;
    }
    while (index < items.length && (isRemoved(items[index]) || (items[index].type === 'text' && SEPARATOR_TEXT.test(items[index].value || '') && looksLikeCitationGap(items, index)))) {
      index += 1;
    }
    const previous = stitched[stitched.length - 1];
    const following = items[index];
    if (previous && previous.type === 'text' && following && following.type === 'text') {
      previous.value = joinAroundRemoval(previous.value, following.value);
      index += 1;
      continue;
    }
    if (previous && previous.type === 'text' && (!following || following.type !== 'text')) {
      previous.value = joinAroundRemoval(previous.value, following && following.type === 'text' ? following.value : '');
      if (!previous.value) {
        stitched.pop();
      }
    }
    if (following && following.type === 'text' && (!previous || previous.type !== 'text')) {
      following.value = joinAroundRemoval('', following.value);
    }
  }
  return mergeText(stitched.filter((child) => child && !(child.type === 'text' && child.value === '')));
}

function looksLikeCitationGap(items, index) {
  if (!items[index] || items[index].type !== 'text' || !SEPARATOR_TEXT.test(items[index].value || '')) {
    return false;
  }
  let before = index - 1;
  while (before >= 0 && items[before] && items[before].type === 'text' && SEPARATOR_TEXT.test(items[before].value || '')) {
    before -= 1;
  }
  let after = index + 1;
  while (after < items.length && items[after] && items[after].type === 'text' && SEPARATOR_TEXT.test(items[after].value || '')) {
    after += 1;
  }
  const leftRemoved = before >= 0 && isRemoved(items[before]);
  const rightRemoved = after < items.length && isRemoved(items[after]);
  return leftRemoved && (rightRemoved || after >= items.length);
}

function mergeText(children) {
  const merged = [];
  for (const child of children) {
    const previous = merged[merged.length - 1];
    if (previous && previous.type === 'text' && child.type === 'text') {
      previous.value += child.value;
      continue;
    }
    merged.push(child);
  }
  return merged;
}

function hasDirectPhrasing(node) {
  return Array.isArray(node.children) && node.children.some((child) => child && !isBlockChild(child));
}

function isBlockChild(node) {
  return Boolean(
    node &&
      (node.type === 'paragraph' ||
        node.type === 'heading' ||
        node.type === 'list' ||
        node.type === 'blockquote' ||
        node.type === 'table' ||
        node.type === 'code' ||
        node.type === 'html' ||
        node.type === 'thematicBreak'),
  );
}

function appendPills(node, pills, blocks, nextId) {
  if (!pills.length) {
    return;
  }
  const id = String(nextId.value);
  nextId.value += 1;
  blocks.set(id, pills);
  node.children.push({
    type: 'wikiCitePills',
    data: {
      hName: 'cite-pills',
      hProperties: {
        dataCiteBlock: id,
      },
    },
    children: [],
  });
}

function rewriteInlineBlock(node, byId, blocks, nextId) {
  if (!node || !Array.isArray(node.children) || byId.size === 0) {
    return;
  }
  node.children = expandKnowledge(node.children, byId);
  const collected = [];
  node.children = extractCitations(node.children, byId, collected);
  node.children = stitchChildren(node.children);
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      if (child && Array.isArray(child.children) && PHRASING_PARENTS.has(child.type) && child.type !== 'link') {
        child.children = stitchChildren(child.children);
      }
    }
  }
  appendPills(node, groupBlockCitations(collected), blocks, nextId);
}

function rewriteListItem(node, byId, blocks, nextId) {
  if (!node || !Array.isArray(node.children)) {
    return;
  }
  if (hasDirectPhrasing(node)) {
    const phrasing = [];
    const nested = [];
    for (const child of node.children) {
      if (isBlockChild(child)) {
        nested.push(child);
      } else {
        phrasing.push(child);
      }
    }
    const holder = {type: 'paragraph', children: phrasing};
    rewriteInlineBlock(holder, byId, blocks, nextId);
    node.children = holder.children.concat(nested);
  }
  for (const child of node.children) {
    if (isBlockChild(child)) {
      walkBlocks(child, byId, blocks, nextId);
    }
  }
}

function walkBlocks(node, byId, blocks, nextId) {
  if (!node || typeof node !== 'object' || SKIPPED.has(node.type) || !Array.isArray(node.children)) {
    return;
  }
  if (BLOCKS.has(node.type)) {
    rewriteInlineBlock(node, byId, blocks, nextId);
    return;
  }
  if (node.type === 'listItem') {
    rewriteListItem(node, byId, blocks, nextId);
    return;
  }
  for (const child of node.children) {
    walkBlocks(child, byId, blocks, nextId);
  }
}

export function createCitationRuntime(sources) {
  const byId = citationIndex(sources);
  const blocks = new Map();
  const nextId = {value: 1};
  function plugin() {
    return function transform(tree) {
      blocks.clear();
      nextId.value = 1;
      if (byId.size === 0) {
        return;
      }
      walkBlocks(tree, byId, blocks, nextId);
    };
  }
  return {plugin, blocks, byId};
}

export function citationPillsPlugin(sources) {
  return createCitationRuntime(sources).plugin;
}
