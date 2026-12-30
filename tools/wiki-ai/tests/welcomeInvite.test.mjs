import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {describe, it, beforeEach} from 'node:test';

await register(new URL('./jsx-loader.mjs', import.meta.url), import.meta.url);

const React = (await import('react')).default;
const {renderToStaticMarkup} = await import('react-dom/server');
const {DICTIONARIES, LOCALES, missingLocaleKeys, translate} = await import('../../../src/components/WikiAI/i18n.mjs');
const {STORAGE_KEY} = await import('../../../src/components/WikiAI/storage/conversation.mjs');
const {
  WELCOME_INVITE_AUTO_HIDE_MS,
  WELCOME_INVITE_DELAY_MS,
  beginWelcomeInviteDisplay,
  canRestoreWelcomeInviteDisplay,
  endWelcomeInviteDisplay,
  pauseWelcomeInviteDisplay,
  remainingWelcomeInviteHideMs,
  resumeWelcomeInviteDisplay,
  createWelcomeInviteHoverFocusGuard,
  WELCOME_INVITE_DISMISS_SUPPRESS_MS,
  WELCOME_INVITE_IDLE_SUPPRESS_MS,
  WELCOME_INVITE_OPEN_SUPPRESS_MS,
  WELCOME_INVITE_RECENT_CHAT_MS,
  WELCOME_INVITE_STORAGE_KEY,
  canOfferWelcomeInvite,
  clearWelcomeInviteRecord,
  hasRecentWelcomeInviteChat,
  isAvailabilityConfirmed,
  isWelcomeInviteAvailabilityReady,
  isWelcomeInviteSuppressed,
  isWelcomeInviteRemoteRestrictionActive,
  markWelcomeInviteDismissed,
  markWelcomeInviteOpened,
  markWelcomeInviteShown,
  parseWelcomeInviteRecord,
  readWelcomeInvitePageMemory,
  readWelcomeInviteRecord,
  resetWelcomeInviteRuntime,
  welcomeInviteSuppressUntil,
} = await import('../../../src/components/WikiAI/welcomeInvite.mjs');
const WelcomeInvite = (await import('../../../src/components/WikiAI/components/WelcomeInvite.jsx')).default;
const {WikiUiProvider} = await import('../../../src/components/WikiAI/uiContext.jsx');

function memoryStorage(seed = {}) {
  const data = new Map(Object.entries(seed));
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
    data,
  };
}

function throwingStorage() {
  return {
    getItem() {
      throw new Error('storage blocked');
    },
    setItem() {
      throw new Error('storage blocked');
    },
    removeItem() {
      throw new Error('storage blocked');
    },
  };
}

const openAvailability = {enabled: true, state: 'open', waitSeconds: 0};

beforeEach(() => {
  resetWelcomeInviteRuntime();
});

