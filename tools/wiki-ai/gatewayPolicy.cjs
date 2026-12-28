'use strict';

const {lookupCountry} = require('./mmdbCountry.cjs');

const SUGGESTED_LIMITS = Object.freeze({
  ipRequestsPerMinute: 30,
  visitorRequestsPerMinute: 20,
  availabilityPerMinute: 120,
  ipSessionsPerHour: 6,
  visitorSessionsPerHour: 6,
  ipSessionsPerDay: 20,
  credentialIssuancePerHour: 10,
  globalSessionsPerMinute: 60,
  visitorChatConcurrency: 1,
  globalChatConcurrency: 20,
  ipTicketsPerHour: 10,
  visitorTicketsPerHour: 5,
  maxQuestionChars: 12000,
  maxBodyBytes: 65536,
});

const LIMIT_RANGES = {
  ipRequestsPerMinute: [1, 10000],
  visitorRequestsPerMinute: [1, 10000],
  availabilityPerMinute: [1, 10000],
  ipSessionsPerHour: [1, 1000],
  visitorSessionsPerHour: [1, 1000],
  ipSessionsPerDay: [1, 5000],
  credentialIssuancePerHour: [1, 1000],
  globalSessionsPerMinute: [1, 100000],
  visitorChatConcurrency: [1, 8],
  globalChatConcurrency: [1, 500],
  ipTicketsPerHour: [1, 100],
  visitorTicketsPerHour: [1, 50],
  maxQuestionChars: [1, 12000],
  maxBodyBytes: [1024, 262144],
};

// Optional limits keep their default when absent; a present value outside its range closes the gateway like any
// other invalid limit. chatConcurrencyMax defaults to globalChatConcurrency, so the adaptive limit never rises
// above the configured cap until a maximum is set; chatConcurrencyMin defaults to at most 4.
const OPTIONAL_LIMITS = {
  turnsPerConversation: {range: [1, 50], fallback: 5},
  maxVisitors: {range: [1000, 10000000], fallback: 1000000},
  globalAvailabilityPerMinute: {range: [1, 1000000], fallback: 3000},
  queueMax: {range: [0, 10000], fallback: 200},
  queueMaxWaitSeconds: {range: [5, 600], fallback: 90},
  chatConcurrencyMin: {range: [1, 2000], fallback: null},
  chatConcurrencyMax: {range: [1, 2000], fallback: null},
  workerChatConcurrency: {range: [1, 128], fallback: 8},
  tier1WaitSeconds: {range: [1, 600], fallback: 15},
  tier2WaitSeconds: {range: [1, 600], fallback: 45},
};

const BANNED_HEADERS = new Set([
  'accept',
  'accept-language',
  'authorization',
  'connection',
  'content-type',
  'cookie',
  'forwarded',
  'host',
  'x-forwarded-for',
  'origin',
  'referer',
  'referrer',
  'x-wiki-ai-visitor',
]);

function normalizeIpv4(text) {
  if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(text)) {
    return '';
  }
  const parts = text.split('.').map((part) => Number(part));
  if (parts.some((part) => !Number.isInteger(part) || part > 255)) {
    return '';
  }
  return parts.join('.');
}

function ipv6Groups(text) {
  let body = text;
  if (body.includes('.')) {
    const splitAt = body.lastIndexOf(':');
    if (splitAt < 0) {
      return null;
    }
    const v4 = normalizeIpv4(body.slice(splitAt + 1));
    if (!v4) {
      return null;
    }
    const bytes = v4.split('.').map((part) => Number(part));
    const left = ((bytes[0] << 8) | bytes[1]).toString(16);
    const right = ((bytes[2] << 8) | bytes[3]).toString(16);
    body = `${body.slice(0, splitAt + 1)}${left}:${right}`;
  }
  const halves = body.split('::');
  if (halves.length > 2) {
    return null;
  }
  const parseSide = (side) => {
    if (side === '') {
      return [];
    }
    const groups = side.split(':');
    if (groups.some((group) => !/^[0-9a-f]{1,4}$/.test(group))) {
      return null;
    }
    return groups.map((group) => Number.parseInt(group, 16));
  };
  const left = parseSide(halves[0]);
  if (!left) {
    return null;
  }
  if (halves.length === 1) {
    return left.length === 8 ? left : null;
  }
  const right = parseSide(halves[1]);
  if (!right || left.length + right.length > 7) {
    return null;
  }
  return [...left, ...new Array(8 - left.length - right.length).fill(0), ...right];
}

