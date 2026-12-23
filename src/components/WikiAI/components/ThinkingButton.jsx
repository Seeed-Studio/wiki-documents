import React from 'react';
import styles from '../styles.module.css';

function BrainIcon() {
  return (
    <svg className={styles.thinkingIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.2v13.2M9.2 7.2a2.4 2.4 0 0 1 2.8-1.6 2.5 2.5 0 0 1 4.2 2.2 2.4 2.4 0 0 1 1.3 3.4 2.6 2.6 0 0 1-2.4 4.1c-.4 1.6-1.7 2.6-3.1 2.6M9.2 7.2A2.4 2.4 0 0 0 7 9.1a2.4 2.4 0 0 0-1.4 3.3 2.6 2.6 0 0 0 2.5 4.1c.4 1.6 1.7 2.6 3.1 2.6M8.4 10.2c.5.5 1.1 1.2 1.3 2.1M15.6 10.2c-.5.5-1.1 1.2-1.3 2.1M8.8 14.1c.5.4 1.2.8 1.9.9M15.2 14.1c-.5.4-1.2.8-1.9.9"
      />
    </svg>
  );
}

export default function ThinkingButton({pressed, disabled, label, title, onClick}) {
  return (
    <button
      type="button"
      className={pressed ? styles.thinkingOn : styles.thinking}
      aria-pressed={pressed === true}
      aria-label={label}
      title={title}
      disabled={disabled === true}
      onClick={onClick}>
      <BrainIcon />
      <span>{label}</span>
    </button>
  );
}
