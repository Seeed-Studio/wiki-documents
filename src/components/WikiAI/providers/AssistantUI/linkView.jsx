import React from 'react';
import {safeLinkProps} from '../../api/linkify.mjs';

export function ChatLink({href, children, className}) {
  const link = safeLinkProps(href);
  if (!link) {
    return <span>{children}</span>;
  }
  return (
    <a {...link} className={className}>
      {children}
    </a>
  );
}
