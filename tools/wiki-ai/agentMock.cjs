'use strict';

const crypto = require('crypto');

const PUBLIC_ID = /^[A-Za-z0-9_-]{1,80}$/;
const EVIDENCE_ID = /^E\d{1,6}$/;
const KNOWLEDGE_BASE_SOURCES = new Set([
  'Technical Support FAQ',
  'Bill of materials',
  'Jetson workbook',
  'Bazaar catalog',
  'Agent knowledge · legacy',
]);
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

function hasOwn(entry, key) {
  return Object.prototype.hasOwnProperty.call(entry, key);
}

function checkedEvidenceId(entry) {
  if (!hasOwn(entry, 'id') || entry.id == null || entry.id === '') {
    return {ok: true, id: ''};
  }
  return typeof entry.id === 'string' && EVIDENCE_ID.test(entry.id) ? {ok: true, id: entry.id} : {ok: false, id: ''};
}

const PUBLIC_TITLE_FILE =
  /\.(?:pdf|xlsx?|xls|csv|docx?|pptx?|json|xml|html?|zip|png|jpe?g|gif|svg|webp|md|txt|bin|ya?ml|7z)\b/i;

function isBazaarProductUrl(value) {
  if (!isSafeHttpUrl(value)) {
    return false;
  }
  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.username || url.password) {
    return false;
  }
  if (url.port && url.port !== '443') {
    return false;
  }
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (host !== 'www.seeedstudio.com' && host !== 'seeedstudio.com') {
    return false;
  }
  return /^\/[^/?#]+-p-\d+\.html$/i.test(url.pathname);
}

function bazaarPublicTitle(entry, url) {
  if (!entry || entry.source !== 'Bazaar catalog' || !isBazaarProductUrl(url) || typeof entry.title !== 'string') {
    return '';
  }
  const text = entry.title.trim();
  if (text.length < 1 || text.length > 160) {
    return '';
  }
  if (/[\u0000-\u001F\u007F\u2028\u2029]/.test(text) || /[<>]/.test(text)) {
    return '';
  }
  if (/https?:\/\//i.test(text) || /:\/\//.test(text) || /\bwww\./i.test(text)) {
    return '';
  }
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) {
    return '';
  }
  if (/[\\/]/.test(text) || /^[a-z]:/i.test(text) || /\.\.[\\/]/.test(text)) {
    return '';
  }
  if (PUBLIC_TITLE_FILE.test(text) || /^\d{9}$/.test(text)) {
    return '';
  }
  return text;
}

function projectedLink(entry, url, evidenceId) {
  const next = evidenceId ? {id: evidenceId, url} : {url};
  const publicTitle = bazaarPublicTitle(entry, url);
  if (publicTitle) {
    next.publicTitle = publicTitle;
  }
  return next;
}

function publicSource(entry) {
  if (typeof entry === 'string') {
    return isSafeHttpUrl(entry) ? {url: entry} : null;
  }
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return null;
  }
  const id = checkedEvidenceId(entry);
  if (!id.ok) {
    return null;
  }
  if (hasOwn(entry, 'url')) {
    if (entry.url === null) {
      if (!id.id || !KNOWLEDGE_BASE_SOURCES.has(entry.source)) {
        return null;
      }
      return {id: id.id, kind: 'knowledge-base', url: null};
    }
    if (typeof entry.url === 'string' && isSafeHttpUrl(entry.url)) {
      return projectedLink(entry, entry.url, id.id);
    }
    return null;
  }
  if (hasOwn(entry, 'href') && typeof entry.href === 'string' && isSafeHttpUrl(entry.href)) {
    return projectedLink(entry, entry.href, id.id);
  }
  return null;
}

