import React, {useEffect, useRef, useState} from 'react';
import {isWikiAiDevTestPanel} from '../api/devPanel.mjs';
import {useWikiT} from '../uiContext.jsx';
import styles from '../styles.module.css';
import {
  WELCOME_INVITE_EVENT,
  WELCOME_INVITE_STORAGE_KEY,
  canOfferWelcomeInvite,
  canRestoreWelcomeInviteDisplay,
  clearWelcomeInviteRecord,
  createWelcomeInviteHoverFocusGuard,
  endWelcomeInviteDisplay,
  hasRecentWelcomeInviteChat,
  isAvailabilityConfirmed,
  isWelcomeInviteRemoteRestrictionActive,
  isWelcomeInviteSuppressed,
  markWelcomeInviteDismissed,
  markWelcomeInviteShown,
  pauseWelcomeInviteDisplay,
  readWelcomeInvitePageMemory,
  readWelcomeInviteRecord,
  resumeWelcomeInviteDisplay,
} from '../welcomeInvite.mjs';

function pageIsVisible() {
  return typeof document === 'undefined' || document.visibilityState === 'visible';
}

function currentOfferState(availability, chatOpen) {
  return canOfferWelcomeInvite({
    availability,
    availabilityConfirmed: isAvailabilityConfirmed(),
    chatOpen,
    pageVisible: pageIsVisible(),
  });
}

function currentlySuppressed() {
  return isWelcomeInviteSuppressed({
    record: readWelcomeInviteRecord(),
    recentChat: hasRecentWelcomeInviteChat(),
    page: readWelcomeInvitePageMemory(),
  });
}

