import React, {useEffect, useState} from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {interpretRemoteAvailability, normalizeApiOrigin, resolveAvailability} from '../components/WikiAI/api/availability.mjs';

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

function WikiAIDevGate() {
  const {siteConfig} = useDocusaurusContext();
  const [Chat, setChat] = useState(null);
  const apiOrigin = normalizeApiOrigin(siteConfig.customFields?.wikiAiApiOrigin || '');

  useEffect(() => {
    let cancelled = false;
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
    const decide = async () => {
      if (!apiOrigin) {
        delete window.__WIKI_AI_API_ORIGIN__;
        window.__WIKI_AI_SUPPORT_EMAIL_NOTICE__ = false;
        const availability = resolveAvailability({
          wikiAiPocEnabled: siteConfig.customFields?.wikiAiPocEnabled === true,
          nodeEnv: process.env.NODE_ENV,
          hostname: window.location.hostname,
        });
        if (!availability.enabled) {
          setChat(null);
          return;
        }
        loadChat();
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
      const availability = interpretRemoteAvailability(remote);
      window.__WIKI_AI_SUPPORT_EMAIL_NOTICE__ = availability.supportEmailNotice === true;
      if (!availability.enabled) {
        setChat(null);
        return;
      }
      loadChat();
    };
    decide();
    const timer = apiOrigin ? window.setInterval(decide, 60000) : 0;
    return () => {
      cancelled = true;
      if (timer) {
        window.clearInterval(timer);
      }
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
