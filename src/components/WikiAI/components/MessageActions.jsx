import React, {useEffect, useRef, useState} from 'react';
import {CheckOutlined, CopyOutlined, DislikeOutlined, LikeOutlined} from '@ant-design/icons';
import {useAuiState} from '@assistant-ui/react';
import {
  applyFeedbackResult,
  createFeedbackCoordinator,
  decideFeedbackAction,
  initialDisplayedRating,
  loadAnswerActions,
  officialFeedbackState,
  ratingFromServer,
  submitFeedback,
} from '../api/feedback.mjs';
import {COPY_FEEDBACK_MS, copyableAnswerText, nextVote, writeAnswerToClipboard} from '../api/messageActions.mjs';
import {readTurn} from '../api/sessionState.mjs';
import {useWikiT, useWikiUi} from '../uiContext.jsx';
import styles from '../styles.module.css';

function ActionIcon({icon: Icon}) {
  return <Icon className={styles.actionIcon} aria-hidden="true" aria-label="" />;
}

function CopyAnswerButton() {
  const t = useWikiT();
  const content = useAuiState((state) => state.message.content);
  const answerText = copyableAnswerText({role: 'assistant', content});
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const generation = useRef(0);
  const previousText = useRef(answerText);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (previousText.current === answerText) {
      return undefined;
    }
    previousText.current = answerText;
    generation.current += 1;
    setCopied(false);
    window.clearTimeout(timer.current);
    return undefined;
  }, [answerText]);

  const onCopy = () => {
    if (!answerText.trim()) {
      return;
    }
    const current = generation.current + 1;
    generation.current = current;
    const clipboard = typeof navigator === 'undefined' ? null : navigator.clipboard;
    writeAnswerToClipboard({role: 'assistant', content}, clipboard).then((result) => {
      if (generation.current !== current) {
        return;
      }
      window.clearTimeout(timer.current);
      if (!result.copied) {
        setCopied(false);
        return;
      }
      setCopied(true);
      timer.current = window.setTimeout(() => {
        if (generation.current === current) {
          setCopied(false);
        }
      }, COPY_FEEDBACK_MS);
    });
  };

  return (
    <button
      type="button"
      className={[styles.actionIconButton, copied ? styles.actionIconButtonCopied : ''].filter(Boolean).join(' ')}
      aria-label={copied ? t('actions.copied') : t('actions.copyAnswer')}
      title={copied ? t('actions.copied') : t('actions.copy')}
      disabled={!answerText.trim()}
      onClick={onCopy}>
      {copied ? <ActionIcon icon={CheckOutlined} /> : <ActionIcon icon={CopyOutlined} />}
    </button>
  );
}

function LocalVotes() {
  const t = useWikiT();
  const [vote, setVote] = useState(null);
  const choose = (next) => setVote((current) => nextVote(current, next));
  return (
    <>
      <button
        type="button"
        className={[styles.actionIconButton, vote === 'up' ? styles.actionIconButtonUp : ''].filter(Boolean).join(' ')}
        aria-pressed={vote === 'up'}
        aria-label={t('actions.thumbsUp')}
        title={t('actions.thumbsUp')}
        onClick={() => choose('up')}>
        <ActionIcon icon={LikeOutlined} />
      </button>
      <button
        type="button"
        className={[styles.actionIconButton, vote === 'down' ? styles.actionIconButtonDown : ''].filter(Boolean).join(' ')}
        aria-pressed={vote === 'down'}
        aria-label={t('actions.thumbsDown')}
        title={t('actions.thumbsDown')}
        onClick={() => choose('down')}>
        <ActionIcon icon={DislikeOutlined} />
      </button>
    </>
  );
}

