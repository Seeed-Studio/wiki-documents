import React, {Suspense} from 'react';
import {storageStatusKey} from '../storage/conversation.mjs';
import {useWikiT} from '../uiContext.jsx';
import styles from '../styles.module.css';
import ErrorBoundary from './ErrorBoundary';
import NewChatDialog from './NewChatDialog';
import TestControls from './TestControls';

const AssistantPanel = React.lazy(() => import('../providers/AssistantUI'));

export default function ChatPanel({
  open,
  maximized,
  mode,
  conversationId,
  storageStatus,
  notice,
  creating,
  onClose,
  onToggleMaximize,
  onNewChat,
  confirmOpen,
  onConfirmNewChat,
  onCancelNewChat,
  returnFocusRef,
  onMode,
  onStorageStatus,
  onMessageCount,
}) {
  const t = useWikiT();
  return (
    <section
      className={[styles.panel, maximized ? styles.panelMaximized : '', open ? '' : styles.panelHidden].filter(Boolean).join(' ')}
      aria-hidden={open ? undefined : true}
      {...(open ? {} : {inert: ''})}
      role="dialog"
      aria-label="Seeed Wiki AI">
      <header className={styles.header} {...(confirmOpen ? {inert: ''} : {})}>
        <div className={styles.heading}>
          <h2 className={styles.title}>Seeed Wiki AI (Beta)</h2>
        </div>
        <div className={styles.headerActions}>
          <TestControls mode={mode} onMode={onMode} />
          <button type="button" className={styles.newChatButton} onClick={onNewChat} disabled={creating}>
            {t('header.newChat')}
          </button>
          <button
            type="button"
            className={styles.iconButton}
            onClick={onToggleMaximize}
            aria-label={maximized ? t('header.restore') : t('header.maximize')}>
            {maximized ? '▣' : '□'}
          </button>
          <button type="button" className={styles.iconButton} onClick={onClose} aria-label={t('header.close')}>
            ×
          </button>
        </div>
      </header>
      <div className={styles.body} {...(confirmOpen ? {inert: ''} : {})}>
        <ErrorBoundary key={conversationId}>
            <Suspense fallback={<div className={styles.loading}>{t('footer.loading')}</div>}>
            <AssistantPanel
              key={conversationId}
              mode={mode}
              conversationId={conversationId}
              onStorageStatus={onStorageStatus}
              onMessageCount={onMessageCount}
            />
          </Suspense>
        </ErrorBoundary>
      </div>
      <footer className={styles.footer} {...(confirmOpen ? {inert: ''} : {})}>
        {notice ? <p className={styles.footerWarn}>{notice}</p> : null}
        <p className={storageStatus === 'saved' || storageStatus === 'empty' ? styles.footerNote : styles.footerWarn}>
          {t(storageStatusKey(storageStatus))}
        </p>
        <p className={styles.footerNote}>{t('footer.disclaimer')}</p>
      </footer>
      <NewChatDialog
        open={Boolean(confirmOpen && open)}
        creating={creating}
        onCancel={onCancelNewChat}
        onConfirm={onConfirmNewChat}
        returnFocusRef={returnFocusRef}
      />
    </section>
  );
}
