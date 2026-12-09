import config from '../config.js';
import {abortError, WikiAIRequestError} from './errors.mjs';
import {getMockScenario, isRenderFixtureQuestion, RENDER_FIXTURE_SOURCES, RENDER_FIXTURE_TEXT} from './fixtures.mjs';
import {messagesForModel} from './modelMessages.mjs';
import {AGENT_PROGRESS_EVENTS} from './progress.mjs';

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortError());
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(abortError());
    };
    signal?.addEventListener('abort', onAbort, {once: true});
  });
}

function splitText(text, chunkSize) {
  const size = Math.max(1, chunkSize || 48);
  const chunks = [];
  for (let index = 0; index < text.length; index += size) {
    chunks.push(text.slice(index, index + size));
  }
  return chunks;
}

const CONTEXT_INTRO =
  '**Mock API.** The XIAO ESP32S3 is a small development board with Wi-Fi and BLE.';

const DEFAULT_SOURCES = [
  {
    title: 'Getting Started with XIAO ESP32S3',
    url: 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/',
  },
  {
    title: 'Seeed Studio Wiki',
    url: 'https://wiki.seeedstudio.com/',
  },
];

const HUMAN_PROGRESS_MS = 450;
const HUMAN_BODY_MS = 280;
const HUMAN_TAIL_MS = 250;

export function contextReply(messages) {
  const history = messagesForModel(messages);
  const last = history[history.length - 1];
  if (!last || last.role !== 'user') {
    return '**Mock API.** Ask a question to continue this simulated conversation.';
  }
  if (isXiaoQuestion(last.content) && history.length === 1) {
    return CONTEXT_INTRO;
  }
  const earlier = history.slice(0, -1);
  const previousUser = [...earlier].reverse().find((message) => message.role === 'user');
  const previousAssistant = [...earlier].reverse().find((message) => message.role === 'assistant');
  if (
    isWifiQuestion(last.content) &&
    previousUser &&
    isXiaoQuestion(previousUser.content) &&
    previousAssistant
  ) {
    return `**Mock API.** Earlier you asked "${previousUser.content}". The earlier reply said: ${previousAssistant.content} Yes, it supports Wi-Fi.`;
  }
  return '**Mock API.** This context scenario has no scripted follow-up for the current messages.';
}

function isXiaoQuestion(text) {
  const value = normalizeQuestion(text);
  return value.includes('what is xiao esp32s3');
}

function isWifiQuestion(text) {
  const value = normalizeQuestion(text);
  return value.includes('wi-fi') || value.includes('wifi');
}

