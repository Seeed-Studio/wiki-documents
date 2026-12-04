import React from 'react';
import {useWikiT} from '../uiContext.jsx';
import styles from '../styles.module.css';

export default function ChatLauncher({onOpen}) {
  const t = useWikiT();
  return (
    <button type="button" className={styles.launcher} onClick={onOpen} aria-label={t('launcher.open')}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.launcherIcon}>
        <path
          d="M5 6.5A3.5 3.5 0 0 1 8.5 3h7A3.5 3.5 0 0 1 19 6.5v6A3.5 3.5 0 0 1 15.5 16H10l-4.2 3.2c-.7.5-1.8 0-1.8-.9V6.5z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}
