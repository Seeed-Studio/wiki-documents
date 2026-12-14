import React, {useEffect, useId, useRef} from 'react';
import {useWikiT} from '../uiContext.jsx';
import styles from '../styles.module.css';

export default function NewChatDialog({open, creating, onCancel, onConfirm, returnFocusRef}) {
  const t = useWikiT();
  const titleId = useId();
  const bodyId = useId();
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);
  const onCancelRef = useRef(onCancel);
  onCancelRef.current = onCancel;

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      return undefined;
    }
    cancelButtonRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onCancelRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }
      const items = [...dialogRef.current.querySelectorAll('button:not(:disabled)')];
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      const back = returnFocusRef && returnFocusRef.current;
      if (back && typeof back.focus === 'function' && document.contains(back)) {
        back.focus();
      }
    };
  }, [open, returnFocusRef]);

  if (!open) {
    return null;
  }
  return (
    <div className={styles.confirmBackdrop} role="presentation" onMouseDown={onCancel}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        className={styles.confirmDialog}
        onMouseDown={(event) => event.stopPropagation()}>
        <h3 id={titleId} className={styles.confirmTitle}>
          {t('confirm.newChatTitle')}
        </h3>
        <p id={bodyId} className={styles.confirmBody}>
          {t('confirm.newChatBody')}
        </p>
        <div className={styles.confirmActions}>
          <button
            ref={cancelButtonRef}
            type="button"
            className={styles.supportSecondary}
            onClick={onCancel}
            disabled={creating}>
            {t('support.cancel')}
          </button>
          <button type="button" className={styles.supportPrimary} onClick={onConfirm} disabled={creating}>
            {t('header.newChat')}
          </button>
        </div>
      </div>
    </div>
  );
}
