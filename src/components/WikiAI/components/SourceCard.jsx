import React, {useId, useState} from 'react';
import {isEvidenceId, safeLinkProps} from '../api/linkify.mjs';
import {groupSources, sourceCardLabel, sourceDisplayName} from '../api/sourceLabel.mjs';
import {useWikiT} from '../uiContext.jsx';
import styles from '../styles.module.css';

function DocumentIcon() {
  return (
    <svg className={styles.sourceIcon} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M14 3.5V9h5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Chevron({open}) {
  return (
    <svg
      className={open ? `${styles.sourceChevron} ${styles.sourceChevronOpen}` : styles.sourceChevron}
      viewBox="0 0 24 24"
      aria-hidden="true">
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SourceGroup({group}) {
  const t = useWikiT();
  if (group.kind === 'knowledge-base') {
    return (
      <div className={`${styles.sourceCard} ${styles.sourceCardStatic}`}>
        <DocumentIcon />
        <span className={styles.sourceBody}>
          <span className={styles.sourceLine}>
            <span className={styles.sourceIds}>
              {group.sources.map((source) => (
                <span key={source.id} className={styles.sourceId}>
                  {source.id}
                </span>
              ))}
            </span>
            <span className={styles.sourceName}>{t('sources.knowledgeBase')}</span>
          </span>
          <span className={styles.sourceNote}>{t('sources.noPublicLink')}</span>
        </span>
      </div>
    );
  }
  const page = safeLinkProps(group.pageUrl);
  return (
    <div className={`${styles.sourceCard} ${styles.sourceCardRich}`}>
      <DocumentIcon />
      <span className={styles.sourceBody}>
        <span className={styles.sourceLine}>
          {group.sources.some((source) => isEvidenceId(source.id)) ? (
            <span className={styles.sourceIds}>
              {group.sources.map((source) => {
                if (!isEvidenceId(source.id)) {
                  return null;
                }
                const link = safeLinkProps(source.url);
                if (!link) {
                  return (
                    <span key={source.id} className={styles.sourceId}>
                      {source.id}
                    </span>
                  );
                }
                return (
                  <a
                    key={source.id}
                    className={styles.sourceIdLink}
                    href={link.href}
                    target={link.target}
                    rel={link.rel}
                    title={link.href}>
                    {source.id}
                  </a>
                );
              })}
            </span>
          ) : null}
          {page ? (
            <a className={styles.sourceName} href={page.href} target={page.target} rel={page.rel} title={page.href}>
              {group.label}
            </a>
          ) : (
            <span className={styles.sourceName}>{group.label}</span>
          )}
        </span>
        {group.host ? <span className={styles.sourceHost}>{group.host}</span> : null}
      </span>
    </div>
  );
}

export function SourceList({sources, defaultOpen = false}) {
  const t = useWikiT();
  const groups = groupSources(sources);
  const [open, setOpen] = useState(defaultOpen === true);
  const panelId = useId();
  if (groups.length === 0) {
    return null;
  }
  return (
    <div className={styles.sourceList}>
      <button
        type="button"
        className={styles.sourceToggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t(open ? 'sources.hide' : 'sources.show', {count: groups.length})}
        onClick={() => setOpen((current) => !current)}>
        <span className={styles.sourceToggleLabel}>{t('sources.label')}</span>
        <span className={styles.sourceCount}>{groups.length}</span>
        <Chevron open={open} />
      </button>
      <div id={panelId} className={styles.sourcePanel} hidden={!open}>
        {open
          ? groups.map((group) => <SourceGroup key={group.key} group={group} />)
          : null}
      </div>
    </div>
  );
}

export default function SourceCard({id, title, url, kind, publicTitle}) {
  const t = useWikiT();
  const evidence = isEvidenceId(id) ? id : '';
  if (kind === 'knowledge-base') {
    if (!evidence) {
      return null;
    }
    const name = t('sources.knowledgeBase');
    const note = t('sources.noPublicLink');
    return (
      <div className={`${styles.sourceCard} ${styles.sourceCardStatic}`}>
        <DocumentIcon />
        <span className={styles.sourceBody}>
          <span className={styles.sourceLine}>
            <span className={styles.sourceId}>{evidence}</span>
            <span className={styles.sourceText}>{name}</span>
          </span>
          <span className={styles.sourceNote}>{note}</span>
        </span>
      </div>
    );
  }
  const label = evidence ? sourceDisplayName({id, title, url, publicTitle}) : sourceCardLabel(title, url);
  const link = safeLinkProps(url);
  const tip = link ? link.href : typeof url === 'string' ? url : label;
  if (!link) {
    return (
      <div className={`${styles.sourceCard} ${styles.sourceCardStatic}`} title={tip}>
        <DocumentIcon />
        {evidence ? <span className={styles.sourceId}>{evidence}</span> : null}
        <span className={styles.sourceText}>{label}</span>
      </div>
    );
  }
  return (
    <a className={styles.sourceCard} href={link.href} target={link.target} rel={link.rel} title={link.href}>
      <DocumentIcon />
      {evidence ? <span className={styles.sourceId}>{evidence}</span> : null}
      <span className={styles.sourceText}>{label}</span>
    </a>
  );
}