describe('welcome invite policy', () => {
  it('keeps the timing parameters centralized', () => {
    assert.equal(WELCOME_INVITE_DELAY_MS, 0);
    assert.equal(WELCOME_INVITE_AUTO_HIDE_MS, 15000);
    assert.equal(WELCOME_INVITE_IDLE_SUPPRESS_MS, 24 * 60 * 60 * 1000);
    assert.equal(WELCOME_INVITE_DISMISS_SUPPRESS_MS, 7 * 24 * 60 * 60 * 1000);
    assert.equal(WELCOME_INVITE_OPEN_SUPPRESS_MS, 30 * 24 * 60 * 60 * 1000);
    assert.equal(WELCOME_INVITE_RECENT_CHAT_MS, 30 * 24 * 60 * 60 * 1000);
    assert.equal(WELCOME_INVITE_STORAGE_KEY, 'seeed-wiki-ai:welcome-invite:v1');
    assert.notEqual(WELCOME_INVITE_STORAGE_KEY, STORAGE_KEY);
  });

  it('does not treat an unused empty conversation as recent chat usage', () => {
    const storage = memoryStorage({
      [STORAGE_KEY]: JSON.stringify({
        schemaVersion: 1,
        conversationId: 'conv_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        createdAt: 1,
        updatedAt: Date.now(),
        mode: 'mock',
        headId: null,
        messages: [],
      }),
    });
    assert.equal(hasRecentWelcomeInviteChat(Date.now(), storage), false);
  });

  it('suppresses the bubble when recent chat messages already exist', () => {
    const now = 1_700_000_000_000;
    const storage = memoryStorage({
      [STORAGE_KEY]: JSON.stringify({
        updatedAt: now - 2 * 24 * 60 * 60 * 1000,
        messages: [{id: 'm1'}],
      }),
    });
    assert.equal(hasRecentWelcomeInviteChat(now, storage), true);
    assert.equal(
      hasRecentWelcomeInviteChat(now - 2 * 24 * 60 * 60 * 1000 + WELCOME_INVITE_RECENT_CHAT_MS - 1, storage),
      true,
    );
    assert.equal(
      hasRecentWelcomeInviteChat(now - 2 * 24 * 60 * 60 * 1000 + WELCOME_INVITE_RECENT_CHAT_MS, storage),
      false,
    );
    const raw = storage.getItem(STORAGE_KEY);
    assert.equal(raw.includes('Looking for a guide'), false);
  });

  it('records a show only after the bubble is actually displayed', () => {
    const storage = memoryStorage();
    const now = 5_000;
    assert.equal(readWelcomeInviteRecord(storage).shownAt, 0);
    assert.equal(isWelcomeInviteSuppressed({record: readWelcomeInviteRecord(storage), now, page: readWelcomeInvitePageMemory()}), false);
    markWelcomeInviteShown(now, storage);
    const record = readWelcomeInviteRecord(storage);
    assert.equal(record.shownAt, now);
    assert.equal(record.dismissedAt, 0);
    assert.equal(record.openedAt, 0);
    assert.equal(JSON.parse(storage.getItem(WELCOME_INVITE_STORAGE_KEY)).shownAt, now);
    assert.equal(
      isWelcomeInviteSuppressed({
        record,
        now: now + WELCOME_INVITE_IDLE_SUPPRESS_MS - 1000,
        page: {shown: false, dismissed: false, opened: false},
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record,
        now: now + WELCOME_INVITE_IDLE_SUPPRESS_MS,
        page: {shown: false, dismissed: false, opened: false},
      }),
      false,
    );
  });

  it('keeps dismiss, open, and overlapping limits until every active restriction expires', () => {
    const storage = memoryStorage();
    const now = 9_000;
    const idlePage = {shown: false, dismissed: false, opened: false};
    markWelcomeInviteDismissed(now, storage);
    const dismissed = readWelcomeInviteRecord(storage);
    assert.equal(dismissed.dismissedAt, now);
    assert.equal(dismissed.shownAt, now);
    assert.equal(
      isWelcomeInviteSuppressed({
        record: dismissed,
        now: now + WELCOME_INVITE_IDLE_SUPPRESS_MS,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: dismissed,
        now: now + WELCOME_INVITE_DISMISS_SUPPRESS_MS - 1,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: dismissed,
        now: now + WELCOME_INVITE_DISMISS_SUPPRESS_MS,
        page: idlePage,
      }),
      false,
    );
    resetWelcomeInviteRuntime();
    markWelcomeInviteOpened(now + 1_000, storage);
    const opened = readWelcomeInviteRecord(storage);
    assert.equal(opened.openedAt, now + 1_000);
    assert.equal(
      isWelcomeInviteSuppressed({
        record: opened,
        now: now + 1_000 + WELCOME_INVITE_DISMISS_SUPPRESS_MS,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: opened,
        now: now + 1_000 + WELCOME_INVITE_OPEN_SUPPRESS_MS - 1,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: opened,
        now: now + 1_000 + WELCOME_INVITE_OPEN_SUPPRESS_MS,
        page: idlePage,
      }),
      false,
    );
    assert.equal(
      welcomeInviteSuppressUntil(opened, now),
      now + 1_000 + WELCOME_INVITE_OPEN_SUPPRESS_MS,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: opened,
        now: now + 1_000 + WELCOME_INVITE_OPEN_SUPPRESS_MS,
        recentChat: true,
        page: idlePage,
      }),
      true,
    );
  });

  it('updates shownAt on each new legitimate display and restarts the 24 hour window', () => {
    const storage = memoryStorage();
    const idlePage = {shown: false, dismissed: false, opened: false};
    const t0 = 1_700_000_000_000;
    markWelcomeInviteShown(t0, storage);
    assert.equal(readWelcomeInviteRecord(storage).shownAt, t0);
    resetWelcomeInviteRuntime();
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(storage),
        now: t0 + WELCOME_INVITE_IDLE_SUPPRESS_MS - 1000,
        page: idlePage,
      }),
      true,
    );

    const t1 = t0 + WELCOME_INVITE_IDLE_SUPPRESS_MS;
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(storage),
        now: t1,
        page: idlePage,
      }),
      false,
    );
    markWelcomeInviteShown(t1, storage);
    const second = readWelcomeInviteRecord(storage);
    assert.equal(second.shownAt, t1);
    assert.equal(second.dismissedAt, 0);
    assert.equal(second.openedAt, 0);

    resetWelcomeInviteRuntime();
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(storage),
        now: t1 + 20_000,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(storage),
        now: t1 + 60 * 60 * 1000,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(storage),
        now: t1 + WELCOME_INVITE_IDLE_SUPPRESS_MS - 1000,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(storage),
        now: t1 + WELCOME_INVITE_IDLE_SUPPRESS_MS,
        page: idlePage,
      }),
      false,
    );

    const t2 = t1 + WELCOME_INVITE_IDLE_SUPPRESS_MS;
    markWelcomeInviteShown(t2, storage);
    const third = readWelcomeInviteRecord(storage);
    assert.equal(third.shownAt, t2);
    resetWelcomeInviteRuntime();
    assert.equal(
      isWelcomeInviteSuppressed({
        record: third,
        now: t2 + WELCOME_INVITE_IDLE_SUPPRESS_MS - 1000,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: third,
        now: t2 + WELCOME_INVITE_IDLE_SUPPRESS_MS,
        page: idlePage,
      }),
      false,
    );
  });

  it('restarts the 24 hour window after dismiss and open limits expire', () => {
    const idlePage = {shown: false, dismissed: false, opened: false};
    const dismissedStorage = memoryStorage();
    const dismissedAt = 2_000_000;
    markWelcomeInviteDismissed(dismissedAt, dismissedStorage);
    resetWelcomeInviteRuntime();
    const afterDismiss = dismissedAt + WELCOME_INVITE_DISMISS_SUPPRESS_MS;
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(dismissedStorage),
        now: afterDismiss,
        page: idlePage,
      }),
      false,
    );
    markWelcomeInviteShown(afterDismiss, dismissedStorage);
    const dismissedShown = readWelcomeInviteRecord(dismissedStorage);
    assert.equal(dismissedShown.shownAt, afterDismiss);
    assert.equal(dismissedShown.dismissedAt, dismissedAt);
    assert.equal(dismissedShown.openedAt, 0);
    resetWelcomeInviteRuntime();
    assert.equal(
      isWelcomeInviteSuppressed({
        record: dismissedShown,
        now: afterDismiss + WELCOME_INVITE_IDLE_SUPPRESS_MS - 1000,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: dismissedShown,
        now: afterDismiss + WELCOME_INVITE_IDLE_SUPPRESS_MS,
        page: idlePage,
      }),
      false,
    );

    const openedStorage = memoryStorage();
    const openedAt = 3_000_000;
    markWelcomeInviteOpened(openedAt, openedStorage);
    resetWelcomeInviteRuntime();
    const afterOpen = openedAt + WELCOME_INVITE_OPEN_SUPPRESS_MS;
    assert.equal(
      isWelcomeInviteSuppressed({
        record: readWelcomeInviteRecord(openedStorage),
        now: afterOpen,
        page: idlePage,
      }),
      false,
    );
    markWelcomeInviteShown(afterOpen, openedStorage);
    const openedShown = readWelcomeInviteRecord(openedStorage);
    assert.equal(openedShown.shownAt, afterOpen);
    assert.equal(openedShown.openedAt, openedAt);
    assert.equal(openedShown.dismissedAt, 0);
    resetWelcomeInviteRuntime();
    assert.equal(
      isWelcomeInviteSuppressed({
        record: openedShown,
        now: afterOpen + 20_000,
        page: idlePage,
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: openedShown,
        now: afterOpen + WELCOME_INVITE_IDLE_SUPPRESS_MS,
        page: idlePage,
      }),
      false,
    );
  });

  it('does not extend stored suppress windows after refresh or remount', () => {
    const storage = memoryStorage();
    const now = 20_000;
    markWelcomeInviteShown(now, storage);
    const first = readWelcomeInviteRecord(storage);
    resetWelcomeInviteRuntime();
    markWelcomeInviteShown(now + 5_000, storage);
    const afterRemount = readWelcomeInviteRecord(storage);
    assert.equal(afterRemount.shownAt, first.shownAt);
    assert.equal(
      isWelcomeInviteSuppressed({
        record: afterRemount,
        now: now + WELCOME_INVITE_IDLE_SUPPRESS_MS - 1000,
        page: {shown: false, dismissed: false, opened: false},
      }),
      true,
    );
    assert.equal(
      isWelcomeInviteSuppressed({
        record: afterRemount,
        now: now + WELCOME_INVITE_IDLE_SUPPRESS_MS,
        page: {shown: false, dismissed: false, opened: false},
      }),
      false,
    );
  });

  it('does not re-offer the bubble after a remount on the same page', () => {
    const storage = memoryStorage();
    markWelcomeInviteShown(1000, storage);
    assert.equal(readWelcomeInvitePageMemory().shown, true);
    assert.equal(
      isWelcomeInviteSuppressed({
        record: {v: 1, shownAt: 0, dismissedAt: 0, openedAt: 0},
        now: 2000,
        page: readWelcomeInvitePageMemory(),
      }),
      true,
    );
  });

  it('keeps the current display active across a remount and continues the remaining hide time', () => {
    beginWelcomeInviteDisplay(1000);
    assert.equal(canRestoreWelcomeInviteDisplay(), true);
    assert.equal(remainingWelcomeInviteHideMs(4000), 12000);
    assert.equal(pauseWelcomeInviteDisplay(4000), 12000);
    assert.equal(remainingWelcomeInviteHideMs(9000), 12000);
    assert.equal(resumeWelcomeInviteDisplay(9000), 12000);
    assert.equal(remainingWelcomeInviteHideMs(12000), 9000);
    endWelcomeInviteDisplay();
    assert.equal(canRestoreWelcomeInviteDisplay(), false);
    assert.equal(readWelcomeInvitePageMemory().shown, true);
  });

  it('falls back to memory when localStorage throws', () => {
    const storage = throwingStorage();
    markWelcomeInviteShown(1234, storage);
    const record = readWelcomeInviteRecord(storage);
    assert.equal(record.shownAt, 1234);
    assert.equal(
      isWelcomeInviteSuppressed({
        record,
        now: 2000,
        page: readWelcomeInvitePageMemory(),
      }),
      true,
    );
    clearWelcomeInviteRecord(storage);
    assert.equal(readWelcomeInviteRecord(storage).shownAt, 0);
  });

  it('hides the bubble for busy, closed, waiting, unconfirmed, and open chat states', () => {
    assert.equal(isWelcomeInviteAvailabilityReady(openAvailability, true), true);
    assert.equal(isWelcomeInviteAvailabilityReady({enabled: false, state: 'busy', waitSeconds: 30}, true), false);
    assert.equal(isWelcomeInviteAvailabilityReady({enabled: false, state: 'closed'}, true), false);
    assert.equal(isWelcomeInviteAvailabilityReady({enabled: true, state: 'open', waitSeconds: 8}, true), false);
    assert.equal(isWelcomeInviteAvailabilityReady(openAvailability, false), false);
    assert.equal(
      canOfferWelcomeInvite({
        availability: openAvailability,
        availabilityConfirmed: true,
        chatOpen: true,
        pageVisible: true,
      }),
      false,
    );
    assert.equal(
      canOfferWelcomeInvite({
        availability: openAvailability,
        availabilityConfirmed: true,
        chatOpen: false,
        pageVisible: false,
      }),
      false,
    );
    assert.equal(isAvailabilityConfirmed({}), false);
    assert.equal(
      isAvailabilityConfirmed({
        __WIKI_AI_AVAILABILITY__: openAvailability,
        __WIKI_AI_AVAILABILITY_AT__: 10,
      }),
      true,
    );
  });

  it('clears only the welcome invite key', () => {
    const storage = memoryStorage({
      [STORAGE_KEY]: '{"messages":[{"id":"keep"}]}',
      [WELCOME_INVITE_STORAGE_KEY]: JSON.stringify({v: 1, shownAt: 1, dismissedAt: 0, openedAt: 0}),
    });
    clearWelcomeInviteRecord(storage);
    assert.equal(storage.getItem(WELCOME_INVITE_STORAGE_KEY), null);
    assert.equal(storage.getItem(STORAGE_KEY), '{"messages":[{"id":"keep"}]}');
    assert.deepEqual(parseWelcomeInviteRecord('{"v":2}'), {v: 1, shownAt: 0, dismissedAt: 0, openedAt: 0});
  });
});

