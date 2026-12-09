import React, {useEffect, useRef, useState} from 'react';
import {useAuiState} from '@assistant-ui/react';
import {
  measuredProgressMs,
  nextProgressOpen,
  progressDefaultOpen,
  resolveProgressOutcome,
  sanitizeProgressData,
  visibleSteps,
} from '../api/progress.mjs';
import {useWikiT} from '../uiContext.jsx';
import capacity from '../capacity.module.css';
import styles from '../styles.module.css';

const STEP_STATUS_KEYS = {
  running: 'progress.status.running',
  completed: 'progress.status.completed',
  failed: 'progress.status.failed',
  cancelled: 'progress.status.cancelled',
};

function durationLabel(elapsed, t) {
  const seconds = Math.round(elapsed / 1000);
  if (seconds <= 0) {
    return t('progress.lessThanSecond');
  }
  if (seconds === 1) {
    return t('progress.processedOne');
  }
  return t('progress.processedMany', {seconds});
}

function displayTitle(outcome, progress, t) {
  if (progress?.source === 'activity') {
    if (outcome === 'completed') {
      const elapsed = measuredProgressMs(progress);
      if (elapsed == null) {
        return t('progress.activityTitle');
      }
      return t('progress.activityWithDuration', {duration: durationLabel(elapsed, t)});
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
    if (progress.phase === 'generating') {
      return t('progress.generating');
    }
    return t('progress.planning');
  }
  if (outcome === 'completed') {
    const elapsed = Number(progress?.finishedAt) - Number(progress?.startedAt);
    if (!Number.isFinite(elapsed) || elapsed < 0) {
      return t('progress.working');
    }
    return durationLabel(elapsed, t);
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

function cancelQueuedChat() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('wiki-ai-cancel'));
  }
}

export default function AgentProgress({data}) {
  const t = useWikiT();
  const messageStatus = useAuiState((state) => state.message.status);
  const queue = data && data.queue && Number.isInteger(data.queue.position) && data.queue.position > 0 ? data.queue : null;
  const progress = sanitizeProgressData(data);
  const outcome = resolveProgressOutcome(progress, messageStatus);
  const steps = visibleSteps(progress.steps, outcome);
  const phase = progress.phase || '';
  const activity = progress.source === 'activity';
  const [open, setOpen] = useState(() => progressDefaultOpen(outcome, progress));
  const pinned = useRef(false);

  useEffect(() => {
    const next = nextProgressOpen(pinned.current, outcome, progress);
    if (next !== null) {
      setOpen(next);
    }
  }, [outcome, phase, progress.source]);

  if (!steps.length && !queue) {
    return null;
  }

  const title = steps.length ? displayTitle(outcome, progress, t) : '';
  return (
    <section className={styles.progress} data-progress-outcome={outcome} data-progress-phase={activity ? phase : 'legacy'}>
      {queue ? (
        <p className={capacity.queueLine} role="status">
          <span>{t('queue.place', {position: queue.position, seconds: queue.waitSeconds || 0})}</span>
          <button type="button" className={capacity.queueCancel} onClick={cancelQueuedChat}>
            {t('queue.cancel')}
          </button>
        </p>
      ) : null}
      {steps.length ? (
        <>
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
                  <span className={styles.progressCopy}>
                    <span>{step.label || t(activity ? `progress.activity.${step.stepId}` : `progress.step.${step.stepId}`)}</span>
                    {activity ? (
                      <span className={styles.progressDescription}>
                        {step.description || t(`progress.activity.${step.stepId}Detail`)}
                      </span>
                    ) : null}
                  </span>
                  {activity ? null : (
                    <span className={styles.stepStatus}>{t(STEP_STATUS_KEYS[step.status] || 'progress.status.completed')}</span>
                  )}
                </li>
              ))}
            </ol>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
