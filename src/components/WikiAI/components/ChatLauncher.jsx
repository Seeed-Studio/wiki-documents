import React, {useEffect, useState} from 'react';
import {useWikiT} from '../uiContext.jsx';
import {markWelcomeInviteOpened} from '../welcomeInvite.mjs';
import capacity from '../capacity.module.css';
import styles from '../styles.module.css';
import WelcomeInvite from './WelcomeInvite';

const CHRISTMAS_HAT_START_MS = Date.parse('2026-12-23T00:00:00+08:00');
const CHRISTMAS_HAT_END_MS = Date.parse('2027-01-01T00:00:00+08:00');
const MAX_TIMEOUT_MS = 2147483647;

export function isChristmasHatActive(nowMs) {
  return Number.isFinite(nowMs) && nowMs >= CHRISTMAS_HAT_START_MS && nowMs < CHRISTMAS_HAT_END_MS;
}

function nextChristmasHatChangeAt(nowMs) {
  if (nowMs < CHRISTMAS_HAT_START_MS) {
    return CHRISTMAS_HAT_START_MS;
  }
  if (nowMs < CHRISTMAS_HAT_END_MS) {
    return CHRISTMAS_HAT_END_MS;
  }
  return 0;
}

function useChristmasHat() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let timer = 0;
    const clearTimer = () => {
      if (timer) {
        window.clearTimeout(timer);
        timer = 0;
      }
    };
    const sync = () => {
      const now = Date.now();
      setActive(isChristmasHatActive(now));
      clearTimer();
      const nextAt = nextChristmasHatChangeAt(now);
      if (!nextAt) {
        return;
      }
      const delay = Math.min(Math.max(nextAt - now, 0), MAX_TIMEOUT_MS);
      timer = window.setTimeout(sync, delay);
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        sync();
      }
    };
    sync();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimer();
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  return active;
}

function ChristmasHat() {
  return (
    <span className={styles.launcherHat} aria-hidden="true">
      <svg className={styles.launcherHatSvg} viewBox="0 0 42 34" focusable="false">
        <path
          fill="#c81e2a"
          d="M6.4 21.8c.6-8.8 7.4-16.6 17.4-18.2 4.8-.8 9.4 1.2 12.2 4.8-3.6 1.6-6.2 4.8-7 8.8-.4 1.8-.3 3.4.2 4.6H6.4z"
        />
        <path
          fill="#e4454d"
          d="M10.2 21.2c1.2-6.8 6.6-12.8 14.2-14.4 2.4 2.6 3.6 6.2 3.4 9.8-.1 1.6-.5 3.1-1.1 4.6H10.2z"
        />
        <ellipse cx="16.4" cy="23.4" rx="13.6" ry="4.7" fill="#f4efe6" />
        <ellipse cx="16.4" cy="22.6" rx="12.4" ry="3.5" fill="#ffffff" />
        <circle cx="35.4" cy="8.8" r="4.7" fill="#f3eee6" />
        <circle cx="34.6" cy="8" r="3.6" fill="#ffffff" />
      </svg>
    </span>
  );
}

export default function ChatLauncher({onOpen, availability}) {
  const t = useWikiT();
  const busy = availability?.state === 'busy';
  const slower = availability?.state === 'open' && availability.waitSeconds > 0;
  const showChristmasHat = useChristmasHat();
  const openChat = () => {
    if (busy) {
      return;
    }
    markWelcomeInviteOpened();
    if (typeof onOpen === 'function') {
      onOpen();
    }
  };
  return (
    <>
      {busy ? <p className={capacity.note}>{t('availability.highDemand')}</p> : null}
      {slower ? <p className={capacity.note}>{t('availability.longer')}</p> : null}
      {busy || slower ? null : (
        <WelcomeInvite availability={availability} christmasHat={showChristmasHat} onOpenChat={openChat} />
      )}
      <button
        type="button"
        className={[styles.launcher, busy ? capacity.launcherBusy : ''].filter(Boolean).join(' ')}
        onClick={busy ? undefined : openChat}
        disabled={busy}
        aria-label={t('launcher.open')}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.launcherIcon}>
          <path
            d="M5 6.5A3.5 3.5 0 0 1 8.5 3h7A3.5 3.5 0 0 1 19 6.5v6A3.5 3.5 0 0 1 15.5 16H10l-4.2 3.2c-.7.5-1.8 0-1.8-.9V6.5z"
            fill="currentColor"
          />
        </svg>
        {showChristmasHat ? <ChristmasHat /> : null}
      </button>
    </>
  );
}
