export function normalizeQuota(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }
  const {limit, used, remaining, exhausted} = value;
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return null;
  }
  if (!Number.isInteger(used) || used < 0 || !Number.isInteger(remaining) || remaining < 0) {
    return null;
  }
  if (typeof exhausted !== 'boolean') {
    return null;
  }
  if (used + remaining !== limit || exhausted !== (remaining === 0)) {
    return null;
  }
  return {limit, used, remaining, exhausted};
}

export function initialMockQuota() {
  return {limit: 5, used: 0, remaining: 5, exhausted: false};
}

export function consumeMockQuota(quota) {
  const current = normalizeQuota(quota) || initialMockQuota();
  if (current.limit !== 5 || current.exhausted) {
    return current;
  }
  const used = current.used + 1;
  const remaining = current.limit - used;
  return {limit: 5, used, remaining, exhausted: remaining === 0};
}

export function isQuotaExhausted(quota) {
  const parsed = normalizeQuota(quota);
  return Boolean(parsed && parsed.exhausted);
}

export function shouldShowRemaining(quota) {
  const parsed = normalizeQuota(quota);
  return Boolean(parsed && parsed.exhausted === false);
}

export function quotaFromHttpStatus() {
  return null;
}

export function limitActions(supportAvailable) {
  return supportAvailable === true ? ['new-chat', 'support'] : ['new-chat'];
}
