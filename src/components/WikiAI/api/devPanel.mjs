export function isWikiAiDevTestPanel({nodeEnv, hostname} = {}) {
  const env = nodeEnv === undefined ? process.env.NODE_ENV : nodeEnv;
  if (env === 'production') {
    return false;
  }
  let host = hostname;
  if (host === undefined) {
    host = typeof window === 'undefined' ? '' : window.location.hostname;
  }
  return host === 'localhost' || host === '127.0.0.1';
}