function publicSources(list) {
  if (!Array.isArray(list)) {
    return [];
  }
  const found = [];
  const seenIds = new Set();
  const seenUrls = new Set();
  for (const entry of list) {
    const next = publicSource(entry);
    if (!next) {
      continue;
    }
    if (next.id) {
      if (seenIds.has(next.id)) {
        continue;
      }
      seenIds.add(next.id);
    } else if (typeof next.url === 'string') {
      if (seenUrls.has(next.url)) {
        continue;
      }
      seenUrls.add(next.url);
    }
    found.push(next);
  }
  return found;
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
  const result = {
    conversationId: event.result.conversationId,
    turnId: event.result.turnId,
    attemptId: event.result.attemptId,
    reply: {
      text: event.result.reply.text,
      unsupported: [],
      sources: publicSources(event.result.reply.sources),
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

const WIKI_GUIDE_URL = 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/';
const GROVE_KIT_URL = 'https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/';
const BAZAAR_URL = 'https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html';
const BAZAAR_C3_URL = 'https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C3-p-5431.html';
const BAZAAR_KIT_URL = 'https://seeedstudio.com/Grove-Beginner-Kit-for-Arduino-p-110061077.html';

const MANY_SOURCE_TEXT = [
  '推荐使用 **Grove Beginner Kit** [E1](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)[E2](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/#start-the-arduino-ide>)[E19](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/#faq>)。',
  '',
  '详细操作请参考 [入门教程](https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/)。',
  '',
  '- XIAO ESP32S3 指南 [E6](<https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/>)',
  '- 商品 [E10](<https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html>)',
  '- 知识库 [E14][E15][E16]',
  '',
  '未知编号 [E99](<https://wiki.seeedstudio.com/Not-A-Source/>) 会保留。',
  '',
  '| Board | Note |',
  '| --- | --- |',
  '| ESP32-S3 | [E6](<https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/>) |',
  '',
  '行内代码：`[E1](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)`',
  '',
  '```text',
  '[E14]',
  '[E1](<https://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/>)',
  '```',
].join('\n');

const MANY_SOURCE_ENTRIES = [
  {id: 'E1', title: 'Grove section', url: GROVE_KIT_URL, needId: 'n1', provenance: {path: '/srv/private/grove.md'}},
  {id: 'E2', title: 'Start IDE', url: `${GROVE_KIT_URL}#start-the-arduino-ide`, source: 'Seeed Wiki'},
  {id: 'E3', title: 'Kit chapter', url: `${GROVE_KIT_URL}#grove-beginner-kit`},
  {id: 'E4', title: 'Pin chapter', url: `${GROVE_KIT_URL}#pin`},
  {id: 'E5', title: 'Query page', url: `${GROVE_KIT_URL}?sku=110061077`},
  {id: 'E6', title: 'XIAO ESP32S3 guide', url: WIKI_GUIDE_URL, needId: 'n6'},
  {id: 'E7', title: 'XIAO ESP32C3 guide', url: 'https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/'},
  {id: 'E8', title: 'Sense wiki', url: 'https://wiki.seeedstudio.com/XIAO-ESP32S3-Sense/'},
  {id: 'E9', title: 'HTTP copy', url: 'http://wiki.seeedstudio.com/Grove-Beginner-Kit-For-Arduino/'},
  {
    id: 'E10',
    title: 'Seeed Studio XIAO ESP32S3',
    url: BAZAAR_URL,
    source: 'Bazaar catalog',
    needId: 'n10',
    filename: 'catalog-internal.csv',
  },
  {id: 'E11', title: '102010388', url: BAZAAR_C3_URL, source: 'Bazaar catalog', needId: 'n11'},
  {id: 'E12', title: 'buyer@example.com', url: BAZAAR_KIT_URL, source: 'Bazaar catalog', provenance: {path: '/data/hidden'}},
  {
    id: 'E13',
    title: 'internal-notes.pdf',
    url: 'https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/',
    source: 'Private notes',
    needId: 'n13',
  },
  {id: 'E14', title: 'secret-faq.pdf', url: null, source: 'Technical Support FAQ', needId: 'n14', provenance: {path: '/srv/private/faq.pdf'}},
  {id: 'E15', title: 'board-bom.xlsx', url: null, source: 'Bill of materials', needId: 'n15'},
  {id: 'E16', title: 'legacy-note.pdf', url: null, source: 'Agent knowledge · legacy', needId: 'n16', provenance: {url: 'https://secret.internal/legacy.pdf'}},
  {id: 'E17', title: 'datasheet.pdf', url: 'https://files.seeedstudio.com/wiki/XIAO-ESP32S3-Datasheet.pdf', source: 'Datasheet'},
  {id: 'E18', title: 'reTerminal', url: 'https://wiki.seeedstudio.com/reTerminal-DM/'},
  {id: 'E19', title: 'FAQ chapter', url: `${GROVE_KIT_URL}#faq`},
  {id: 'E20', title: 'reComputer', url: 'https://wiki.seeedstudio.com/reComputer_Industrial_Getting_Started/'},
];

function citedResult(session, turnId, attemptId, text, sources, model) {
  const event = resultEvent(session, turnId, attemptId, text, activitySnapshot(ACTIVITY_MILESTONES), model);
  event.result.reply.sources = sources;
  return event;
}

function sourceScript(session, turnId, attemptId, text, sources, model) {
  return [
    ...ACTIVITY_MILESTONES.map(activityEvent),
    {type: 'answer_delta', delta: text},
    {type: 'trace', secret: session.token},
    citedResult(session, turnId, attemptId, text, sources, model),
  ];
}

function scriptFor(session, turnId, attemptId, message, model) {
  if (message === 'simulate-sources-wiki') {
    const text = `Use the XIAO getting started guide [E1](<${WIKI_GUIDE_URL}>) and the Grove Beginner Kit page [E2](<${GROVE_KIT_URL}>).`;
    return sourceScript(session, turnId, attemptId, text, [
      {
        id: 'E1',
        title: 'Getting Started with XIAO ESP32S3',
        url: WIKI_GUIDE_URL,
        needId: 'n1',
        provenance: {route: 'legacy-wiki'},
      },
      {
        id: 'E2',
        title: 'Grove Beginner Kit for Arduino',
        url: GROVE_KIT_URL,
        needId: 'n2',
        provenance: {route: 'legacy-wiki', path: '/internal/grove.md'},
      },
      {
        id: 'E9',
        title: 'hidden.pdf',
        url: null,
        source: 'Private notes',
        provenance: {url: 'https://secret.internal/hidden.pdf'},
      },
    ], model);
  }
  if (message === 'simulate-sources-knowledge') {
    const text = 'The support note is [E1]. The parts list is [E2].';
    return sourceScript(session, turnId, attemptId, text, [
      {
        id: 'E1',
        title: 'secret-faq.pdf',
        url: null,
        needId: 'n1',
        source: 'Technical Support FAQ',
        provenance: {path: '/srv/private/secret-faq.pdf', url: 'https://secret.internal/secret-faq.pdf'},
      },
      {
        id: 'E2',
        title: 'board-bom.xlsx',
        url: null,
        needId: 'n2',
        source: 'Bill of materials',
        provenance: {path: '/data/bom/board-bom.xlsx'},
      },
      {
        id: 'E3',
        title: 'https://wiki.seeedstudio.com/Should-Not-Appear/',
        url: null,
        source: 'Private notes',
      },
    ], model);
  }
  if (message === 'simulate-sources-many') {
    return sourceScript(session, turnId, attemptId, MANY_SOURCE_TEXT, MANY_SOURCE_ENTRIES, model);
  }
  if (message === 'simulate-sources-mixed') {
    const text = `See the XIAO guide [E1](<${WIKI_GUIDE_URL}>). The support note is [E2]. The product page is [E3](<${BAZAAR_URL}>).`;
    return sourceScript(session, turnId, attemptId, text, [
      {
        id: 'E1',
        title: 'Getting Started with XIAO ESP32S3',
        url: WIKI_GUIDE_URL,
        needId: 'n1',
        provenance: {route: 'legacy-wiki'},
      },
      {
        id: 'E2',
        title: 'https://secret.internal/faq.pdf',
        url: null,
        needId: 'n2',
        source: 'Technical Support FAQ',
        provenance: {path: '/srv/private/faq.pdf'},
      },
      {
        id: 'E3',
        title: 'bazaar-internal.csv',
        url: BAZAAR_URL,
        source: 'Bazaar catalog',
        needId: 'n3',
      },
      {id: 'E2', url: 'https://wiki.seeedstudio.com/Duplicate-E2/', source: 'Bill of materials'},
      {id: 'E8', url: null, source: 'Not a knowledge base', title: 'dropped.pdf'},
    ], model);
  }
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
  PUBLIC_STREAM_ERROR,
};
