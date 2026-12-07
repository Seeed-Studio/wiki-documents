import React, {useState} from 'react';
import wikiAiConfig from '../config.js';
import {buildDebugExport, copyDebugExport} from '../api/debugExport.mjs';
import {isWikiAiDevTestPanel} from '../api/devPanel.mjs';
import {useWikiT, useWikiUi} from '../uiContext.jsx';
import styles from '../styles.module.css';

function showDevSettings() {
  return isWikiAiDevTestPanel() && !wikiAiConfig.usesHeaderVisitor();
}

export default function TestControls({mode, onMode}) {
  const t = useWikiT();
  const ui = useWikiUi();
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState('');
  const copyDebug = async () => {
    setCopyState('');
    const payload = buildDebugExport({
      locale: ui && ui.locale ? ui.locale : null,
      apiMode: mode,
      now: new Date(),
    });
    setCopyState(await copyDebugExport(payload));
  };
  if (!showDevSettings()) {
    return null;
  }
  return (
    <div className={styles.devSettings}>
      <button
        type="button"
        className={styles.devSettingsButton}
        aria-expanded={open}
        aria-controls="wiki-ai-dev-settings"
        onClick={() => setOpen((current) => !current)}>
        {t('test.open')}
      </button>
      {open ? (
        <div id="wiki-ai-dev-settings" className={styles.devMenu}>
          <div className={styles.controlRow}>
            <span className={styles.controlLabel}>{t('test.mode')}</span>
            <div className={styles.controlChoices} role="radiogroup" aria-label={t('test.mode')}>
              {[
                ['mock', t('test.mock')],
                ['real', t('test.search')],
                ['agent', t('test.agent')],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={mode === id}
                  className={mode === id ? styles.choiceActive : styles.choice}
                  onClick={() => onMode(id)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <p className={styles.controlNote}>
            {mode === 'real'
              ? t('test.note.search')
              : mode === 'agent' && ui?.integration?.upstream === 'real'
                ? t(
                    ui?.integration?.supportWrite && ui?.integration?.feedbackWrite
                      ? 'test.note.agentRealBoth'
                      : ui?.integration?.supportWrite
                        ? 'test.note.agentRealSupport'
                        : ui?.integration?.feedbackWrite
                          ? 'test.note.agentRealFeedback'
                          : 'test.note.agentReal',
                  )
                : mode === 'agent'
                  ? t('test.note.agent')
                  : t('test.note.mock')}
          </p>
          <button type="button" className={styles.devCopy} onClick={copyDebug}>
            {t('test.copyDebug')}
          </button>
          <p className={styles.controlNote}>{t('test.copyDebugHint')}</p>
          {copyState === 'copied' ? (
            <p className={styles.controlNote} role="status">
              {t('test.copyDebugCopied')}
            </p>
          ) : null}
          {copyState === 'failed' ? (
            <p className={styles.footerWarn} role="alert">
              {t('test.copyDebugFailed')}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