function OfficialVotes({turn}) {
  const t = useWikiT();
  const ui = useWikiUi();
  const uiRef = useRef(ui);
  uiRef.current = ui;
  const coordinatorRef = useRef(null);
  if (!coordinatorRef.current) {
    coordinatorRef.current = createFeedbackCoordinator();
  }
  const scopeKey = `${turn.conversationId}\n${turn.turnId}\n${turn.attemptId}`;
  const [scopeKeyState, setScopeKeyState] = useState(scopeKey);
  const confirmed = useRef(initialDisplayedRating({cached: ui?.ratings?.[turn.attemptId], stored: turn.rating}));
  const [vote, setVote] = useState(confirmed.current);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [serverAllows, setServerAllows] = useState(turn.feedbackAvailable === true);
  if (scopeKeyState !== scopeKey) {
    const next = initialDisplayedRating({cached: ui?.ratings?.[turn.attemptId], stored: turn.rating});
    confirmed.current = next;
    coordinatorRef.current.invalidate();
    setScopeKeyState(scopeKey);
    setVote(next);
    setPending(false);
    setError('');
    setServerAllows(turn.feedbackAvailable === true);
  }
  const writesDisabled = ui?.integration?.feedbackWrite === false;

  useEffect(() => {
    const coordinator = coordinatorRef.current;
    const ticket = coordinator.beginLoad();
    const attemptId = turn.attemptId;
    let cancelled = false;
    loadAnswerActions({
      conversationId: turn.conversationId,
      turnId: turn.turnId,
      attemptId,
    })
      .then((actions) => {
        if (cancelled || !coordinator.loadCurrent(ticket)) {
          return;
        }
        const rating = ratingFromServer(actions.rating);
        confirmed.current = rating;
        setVote(rating);
        setError('');
        setServerAllows(actions.feedbackAvailable === true);
        uiRef.current?.rememberRating?.(attemptId, rating);
      })
      .catch(() => {
        if (!cancelled && coordinator.loadCurrent(ticket) && confirmed.current) {
          setError(t('support.unconfirmed'));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [scopeKey, t, turn.attemptId, turn.conversationId, turn.turnId]);

  useEffect(() => {
    const coordinator = coordinatorRef.current;
    return () => coordinator.invalidate();
  }, []);

  const choose = (choice) => {
    if (writesDisabled || !serverAllows) {
      return;
    }
    const decision = decideFeedbackAction({confirmed: confirmed.current, pending, choice});
    if (!decision.send) {
      return;
    }
    const coordinator = coordinatorRef.current;
    const ticket = coordinator.beginSubmit();
    const attemptId = turn.attemptId;
    setPending(true);
    setError('');
    submitFeedback({
      conversationId: turn.conversationId,
      turnId: turn.turnId,
      attemptId,
      rating: choice,
    })
      .then((result) => {
        if (!coordinator.submitCurrent(ticket)) {
          return;
        }
        const applied = applyFeedbackResult({confirmed: confirmed.current, ok: true, rating: result.rating});
        if (applied.error) {
          setVote(confirmed.current);
          setError(t('error.feedback'));
          return;
        }
        confirmed.current = applied.rating;
        setVote(applied.rating);
        uiRef.current?.rememberRating?.(attemptId, applied.rating);
      })
      .catch((failure) => {
        if (!coordinator.submitCurrent(ticket)) {
          return;
        }
        const applied = applyFeedbackResult({confirmed: confirmed.current, ok: false});
        setVote(applied.rating);
        setError(failure?.code === 'agent_write_disabled' ? t('error.feedbackDisabled') : t('error.feedback'));
      })
      .finally(() => {
        if (coordinator.submitCurrent(ticket)) {
          setPending(false);
        }
      });
  };

  if (!serverAllows) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        className={[styles.actionIconButton, vote === 'like' ? styles.actionIconButtonUp : ''].filter(Boolean).join(' ')}
        aria-pressed={vote === 'like'}
        aria-label={t('actions.thumbsUp')}
        title={t('actions.thumbsUp')}
        disabled={pending || writesDisabled}
        onClick={() => choose('like')}>
        <ActionIcon icon={LikeOutlined} />
      </button>
      <button
        type="button"
        className={[styles.actionIconButton, vote === 'dislike' ? styles.actionIconButtonDown : ''].filter(Boolean).join(' ')}
        aria-pressed={vote === 'dislike'}
        aria-label={t('actions.thumbsDown')}
        title={t('actions.thumbsDown')}
        disabled={pending || writesDisabled}
        onClick={() => choose('dislike')}>
        <ActionIcon icon={DislikeOutlined} />
      </button>
      {writesDisabled || error ? (
        <span className={styles.feedbackError}>{writesDisabled ? t('error.feedbackDisabled') : error}</span>
      ) : null}
    </>
  );
}

function VoteButtons() {
  const status = useAuiState((state) => state.message.status?.type);
  const content = useAuiState((state) => state.message.content);
  const ui = useWikiUi();
  if (status !== 'complete') {
    return null;
  }
  if (ui?.mode === 'agent') {
    const turn = readTurn({role: 'assistant', content});
    if (
      officialFeedbackState({
        complete: true,
        feedbackAvailable: Boolean(turn && turn.feedbackAvailable),
        feedbackWrite: ui?.integration?.feedbackWrite,
      }) === 'hidden'
    ) {
      return null;
    }
    return <OfficialVotes turn={turn} />;
  }
  return <LocalVotes />;
}

export default function MessageActions() {
  return (
    <>
      <CopyAnswerButton />
      <VoteButtons />
    </>
  );
}
