'use strict';

const crypto = require('crypto');

const PUBLIC_ID = /^[A-Za-z0-9_-]{1,80}$/;
const BUSY_MESSAGE =
  'The assistant is busy with another reply, or the service is at capacity. This is not a conversation limit.';
const SESSION_MESSAGE = 'This chat is no longer available on the server. Start a new chat to continue.';
const ACTIVITY_STEPS = new Set(['understand', 'docs', 'verify', 'write']);
const MODEL_PROFILES = new Set(['default', 'flash', 'pro']);
const ACTIVITY_LABEL_MAX = 200;
const ACTIVITY_DESCRIPTION_MAX = 500;
const ACTIVITY_ELAPSED_MAX = 30 * 60 * 1000;
const ACTIVITY_LIMIT = 4;
const PUBLIC_STREAM_ERROR = 'The response did not finish.';
const SENSITIVE_ERROR_TEXT =
  /bearer\s+[a-z0-9\-._~+/]+=*|authorization\s*:\s*\S|(?:api[_-]?key|client[_-]?secret|access[_-]?token|session[_-]?token|password)\s*[:=]\s*\S|[a-z]:\\|\/(?:home|var|usr|opt|etc|root|users|node_modules)\/|\n\s*at\s+|-----BEGIN |sk-[a-z0-9]/i;
const ACTIVITY_MILESTONES = [
  {
    step: 'understand',
    label: 'Understanding your question',
    description: 'I\u2019m identifying what you need help with.',
    elapsedMs: 29,
  },
  {
    step: 'docs',
    label: 'Finding relevant information',
    description: 'I\u2019m looking for sources that can answer your question.',
    elapsedMs: 4897,
  },
  {
    step: 'verify',
    label: 'Checking the details',
    description: 'I\u2019m checking which information applies to your request.',
    elapsedMs: 6325,
  },
  {
    step: 'write',
    label: 'Writing your answer',
    description: 'I\u2019m putting the findings together and noting anything that still needs confirmation.',
    elapsedMs: 27221,
  },
];

function randomHex(size) {
  return crypto.randomBytes(size).toString('hex');
}

function isPublicId(value) {
  return typeof value === 'string' && PUBLIC_ID.test(value);
}

function isSafeHttpUrl(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 2000 || /[\u0000-\u0020\\]/.test(value)) {
    return false;
  }
  try {
    const url = new URL(value);
    return (url.protocol === 'http:' || url.protocol === 'https:') && !url.username && !url.password;
  } catch {
    return false;
  }
}

function publicSource(entry) {
  if (typeof entry === 'string') {
    return isSafeHttpUrl(entry) ? entry : '';
  }
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return '';
  }
  for (const value of Object.values(entry)) {
    if (typeof value === 'string' && isSafeHttpUrl(value)) {
      return value;
    }
  }
  return '';
}

function publicText(value, max) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim();
  if (!text || text.length > max || /[\u0000-\u001F\u007F]/.test(text)) {
    return '';
  }
  return text;
}

function publicElapsedMs(value) {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value > ACTIVITY_ELAPSED_MAX) {
    return null;
  }
  return value;
}

function publicActivityEntry(entry) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry) || !ACTIVITY_STEPS.has(entry.step)) {
    return null;
  }
  const label = publicText(entry.label, ACTIVITY_LABEL_MAX);
  const elapsedMs = publicElapsedMs(entry.elapsedMs);
  if (!label || elapsedMs == null) {
    return null;
  }
  const activity = {step: entry.step, label, elapsedMs};
  if (Object.prototype.hasOwnProperty.call(entry, 'description') && entry.description != null && entry.description !== '') {
    const description = publicText(entry.description, ACTIVITY_DESCRIPTION_MAX);
    if (description) {
      activity.description = description;
    }
  }
  return activity;
}

function publicActivityList(list) {
  if (!Array.isArray(list)) {
    return null;
  }
  const found = [];
  const seen = new Set();
  for (const entry of list) {
    if (found.length >= ACTIVITY_LIMIT) {
      break;
    }
    const activity = publicActivityEntry(entry);
    if (!activity || seen.has(activity.step)) {
      continue;
    }
    seen.add(activity.step);
    found.push(activity);
  }
  return found;
}