describe('welcome invite copy and presentation', () => {
  it('keeps the five locale strings complete', () => {
    const expected = {
      en: ['👋 Hey there!', 'Looking for a guide or stuck on a step? Just ask!', 'Close greeting'],
      'zh-CN': ['👋 嗨！', '在找教程，还是卡在哪一步了？随时问我！', '关闭欢迎气泡'],
      ja: ['👋 こんにちは！', 'ガイドをお探しですか？手順で迷ったら、気軽に聞いてくださいね！', 'あいさつを閉じる'],
      es: ['👋 ¡Hola!', '¿Buscas una guía o te has atascado en algún paso? ¡Pregúntame!', 'Cerrar saludo'],
      'pt-BR': ['👋 Oi!', 'Procurando um guia ou travou em alguma etapa? É só perguntar!', 'Fechar saudação'],
    };
    for (const locale of LOCALES) {
      assert.deepEqual(missingLocaleKeys(locale), []);
      assert.equal(translate(locale, 'welcomeInvite.title'), expected[locale][0]);
      assert.equal(translate(locale, 'welcomeInvite.body'), expected[locale][1]);
      assert.equal(translate(locale, 'welcomeInvite.close'), expected[locale][2]);
      assert.equal(DICTIONARIES[locale]['welcomeInvite.title'].startsWith('👋 '), true);
    }
  });

  it('renders nothing during SSR and keeps launcher compatibility', () => {
    const html = renderToStaticMarkup(
      React.createElement(
        WikiUiProvider,
        {value: {t: (key) => translate('zh-CN', key)}},
        React.createElement(WelcomeInvite, {availability: openAvailability, onOpenChat() {}}),
      ),
    );
    assert.equal(html, '');
    const launcher = readFileSync(new URL('../../../src/components/WikiAI/components/ChatLauncher.jsx', import.meta.url), 'utf8');
    const invite = readFileSync(new URL('../../../src/components/WikiAI/components/WelcomeInvite.jsx', import.meta.url), 'utf8');
    const css = readFileSync(new URL('../../../src/components/WikiAI/styles.module.css', import.meta.url), 'utf8');
    const wikiAi = readFileSync(new URL('../../../src/components/WikiAI/WikiAI.jsx', import.meta.url), 'utf8');
    assert.match(launcher, /CHRISTMAS_HAT_END_MS = Date.parse\('2027-01-01T00:00:00\+08:00'\)/);
    assert.match(launcher, /WelcomeInvite/);
    assert.match(launcher, /markWelcomeInviteOpened/);
    assert.equal(launcher.includes('createAgentSession'), false);
    assert.equal(invite.includes('WELCOME_INVITE_DELAY_MS'), false);
    assert.equal(invite.includes('delayTimerRef'), false);
    assert.match(invite, /visibilitychange/);
    assert.match(invite, /canRestoreWelcomeInviteDisplay/);
    assert.match(invite, /isWikiAiDevTestPanel/);
    assert.match(invite, /prefers-reduced-motion|welcomeInvite/);
    assert.equal(invite.includes('createAgentSession'), false);
    assert.equal(invite.includes('after 3 seconds'), false);
    assert.match(css, /\.welcomeInvite \{/);
    assert.match(css, /width: min\(295px, calc\(100vw - 48px\)\)/);
    assert.match(css, /welcomeInviteRise 250ms/);
    assert.match(css, /prefers-reduced-motion: reduce/);
    assert.match(css, /html\[data-theme='dark'\]\) \.welcomeInvite/);
    assert.match(css, /max-width: 720px/);
    assert.match(css, /\.welcomeInviteWithHat/);
    assert.match(css, /bottom: 162px/);
    assert.equal(wikiAi.includes('welcomeInvite'), false);
    assert.match(launcher, /CHRISTMAS_HAT_START_MS = Date.parse\('2026-12-23T00:00:00\+08:00'\)/);
    assert.match(launcher, /nowMs >= CHRISTMAS_HAT_START_MS && nowMs < CHRISTMAS_HAT_END_MS/);
  });

  it('keeps the hide countdown paused while hover or focus remains', () => {
    const guard = createWelcomeInviteHoverFocusGuard();
    guard.onPointerEnter();
    guard.onFocusIn();
    guard.onFocusOut(false);
    assert.equal(guard.interacting(), true);
    assert.equal(guard.canResume(true), false);

    guard.reset();
    guard.onFocusIn();
    guard.onPointerEnter();
    guard.onPointerLeave();
    assert.equal(guard.interacting(), true);
    assert.equal(guard.canResume(true), false);

    guard.onFocusOut(false);
    assert.equal(guard.interacting(), false);
    assert.equal(guard.canResume(true), true);
    assert.equal(guard.canResume(false), false);

    guard.onPointerEnter();
    guard.onPointerEnter();
    assert.equal(guard.canResume(true), false);
    guard.onPointerLeave();
    guard.onPointerLeave();
    assert.equal(guard.canResume(true), true);

    const invite = readFileSync(new URL('../../../src/components/WikiAI/components/WelcomeInvite.jsx', import.meta.url), 'utf8');
    assert.match(invite, /createWelcomeInviteHoverFocusGuard/);
    assert.match(invite, /onMouseEnter/);
    assert.match(invite, /onMouseLeave/);
    assert.match(invite, /focusin/);
    assert.match(invite, /focusout/);
    assert.equal(invite.includes('interactingRef'), false);

    beginWelcomeInviteDisplay(1000);
    assert.equal(pauseWelcomeInviteDisplay(4000), 12000);
    assert.equal(pauseWelcomeInviteDisplay(8000), 12000);
    assert.equal(resumeWelcomeInviteDisplay(9000), 12000);
    assert.equal(resumeWelcomeInviteDisplay(10000), 11000);
    assert.equal(remainingWelcomeInviteHideMs(10000), 11000);
  });

  it('ends a visible or paused bubble when another tab writes open or dismiss limits', () => {
    const storage = memoryStorage();
    const t0 = 50_000;
    markWelcomeInviteShown(t0, storage);
    assert.equal(pauseWelcomeInviteDisplay(t0 + 3000), 12000);
    assert.equal(remainingWelcomeInviteHideMs(t0 + 33000), 12000);
    assert.equal(resumeWelcomeInviteDisplay(t0 + 33000), 12000);
    assert.equal(canRestoreWelcomeInviteDisplay(), true);
    assert.equal(isWelcomeInviteRemoteRestrictionActive(readWelcomeInviteRecord(storage), t0 + 33000), false);

    storage.setItem(
      WELCOME_INVITE_STORAGE_KEY,
      JSON.stringify({v: 1, shownAt: t0, dismissedAt: 0, openedAt: t0 + 4000}),
    );
    const opened = readWelcomeInviteRecord(storage);
    assert.equal(opened.openedAt, t0 + 4000);
    assert.equal(isWelcomeInviteRemoteRestrictionActive(opened, t0 + 33000), true);
    assert.equal(
      isWelcomeInviteSuppressed({
        record: {...opened, shownAt: 0},
        now: t0 + 33000,
        page: {shown: false, dismissed: false, opened: false},
      }),
      true,
    );
    endWelcomeInviteDisplay();
    assert.equal(canRestoreWelcomeInviteDisplay(), false);
    assert.equal(remainingWelcomeInviteHideMs(t0 + 33000), 0);

    resetWelcomeInviteRuntime();
    markWelcomeInviteShown(t0, storage);
    pauseWelcomeInviteDisplay(t0 + 3000);
    storage.setItem(
      WELCOME_INVITE_STORAGE_KEY,
      JSON.stringify({v: 1, shownAt: t0, dismissedAt: t0 + 5000, openedAt: 0}),
    );
    const dismissed = readWelcomeInviteRecord(storage);
    assert.equal(isWelcomeInviteRemoteRestrictionActive(dismissed, t0 + 8000), true);
    assert.equal(isWelcomeInviteRemoteRestrictionActive({v: 1, shownAt: t0, dismissedAt: 0, openedAt: 0}, t0 + 1000), false);

    const invite = readFileSync(new URL('../../../src/components/WikiAI/components/WelcomeInvite.jsx', import.meta.url), 'utf8');
    assert.match(invite, /isWelcomeInviteRemoteRestrictionActive/);
    assert.match(invite, /canRestoreWelcomeInviteDisplay/);
    const remoteIndex = invite.indexOf('isWelcomeInviteRemoteRestrictionActive');
    const restoreIndex = invite.indexOf('if (canRestoreWelcomeInviteDisplay())');
    assert.equal(remoteIndex > -1 && restoreIndex > remoteIndex, true);
  });
});
