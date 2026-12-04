import React from 'react';
import {isEvidenceId, safeLinkProps} from '../api/linkify.mjs';
import {compactSourceUrl, sourceCardLabel} from '../api/sourceLabel.mjs';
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

export default function SourceCard({id, title, url, kind}) {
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
  const label = evidence ? compactSourceUrl(url) : sourceCardLabel(title, url);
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
