import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ActionBarPrimitive,
  AssistantRuntimeProvider,
  ComposerPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  useAuiState,
  useLocalRuntime,
} from '@assistant-ui/react';
import {isAbortError, toPublicErrorText, WikiAIRequestError} from '../../api/errors.mjs';
import {isSafeHttpUrl} from '../../api/linkify.mjs';
import {lastUserQuestion} from '../../api/mock.mjs';
import {messagesForModel} from '../../api/modelMessages.mjs';
import {streamChat} from '../../api/client.mjs';
import {canChangeThinking, pendingRetryForOutcome, planAgentRequest} from '../../api/ids.mjs';
import {consumeMockQuota, isQuotaExhausted, limitActions, normalizeQuota, shouldShowRemaining} from '../../api/quota.mjs';
import {sanitizeAgentSession} from '../../api/sessionState.mjs';
import {setDebugLiveSource} from '../../api/debugExport.mjs';
import {commitTrackedAnswer} from '../../api/runRecord.mjs';
import {answerContent, applyAnswerEvent, createAnswerState, safeSources} from '../../api/snapshot.mjs';
import {assertAgentMessage, streamWikiAgent} from '../../api/wikiAgent.mjs';
import {officialSupportTarget} from '../../api/supportTicket.mjs';
import wikiAiConfig from '../../config';
import {ERROR_MESSAGE_KEYS} from '../../i18n.mjs';
import {SourceList} from '../../components/SourceCard';
import ThinkingButton from '../../components/ThinkingButton';
import AgentProgress from '../../components/AgentProgress';
import MessageActions from '../../components/MessageActions';
import SupportRequest, {SupportEntry} from '../../components/SupportRequest';
import {createWaitClock} from '../../api/waitClock.mjs';
import {createCoalescedSaver, readConversation, readThinkingEnabled, saveSnapshot, setThinkingEnabled} from '../../storage/conversation.mjs';
import {createHistoryAdapter} from '../../storage/historyAdapter.mjs';
import {useWikiT, useWikiUi, WikiUiProvider} from '../../uiContext.jsx';
import styles from '../../styles.module.css';
import AssistantMarkdown from './markdown';

function readMeta(conversationId) {
  try {
    const read = readConversation();
    if (read.status !== 'saved' || read.record.conversationId !== conversationId) {
      return {quota: null, session: null};
    }
    return {
      quota: read.record.quota || null,
      session: sanitizeAgentSession(read.record.agentSession),
      thinkingEnabled: readThinkingEnabled(read.record),
    };
  } catch {
    return {quota: null, session: null};
  }
}

function Welcome() {
  const t = useWikiT();
  const prompts = [t('suggestion.0'), t('suggestion.1'), t('suggestion.2')];
  return (
    <ThreadPrimitive.Empty>
      <div className={styles.welcome}>
        <p>{t('welcome.lead')}</p>
        {prompts.map((prompt) => (
          <ThreadPrimitive.Suggestion key={prompt} className={styles.suggestion} prompt={prompt} send>
            {prompt}
          </ThreadPrimitive.Suggestion>
        ))}
      </div>
    </ThreadPrimitive.Empty>
  );
}

function UserMessage() {
  return (
    <MessagePrimitive.Root className={styles.userMessage}>
      <MessagePrimitive.Parts />
    </MessagePrimitive.Root>
  );
}

const answerWaitClock = createWaitClock();

