import React from 'react';
import {safeLinkProps} from '../api/linkify.mjs';
import {sourceCardLabel} from '../api/sourceLabel.mjs';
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

export default function SourceCard({title, url}) {
  const label = sourceCardLabel(title, url);
  const link = safeLinkProps(url);
  const tip = link ? link.href : typeof url === 'string' ? url : label;
  if (!link) {
    return (
      <div className={styles.sourceCard} title={tip}>
        <DocumentIcon />
        <span className={styles.sourceText}>{label}</span>
      </div>
    );
  }
  return (
    <a className={styles.sourceCard} href={link.href} target={link.target} rel={link.rel} title={link.href}>
      <DocumentIcon />
      <span className={styles.sourceText}>{label}</span>
    </a>
  );
}
