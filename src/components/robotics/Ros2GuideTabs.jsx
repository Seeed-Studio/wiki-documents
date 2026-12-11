import React, { useEffect, useReducer } from 'react';
import { useLocation } from '@docusaurus/router';
import Tabs from '@theme/Tabs';

// Keep incoming section links and the document TOC usable inside launch tabs.
export default function Ros2GuideTabs({ anchors, defaultValue, children }) {
  const { hash, key } = useLocation();
  const [revision, revisitAnchor] = useReducer((value) => value + 1, 0);
  const anchor = decodeURIComponent(hash.slice(1));
  const match = Object.entries(anchors).find(([, ids]) => ids.includes(anchor));
  const selected = match?.[0];

  useEffect(() => {
    if (!selected) return undefined;
    // A reader can switch away, then follow the same fragment again. That
    // does not change router location, so reopen its tab on the link click.
    const onClick = (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!link || (link.target && link.target !== '_self')) return;
      const target = new URL(link.href);
      if (target.origin === window.location.origin &&
          target.pathname === window.location.pathname &&
          target.search === window.location.search && target.hash === hash) {
        revisitAnchor();
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [hash, selected]);

  useEffect(() => {
    if (selected) {
      document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
    }
  }, [anchor, selected, key, revision]);

  return (
    <Tabs key={`${selected || defaultValue}:${key || 'initial'}:${revision}`} defaultValue={selected || defaultValue}>
      {children}
    </Tabs>
  );
}
