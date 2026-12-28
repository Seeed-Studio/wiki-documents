import React from 'react';
import {evidenceMarker, nodeText, safeLinkProps} from '../../api/linkify.mjs';

export function ChatLink({href, children, className, citeTitle}) {
  const link = safeLinkProps(href);
  if (!link) {
    return <span>{children}</span>;
  }
  const marker = evidenceMarker(nodeText(children));
  if (!marker) {
    return <a {...link}>{children}</a>;
  }
  const hint = citeTitle || `${marker.id} ${link.href}`;
  return (
    <a {...link} className={className} title={hint} aria-label={hint}>
      {marker.number}
    </a>
  );
}