function isPublicStreamError(value) {
  if (typeof value !== 'string') {
    return false;
  }
  const text = value.trim();
  return Boolean(text) && text.length <= 300 && !/[\r\n]/.test(text) && !SENSITIVE_ERROR_TEXT.test(text);
}

function publicStreamErrorMessage(event) {
  const candidates = [];
  if (event && typeof event.message === 'string') {
    candidates.push(event.message);
  }
  if (event && typeof event.error === 'string') {
    candidates.push(event.error);
  } else if (event && event.error && typeof event.error === 'object' && typeof event.error.message === 'string') {
    candidates.push(event.error.message);
  }
  for (const candidate of candidates) {
    const text = candidate.trim();
    if (isPublicStreamError(text)) {
      return text;
    }
  }
  return PUBLIC_STREAM_ERROR;
}

function publicAgentEvent(event) {
  if (!event || typeof event !== 'object') {
    return null;
  }
  if (event.type === 'answer_delta' && typeof event.delta === 'string' && event.delta) {
    return {type: 'answer_delta', delta: event.delta};
  }
  if (event.type === 'answer_reset') {
    return {type: 'answer_reset'};
  }
  if (event.type === 'activity') {
    const activity = publicActivityEntry(event);
    return activity ? {type: 'activity', ...activity} : null;
  }
  if (event.type === 'error') {
    return {type: 'error', message: publicStreamErrorMessage(event)};
  }
  if (event.type !== 'result' || !event.result || !event.result.reply) {
    return null;
  }
  const sources = Array.isArray(event.result.reply.sources) ? event.result.reply.sources : [];
  const result = {
    conversationId: event.result.conversationId,
    turnId: event.result.turnId,
    attemptId: event.result.attemptId,
    reply: {
      text: event.result.reply.text,
      unsupported: [],
      sources: sources
        .map((entry) => {
          const url = publicSource(entry);
          return url ? {url} : null;
        })
        .filter(Boolean),
    },
    actions: {
      feedbackAvailable: event.result.actions?.feedbackAvailable === true,
      supportAvailable: event.result.actions?.supportAvailable === true,
    },
  };
  if (MODEL_PROFILES.has(event.result.model)) {
    result.model = event.result.model;
  }
  if (Object.prototype.hasOwnProperty.call(event.result, 'activity')) {
    const activity = publicActivityList(event.result.activity);
    if (activity) {
      result.activity = activity;
    }
  }
  return {type: 'result', result};
}

function createPublicEventStream() {
  const seen = new Set();
  return function publish(event) {
    const next = publicAgentEvent(event);
    if (!next || next.type !== 'activity') {
      return next;
    }
    if (seen.has(next.step)) {
      return null;
    }
    seen.add(next.step);
    return next;
  };
}

function activityEvent(entry) {
  const event = {
    type: 'activity',
    step: entry.step,
    label: entry.label,
    elapsedMs: entry.elapsedMs,
  };
  if (entry.description) {
    event.description = entry.description;
  }
  return event;
}

function activitySnapshot(entries) {
  return entries.map((entry) => {
    const item = {step: entry.step, label: entry.label, elapsedMs: entry.elapsedMs};
    if (entry.description) {
      item.description = entry.description;
    }
    return item;
  });
}

function resultEvent(session, turnId, attemptId, text, activity, model) {
  const result = {
    conversationId: session.conversationId,
    turnId,
    attemptId,
    reply: {
      text,
      unsupported: [],
      sources: [{url: 'https://wiki.seeedstudio.com/'}, {url: 'javascript:alert(1)'}, {note: 'hidden'}],
    },
    actions: {
      feedbackAvailable: true,
      supportAvailable: true,
    },
  };
  if (MODEL_PROFILES.has(model)) {
    result.model = model;
  }
  if (activity) {
    result.activity = activity;
  }
  return {type: 'result', result};
}

