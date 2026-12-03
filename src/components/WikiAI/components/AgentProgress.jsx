import React, {useEffect, useRef, useState} from 'react';
import {useAuiState} from '@assistant-ui/react';
import {
  nextProgressOpen,
  progressDefaultOpen,
  resolveProgressOutcome,
  sanitizeProgressData,
  visibleSteps,
} from '../api/progress.mjs';
import {useWikiT} from '../uiContext.jsx';
import styles from '../styles.module.css';

const STEP_STATUS_KEYS = {
  running: 'progress.status.running',
  completed: 'progress.status.completed',
  failed: 'progress.status.failed',
  cancelled: 'progress.status.cancelled',
};

function displayTitle(outcome, progress, t) {
  if (outcome === 'completed') {
    const elapsed = Number(progress?.finishedAt) - Number(progress?.startedAt);
    if (!Number.isFinite(elapsed) || elapsed < 0) {
      return t('progress.working');
    }
    const seconds = Math.round(elapsed / 1000);
    if (seconds <= 0) {
      return t('progress.lessThanSecond');
    }
    if (seconds === 1) {
      return t('progress.processedOne');
    }
    return t('progress.processedMany', {seconds});
  }
  if (outcome === 'failed') {
    return t('progress.couldNotFinish');
  }
  if (outcome === 'cancelled') {
    return t('progress.stopped');
  }
  if (outcome === 'interrupted') {
    return t('progress.interrupted');
  }
  return t('progress.working');
}

export default function AgentProgress({data}) {
  const t = useWikiT();
  const messageStatus = useAuiState((state) => state.message.status);
  const progress = sanitizeProgressData(data);
  const outcome = resolveProgressOutcome(progress, messageStatus);
  const steps = visibleSteps(progress.steps, outcome);
  const [open, setOpen] = useState(() => progressDefaultOpen(outcome));
  const pinned = useRef(false);

  useEffect(() => {
    const next = nextProgressOpen(pinned.current, outcome);
    if (next !== null) {
      setOpen(next);
    }
  }, [outcome]);

  if (!steps.length) {
    return null;
  }

  const title = displayTitle(outcome, progress, t);
  return (
    <section className={styles.progress} data-progress-outcome={outcome}>
      <button
        type="button"
        className={styles.progressToggle}
        aria-expanded={open}
        onClick={() => {
          pinned.current = true;
          setOpen((current) => !current);
        }}>
        <span>{title}</span>
        <span aria-hidden="true">{open ? '▾' : '▸'}</span>
      </button>
      {open ? (
        <ol className={styles.progressList}>
          {steps.map((step) => (
            <li key={step.stepId} className={styles.progressStep} data-step-status={step.status}>
              <span className={step.status === 'running' ? styles.stepRunning : styles.stepMark} aria-hidden="true" />
              <span>{t(`progress.step.${step.stepId}`)}</span>
              <span className={styles.stepStatus}>{t(STEP_STATUS_KEYS[step.status] || 'progress.status.completed')}</span>
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}
