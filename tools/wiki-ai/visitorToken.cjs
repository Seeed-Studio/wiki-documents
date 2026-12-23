'use strict';

const crypto = require('crypto');

const VISITOR_HEADER = 'X-Wiki-Ai-Visitor';
const VISITOR_ID = /^vis_[0-9a-f]{32}$/;
const JTI = /^[0-9a-f]{32}$/;

function signVisitorToken(payload, secret) {
  const body = Buffer.from(
    JSON.stringify({
      v: payload.v,
      j: payload.j,
      iat: payload.iat,
      exp: payload.exp,
    }),
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `wvv1.${body}.${sig}`;
}

function verifyVisitorToken(token, secret, now) {
  if (typeof token !== 'string' || token.length < 20 || token.length > 1500) {
    return null;
  }
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'wvv1' || !parts[1] || !parts[2]) {
    return null;
  }
  const expected = crypto.createHmac('sha256', secret).update(parts[1]).digest('base64url');
  const left = Buffer.from(expected);
  const right = Buffer.from(parts[2]);
  if (left.length !== right.length || !crypto.timingSafeEqual(left, right)) {
    return null;
  }
  let payload;
  try {
    payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
  if (!payload || typeof payload !== 'object') {
    return null;
  }
  if (!VISITOR_ID.test(payload.v) || !JTI.test(payload.j)) {
    return null;
  }
  if (!Number.isInteger(payload.iat) || !Number.isInteger(payload.exp)) {
    return null;
  }
  if (payload.iat > now + 60 * 1000 || payload.exp <= now) {
    return null;
  }
  return {v: payload.v, j: payload.j, iat: payload.iat, exp: payload.exp};
}

module.exports = {
  VISITOR_HEADER,
  VISITOR_ID,
  signVisitorToken,
  verifyVisitorToken,
};