function normalizeIp(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim().toLowerCase();
  if (!text || text.includes('%') || text.includes('/') || /\s/.test(text)) {
    return '';
  }
  if (text.startsWith('::ffff:')) {
    const mapped = normalizeIpv4(text.slice('::ffff:'.length));
    if (mapped) {
      return mapped;
    }
  }
  if (!text.includes(':')) {
    return normalizeIpv4(text);
  }
  const groups = ipv6Groups(text);
  if (!groups) {
    return '';
  }
  if (groups[0] === 0 && groups[1] === 0 && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0xffff) {
    return `${(groups[6] >> 8) & 0xff}.${groups[6] & 0xff}.${(groups[7] >> 8) & 0xff}.${groups[7] & 0xff}`;
  }
  return groups.map((group) => group.toString(16)).join(':');
}

function normalizeIpList(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  const ips = [];
  for (const item of value) {
    const ip = normalizeIp(item);
    if (ip && !ips.includes(ip)) {
      ips.push(ip);
    }
  }
  return ips;
}

function safeHeaderName(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const name = value.trim().toLowerCase();
  if (!/^[a-z0-9-]{1,64}$/.test(name) || BANNED_HEADERS.has(name)) {
    return '';
  }
  return name;
}

function normalizeCountries(value) {
  if (!Array.isArray(value)) {
    return {values: [], all: false};
  }
  const countries = [];
  let all = false;
  for (const item of value) {
    if (typeof item !== 'string') {
      continue;
    }
    if (item.trim() === '*') {
      all = true;
      continue;
    }
    if (!/^[A-Za-z]{2}$/.test(item)) {
      continue;
    }
    const country = item.toUpperCase();
    if (!countries.includes(country)) {
      countries.push(country);
    }
  }
  return {values: countries, all};
}

function normalizeOpenUntil(value) {
  if (value == null || value === '') {
    return 0;
  }
  if (typeof value !== 'string') {
    return null;
  }
  const ms = Date.parse(value.trim());
  return Number.isFinite(ms) ? ms : null;
}

function normalizeOrigins(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  const origins = [];
  for (const item of value) {
    if (typeof item !== 'string' || item === '*' || item.includes('*')) {
      continue;
    }
    try {
      const url = new URL(item);
      if (url.origin !== item || url.username || url.password) {
        continue;
      }
      if (!origins.includes(url.origin)) {
        origins.push(url.origin);
      }
    } catch {
      // Ignore malformed origins instead of allowing them.
    }
  }
  return origins;
}

function normalizeCountryMode(value) {
  if (value == null || value === '') {
    return 'header';
  }
  if (typeof value !== 'string') {
    return '';
  }
  const mode = value.trim().toLowerCase();
  if (mode === 'header' || mode === 'geoip') {
    return mode;
  }
  return '';
}

function normalizeGeoipDatabase(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim();
  if (!text || text.length > 4096 || /[\0\r\n]/.test(text)) {
    return '';
  }
  const windows = /^[A-Za-z]:[\\/]/.test(text);
  if (windows) {
    return text;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(text) || text.startsWith('//') || text.startsWith('\\\\')) {
    return '';
  }
  if (!text.startsWith('/')) {
    return '';
  }
  return text;
}

function normalizeCountryCode(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim();
  if (!/^[A-Za-z]{2}$/.test(text)) {
    return '';
  }
  return text.toUpperCase();
}

function singleClientIp(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim();
  if (!text || text.includes(',') || /\s/.test(text)) {
    return '';
  }
  return normalizeIp(text);
}

function normalizeLimits(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const limits = {};
  let ok = true;
  for (const [key, range] of Object.entries(LIMIT_RANGES)) {
    const number = source[key];
    if (!Number.isInteger(number) || number < range[0] || number > range[1]) {
      ok = false;
      continue;
    }
    limits[key] = number;
  }
  for (const [key, {range, fallback}] of Object.entries(OPTIONAL_LIMITS)) {
    const number = source[key];
    if (number === undefined) {
      limits[key] = fallback;
      continue;
    }
    if (!Number.isInteger(number) || number < range[0] || number > range[1]) {
      ok = false;
      continue;
    }
    limits[key] = number;
  }
  if (limits.chatConcurrencyMax === null) {
    limits.chatConcurrencyMax = limits.globalChatConcurrency;
  }
  if (limits.chatConcurrencyMin === null) {
    limits.chatConcurrencyMin = Math.min(4, limits.chatConcurrencyMax || 4);
  }
  if (ok && (limits.chatConcurrencyMin > limits.chatConcurrencyMax || limits.tier1WaitSeconds > limits.tier2WaitSeconds)) {
    ok = false;
  }
  return {ok, values: limits};
}

function headerValue(req, name) {
  if (!name) {
    return '';
  }
  const value = req.headers[name];
  if (Array.isArray(value)) {
    return value.length === 1 ? String(value[0]) : '';
  }
  return typeof value === 'string' ? value : '';
}

function countryFromPolicy(policy, ip) {
  if (!ip || !policy) {
    return '';
  }
  if (policy.countryMode === 'geoip') {
    return lookupCountry(policy.geoipDatabase, ip);
  }
  return '';
}