function scriptFor(session, turnId, attemptId, message, model) {
  if (message === 'simulate-reset' || message === 'simulate-activity-reset') {
    const milestones = [ACTIVITY_MILESTONES[0], ACTIVITY_MILESTONES[1]];
    return [
      ...milestones.map(activityEvent),
      {type: 'answer_delta', delta: 'Draft'},
      {type: 'answer_reset'},
      {type: 'answer_delta', delta: 'Use the'},
      {type: 'trace', secret: session.token},
      {type: 'answer_delta', delta: ' guide.'},
      resultEvent(session, turnId, attemptId, 'Use the guide.', undefined, model),
    ];
  }
  if (message === 'simulate-error') {
    return [
      {type: 'answer_delta', delta: 'Partial'},
      {type: 'error', message: 'The assistant could not finish.', token: session.token, trace: 'hidden'},
    ];
  }
  if (message === 'simulate-activity-error') {
    return [
      activityEvent(ACTIVITY_MILESTONES[0]),
      {type: 'answer_delta', delta: 'Partial'},
      {
        type: 'error',
        error: 'Error: fail\n    at run (/home/app/agent.js:10:5)',
        token: session.token,
        trace: 'hidden',
      },
    ];
  }
  if (message === 'simulate-cut') {
    return [{type: 'answer_delta', delta: 'Partial'}, {type: 'trace', secret: session.token}];
  }
  if (message === 'simulate-activity-partial') {
    const milestones = [ACTIVITY_MILESTONES[0], ACTIVITY_MILESTONES[2]];
    const verify = {...milestones[1]};
    delete verify.description;
    return [
      activityEvent(milestones[0]),
      activityEvent(verify),
      {type: 'answer_delta', delta: 'Use the guide.'},
      resultEvent(session, turnId, attemptId, 'Use the guide.', activitySnapshot([milestones[0], verify]), model),
    ];
  }
  if (message === 'simulate-activity-invalid') {
    return [
      {type: 'activity', step: 'plan', label: 'Hidden plan', elapsedMs: 1, plan: 'internal', trace: session.token},
      {type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 29, plan: 'hidden', trace: 'drop-me'},
      {type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 30},
      {type: 'activity', step: 'docs', label: 'Finding relevant information', elapsedMs: -1},
      {type: 'activity', step: 'docs', label: 'Finding relevant information', elapsedMs: 4897},
      {type: 'answer_delta', delta: 'Use the guide.'},
      resultEvent(session, turnId, attemptId, 'Use the guide.', [
        {step: 'understand', label: 'Understanding your question', elapsedMs: 29, plan: 'hidden'},
        {step: 'understand', label: 'duplicate', elapsedMs: 1},
        {step: 'docs', label: 'Finding relevant information', elapsedMs: 4897},
        {step: 'not-real', label: 'nope', elapsedMs: 3, trace: session.token},
        {step: 'verify', label: 'Checking the details', description: 'Optional detail', elapsedMs: 6325},
      ], model),
    ];
  }
  if (message === 'simulate-activity' || message === 'simulate-activity-replay') {
    return [
      ...ACTIVITY_MILESTONES.map(activityEvent),
      {type: 'answer_delta', delta: 'Use the guide.'},
      {type: 'trace', secret: session.token},
      resultEvent(session, turnId, attemptId, 'Use the guide.', activitySnapshot(ACTIVITY_MILESTONES), model),
    ];
  }
  return [
    ...ACTIVITY_MILESTONES.map(activityEvent),
    {type: 'answer_delta', delta: 'Use the'},
    {type: 'trace', secret: session.token},
    {type: 'answer_delta', delta: ' guide.'},
    resultEvent(session, turnId, attemptId, 'Use the guide.', activitySnapshot(ACTIVITY_MILESTONES), model),
  ];
}

function receiptFor(scenario, reference) {
  if (scenario === 'submitting') {
    return {
      http: 202,
      body: {reference, status: 'submitting', mode: 'simulated', ticketId: null, ticketNumber: null},
    };
  }
  if (scenario === 'retryable') {
    return {
      http: 503,
      body: {reference, status: 'retryable', mode: 'simulated', ticketId: null, ticketNumber: null},
    };
  }
  if (scenario === 'needs_review') {
    return {
      http: 200,
      body: {reference, status: 'needs_review', mode: 'simulated', ticketId: null, ticketNumber: null},
    };
  }
  if (scenario === 'summary_unavailable') {
    return {
      http: 503,
      body: {
        reference,
        status: 'retryable',
        reason: 'summary_unavailable',
        mode: 'simulated',
        ticketId: null,
        ticketNumber: null,
      },
    };
  }
  if (scenario === 'receipt_on_503') {
    return {
      http: 503,
      body: {reference, status: 'retryable', mode: 'simulated', ticketId: null, ticketNumber: null},
    };
  }
  return {
    http: 200,
    body: {
      reference,
      status: 'created',
      mode: 'simulated',
      ticketId: `ticket_${randomHex(3)}`,
      ticketNumber: '102486',
    },
  };
}