export default function WelcomeInvite({availability, chatOpen = false, christmasHat = false, onOpenChat}) {
  const t = useWikiT();
  const [visible, setVisible] = useState(false);
  const rootRef = useRef(null);
  const visibleRef = useRef(false);
  const interactionRef = useRef(null);
  if (!interactionRef.current) {
    interactionRef.current = createWelcomeInviteHoverFocusGuard();
  }
  const hideTimerRef = useRef(0);
  const availabilityRef = useRef(availability);
  const chatOpenRef = useRef(chatOpen);
  const onOpenChatRef = useRef(onOpenChat);
  const interactingPauseRef = useRef(() => {});
  const interactingResumeRef = useRef(() => {});

  availabilityRef.current = availability;
  chatOpenRef.current = chatOpen;
  onOpenChatRef.current = onOpenChat;
  visibleRef.current = visible;

  useEffect(() => {
    const clearHide = () => {
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = 0;
      }
    };
    const hideBubble = (endDisplay) => {
      clearHide();
      if (endDisplay) {
        endWelcomeInviteDisplay();
      } else {
        pauseWelcomeInviteDisplay();
      }
      interactionRef.current.reset();
      visibleRef.current = false;
      setVisible(false);
    };
    const armHide = () => {
      if (!visibleRef.current || interactionRef.current.interacting() || !pageIsVisible()) {
        return;
      }
      const remaining = resumeWelcomeInviteDisplay();
      if (remaining <= 0) {
        hideBubble(true);
        return;
      }
      clearHide();
      hideTimerRef.current = window.setTimeout(() => {
        hideTimerRef.current = 0;
        if (interactionRef.current.interacting() || !pageIsVisible()) {
          pauseWelcomeInviteDisplay();
          return;
        }
        hideBubble(true);
      }, remaining);
    };
    const revealBubble = (recordShown) => {
      visibleRef.current = true;
      setVisible(true);
      if (recordShown) {
        markWelcomeInviteShown();
      } else {
        resumeWelcomeInviteDisplay();
      }
      armHide();
    };
    const sync = () => {
      const page = readWelcomeInvitePageMemory();
      if (chatOpenRef.current || page.opened || page.dismissed) {
        hideBubble(true);
        return;
      }
      if (
        (visibleRef.current || canRestoreWelcomeInviteDisplay()) &&
        isWelcomeInviteRemoteRestrictionActive(readWelcomeInviteRecord())
      ) {
        hideBubble(true);
        return;
      }
      const offer = currentOfferState(availabilityRef.current, chatOpenRef.current);
      if (!offer) {
        if (!pageIsVisible() && (visibleRef.current || canRestoreWelcomeInviteDisplay())) {
          pauseWelcomeInviteDisplay();
          clearHide();
          return;
        }
        if (visibleRef.current || canRestoreWelcomeInviteDisplay()) {
          hideBubble(true);
        }
        return;
      }
      if (canRestoreWelcomeInviteDisplay()) {
        if (!pageIsVisible()) {
          pauseWelcomeInviteDisplay();
          return;
        }
        if (!visibleRef.current) {
          revealBubble(false);
          return;
        }
        armHide();
        return;
      }
      if (visibleRef.current) {
        if (!pageIsVisible()) {
          pauseWelcomeInviteDisplay();
          clearHide();
          return;
        }
        armHide();
        return;
      }
      if (currentlySuppressed()) {
        hideBubble(true);
        return;
      }
      if (!pageIsVisible()) {
        return;
      }
      revealBubble(true);
    };

    const onVisibility = () => sync();
    const onAvailability = () => sync();
    const onInvite = () => sync();
    const onStorage = (event) => {
      if (!event || event.key === null || event.key === WELCOME_INVITE_STORAGE_KEY) {
        sync();
      }
    };

    if (isWikiAiDevTestPanel()) {
      window.__wikiAiClearWelcomeInvite = () => {
        interactionRef.current.reset();
        hideBubble(true);
        clearWelcomeInviteRecord();
        sync();
        return 'Cleared seeed-wiki-ai:welcome-invite:v1. The welcome bubble can appear again immediately if other rules allow it.';
      };
    }

    sync();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('wiki-ai-availability', onAvailability);
    window.addEventListener(WELCOME_INVITE_EVENT, onInvite);
    window.addEventListener('storage', onStorage);
    return () => {
      if (visibleRef.current || canRestoreWelcomeInviteDisplay()) {
        pauseWelcomeInviteDisplay();
      }
      clearHide();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('wiki-ai-availability', onAvailability);
      window.removeEventListener(WELCOME_INVITE_EVENT, onInvite);
      window.removeEventListener('storage', onStorage);
      if (window.__wikiAiClearWelcomeInvite) {
        delete window.__wikiAiClearWelcomeInvite;
      }
    };
  }, []);

  useEffect(() => {
    window.dispatchEvent(new Event(WELCOME_INVITE_EVENT));
  }, [availability, chatOpen]);

  const pauseAutoHide = () => {
    pauseWelcomeInviteDisplay();
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = 0;
    }
  };
  interactingPauseRef.current = pauseAutoHide;

  const resumeAutoHide = () => {
    const root = rootRef.current;
    if (root && root.contains(document.activeElement)) {
      interactionRef.current.onFocusIn();
    }
    if (!interactionRef.current.canResume(pageIsVisible()) || !visibleRef.current) {
      return;
    }
    const remaining = resumeWelcomeInviteDisplay();
    if (remaining <= 0) {
      endWelcomeInviteDisplay();
      visibleRef.current = false;
      setVisible(false);
      return;
    }
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = 0;
      if (interactionRef.current.interacting() || !pageIsVisible()) {
        pauseWelcomeInviteDisplay();
        return;
      }
      endWelcomeInviteDisplay();
      visibleRef.current = false;
      setVisible(false);
    }, remaining);
  };
  interactingResumeRef.current = resumeAutoHide;

  useEffect(() => {
    if (!visible) {
      return undefined;
    }
    const node = rootRef.current;
    if (!node) {
      return undefined;
    }
    const onFocusIn = () => {
      interactionRef.current.onFocusIn();
      interactingPauseRef.current();
    };
    const onFocusOut = (event) => {
      if (node.contains(event.relatedTarget)) {
        return;
      }
      interactionRef.current.onFocusOut(false);
      interactingResumeRef.current();
    };
    node.addEventListener('focusin', onFocusIn);
    node.addEventListener('focusout', onFocusOut);
    if (node.contains(document.activeElement)) {
      interactionRef.current.onFocusIn();
      interactingPauseRef.current();
    }
    return () => {
      node.removeEventListener('focusin', onFocusIn);
      node.removeEventListener('focusout', onFocusOut);
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className={[styles.welcomeInvite, christmasHat ? styles.welcomeInviteWithHat : ''].filter(Boolean).join(' ')}
      role="status"
      aria-live="polite"
      onMouseEnter={() => {
        interactionRef.current.onPointerEnter();
        pauseAutoHide();
      }}
      onMouseLeave={() => {
        interactionRef.current.onPointerLeave();
        resumeAutoHide();
      }}>
      <button
        type="button"
        className={styles.welcomeInviteBody}
        onClick={() => {
          visibleRef.current = false;
          setVisible(false);
          if (typeof onOpenChatRef.current === 'function') {
            onOpenChatRef.current();
          }
        }}>
        <strong className={styles.welcomeInviteTitle}>{t('welcomeInvite.title')}</strong>
        <span className={styles.welcomeInviteText}>{t('welcomeInvite.body')}</span>
      </button>
      <button
        type="button"
        className={styles.welcomeInviteClose}
        aria-label={t('welcomeInvite.close')}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          markWelcomeInviteDismissed();
          visibleRef.current = false;
          setVisible(false);
        }}>
        ×
      </button>
    </div>
  );
}
