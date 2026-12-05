import React, {useEffect, useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {interpretRemoteAvailability, normalizeApiOrigin, resolveAvailability} from '../components/WikiAI/api/availability.mjs';
import {nextPollWaitMs, pollDelayMs, shouldRequestAvailability} from '../components/WikiAI/api/availabilityPoll.mjs';

class ChatMountBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {failed: false};
  }

  static getDerivedStateFromError() {
    return {failed: true};
  }

  componentDidCatch() {
    // A chat failure must not replace the wiki page.
  }

  render() {
    if (this.state.failed) {
      return null;
    }
    return this.props.children;
  }
}

function publishAvailability(availability) {
  window.__WIKI_AI_AVAILABILITY__ = availability;
  window.__WIKI_AI_AVAILABILITY_AT__ = Date.now();
  window.__WIKI_AI_SUPPORT_EMAIL_NOTICE__ = availability.supportEmailNotice === true;
  window.dispatchEvent(new CustomEvent('wiki-ai-availability', {detail: availability}));
}

function WikiAIDevGate() {
  const {siteConfig} = useDocusaurusContext();
  const [Chat, setChat] = useState(null);
  const apiOrigin = normalizeApiOrigin(siteConfig.customFields?.wikiAiApiOrigin || '');

  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const loadChat = () => {
      import('../components/WikiAI')
        .then((mod) => {
          if (!cancelled) {
            setChat((current) => current || mod.default);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setChat(null);
          }
        });
    };
    const clearTimer = () => {
      if (timer) {
        window.clearTimeout(timer);
        timer = 0;
      }
    };
    const arm = (delay) => {
      clearTimer();
      timer = window.setTimeout(() => {
        tick(false);
      }, delay);
    };
    const show = (availability) => {
      if (cancelled) {
        return;
      }
      publishAvailability(availability);
      if (availability.state === 'closed') {
        setChat(null);
      } else {
        loadChat();
      }
      arm(
        pollDelayMs({
          retryAfterSeconds: availability.state === 'busy' ? availability.retryAfterSeconds : 0,
        }),
      );
    };
    const tick = async (force) => {
      if (cancelled) {
        return;
      }
      if (!apiOrigin) {
        delete window.__WIKI_AI_API_ORIGIN__;
        const availability = resolveAvailability({
          wikiAiPocEnabled: siteConfig.customFields?.wikiAiPocEnabled === true,
          nodeEnv: process.env.NODE_ENV,
          hostname: window.location.hostname,
        });
        show(availability);
        clearTimer();
        return;
      }
      const allowed = shouldRequestAvailability({
        force,
        streaming: window.__WIKI_AI_STREAMING__ === true,
        visible: document.visibilityState === 'visible',
        lastCheckedAt: window.__WIKI_AI_AVAILABILITY_AT__ || 0,
        availability: window.__WIKI_AI_AVAILABILITY__ || null,
      });
      if (!allowed) {
        const wait = nextPollWaitMs({
          streaming: window.__WIKI_AI_STREAMING__ === true,
          visible: document.visibilityState === 'visible',
          lastCheckedAt: window.__WIKI_AI_AVAILABILITY_AT__ || 0,
          availability: window.__WIKI_AI_AVAILABILITY__ || null,
        });
        if (wait > 0) {
          arm(wait);
        }
        return;
      }
      window.__WIKI_AI_API_ORIGIN__ = apiOrigin;
      let remote = null;
      try {
        const response = await fetch(`${apiOrigin}/api/wiki-ai/availability`, {
          method: 'GET',
          credentials: 'omit',
          cache: 'no-store',
          headers: {Accept: 'application/json'},
        });
        remote = response.ok ? await response.json() : null;
      } catch {
        remote = null;
      }
      if (cancelled) {
        return;
      }
      show(interpretRemoteAvailability(remote));
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        tick(false);
      }
    };
    const onPanel = () => {
      tick(true);
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('wiki-ai-panel-open', onPanel);
    tick(true);
    return () => {
      cancelled = true;
      clearTimer();
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('wiki-ai-panel-open', onPanel);
    };
  }, [siteConfig, apiOrigin]);

  if (!Chat) {
    return null;
  }

  return (
    <ChatMountBoundary>
      <React.Suspense fallback={null}>
        <Chat />
      </React.Suspense>
    </ChatMountBoundary>
  );
}

export default function Root({children}) {
  return (
    <>
      {children}
      <BrowserOnly fallback={null}>{() => <WikiAIDevGate />}</BrowserOnly>
    </>
  );
}