function createAgentMock() {
  const visitors = new Map();
  const state = {
    paceMs: 0,
    supportScenario: 'created',
    networkCalls: 0,
  };

  function sessionsFor(visitorId) {
    if (!visitors.has(visitorId)) {
      visitors.set(visitorId, new Map());
    }
    return visitors.get(visitorId);
  }

  function find(visitorId, conversationId, token) {
    const session = sessionsFor(visitorId).get(conversationId);
    if (!session || session.token !== token) {
      return null;
    }
    return session;
  }

  function createSession(visitorId) {
    const conversationId = `conv_${randomHex(8)}`;
    const session = {
      conversationId,
      token: `tok_${randomHex(16)}`,
      visitorId,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      running: false,
      answers: new Map(),
      support: new Map(),
    };
    sessionsFor(visitorId).set(conversationId, session);
    return session;
  }

  function openChat({visitorId, token, conversationId, turnId, message, model}) {
    state.networkCalls += 0;
    if (!isPublicId(conversationId) || !isPublicId(turnId) || typeof message !== 'string') {
      return {status: 400, body: {error: {message: 'The request is invalid.', code: 'bad_request'}}};
    }
    if (model !== undefined && !MODEL_PROFILES.has(model)) {
      return {status: 400, body: {error: {message: 'The request is invalid.', code: 'bad_model'}}};
    }
    const profile = MODEL_PROFILES.has(model) ? model : 'default';
    const trimmed = message.trim();
    if (!trimmed || trimmed.length > 12000) {
      return {
        status: 400,
        body: {error: {message: trimmed ? 'Questions are limited to 12000 characters.' : 'A text question is required.', code: 'bad_question'}},
      };
    }
    const session = find(visitorId, conversationId, token);
    if (!session) {
      return {status: 403, body: {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}}};
    }
    const saved = session.answers.get(turnId);
    if (saved) {
      const savedModel = MODEL_PROFILES.has(saved.model) ? saved.model : 'default';
      if (saved.message !== trimmed || savedModel !== profile) {
        return {status: 200, events: [{type: 'error', message: 'This turn is already used.'}]};
      }
      if (saved.replay === 'result') {
        const result = saved.events.find((event) => event.type === 'result');
        return {status: 200, events: result ? [result] : saved.events};
      }
      return {status: 200, events: saved.events};
    }
    if (session.running) {
      return {status: 429, body: {error: {message: BUSY_MESSAGE, code: 'http_429'}}};
    }
    const attemptId = `attempt_${randomHex(8)}`;
    const events = scriptFor(session, turnId, attemptId, trimmed, profile);
    const replay = trimmed === 'simulate-activity-replay' ? 'result' : '';
    session.running = true;
    return {
      status: 200,
      events,
      finish() {
        const terminal = events.find((event) => event.type === 'result');
        if (terminal) {
          session.answers.set(turnId, {message: trimmed, model: profile, attemptId, events, rating: null, replay});
        }
        session.running = false;
      },
    };
  }

  function feedback({visitorId, token, conversationId, turnId, attemptId, rating}) {
    if (!isPublicId(conversationId) || !isPublicId(turnId) || !isPublicId(attemptId)) {
      return {status: 400, body: {error: {message: 'The request is invalid.', code: 'bad_request'}}};
    }
    if (rating !== 'like' && rating !== 'dislike') {
      return {status: 400, body: {error: {message: 'The rating is invalid.', code: 'bad_rating'}}};
    }
    const session = find(visitorId, conversationId, token);
    if (!session) {
      return {status: 403, body: {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}}};
    }
    const answer = session.answers.get(turnId);
    if (!answer || answer.attemptId !== attemptId) {
      return {status: 404, body: {error: {message: 'The saved answer was not found.', code: 'not_found'}}};
    }
    answer.rating = rating;
    return {status: 200, body: {rating}};
  }

  function answerActions({visitorId, token, conversationId, turnId, attemptId}) {
    const session = find(visitorId, conversationId, token);
    if (!session) {
      return {status: 403, body: {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}}};
    }
    const answer = session.answers.get(turnId);
    if (!answer || answer.attemptId !== attemptId) {
      return {status: 404, body: {error: {message: 'The saved answer was not found.', code: 'not_found'}}};
    }
    const support = session.support.get(attemptId);
    if (support && support.body.status === 'submitting') {
      support.polls += 1;
      if (support.polls >= 2) {
        support.http = 200;
        support.body = {
          ...support.body,
          status: 'created',
          ticketId: 'ticket_example',
          ticketNumber: '102486',
        };
      }
    }
    return {
      status: 200,
      body: {
        rating: answer.rating,
        support: support
          ? {
              reference: support.body.reference,
              status: support.body.status,
              ticketId: support.body.ticketId,
              ticketNumber: support.body.ticketNumber,
              ...(support.body.mode ? {mode: support.body.mode} : {}),
              ...(support.body.reason ? {reason: support.body.reason} : {}),
            }
          : null,
        supportAvailable: true,
        feedbackAvailable: true,
      },
    };
  }

  function supportTicket({visitorId, token, conversationId, turnId, attemptId, email, name, note}) {
    if (!isPublicId(conversationId) || !isPublicId(turnId) || !isPublicId(attemptId)) {
      return {status: 400, body: {error: {message: 'The request is invalid.', code: 'bad_request'}}};
    }
    if (typeof email !== 'string' || !email.includes('@')) {
      return {status: 400, body: {error: {message: 'A valid email is required.', code: 'bad_email'}}};
    }
    if (typeof name === 'string' && name.trim().length > 100) {
      return {status: 400, body: {error: {message: 'Name is too long.', code: 'bad_name'}}};
    }
    if (typeof note === 'string' && note.trim().length > 2000) {
      return {status: 400, body: {error: {message: 'Note is too long.', code: 'bad_note'}}};
    }
    const session = find(visitorId, conversationId, token);
    if (!session) {
      return {status: 403, body: {error: {message: SESSION_MESSAGE, code: 'session_unavailable'}}};
    }
    const answer = session.answers.get(turnId);
    if (!answer || answer.attemptId !== attemptId) {
      return {status: 404, body: {error: {message: 'The saved answer was not found.', code: 'not_found'}}};
    }
    const existing = session.support.get(attemptId);
    if (existing) {
      if (existing.email !== email.trim()) {
        return {status: 409, body: {error: {message: 'This answer already has a support request.', code: 'support_conflict'}}};
      }
      if (existing.body.reason !== 'summary_unavailable' && existing.body.status !== 'retryable') {
        return {status: existing.http, body: existing.body};
      }
    }
    const created = receiptFor(state.supportScenario, `ref_${randomHex(4)}`);
    const stored = {
      email: email.trim(),
      note: existing ? existing.note : typeof note === 'string' ? note.trim() : '',
      name: typeof name === 'string' ? name.trim() : '',
      http: created.http,
      body: created.body,
      polls: 0,
    };
    if (created.body.reason === 'summary_unavailable') {
      return {status: created.http, body: created.body, storedNote: stored.note};
    }
    session.support.set(attemptId, stored);
    return {status: stored.http, body: stored.body, storedNote: stored.note};
  }

  return {
    state,
    createSession,
    openChat,
    feedback,
    answerActions,
    supportTicket,
    setPace(ms) {
      state.paceMs = ms;
    },
    setSupportScenario(scenario) {
      state.supportScenario = scenario;
    },
    dangerTokens() {
      const tokens = [];
      for (const bucket of visitors.values()) {
        for (const session of bucket.values()) {
          tokens.push(session.token);
        }
      }
      return tokens;
    },
    storedNote(visitorId, conversationId, attemptId) {
      const session = sessionsFor(visitorId).get(conversationId);
      const support = session && session.support.get(attemptId);
      return support ? support.note : '';
    },
  };
}

module.exports = {
  createAgentMock,
  publicAgentEvent,
  createPublicEventStream,
  BUSY_MESSAGE,
  SESSION_MESSAGE,
};
