import {isEvidenceId} from '../../api/linkify.mjs';

const SKIPPED = new Set(['code', 'inlineCode', 'link', 'linkReference', 'definition', 'image', 'imageReference']);

export function knowledgeBaseIds(content) {
  if (!Array.isArray(content)) {
    return [];
  }
  const ids = [];
  for (const part of content) {
    if (!part || part.type !== 'data' || part.name !== 'wiki-agent-sources' || !part.data) {
      continue;
    }
    const sources = part.data.sources;
    if (!Array.isArray(sources)) {
      continue;
    }
    for (const source of sources) {
      if (!source || source.kind !== 'knowledge-base' || source.url !== null || !isEvidenceId(source.id) || ids.includes(source.id)) {
        continue;
      }
      ids.push(source.id);
    }
  }
  return ids;
}

export function knowledgeCitePlugin(ids, className, title) {
  const allowed = new Set();
  for (const id of ids || []) {
    if (isEvidenceId(id)) {
      allowed.add(id);
    }
  }
  const hint = typeof title === 'string' ? title.trim() : '';
  return function plugin() {
    return function transform(tree) {
      if (allowed.size === 0) {
        return;
      }
      rewriteChildren(tree, allowed, className, hint);
    };
  };
}

function rewriteChildren(node, allowed, className, title) {
  if (!node || typeof node !== 'object' || SKIPPED.has(node.type) || !Array.isArray(node.children)) {
    return;
  }
  for (let index = 0; index < node.children.length; index += 1) {
    const child = node.children[index];
    if (!child || typeof child !== 'object') {
      continue;
    }
    if (child.type === 'text' && typeof child.value === 'string') {
      const parts = splitKnowledgeMarkers(child.value, allowed, className, title);
      if (!parts) {
        continue;
      }
      node.children.splice(index, 1, ...parts);
      index += parts.length - 1;
      continue;
    }
    rewriteChildren(child, allowed, className, title);
  }
}

function splitKnowledgeMarkers(value, allowed, className, title) {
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
    if (!allowed.has(label) || value[close + 1] === '(') {
      index += 1;
      continue;
    }
    found = true;
    if (index > cursor) {
      parts.push({type: 'text', value: value.slice(cursor, index)});
    }
    const properties = {
      className: [className || 'evidencePlain'],
    };
    if (title) {
      properties.title = title;
    }
    parts.push({
      type: 'wikiKnowledgeCite',
      data: {
        hName: 'span',
        hProperties: properties,
      },
      children: [{type: 'text', value: label.slice(1)}],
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
