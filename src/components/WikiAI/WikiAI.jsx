import React, {useCallback, useEffect, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import wikiAiConfig from './config.js';
import {createAgentSession} from './api/session.mjs';
import {normalizeQuota} from './api/quota.mjs';
import {normalizeIntegration} from './api/sessionState.mjs';
import {translate} from './i18n.mjs';
import ChatLauncher from './components/ChatLauncher';
import ChatPanel from './components/ChatPanel';
import {
  adoptServerConversation,
  conversationMessageCount,
  ensureConversation,
  replaceConversation,
  updateConversationMode,
} from './storage/conversation.mjs';
import {WikiThemeProvider} from './themeMode.jsx';
import {WikiUiProvider} from './uiContext.jsx';

function storedMode(mode) {
  if (mode === 'real' || mode === 'agent') {
    return mode;
  }
  return 'mock';
}

function integrationFromRecord(record) {
  if (!record || record.mode !== 'agent') {
    return normalizeIntegration(null);
  }
  return normalizeIntegration(record.agentSession && record.agentSession.integration);
}

function readAvailability() {
  const value = typeof window !== 'undefined' ? window.__WIKI_AI_AVAILABILITY__ : null;
  if (value && (value.state === 'open' || value.state === 'busy' || value.state === 'closed')) {
    return value;
  }
  return {enabled: true, state: 'open', waitSeconds: 0, retryAfterSeconds: 0, supportEmailNotice: false};
}

function publishBusy(retryAfterSeconds) {
  const retry = Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0 ? retryAfterSeconds : 30;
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
  return availability;
}

function bootConversation() {
  const boot = ensureConversation(wikiAiConfig.usesHeaderVisitor() ? 'agent' : 'mock');
  if (!wikiAiConfig.usesHeaderVisitor()) {
    return boot;
  }
  const session = boot.record && boot.record.agentSession;
  if (boot.ok && boot.record && boot.record.mode === 'agent' && session && session.server === true) {
    return boot;
  }
  return replaceConversation('agent');
}

export default function WikiAI() {
  const {i18n} = useDocusaurusContext();
  const t = useCallback((key, vars) => translate(i18n.currentLocale, key, vars), [i18n.currentLocale]);
  const [boot] = useState(() => bootConversation());
  const [serverBacked, setServerBacked] = useState(() => Boolean(boot.record && boot.record.agentSession && boot.record.agentSession.server === true));
  const [open, setOpen] = useState(false);
  const [openedOnce, setOpenedOnce] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [mode, setMode] = useState(storedMode(boot.record.mode));
  const [conversationId, setConversationId] = useState(boot.record.conversationId);
  const conversationRef = useRef(boot.record.conversationId);
  const [storageStatus, setStorageStatus] = useState(boot.ok ? 'saved' : boot.status);
  const [messageCount, setMessageCount] = useState(boot.record.messages.length);
  const [notice, setNotice] = useState('');
  const [creating, setCreating] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [integration, setIntegration] = useState(() => integrationFromRecord(boot.record));
  const [availability, setAvailability] = useState(readAvailability);
  const busyRef = useRef(false);
  const openerRef = useRef(null);

  useEffect(() => {
    const onAvailability = (event) => {
      const next = event && event.detail;
      if (next && (next.state === 'open' || next.state === 'busy' || next.state === 'closed')) {
        setAvailability(next);
      }
    };
    window.addEventListener('wiki-ai-availability', onAvailability);
    return () => window.removeEventListener('wiki-ai-availability', onAvailability);
  }, []);

  const hasMessages = () => Math.max(messageCount, conversationMessageCount()) > 0;

  const applyReplacement = (result) => {
    conversationRef.current = result.record.conversationId;
    setConversationId(result.record.conversationId);
    setStorageStatus(result.ok ? 'saved' : result.status);
    setMessageCount(0);
    setNotice('');
  };

  const handleMessageCount = (count, id) => {
    if (id === conversationRef.current) {
      setMessageCount(count);
    }
  };

  const startAgentSession = async () => {
    if (busyRef.current || availability.state === 'busy') {
      return;
    }
    busyRef.current = true;
    setCreating(true);
    setNotice('');
    try {
      const session = await createAgentSession();
      const adopted = adoptServerConversation({
        conversationId: session.conversationId,
        expiresAt: session.expiresAt,
        integration: session.integration,
        quota: session.quota,
      });
      if (!adopted.ok || !adopted.record) {
        setNotice(t('session.createFailed'));
        return;
      }
      applyReplacement(adopted);
      setIntegration(session.integration);
      setServerBacked(true);
      setMode('agent');
    } catch (error) {
      if (error && error.code === 'busy') {
        setAvailability(publishBusy(error.retryAfterSeconds));
        setNotice(t('availability.highDemand'));
        return;
      }
      setNotice(t('session.createFailed'));
    } finally {
      busyRef.current = false;
      setCreating(false);
    }
  };

  const replaceLocalChat = () => {
    if (busyRef.current) {
      return;
    }
    busyRef.current = true;
    try {
      applyReplacement(replaceConversation(mode));
    } finally {
      busyRef.current = false;
    }
  };

  const performNewChat = () => {
    if (busyRef.current) {
      return;
    }
    setConfirmOpen(false);
    if (mode === 'agent') {
      startAgentSession();
      return;
    }
    replaceLocalChat();
  };

  const handleNewChat = (event) => {
    if (busyRef.current || confirmOpen) {
      return;
    }
    if (hasMessages()) {
      const target = event && event.currentTarget;
      openerRef.current = typeof HTMLElement !== 'undefined' && target instanceof HTMLElement ? target : null;
      setConfirmOpen(true);
      return;
    }
    performNewChat();
  };

  const handleMode = (next) => {
    if (next === mode || busyRef.current) {
      return;
    }
    const dirty = hasMessages();
    if (dirty && !window.confirm(t('confirm.switchMode'))) {
      return;
    }
    setConfirmOpen(false);
    if (next === 'agent') {
      startAgentSession();
      return;
    }
    setIntegration(normalizeIntegration(null));
    if (dirty) {
      applyReplacement(replaceConversation(next));
    } else {
      const updated = updateConversationMode(next);
      if (updated.status && updated.status !== 'needs_reset') {
        setStorageStatus(updated.ok ? 'saved' : updated.status);
      }
    }
    setMode(next);
  };

  return (
    <WikiThemeProvider>
    <WikiUiProvider
      value={{
        t,
        locale: i18n.currentLocale,
        mode,
        notice,
        creating,
        quota: normalizeQuota(boot.record.quota),
        integration,
        supportEmailNotice: typeof window !== 'undefined' && window.__WIKI_AI_SUPPORT_EMAIL_NOTICE__ === true,
        onNewChat: handleNewChat,
      }}>
      {open ? null : (
        <ChatLauncher
          availability={availability}
          onOpen={() => {
            window.dispatchEvent(new Event('wiki-ai-panel-open'));
            if (readAvailability().state === 'busy') {
              return;
            }
            setOpenedOnce(true);
            setOpen(true);
            if (wikiAiConfig.usesHeaderVisitor() && !serverBacked) {
              startAgentSession();
            }
          }}
        />
      )}
      {openedOnce ? (
        <ChatPanel
          open={open}
          maximized={maximized}
          mode={mode}
          conversationId={conversationId}
          storageStatus={storageStatus}
          notice={notice}
          creating={creating}
          onClose={() => setOpen(false)}
          onToggleMaximize={() => setMaximized((current) => !current)}
          onNewChat={handleNewChat}
          confirmOpen={confirmOpen}
          onConfirmNewChat={performNewChat}
          onCancelNewChat={() => setConfirmOpen(false)}
          returnFocusRef={openerRef}
          onMode={handleMode}
          onStorageStatus={setStorageStatus}
          onMessageCount={handleMessageCount}
        />
      ) : null}
    </WikiUiProvider>
    </WikiThemeProvider>
  );
}