function normalizeQuestion(text) {
  return String(text || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function defaultAnswerText(messages) {
  const scripted = contextReply(messages);
  if (scripted.includes('no scripted follow-up') || scripted.includes('Ask a question to continue')) {
    const history = messagesForModel(messages);
    const users = history.filter((message) => message.role === 'user');
    const question = users.length ? users[users.length - 1].content : '';
    return [
      '**Mock API.** This simulated reply is not a live AI answer and is not from the Seeed search service.',
      '',
      `You asked: ${question}`,
      '',
      'No scripted documentation passage matches this question. The earlier messages in this chat stay on this device, but this mock does not infer a real answer from them.',
    ].join('\n');
  }
  return `${scripted}\n\nThis follow-up is a fixed Mock API script. It is not a live model and it does not search the wiki.`;
}

function defaultSources(messages) {
  const users = messagesForModel(messages).filter((message) => message.role === 'user');
  const question = users.length ? users[users.length - 1].content : '';
  if (normalizeQuestion(question).includes('xiao')) {
    return DEFAULT_SOURCES;
  }
  return [DEFAULT_SOURCES[1]];
}

function lastQuestion(messages) {
  const history = messagesForModel(messages);
  const users = history.filter((message) => message.role === 'user');
  return users.length ? users[users.length - 1].content : '';
}

function planRenderFixture(paceMs) {
  const instant = paceMs === 0;
  const chunks = splitText(RENDER_FIXTURE_TEXT, 48);
  const events = [
    ...chunks.map((part) => ({type: 'delta', text: part})),
    {type: 'sources', sources: RENDER_FIXTURE_SOURCES},
    {type: 'done'},
  ];
  const waits = events.map((event, index) => {
    if (instant) {
      return 0;
    }
    if (index === 0) {
      return 2200;
    }
    return event.type === 'delta' ? 40 : 20;
  });
  return {events, waits};
}

export function planDefaultMock(messages, paceMs) {
  if (isRenderFixtureQuestion(lastQuestion(messages))) {
    return planRenderFixture(paceMs);
  }
  const text = defaultAnswerText(messages);
  const instant = paceMs === 0;
  const uniform = typeof paceMs === 'number';
  const chunks = uniform
    ? splitText(text, 24)
    : splitText(text, Math.max(1, Math.ceil(text.length / 20)));
  const delays = {
    progress: instant ? 0 : uniform ? paceMs : HUMAN_PROGRESS_MS,
    body: instant ? 0 : uniform ? paceMs : HUMAN_BODY_MS,
    tail: instant ? 0 : uniform ? paceMs : HUMAN_TAIL_MS,
  };
  const events = [
    ...AGENT_PROGRESS_EVENTS,
    ...chunks.map((part) => ({type: 'delta', text: part})),
    {type: 'progress', stepId: 'drafting_answer', status: 'completed'},
    {type: 'sources', sources: defaultSources(messages)},
    {type: 'done'},
  ];
  const waits = events.map((event, index) => {
    if (index === 0) {
      return 0;
    }
    if (event.type === 'delta') {
      return delays.body;
    }
    if (event.type === 'sources' || event.type === 'done') {
      return delays.tail;
    }
    if (event.stepId === 'drafting_answer' && event.status === 'completed') {
      return delays.tail;
    }
    return delays.progress;
  });
  return {events, waits};
}

async function* streamPlanned(plan, signal) {
  for (let index = 0; index < plan.events.length; index += 1) {
    if (plan.waits[index] > 0) {
      await wait(plan.waits[index], signal);
    }
    if (signal?.aborted) {
      throw abortError();
    }
    yield plan.events[index];
  }
}

export async function* streamMock({scenario, signal, messages, paceMs} = {}) {
  if (scenario === 'default') {
    yield* streamPlanned(planDefaultMock(messages, paceMs), signal);
    return;
  }
  if (scenario === 'context') {
    yield {type: 'delta', text: contextReply(messages)};
    yield {type: 'done'};
    return;
  }
  const fixture = getMockScenario(scenario);
  if (!fixture) {
    throw new WikiAIRequestError(`Unknown Mock API scenario: ${scenario}`, {
      code: 'unknown_mock_scenario',
    });
  }
  if (scenario === 'agent') {
    const pace = paceMs ?? fixture.paceMs ?? 450;
    const text = fixture.text || '';
    const events = [
      ...AGENT_PROGRESS_EVENTS,
      {type: 'delta', text},
      {type: 'progress', stepId: 'drafting_answer', status: 'completed'},
      ...(Array.isArray(fixture.sources) && fixture.sources.length > 0
        ? [{type: 'sources', sources: fixture.sources}]
        : []),
      {type: 'done'},
    ];
    for (let index = 0; index < events.length; index += 1) {
      if (index > 0) {
        await wait(pace, signal);
      }
      if (signal?.aborted) {
        throw abortError();
      }
      yield events[index];
    }
    return;
  }
  if (fixture.immediateError) {
    throw new WikiAIRequestError(fixture.immediateError.message, {
      status: fixture.immediateError.status,
      code: fixture.immediateError.code,
    });
  }

  const chunks = splitText(fixture.text || '', fixture.chunkSize);
  const limit = fixture.disconnectAfterChunks || chunks.length;
  for (let index = 0; index < chunks.length && index < limit; index += 1) {
    await wait(fixture.delayMs ?? 16, signal);
    if (signal?.aborted) {
      throw abortError();
    }
    yield {type: 'delta', text: chunks[index]};
  }

  if (fixture.disconnectError) {
    throw new WikiAIRequestError(fixture.disconnectError.message, {
      status: fixture.disconnectError.status,
      code: fixture.disconnectError.code,
    });
  }

  if (Array.isArray(fixture.sources) && fixture.sources.length > 0) {
    yield {type: 'sources', sources: fixture.sources};
  }
  yield {type: 'done'};
}

export function assertQuestion(question) {
  if (typeof question !== 'string') {
    throw new WikiAIRequestError('Enter a question before sending.', {
      status: 400,
      code: 'empty_question',
    });
  }
  const trimmed = question.trim();
  if (!trimmed) {
    throw new WikiAIRequestError('Enter a question before sending.', {
      status: 400,
      code: 'empty_question',
    });
  }
  if (trimmed.length > config.MAX_QUESTION_LENGTH) {
    throw new WikiAIRequestError(
      `Questions are limited to ${config.MAX_QUESTION_LENGTH} characters.`,
      {status: 400, code: 'question_too_long'},
    );
  }
  return trimmed;
}

export function lastUserQuestion(messages) {
  if (!Array.isArray(messages)) {
    return '';
  }
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (message && message.role === 'user' && typeof message.content === 'string') {
      return message.content;
    }
  }
  return '';
}