function inspectClient(req, policy) {
  const peer = normalizeIp(req.socket && req.socket.remoteAddress);
  const trusted = Boolean(peer) && policy.trustedProxies.includes(peer);
  if (!trusted) {
    return {trusted: false, ip: peer, country: ''};
  }
  const ip = singleClientIp(headerValue(req, policy.clientIpHeader));
  if (policy.countryMode === 'geoip') {
    return {trusted: true, ip, country: countryFromPolicy(policy, ip)};
  }
  if (policy.countryMode === 'header') {
    return {
      trusted: true,
      ip,
      country: normalizeCountryCode(headerValue(req, policy.countryHeader)),
    };
  }
  return {trusted: true, ip, country: ''};
}

function countrySourceReady(policy) {
  if (policy.countryMode === 'geoip') {
    return Boolean(policy.geoipDatabase);
  }
  if (policy.countryMode === 'header') {
    return Boolean(policy.countryHeader);
  }
  return false;
}

function normalizeClientIpAllow(value) {
  if (value == null) {
    return {ok: true, values: []};
  }
  if (!Array.isArray(value)) {
    return {ok: false, values: []};
  }
  const ips = [];
  for (const item of value) {
    if (typeof item !== 'string') {
      return {ok: false, values: []};
    }
    const ip = normalizeIp(item);
    if (!ip) {
      return {ok: false, values: []};
    }
    if (!ips.includes(ip)) {
      ips.push(ip);
    }
  }
  return {ok: true, values: ips};
}

function isComplete(policy, runtime) {
  return Boolean(
    runtime &&
      typeof runtime.visitorSecret === 'string' &&
      runtime.visitorSecret.length >= 32 &&
      runtime.agentReady === true &&
      runtime.upstreamLoopback === true &&
      runtime.listenHost &&
      runtime.listenHost !== '0.0.0.0' &&
      policy.limitsOk === true &&
      policy.allowedOrigins.length > 0 &&
      policy.trustedProxies.length > 0 &&
      policy.clientIpHeader &&
      countrySourceReady(policy) &&
      policy.clientIpHeader !== policy.countryHeader &&
      (policy.countryAllow.length > 0 || policy.countryAllowAll === true) &&
      policy.openUntil !== null &&
      policy.clientIpAllowOk === true,
  );
}

function composePolicy(input, runtime) {
  const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const limits = normalizeLimits(source.limits);
  const clientIpAllow = normalizeClientIpAllow(source.clientIpAllow);
  const countries = normalizeCountries(source.countryAllow);
  const policy = {
    open: source.open === true,
    openUntil: normalizeOpenUntil(source.openUntil),
    emergencyClosed: source.emergencyClosed === true,
    supportEmailNotice: source.supportEmailNotice === true,
    trustedProxies: normalizeIpList(source.trustedProxies),
    clientIpHeader: safeHeaderName(source.clientIpHeader),
    countryMode: normalizeCountryMode(source.countryMode),
    countryHeader: safeHeaderName(source.countryHeader),
    geoipDatabase: normalizeGeoipDatabase(source.geoipDatabase),
    countryAllow: countries.values,
    countryAllowAll: countries.all,
    clientIpAllow: clientIpAllow.values,
    clientIpAllowOk: clientIpAllow.ok,
    allowedOrigins: normalizeOrigins(source.allowedOrigins),
    limits: limits.values,
    limitsOk: limits.ok,
    loadTiers: source.loadTiers !== false,
  };
  policy.complete = isComplete(policy, runtime);
  policy.effectiveOpen = policy.complete && policy.open === true && policy.emergencyClosed !== true;
  return policy;
}

function holdAllows(policy, now = Date.now()) {
  if (!policy || !policy.effectiveOpen || policy.openUntil == null) {
    return false;
  }
  if (policy.openUntil === 0) {
    return true;
  }
  return now < policy.openUntil;
}

function countryAllowed(policy, client, now = Date.now()) {
  const countryOpen = Boolean(
    holdAllows(policy, now) &&
      policy.clientIpAllowOk === true &&
      client &&
      client.trusted &&
      client.ip &&
      client.country &&
      (policy.countryAllowAll === true || policy.countryAllow.includes(client.country)),
  );
  if (!countryOpen) {
    return false;
  }
  if (!policy.clientIpAllow.length) {
    return true;
  }
  return policy.clientIpAllow.includes(client.ip);
}

function redactText(text, secrets) {
  let output = String(text);
  const values = Array.isArray(secrets) ? secrets : [];
  for (const secret of values) {
    if (typeof secret === 'string' && secret.length >= 8) {
      output = output.split(secret).join('[redacted]');
    }
  }
  output = output.replace(/wvv1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, '[redacted-visitor]');
  output = output.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[redacted-email]');
  return output;
}

module.exports = {
  SUGGESTED_LIMITS,
  OPTIONAL_LIMITS,
  normalizeIp,
  composePolicy,
  inspectClient,
  holdAllows,
  countryAllowed,
  redactText,
};
