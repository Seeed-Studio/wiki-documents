import {isEvidenceId} from '../../api/linkify.mjs';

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
