export function isWikiAiPocEnabled({wikiAiPocEnabled, nodeEnv, hostname}) {
  if (wikiAiPocEnabled !== true) {
    return false;
  }
  if (nodeEnv === 'production') {
    return false;
  }
  return hostname === 'localhost' || hostname === '127.0.0.1';
}

export function normalizeApiOrigin(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return '';
  }
  try {
    const url = new URL(value.trim());
    if (url.username || url.password || url.search || url.hash || (url.pathname !== '/' && url.pathname !== '')) {
      return '';
    }
    const loopback = url.protocol === 'http:' && (url.hostname === '127.0.0.1' || url.hostname === 'localhost');
    const production = url.protocol === 'https:' && url.hostname === 'omega-agent.seeed.cc' && url.port === '';
    if (!loopback && !production) {
      return '';
    }
    return url.origin;
  } catch {
    return '';
  }
}

function wholeSeconds(value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.min(Math.floor(value), 24 * 60 * 60);
}

function closedAvailability() {
  return {enabled: false, state: 'closed', waitSeconds: 0, retryAfterSeconds: 0, supportEmailNotice: false};
}

export function interpretRemoteAvailability(remote) {
  if (!remote || typeof remote !== 'object' || Array.isArray(remote)) {
    return closedAvailability();
  }
  const named = remote.state === 'open' || remote.state === 'busy' || remote.state === 'closed' ? remote.state : '';
  const state = named || (remote.enabled === true ? 'open' : 'closed');
  const waitSeconds = wholeSeconds(remote.waitSeconds);
  const retryAfterSeconds = wholeSeconds(remote.retryAfterSeconds);
  if (state === 'open') {
    return {
      enabled: true,
      state: 'open',
      waitSeconds,
      retryAfterSeconds: 0,
      supportEmailNotice: remote.supportEmailNotice === true,
    };
  }
  if (state === 'busy') {
    return {
      enabled: false,
      state: 'busy',
      waitSeconds,
      retryAfterSeconds: retryAfterSeconds || waitSeconds,
      supportEmailNotice: false,
    };
  }
  return closedAvailability();
}

export function resolveAvailability(input = {}) {
  if (Object.prototype.hasOwnProperty.call(input, 'remote') || input.remoteRequested === true) {
    return interpretRemoteAvailability(input.remote);
  }
  const enabled = isWikiAiPocEnabled({
    wikiAiPocEnabled: input.wikiAiPocEnabled,
    nodeEnv: input.nodeEnv,
    hostname: input.hostname,
  });
  return {
    enabled,
    state: enabled ? 'open' : 'closed',
    waitSeconds: 0,
    retryAfterSeconds: 0,
    supportEmailNotice: false,
  };
}
