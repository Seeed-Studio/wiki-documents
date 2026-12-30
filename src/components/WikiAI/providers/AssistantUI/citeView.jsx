import React, {createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {safeLinkProps} from '../../api/linkify.mjs';
import {chapterDisplayName} from '../../api/citationIndex.mjs';
import {useWikiT} from '../../uiContext.jsx';
import styles from '../../styles.module.css';

export const CiteBlocksContext = createContext(null);

let activePreview = null;

function closeActivePreview(restoreFocus) {
  if (activePreview) {
    activePreview(restoreFocus);
  }
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function placePopover(trigger, popover) {
  if (!trigger || !popover || typeof window === 'undefined') {
    return {top: 12, left: 12};
  }
  const rect = trigger.getBoundingClientRect();
  const width = popover.offsetWidth || 280;
  const height = popover.offsetHeight || 160;
  const gap = 8;
  const margin = 12;
  const below = rect.bottom + gap;
  const above = rect.top - height - gap;
  const spaceBelow = window.innerHeight - rect.bottom;
  const top = spaceBelow >= height + gap + margin || above < margin ? below : above;
  const left = rect.left + rect.width / 2 - width / 2;
  return {
    top: clamp(top, margin, Math.max(margin, window.innerHeight - height - margin)),
    left: clamp(left, margin, Math.max(margin, window.innerWidth - width - margin)),
  };
}

function panelHidden(node) {
  const panel = node && typeof node.closest === 'function' ? node.closest('[role="dialog"]') : null;
  if (!panel) {
    return false;
  }
  if (panel.getAttribute('aria-hidden') === 'true') {
    return true;
  }
  return panel.hasAttribute('inert');
}

function documentLinks(document, t) {
  const links = Array.isArray(document.links) ? document.links : [];
  if (links.length === 0) {
    return [];
  }
  const hashed = links.filter((link) => link.hash);
  if (hashed.length === 0) {
    return links.slice(0, 1).map((link) => ({
      url: link.url,
      label: t('cite.openSource'),
    }));
  }
  return links.map((link, index) => ({
    url: link.url,
    label: link.hash
      ? chapterDisplayName(link.url, index + 1, (n) => t('sources.section', {n: n}))
      : t('cite.openSource'),
  }));
}

function PreviewDocuments({pill}) {
  const t = useWikiT();
  const documents = Array.isArray(pill.documents) ? pill.documents : [];
  return documents.map((document) => {
    const links = documentLinks(document, t);
    return (
      <section key={document.pageUrl} className={styles.citePreviewDoc}>
        <strong className={styles.citePreviewTitle}>{document.title}</strong>
        {document.host ? <small className={styles.citePreviewHost}>{document.host}</small> : null}
        {links.map((link) => {
          const safe = safeLinkProps(link.url);
          if (!safe) {
            return null;
          }
          return (
            <a
              key={link.url}
              className={styles.citePreviewLink}
              href={safe.href}
              target={safe.target}
              rel={safe.rel}>
              {link.label} ↗
            </a>
          );
        })}
      </section>
    );
  });
}

function CitePreview({pill, trigger, onClose}) {
  const t = useWikiT();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [coords, setCoords] = useState({top: 12, left: 12});
  const labelId = useId();

  useLayoutEffect(() => {
    setCoords(placePopover(trigger, dialogRef.current));
  }, [pill, trigger]);

  useEffect(() => {
    closeRef.current?.focus?.({preventScroll: true});
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose(true);
      }
    };
    const onPointer = (event) => {
      if (dialogRef.current && dialogRef.current.contains(event.target)) {
        return;
      }
      if (trigger && trigger.contains(event.target)) {
        return;
      }
      onClose(false);
    };
    const onScroll = (event) => {
      if (dialogRef.current && event.target && dialogRef.current.contains(event.target)) {
        return;
      }
      onClose(false);
    };
    const onResize = () => onClose(false);
    const viewport = trigger && typeof trigger.closest === 'function' ? trigger.closest('[data-wiki-ai-viewport]') : null;
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);
    viewport?.addEventListener('scroll', onScroll, {passive: true});
    const observer =
      typeof MutationObserver === 'function' && trigger
        ? new MutationObserver(() => {
            if (!trigger.isConnected || panelHidden(trigger)) {
              onClose(false);
            }
          })
        : null;
    const panel = trigger && typeof trigger.closest === 'function' ? trigger.closest('[role="dialog"]') : null;
    if (observer && panel) {
      observer.observe(panel, {attributes: true, attributeFilter: ['aria-hidden', 'inert', 'class']});
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
      viewport?.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, [onClose, trigger]);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      ref={dialogRef}
      className={styles.citePreview}
      role="dialog"
      aria-modal="false"
      aria-labelledby={labelId}
      aria-label={t('cite.previewLabel')}
      style={{top: `${coords.top}px`, left: `${coords.left}px`}}>
      <button
        ref={closeRef}
        type="button"
        className={styles.citePreviewClose}
        aria-label={t('cite.closePreview')}
        onClick={() => onClose(true)}>
        ×
      </button>
      <div id={labelId} className={styles.citePreviewBody}>
        <PreviewDocuments pill={pill} />
      </div>
    </div>,
    document.body,
  );
}

function SitePill({pill}) {
  const t = useWikiT();
  const buttonRef = useRef(null);
  const closeRef = useRef(() => {});
  const [open, setOpen] = useState(false);

  closeRef.current = (restoreFocus) => {
    setOpen(false);
    if (activePreview === closeRef.current) {
      activePreview = null;
    }
    if (restoreFocus) {
      buttonRef.current?.focus?.({preventScroll: true});
    }
  };

  useEffect(
    () => () => {
      if (activePreview === closeRef.current) {
        activePreview = null;
      }
    },
    [],
  );

  const toggle = () => {
    if (open) {
      closeRef.current(true);
      return;
    }
    closeActivePreview(false);
    activePreview = closeRef.current;
    setOpen(true);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={styles.citePill}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t('cite.pillLabel', {label: pill.label})}
        onClick={toggle}>
        {pill.label}
      </button>
      {open ? <CitePreview pill={pill} trigger={buttonRef.current} onClose={(restore) => closeRef.current(restore)} /> : null}
    </>
  );
}

function KnowledgePill() {
  const t = useWikiT();
  return (
    <span className={styles.citePillStatic} title={t('cite.knowledgeHint')}>
      {t('sources.knowledgeBase')}
    </span>
  );
}

export function CitePills({node, dataCiteBlock, ...props}) {
  const runtime = useContext(CiteBlocksContext);
  const blockId = dataCiteBlock || props['data-cite-block'] || (node && node.properties && (node.properties.dataCiteBlock || node.properties['data-cite-block']));
  const pills = runtime && blockId ? runtime.blocks.get(String(blockId)) : null;
  if (!Array.isArray(pills) || pills.length === 0) {
    return null;
  }
  return (
    <span className={styles.citePills}>
      {pills.map((pill) =>
        pill.kind === 'knowledge-base' ? <KnowledgePill key={pill.key} /> : <SitePill key={pill.key} pill={pill} />,
      )}
    </span>
  );
}
