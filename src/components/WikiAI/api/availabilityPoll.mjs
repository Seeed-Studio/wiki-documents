export const PANEL_STALE_MS = 60 * 1000;
export const POLL_MIN_MS = 4 * 60 * 1000;
export const POLL_MAX_MS = 6 * 60 * 1000;

export function pollDelayMs({retryAfterSeconds = 0, random = Math.random} = {}) {
  const roll = typeof random === 'function' ? random() : 0;
  const unit = Number.isFinite(roll) ? Math.min(1, Math.max(0, roll)) : 0;
  const jitter = POLL_MIN_MS + unit * (POLL_MAX_MS - POLL_MIN_MS);
  const retry = Number.isFinite(retryAfterSeconds) && retryAfterSeconds > 0 ? retryAfterSeconds * 1000 : 0;
  return Math.max(retry, jitter);
}

export function shouldRequestAvailability({
  force = false,
  streaming = false,
  visible = true,
  lastCheckedAt = 0,
  now = Date.now(),
  availability = null,
} = {}) {
  if (streaming) {
    return false;
  }
  if (!force && visible === false) {
    return false;
  }
  const retrySeconds = availability && availability.state === 'busy' ? availability.retryAfterSeconds || 0 : 0;
  if (lastCheckedAt && retrySeconds > 0 && now - lastCheckedAt < retrySeconds * 1000) {
    return false;
  }
  if (force && lastCheckedAt && now - lastCheckedAt <= PANEL_STALE_MS) {
    return false;
  }
  if (!force && lastCheckedAt && now - lastCheckedAt < POLL_MIN_MS) {
    return false;
  }
  return true;
}

export function nextPollWaitMs({
  streaming = false,
  visible = true,
  lastCheckedAt = 0,
  now = Date.now(),
  availability = null,
} = {}) {
  if (streaming) {
    return 15000;
  }
  if (visible === false) {
    return 0;
  }
  const since = lastCheckedAt ? now - lastCheckedAt : 0;
  const retrySeconds = availability && availability.state === 'busy' ? availability.retryAfterSeconds || 0 : 0;
  const retryLeft = retrySeconds > 0 ? Math.max(0, retrySeconds * 1000 - since) : 0;
  const pollLeft = lastCheckedAt ? Math.max(0, POLL_MIN_MS - since) : POLL_MIN_MS;
  return Math.max(retryLeft, pollLeft, 1000);
}
