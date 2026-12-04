import React, {useEffect, useId, useRef, useState} from 'react';
import {useAuiState} from '@assistant-ui/react';
import {watchAutofillField} from '../api/autofillField.mjs';
import {loadAnswerActions} from '../api/feedback.mjs';
import {hasCompletedAssistantAnswer, isValidSupportEmail} from '../api/support.mjs';
import {
  SUPPORT_POLL_INTERVAL_MS,
  buildSupportBody,
  canSendSupportRequest,
  canSubmitOfficialSupport,
  chooseSupportView,
  describeLocalSupportPreview,
  officialSupportTarget,
  shouldContinueSupportPoll,
  shouldShowSupportEmailNotice,
  shouldShowSupportFollowUp,
  showsRealTicketNumber,
  submitOfficialSupport,
  supportBannerKey,
  supportStatusKey,
  viewFromSupport,
} from '../api/supportTicket.mjs';
import {useWikiT, useWikiUi} from '../uiContext.jsx';
import styles from '../styles.module.css';

export function SupportEntry({onOpen}) {
  const ui = useWikiUi();
  const t = useWikiT();
  const messages = useAuiState((state) => state.thread.messages);
  const visible =
    ui?.mode === 'agent' ? officialSupportTarget(messages).available : hasCompletedAssistantAnswer(messages);
  if (!visible) {
    return null;
  }
  return (
    <div className={styles.supportEntry}>
      <button type="button" className={styles.supportEntryButton} onClick={onOpen}>
        {t('support.entry')}
      </button>
    </div>
  );
}

