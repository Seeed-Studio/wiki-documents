import React, { useEffect, useState } from 'react';
import { FiRotateCw, FiTerminal } from 'react-icons/fi';
import styles from './effects.module.css';

// Magic UI Terminal inspired sequential typing & output demo.
// Respects prefers-reduced-motion by showing the complete session immediately.
export function AgentTerminal({
  agentName,
  command,
  lines,
  replayLabel = 'Replay',
  title = '~/reSpeaker_Clip',
  demoLabel,
}) {
  const [runId, setRunId] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setStepIndex(reduced ? lines.length : 0);
    setTypedChars(0);
  }, [agentName, command, runId, reduced, lines]);

  useEffect(() => {
    if (reduced || stepIndex >= lines.length) return undefined;
    const current = lines[stepIndex];
    if (current.type === 'cmd') {
      if (typedChars < current.text.length) {
        const timer = window.setTimeout(() => setTypedChars((c) => c + 1), 22);
        return () => window.clearTimeout(timer);
      }
      const pause = window.setTimeout(() => {
        setStepIndex((s) => s + 1);
        setTypedChars(0);
      }, 240);
      return () => window.clearTimeout(pause);
    }
    const timer = window.setTimeout(() => setStepIndex((s) => s + 1), current.delay ?? 220);
    return () => window.clearTimeout(timer);
  }, [reduced, stepIndex, typedChars, lines]);

  const finished = reduced || stepIndex >= lines.length;

  return (
    <div className={`${styles.glass} ${styles.terminal}`} data-glass="" aria-label={demoLabel || `${agentName} terminal demo`}>
      <div className={styles.terminalBar}>
        <div className={styles.terminalDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.terminalTitle}>
          <FiTerminal aria-hidden="true" />
          <span>{title}</span>
          <span className={styles.terminalBadge}>{agentName}</span>
        </div>
        <button
          type="button"
          className={styles.terminalReplay}
          onClick={() => setRunId((id) => id + 1)}
          aria-label={replayLabel}
          title={replayLabel}
        >
          <FiRotateCw aria-hidden="true" />
          <span>{replayLabel}</span>
        </button>
      </div>
      <div className={styles.terminalBody} role="log" aria-live="off">
        {lines.map((line, index) => {
          if (!reduced && index > stepIndex) return null;
          const typing = !reduced && index === stepIndex && line.type === 'cmd';
          const text = typing ? line.text.slice(0, typedChars) : line.text;
          return (
            <div key={`${agentName}-${index}`} className={styles.termLine} data-kind={line.type}>
              {line.type === 'cmd' && <span className={styles.termPrompt} aria-hidden="true">$</span>}
              {line.type === 'agent' && <span className={styles.termAgentMark} aria-hidden="true">&gt;</span>}
              {line.type === 'ok' && <span className={styles.termOkMark} aria-hidden="true">✓</span>}
              <span>{text}</span>
              {typing && <span className={styles.termCursor} aria-hidden="true" />}
            </div>
          );
        })}
        {finished && (
          <div className={styles.termLine} data-kind="idle">
            <span className={styles.termPrompt} aria-hidden="true">$</span>
            <span className={styles.termCursor} aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
}