function Pending() {
  const t = useWikiT();
  const ui = useWikiUi();
  const messageId = useAuiState((state) => state.message.id || '');
  const status = useAuiState((state) => state.message.status?.type);
  const hasText = useAuiState((state) => state.message.content.some((part) => part.type === 'text' && part.text));
  const hasProgress = useAuiState((state) =>
    state.message.content.some((part) => part.type === 'data' && part.name === 'agent-progress'),
  );
  const active = status === 'running' && !hasText && !hasProgress;
  const [now, setNow] = useState(() => Date.now());
  if (active && messageId) {
    answerWaitClock.begin(messageId, Date.now());
  }
  useEffect(() => {
    if (!messageId) {
      return undefined;
    }
    if (!active) {
      answerWaitClock.clear(messageId);
      return undefined;
    }
    const timer = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(timer);
  }, [active, messageId]);
  if (!active) {
    return null;
  }
  const seconds = answerWaitClock.seconds(messageId, now);
  const label = t(ui?.mode === 'agent' ? 'agent.waitingTimed' : 'pending.receivingTimed', {seconds});
  return (
    <p className={styles.pending}>
      <span className={styles.pendingSpinner} aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}

function listedUrlSources(content) {
  if (!Array.isArray(content)) {
    return [];
  }
  const found = [];
  for (const item of content) {
    if (!item || item.type !== 'source' || item.sourceType !== 'url' || !isSafeHttpUrl(item.url)) {
      continue;
    }
    found.push({
      partId: typeof item.id === 'string' ? item.id : '',
      title: item.title,
      url: item.url,
    });
  }
  return found;
}

function SourcePart() {
  const part = useAuiState((state) => (state.part.type === 'source' ? state.part : null));
  const sources = useAuiState((state) => listedUrlSources(state.message && state.message.content));
  if (!part || part.sourceType !== 'url' || !isSafeHttpUrl(part.url)) {
    return null;
  }
  const first = sources[0];
  if (first && first.partId && part.id && first.partId !== part.id) {
    return null;
  }
  const listed = sources.length > 0 ? sources : [{title: part.title, url: part.url}];
  return <SourceList sources={listed} />;
}

function AgentSources({data}) {
  return <SourceList sources={safeSources(data && data.sources)} />;
}

function AssistantError() {
  const t = useWikiT();
  const message = useAuiState((state) => {
    const status = state.message.status;
    if (!status || status.type !== 'incomplete' || status.reason === 'cancelled') {
      return '';
    }
    if (state.message.metadata?.custom?.wikiAiOutcome === 'interrupted' || status.reason === 'other') {
      return 'This answer was interrupted.';
    }
    const error = status.error;
    if (typeof error === 'string' && error) {
      return toPublicErrorText(error, 'The response did not finish.');
    }
    if (error && typeof error === 'object' && typeof error.message === 'string' && error.message) {
      return toPublicErrorText(error.message, 'The response did not finish.');
    }
    return 'The response did not finish.';
  });
  if (!message) {
    return null;
  }
  const key = ERROR_MESSAGE_KEYS[message];
  return (
    <p className={styles.error} role="alert">
      {key ? t(key) : message}
    </p>
  );
}

function RetryAnswer() {
  const t = useWikiT();
  const ui = useWikiUi();
  const outcome = useAuiState((state) => state.message.metadata?.custom?.wikiAiOutcome);
  const status = useAuiState((state) => state.message.status);
  const interrupted = outcome === 'interrupted' || (status?.type === 'incomplete' && status?.reason !== 'cancelled');
  if (ui?.mode !== 'agent' || !interrupted || !ActionBarPrimitive.Reload) {
    return null;
  }
  return (
    <ActionBarPrimitive.Reload className={styles.retryButton} aria-label={t('actions.retry')} title={t('actions.retry')}>
      {t('actions.retry')}
    </ActionBarPrimitive.Reload>
  );
}

function AssistantMessage() {
  return (
    <MessagePrimitive.Root className={styles.assistantMessage}>
      <Pending />
      <MessagePrimitive.Parts
        components={{
          Text: AssistantMarkdown,
          Source: SourcePart,
          data: {
            by_name: {
              'agent-progress': AgentProgress,
              'wiki-agent-sources': AgentSources,
              'wiki-agent-turn': () => null,
            },
          },
        }}
      />
      <AssistantError />
      <ActionBarPrimitive.Root className={styles.actions} hideWhenRunning autohide="never">
        <MessageActions />
        <RetryAnswer />
      </ActionBarPrimitive.Root>
    </MessagePrimitive.Root>
  );
}

function MessageRow() {
  const role = useAuiState((state) => state.message.role);
  if (role === 'user') {
    return <UserMessage />;
  }
  if (role === 'assistant') {
    return <AssistantMessage />;
  }
  return null;
}

function ThinkingControl() {
  const t = useWikiT();
  const ui = useWikiUi();
  const running = useAuiState((state) => state.thread.isRunning);
  const pressed = ui?.thinkingEnabled === true;
  const locked = !canChangeThinking(running);
  return (
    <ThinkingButton
      pressed={pressed}
      disabled={locked}
      label={t('composer.thinking')}
      title={t(pressed ? 'composer.thinkingOn' : 'composer.thinkingOff')}
      onClick={() => {
        if (locked) {
          return;
        }
        ui?.onThinkingChange?.(!pressed);
      }}
    />
  );
}

function ComposerActions() {
  const t = useWikiT();
  const running = useAuiState((state) => state.thread.isRunning);
  if (running) {
    return (
      <ComposerPrimitive.Cancel className={styles.stop} aria-label={t('composer.stop')} title={t('composer.stopHint')}>
        {t('composer.stop')}
      </ComposerPrimitive.Cancel>
    );
  }
  return <ComposerPrimitive.Send className={styles.send}>{t('composer.send')}</ComposerPrimitive.Send>;
}

function LimitNotice({onOpenSupport}) {
  const t = useWikiT();
  const ui = useWikiUi();
  const messages = useAuiState((state) => state.thread.messages);
  const supportAvailable = ui?.mode === 'agent' && officialSupportTarget(messages).available;
  const actions = limitActions(supportAvailable);
  return (
    <div className={styles.limitBox}>
      <p className={styles.limitTitle}>{t('limit.reached')}</p>
      <div className={styles.supportActions}>
        {actions.map((action) =>
          action === 'new-chat' ? (
            <button key={action} type="button" className={styles.supportPrimary} onClick={ui?.onNewChat}>
              {t('limit.startNew')}
            </button>
          ) : (
            <button key={action} type="button" className={styles.supportSecondary} onClick={onOpenSupport}>
              {t('limit.contact')}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

function Thread({onOpenSupport}) {
  const t = useWikiT();
  const ui = useWikiUi();
  const exhausted = isQuotaExhausted(ui?.quota);
  const sessionMissing = ui?.sessionStatus === 'missing' || ui?.sessionStatus === 'expired';
  const maxLength = ui?.mode === 'agent' ? wikiAiConfig.AGENT_MAX_QUESTION_LENGTH : wikiAiConfig.MAX_QUESTION_LENGTH;
  return (
    <ThreadPrimitive.Root className={styles.thread}>
        <ThreadPrimitive.Viewport className={styles.viewport} data-wiki-ai-viewport="">
        <Welcome />
        <ThreadPrimitive.Messages>{() => <MessageRow />}</ThreadPrimitive.Messages>
      </ThreadPrimitive.Viewport>
      {sessionMissing ? (
        <div className={styles.limitBox}>
          <p className={styles.limitTitle}>{t('session.missing')}</p>
          <div className={styles.supportActions}>
            <button type="button" className={styles.supportPrimary} onClick={ui?.onNewChat}>
              {t('limit.startNew')}
            </button>
          </div>
        </div>
      ) : exhausted ? (
        <LimitNotice onOpenSupport={onOpenSupport} />
      ) : (
        <>
          {shouldShowRemaining(ui?.quota) ? (
            <p className={styles.remainingNote}>{t('limit.remaining', {count: ui.quota.remaining})}</p>
          ) : null}
          <ComposerPrimitive.Root className={styles.composer}>
            <ComposerPrimitive.Input
              className={styles.input}
              placeholder={t('composer.placeholder')}
              maxLength={maxLength}
              rows={2}
            />
            <div className={styles.composerBar}>
              <ThinkingControl />
              <ComposerActions />
            </div>
          </ComposerPrimitive.Root>
        </>
      )}
      <SupportEntry onOpen={onOpenSupport} />
    </ThreadPrimitive.Root>
  );
}

export default function AssistantUIPanel({mode, conversationId, onStorageStatus, onMessageCount}) {
  const modeRef = useRef(mode);
  const conversationRef = useRef(conversationId);
  const onStatusRef = useRef(onStorageStatus);
  const onCountRef = useRef(onMessageCount);
  const activeRef = useRef(null);
  const saverRef = useRef(null);
  const runtimeRef = useRef(null);
  const meta = useMemo(() => readMeta(conversationId), [conversationId]);
  const quotaRef = useRef(meta.quota);
  const agentSessionRef = useRef(meta.session);
  const [quota, setQuota] = useState(meta.quota);
  const [thinkingEnabled, setThinkingEnabledState] = useState(meta.thinkingEnabled === true);
  const thinkingRef = useRef(thinkingEnabled);
  const [sessionStatus, setSessionStatus] = useState(meta.session?.status || 'active');
  const [ratings, setRatings] = useState(meta.session?.ratings || {});
  const [supportMap, setSupportMap] = useState(meta.session?.support || {});
  modeRef.current = mode;
  conversationRef.current = conversationId;
  onStatusRef.current = onStorageStatus;
  onCountRef.current = onMessageCount;
  quotaRef.current = quota;
  thinkingRef.current = thinkingEnabled;
  agentSessionRef.current = meta.session && agentSessionRef.current ? agentSessionRef.current : meta.session;

  const reportStatus = (result) => {
    if (!result || result.skipped || result.status === 'stale' || result.status === 'scheduled') {
      return;
    }
    onStatusRef.current?.(result.status);
  };

  const history = useMemo(
    () =>
      createHistoryAdapter({
        conversationId,
        getMode: () => modeRef.current,
        onStatus: (status) => onStatusRef.current?.(status),
      }),
    [conversationId],
  );

  const currentSnapshot = () => ({
    conversationId: conversationRef.current,
    mode: modeRef.current,
    repository: runtimeRef.current ? runtimeRef.current.thread.export() : {headId: null, messages: []},
    agentSession: agentSessionRef.current,
    quota: quotaRef.current,
    thinkingEnabled: thinkingRef.current === true,
  });

  const changeThinking = (next) => {
    const running = Boolean(runtimeRef.current && runtimeRef.current.thread.getState().isRunning);
    if (!canChangeThinking(running)) {
      return;
    }
    const enabled = next === true;
    thinkingRef.current = enabled;
    setThinkingEnabledState(enabled);
    if (saverRef.current) {
      saverRef.current.save(currentSnapshot(), {immediate: true});
      return;
    }
    reportStatus(setThinkingEnabled(enabled));
  };

  const rememberRating = (attemptId, rating) => {
    const nextRatings = {...(agentSessionRef.current?.ratings || {})};
    if (rating === 'like' || rating === 'dislike') {
      nextRatings[attemptId] = rating;
    } else {
      delete nextRatings[attemptId];
    }
    agentSessionRef.current = sanitizeAgentSession({...(agentSessionRef.current || {}), ratings: nextRatings, server: true});
    setRatings(nextRatings);
    saverRef.current?.save(currentSnapshot(), {immediate: true});
  };

  const rememberSupport = (attemptId, receipt) => {
    if (!receipt) {
      return;
    }
    const nextSupport = {...(agentSessionRef.current?.support || {}), [attemptId]: receipt};
    agentSessionRef.current = sanitizeAgentSession({...(agentSessionRef.current || {}), support: nextSupport, server: true});
    setSupportMap(nextSupport);
    saverRef.current?.save(currentSnapshot(), {immediate: true});
  };

  const adapter = useMemo(
    () => ({
      async *run({messages, abortSignal, unstable_assistantMessageId: messageId, unstable_parentId: parentId}) {
        const controller = new AbortController();
        const requestConversationId = conversationRef.current;
        const requestToken = {};
        activeRef.current = {controller, token: requestToken};
        const onAbort = () => controller.abort();
        abortSignal.addEventListener('abort', onAbort);
        let answer = createAnswerState(Date.now());
        const requestMode = modeRef.current;
        let outcome = 'started';
        let failure = null;
        let question = '';
        let turn = null;
        let fixedModel = null;
        const stillCurrent = () =>
          !controller.signal.aborted &&
          conversationRef.current === requestConversationId &&
          activeRef.current?.token === requestToken;
        const trackAnswer = (nextOutcome, error) => {
          if (conversationRef.current !== requestConversationId) {
            return;
          }
          if (requestMode === 'agent' && turn) {
            agentSessionRef.current = sanitizeAgentSession({
              ...(agentSessionRef.current || {}),
              server: true,
              pendingRetry: pendingRetryForOutcome(nextOutcome, {
                turnId: turn.turnId,
                message: question,
                model: fixedModel,
              }),
            });
          }
          reportStatus(
            commitTrackedAnswer({
              conversationId: requestConversationId,
              mode: requestMode,
              messageId,
              parentId,
              createdAt: answer.startedAt,
              outcome: nextOutcome,
              error,
              content: answerContent(answer),
              agentSession: requestMode === 'agent' ? agentSessionRef.current : undefined,
              quota: quotaRef.current,
            }),
          );
        };
        const accept = (event) => {
          if (event && (event.type === 'result' || event.type === 'done')) {
            outcome = 'done';
            trackAnswer('done');
          }
        };
        try {
          if (typeof window !== 'undefined') {
            window.__WIKI_AI_STREAMING__ = true;
          }
          if (isQuotaExhausted(quotaRef.current)) {
            throw new WikiAIRequestError('Conversation limit reached.', {code: 'quota_exhausted'});
          }
          if (requestMode === 'agent') {
            const session = agentSessionRef.current;
            if (!session || session.server !== true || session.status === 'missing' || session.status === 'expired') {
              throw new WikiAIRequestError(
                'This chat is no longer available on the server. Start a new chat to continue.',
                {code: 'session_unavailable'},
              );
            }
            question = assertAgentMessage(lastUserQuestion(messagesForModel(messages)));
            const planned = planAgentRequest({
              pendingRetry: session.pendingRetry,
              message: question,
              thinkingEnabled: thinkingRef.current === true,
            });
            turn = {turnId: planned.turnId, reused: planned.reused};
            fixedModel = planned.model;
            for await (const event of streamWikiAgent({
              conversationId: requestConversationId,
              turnId: turn.turnId,
              message: question,
              model: fixedModel,
              signal: controller.signal,
            })) {
              if (!stillCurrent()) {
                if (outcome !== 'done') {
                  outcome = 'aborted';
                }
                return;
              }
              if (event.type === 'quota') {
                const nextQuota = normalizeQuota(event.quota);
                if (nextQuota) {
                  quotaRef.current = nextQuota;
                  setQuota(nextQuota);
                }
                continue;
              }
              answer = applyAnswerEvent(answer, event, Date.now());
              const content = answerContent(answer);
              accept(event);
              if (content.length > 0 || event.type === 'queue') {
                yield {content};
              }
            }
          } else {
            for await (const event of streamChat({
              mode: requestMode,
              scenario: requestMode === 'mock' ? 'default' : undefined,
              conversationId: requestConversationId,
              messages: messagesForModel(messages),
              signal: controller.signal,
            })) {
              if (!stillCurrent()) {
                if (outcome !== 'done') {
                  outcome = 'aborted';
                }
                return;
              }
              const next = applyAnswerEvent(answer, event, Date.now());
              const failed = next.progress?.outcome === 'failed' && answer.progress?.outcome !== 'failed';
              answer = next;
              const content = answerContent(answer);
              accept(event);
              if (content.length > 0) {
                yield {content};
              }
              if (failed) {
                throw new WikiAIRequestError('This step could not be completed.', {code: 'agent_step_failed'});
              }
            }
          }
          if (outcome !== 'done') {
            outcome = 'interrupted';
          }
        } catch (error) {
          if (controller.signal.aborted || abortSignal.aborted || isAbortError(error)) {
            if (outcome !== 'done') {
              outcome = 'aborted';
            }
            return;
          }
          if (error?.code === 'quota_exhausted') {
            const nextQuota = normalizeQuota(error.quota) || {limit: 5, used: 5, remaining: 0, exhausted: true};
            quotaRef.current = nextQuota;
            setQuota(nextQuota);
          }
          if (error?.code === 'busy' && typeof window !== 'undefined') {
            const retry = Number.isFinite(error.retryAfterSeconds) && error.retryAfterSeconds > 0 ? error.retryAfterSeconds : 30;
            const availability = {
              enabled: false,
              state: 'busy',
              waitSeconds: retry,
              retryAfterSeconds: retry,
              supportEmailNotice: false,
            };
            window.__WIKI_AI_AVAILABILITY__ = availability;
            window.__WIKI_AI_AVAILABILITY_AT__ = Date.now();
            window.dispatchEvent(new CustomEvent('wiki-ai-availability', {detail: availability}));
          }
          if (error?.code === 'session_unavailable') {
            agentSessionRef.current = sanitizeAgentSession({
              ...(agentSessionRef.current || {}),
              status: 'missing',
              server: true,
            });
            setSessionStatus('missing');
          }
          failure = error;
          if (outcome !== 'done') {
            outcome = 'failed';
          }
          throw error;
        } finally {
          if (typeof window !== 'undefined') {
            window.__WIKI_AI_STREAMING__ = false;
          }
          abortSignal.removeEventListener('abort', onAbort);
          if (activeRef.current?.token === requestToken) {
            activeRef.current = null;
          }
          if (requestMode === 'mock' && outcome === 'done' && conversationRef.current === requestConversationId) {
            const nextQuota = consumeMockQuota(quotaRef.current);
            quotaRef.current = nextQuota;
            setQuota(nextQuota);
          }
          if (outcome === 'started') {
            outcome = 'interrupted';
          }
          trackAnswer(outcome, failure);
        }
      },
    }),
    [],
  );

  const runtimeOptions = useMemo(() => ({adapters: {history}}), [history]);
  const runtime = useLocalRuntime(adapter, runtimeOptions);
  runtimeRef.current = runtime;
  const [supportOpen, setSupportOpen] = useState(false);

  useEffect(() => {
    const saver = createCoalescedSaver({
      delay: 400,
      write: (record, claimedRevision) => {
        reportStatus(
          saveSnapshot({
            conversationId: record.conversationId,
            mode: record.mode,
            repository: record.repository,
            claimedRevision,
            agentSession: record.agentSession,
            quota: record.quota,
            thinkingEnabled: thinkingRef.current === true,
          }),
        );
      },
    });
    saverRef.current = saver;
    const detachDebug = setDebugLiveSource(() => {
      let repository = null;
      try {
        repository = runtimeRef.current && runtimeRef.current.thread ? runtimeRef.current.thread.export() : null;
      } catch {
        repository = null;
      }
      const upstream = agentSessionRef.current && agentSessionRef.current.integration
        ? agentSessionRef.current.integration.upstream
        : null;
      return {
        conversationId: conversationRef.current,
        apiMode: modeRef.current,
        upstream: upstream === 'real' || upstream === 'mock' ? upstream : null,
        repository,
      };
    });
    const saveRunning = (immediate) => {
      if (!runtime.thread.getState().isRunning) {
        return;
      }
      saver.save(currentSnapshot(), {immediate});
    };
    const unsubscribe = runtime.thread.subscribe(() => {
      onCountRef.current?.(runtime.thread.getState().messages.length, conversationRef.current);
      saveRunning(false);
    });
    onCountRef.current?.(runtime.thread.getState().messages.length, conversationRef.current);
    const onHide = () => saveRunning(true);
    const onCancel = () => activeRef.current?.controller?.abort();
    window.addEventListener('pagehide', onHide);
    window.addEventListener('wiki-ai-cancel', onCancel);
    return () => {
      unsubscribe();
      detachDebug();
      window.removeEventListener('pagehide', onHide);
      window.removeEventListener('wiki-ai-cancel', onCancel);
      activeRef.current?.controller?.abort();
      saver.flush();
    };
  }, [runtime]);

  const bridge = useMemo(
    () => ({
      mode,
      quota,
      sessionStatus,
      ratings,
      support: supportMap,
      thinkingEnabled,
      onThinkingChange: changeThinking,
      rememberRating,
      rememberSupport,
    }),
    [mode, quota, sessionStatus, ratings, supportMap, thinkingEnabled],
  );

  return (
    <WikiUiProvider value={bridge}>
      <AssistantRuntimeProvider runtime={runtime}>
        <div className={styles.provider}>
          <div className={supportOpen ? styles.viewHidden : styles.viewSlot}>
            <Thread onOpenSupport={() => setSupportOpen(true)} />
          </div>
          {supportOpen ? <SupportRequest onBack={() => setSupportOpen(false)} /> : null}
        </div>
      </AssistantRuntimeProvider>
    </WikiUiProvider>
  );
}