export default function SupportRequest({
  onBack,
  initialPhase = 'form',
  initialReceipt = null,
  initialEmail = '',
  initialName = '',
  initialNote = '',
}) {
  const ui = useWikiUi();
  const t = useWikiT();
  const messages = useAuiState((state) => state.thread.messages);
  const mode = ui?.mode === 'agent' ? 'agent' : ui?.mode === 'real' ? 'real' : 'mock';
  const target = mode === 'agent' ? officialSupportTarget(messages) : {available: false, turn: null};
  const emailId = useId();
  const nameId = useId();
  const noteId = useId();
  const emailErrorId = useId();
  const [email, setEmail] = useState(initialEmail);
  const [name, setName] = useState(initialName);
  const [note, setNote] = useState(initialNote);
  const emailRef = useRef(null);
  const nameRef = useRef(null);
  const noteRef = useRef(null);
  const [phase, setPhase] = useState(initialPhase);
  const [receipt, setReceipt] = useState(initialReceipt);
  const [statusNote, setStatusNote] = useState('');
  const [copied, setCopied] = useState(false);
  const lock = useRef(false);
  const uiRef = useRef(ui);
  const turnRef = useRef(target.turn);
  uiRef.current = ui;
  turnRef.current = target.turn;
  const attemptId = target.turn?.attemptId || '';
  const emailInvalid = email.trim().length > 0 && !isValidSupportEmail(email);
  const fieldsLocked = [
    'sending',
    'submitting',
    'created',
    'needs_review',
    'conflict',
    'preview',
    'retryable',
    'session_unavailable',
  ].includes(phase);
  const supportWrite = ui?.integration?.supportWrite === true;
  const realWrites = mode === 'agent' && ui?.integration?.upstream === 'real' && supportWrite;
  const supportWritesDisabled = mode === 'agent' && (!supportWrite || phase === 'write_disabled');
  const allowSend = canSendSupportRequest({mode, available: target.available, supportWrite});

  useEffect(() => {
    const stopEmail = watchAutofillField(emailRef.current, setEmail);
    const stopName = watchAutofillField(nameRef.current, setName);
    return () => {
      stopEmail();
      stopName();
    };
  }, []);

  useEffect(() => {
    if (initialPhase !== 'form' || mode !== 'agent' || !attemptId) {
      return undefined;
    }
    const turn = turnRef.current;
    const cached = uiRef.current?.support?.[attemptId];
    if (cached) {
      const cachedView = viewFromSupport(cached);
      if (cachedView) {
        setPhase(cachedView.kind);
        setReceipt(cachedView.receipt);
        setStatusNote(t('support.checking'));
      }
    }
    let cancelled = false;
    loadAnswerActions(turn)
      .then((actions) => {
        if (cancelled) {
          return;
        }
        const next = actions.support ? viewFromSupport(actions.support) : null;
        if (!next) {
          setStatusNote('');
          return;
        }
        setPhase(next.kind);
        setReceipt(next.receipt);
        setStatusNote('');
        uiRef.current?.rememberSupport?.(attemptId, next.receipt);
      })
      .catch(() => {
        if (!cancelled && cached) {
          setStatusNote(t('support.unconfirmed'));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [mode, attemptId, t, initialPhase]);

  useEffect(() => {
    if (phase !== 'submitting' || mode !== 'agent' || !attemptId) {
      return undefined;
    }
    const startedAt = Date.now();
    let closed = false;
    const timer = window.setInterval(() => {
      const now = Date.now();
      if (!shouldContinueSupportPoll({startedAt, now, status: 'submitting', closed})) {
        window.clearInterval(timer);
        if (!closed) {
          setStatusNote(t('support.pollTimeout'));
        }
        return;
      }
      const turn = turnRef.current;
      loadAnswerActions(turn)
        .then((actions) => {
          if (closed) {
            return;
          }
          const next = actions.support ? viewFromSupport(actions.support) : null;
          if (!next || next.kind === 'submitting') {
            return;
          }
          setPhase(next.kind);
          setReceipt(next.receipt);
          setStatusNote('');
          uiRef.current?.rememberSupport?.(attemptId, next.receipt);
        })
        .catch(() => {
          if (!closed) {
            setStatusNote(t('support.unconfirmed'));
          }
        });
    }, SUPPORT_POLL_INTERVAL_MS);
    return () => {
      closed = true;
      window.clearInterval(timer);
    };
  }, [phase, mode, attemptId, t]);

  const readFields = () => ({
    email: emailRef.current ? emailRef.current.value : email,
    name: nameRef.current ? nameRef.current.value : name,
    note: noteRef.current ? noteRef.current.value : note,
  });

  const applyView = (view) => {
    setPhase(view.kind);
    setReceipt(view.receipt || null);
    if (view.receipt && target.turn) {
      ui?.rememberSupport?.(target.turn.attemptId, view.receipt);
    }
    if (['retryable', 'summary_unavailable', 'failed', 'busy', 'invalid', 'write_disabled'].includes(view.kind)) {
      lock.current = false;
    }
  };

  const finishSubmission = (view) => {
    const turn = turnRef.current;
    if (!view || view.kind !== 'failed' || !turn) {
      applyView(view);
      return;
    }
    loadAnswerActions(turn)
      .then((actions) => {
        applyView(chooseSupportView(view, actions));
      })
      .catch(() => {
        applyView(chooseSupportView(view, null));
      });
  };

  const sendSupport = (fields) => {
    const turn = target.turn;
    lock.current = true;
    setPhase('sending');
    setStatusNote('');
    submitOfficialSupport({
      conversationId: turn.conversationId,
      turnId: turn.turnId,
      attemptId: turn.attemptId,
      email: fields.email,
      name: fields.name,
      note: fields.note,
    })
      .then((view) => {
        finishSubmission(view);
      })
      .catch(() => {
        finishSubmission({kind: 'failed', uncertain: true, receipt: null, sent: false, quotaExhausted: false});
      });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (lock.current || fieldsLocked) {
      return;
    }
    const fields = readFields();
    if (fields.email !== email) {
      setEmail(fields.email);
    }
    if (fields.name !== name) {
      setName(fields.name);
    }
    if (fields.note !== note) {
      setNote(fields.note);
    }
    if (!canSubmitOfficialSupport(fields) || !allowSend) {
      return;
    }
    if (mode !== 'agent') {
      const preview = describeLocalSupportPreview(fields);
      if (!preview.ok) {
        return;
      }
      lock.current = true;
      setPhase('preview');
      setReceipt(null);
      return;
    }
    const built = buildSupportBody({
      conversationId: target.turn.conversationId,
      turnId: target.turn.turnId,
      attemptId: target.turn.attemptId,
      email: fields.email,
      name: fields.name,
      note: fields.note,
    });
    if (!built.ok) {
      return;
    }
    sendSupport(fields);
  };

  const retry = () => {
    if (lock.current || !target.turn || !allowSend) {
      return;
    }
    const fields = readFields();
    if (!canSubmitOfficialSupport(fields)) {
      return;
    }
    sendSupport(fields);
  };

  const copyNumber = () => {
    const ticketNumber = receipt?.ticketNumber;
    const writer = typeof navigator === 'undefined' ? null : navigator.clipboard;
    if (!ticketNumber || !writer || typeof writer.writeText !== 'function') {
      return;
    }
    writer.writeText(ticketNumber).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  };

  const phaseText = () => {
    if (phase === 'preview') {
      return t('support.preview');
    }
    if (phase === 'sending') {
      return t('support.sending');
    }
    if (phase === 'created' || phase === 'submitting' || phase === 'retryable' || phase === 'needs_review') {
      return t(supportStatusKey(phase, receipt, realWrites), {
        ticketNumber: receipt?.ticketNumber || '',
        reference: receipt?.reference || '',
      });
    }
    if (phase === 'summary_unavailable') {
      return t('support.summaryUnavailable');
    }
    if (phase === 'session_unavailable') {
      return t('session.missing');
    }
    if (phase === 'conflict') {
      return t('support.conflict');
    }
    if (phase === 'busy') {
      return t('support.busy');
    }
    if (phase === 'write_disabled') {
      return '';
    }
    if (phase === 'failed') {
      return t('support.failed');
    }
    return '';
  };

  const message = phaseText();

  return (
    <form className={styles.supportForm} onSubmit={handleSubmit} noValidate>
      <button type="button" className={styles.supportBack} onClick={onBack}>
        {t('support.back')}
      </button>
      <h3 className={styles.supportTitle}>{t('support.title')}</h3>
      <p className={styles.supportBanner}>
        {t(
          supportBannerKey({
            disabled: supportWritesDisabled,
            upstream: ui?.integration?.upstream,
            supportWrite,
          }),
        )}
      </p>
      <p className={styles.supportLead}>{t('support.disclosure')}</p>
      <p className={styles.supportPrivacy}>{t('support.scope')}</p>
      <div className={styles.supportField}>
        <label className={styles.supportLabel} htmlFor={emailId}>
          {t('support.email')}
        </label>
        <input
          id={emailId}
          className={styles.supportInput}
          ref={emailRef}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          maxLength={254}
          value={email}
          disabled={fieldsLocked}
          aria-invalid={emailInvalid}
          aria-describedby={emailInvalid ? emailErrorId : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        {emailInvalid ? (
          <p className={styles.supportFieldError} id={emailErrorId}>
            {t('support.emailInvalid')}
          </p>
        ) : null}
      </div>
      <div className={styles.supportField}>
        <label className={styles.supportLabel} htmlFor={nameId}>
          {t('support.name')}
        </label>
        <input
          ref={nameRef}
          id={nameId}
          className={styles.supportInput}
          type="text"
          autoComplete="name"
          maxLength={100}
          value={name}
          disabled={fieldsLocked}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className={styles.supportField}>
        <label className={styles.supportLabel} htmlFor={noteId}>
          {t('support.note')}
        </label>
        <textarea
          ref={noteRef}
          id={noteId}
          className={`${styles.supportInput} ${styles.supportTextarea}`}
          rows={5}
          maxLength={2000}
          value={note}
          disabled={fieldsLocked}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>
      {phase === 'retryable' ? <p className={styles.supportPrivacy}>{t('support.retryHint')}</p> : null}
      <p className={styles.supportPrivacy}>{t('support.privacy')}</p>
      {statusNote ? <p className={styles.supportNotice}>{statusNote}</p> : null}
      {message ? (
        <p className={styles.supportNotice} role="status">
          {message}
        </p>
      ) : null}
      {shouldShowSupportFollowUp({phase, receipt, realWrites}) ? (
        <p className={styles.supportNotice}>{t('support.followUp')}</p>
      ) : null}
      {shouldShowSupportEmailNotice({enabled: ui?.supportEmailNotice === true, real: realWrites, phase}) ? (
        <p className={styles.supportNotice}>{t('support.emailConfirm')}</p>
      ) : null}
      {phase === 'created' && receipt?.ticketNumber && (showsRealTicketNumber(receipt, realWrites) || !realWrites) ? (
        <button type="button" className={styles.supportSecondary} onClick={copyNumber}>
          {copied ? t('support.numberCopied') : t('support.copyNumber')}
        </button>
      ) : null}
      <div className={styles.supportActions}>
        {phase === 'retryable' ? (
          <button type="button" className={styles.supportPrimary} onClick={retry}>
            {t('support.retry')}
          </button>
        ) : (
          <button
            type="submit"
            className={styles.supportPrimary}
            disabled={!canSubmitOfficialSupport({email, name, note}) || fieldsLocked || !allowSend}>
            {phase === 'sending' ? t('support.sending') : t('support.submit')}
          </button>
        )}
        <button type="button" className={styles.supportSecondary} onClick={onBack}>
          {t('support.cancel')}
        </button>
      </div>
    </form>
  );
}
