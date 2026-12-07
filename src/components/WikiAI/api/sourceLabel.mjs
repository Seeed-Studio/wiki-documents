const URL_LABEL_LIMIT = 72;

function truncateMiddle(value, max) {
  const text = String(value || '');
  if (text.length <= max) {
    return text;
  }
  if (max < 5) {
    return text.slice(0, max);
  }
  const body = max - 1;
  const head = Math.ceil(body / 2);
  const tail = Math.floor(body / 2);
  return `${text.slice(0, head)}…${text.slice(text.length - tail)}`;
}

function sameResource(title, url) {
  if (title === url) {
    return true;
  }
  try {
    return new URL(title).href === new URL(url).href;
  } catch {
    return false;
  }
}

export function compactSourceUrl(url) {
  const value = typeof url === 'string' ? url : '';
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return truncateMiddle(value, URL_LABEL_LIMIT);
  }
  const host = parsed.hostname.replace(/^www\./i, '');
  const path = parsed.pathname === '/' ? '' : parsed.pathname;
  const tail = `${path}${parsed.search || ''}`;
  const combined = `${host}${tail}`;
  if (combined.length <= URL_LABEL_LIMIT) {
    return combined;
  }
  const budget = Math.max(12, URL_LABEL_LIMIT - host.length);
  return host + truncateMiddle(tail, budget);
}

export function sourceCardLabel(title, url) {
  const trimmed = typeof title === 'string' ? title.trim() : '';
  if (trimmed && !sameResource(trimmed, url)) {
    return trimmed;
  }
  return compactSourceUrl(url);
}
