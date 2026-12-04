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

export function interpretRemoteAvailability(remote) {
  if (!remote || typeof remote !== 'object' || Array.isArray(remote) || remote.enabled !== true) {
    return {enabled: false, supportEmailNotice: false};
  }
  return {enabled: true, supportEmailNotice: remote.supportEmailNotice === true};
}

export function resolveAvailability(input = {}) {
  if (Object.prototype.hasOwnProperty.call(input, 'remote') || input.remoteRequested === true) {
    return interpretRemoteAvailability(input.remote);
  }
  return {
    enabled: isWikiAiPocEnabled({
      wikiAiPocEnabled: input.wikiAiPocEnabled,
      nodeEnv: input.nodeEnv,
      hostname: input.hostname,
    }),
    supportEmailNotice: false,
  };
}
