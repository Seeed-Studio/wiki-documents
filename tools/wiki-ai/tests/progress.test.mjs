import assert from 'node:assert/strict';
import {register} from 'node:module';
import {describe, it} from 'node:test';
import {streamChat} from '../../../src/components/WikiAI/api/client.mjs';
import {LOCALES, translate} from '../../../src/components/WikiAI/i18n.mjs';
import {planDefaultMock, streamMock} from '../../../src/components/WikiAI/api/mock.mjs';
import {
  applyActivityMilestone,
  applyProgressEvent,
  finishProgress,
  formatActivityDuration,
  formatProcessedDuration,
  interruptProgress,
  measuredProgressMs,
  nextProgressOpen,
  progressDefaultOpen,
  progressTitle,
  replaceActivitySnapshot,
  resolveProgressOutcome,
  sanitizeProgressData,
  visibleSteps,
} from '../../../src/components/WikiAI/api/progress.mjs';
import {answerContent, applyAnswerEvent, createAnswerState} from '../../../src/components/WikiAI/api/snapshot.mjs';
import {streamWikiAgent} from '../../../src/components/WikiAI/api/wikiAgent.mjs';

process.env.WIKI_AI_STUB_AUI = '1';
await register(new URL('./jsx-loader.mjs', import.meta.url), import.meta.url);

async function collect(generator) {
  const events = [];
  for await (const event of generator) {
    events.push(event);
  }
  return events;
}

describe('agent progress', () => {
  it('updates one step in place and ignores unknown or duplicate events', () => {
    let state = applyProgressEvent(
      null,
      {type: 'progress', stepId: 'search_documentation', status: 'running', secret: 'nope'},
      1_000,
    );
    state = applyProgressEvent(state, {type: 'progress', stepId: 'search_documentation', status: 'running'}, 1_100);
    assert.equal(state.steps.length, 1);
    state = applyProgressEvent(state, {type: 'progress', stepId: 'search_documentation', status: 'completed'}, 1_200);
    assert.equal(state.steps[0].status, 'completed');
    assert.equal(state.steps[0].label, 'Searching Wiki documentation');
    const unknown = applyProgressEvent(
      state,
      {type: 'progress', stepId: 'tool_started', status: 'running', payload: {raw: true}},
      1_300,
    );
    assert.equal(unknown, state);
    assert.equal(JSON.stringify(unknown).includes('tool_started'), false);
    assert.equal(JSON.stringify(unknown).includes('secret'), false);
  });

  it('stops after a failed step and does not mark it successful', () => {
    let state = applyProgressEvent(null, {type: 'progress', stepId: 'understanding_request', status: 'completed'}, 1);
    state = applyProgressEvent(state, {type: 'progress', stepId: 'search_documentation', status: 'failed'}, 2);
    const frozen = applyProgressEvent(state, {type: 'progress', stepId: 'drafting_answer', status: 'completed'}, 3);
    assert.equal(frozen.outcome, 'failed');
    assert.equal(frozen.steps.length, 2);
    assert.equal(frozen.steps[1].status, 'failed');
    assert.equal(visibleSteps(frozen.steps, 'failed').some((step) => step.status === 'completed' && step.stepId === 'search_documentation'), false);
  });

  it('keeps progress for different answers independent', () => {
    const first = applyAnswerEvent(
      createAnswerState(1),
      {type: 'progress', stepId: 'understanding_request', status: 'running'},
      2,
    );
    const second = applyAnswerEvent(
      createAnswerState(1),
      {type: 'progress', stepId: 'search_documentation', status: 'completed'},
      2,
    );
    assert.equal(answerContent(first)[0].data.steps[0].stepId, 'understanding_request');
    assert.equal(answerContent(second)[0].data.steps[0].stepId, 'search_documentation');
    assert.notEqual(answerContent(first)[0].data, answerContent(second)[0].data);
  });

  it('collapses after completion and keeps a manual choice', () => {
    assert.equal(progressDefaultOpen('running'), true);
    assert.equal(progressDefaultOpen('completed'), false);
    assert.equal(progressDefaultOpen('failed'), true);
    assert.equal(nextProgressOpen(false, 'running'), true);
    assert.equal(nextProgressOpen(false, 'completed'), false);
    assert.equal(nextProgressOpen(true, 'running'), null);
    assert.equal(nextProgressOpen(true, 'completed'), null);
    assert.equal(progressTitle('completed', {startedAt: 0, finishedAt: 8_000}), 'Processed in 8 seconds');
    assert.equal(progressTitle('completed', {startedAt: 0, finishedAt: 1_000}), 'Processed in 1 second');
    assert.equal(formatProcessedDuration(0, 400), 'Processed in less than a second');
    assert.notEqual(formatProcessedDuration(0, 3_000), 'Processed in 8 seconds');
  });

  it('shows cancellation and failure from the message status without inventing success', () => {
    const running = {steps: [{stepId: 'drafting_answer', status: 'running', label: 'Preparing the answer'}], outcome: 'running'};
    assert.equal(resolveProgressOutcome(running, {type: 'incomplete', reason: 'cancelled'}), 'cancelled');
    assert.equal(visibleSteps(running.steps, 'cancelled')[0].status, 'cancelled');
    assert.equal(resolveProgressOutcome(running, {type: 'incomplete', reason: 'error'}), 'failed');
    assert.equal(resolveProgressOutcome({outcome: 'failed'}, {type: 'complete', reason: 'stop'}), 'failed');
  });

  it('plays the mock agent script and stops when cancelled', async () => {
    const events = await collect(streamMock({scenario: 'agent', paceMs: 0}));
    assert.deepEqual(
      events.map((event) => (event.type === 'progress' ? `${event.stepId}:${event.status}` : event.type)),
      [
        'understanding_request:running',
        'understanding_request:completed',
        'search_documentation:running',
        'search_documentation:completed',
        'review_evidence:running',
        'review_evidence:completed',
        'drafting_answer:running',
        'delta',
        'drafting_answer:completed',
        'sources',
        'done',
      ],
    );
    assert.match(events.find((event) => event.type === 'delta').text, /Mock API/);

    const duringProgress = new AbortController();
    const progressRun = streamMock({scenario: 'agent', paceMs: 0, signal: duringProgress.signal});
    assert.equal((await progressRun.next()).value.type, 'progress');
    duringProgress.abort();
    await assert.rejects(progressRun.next(), (error) => error.name === 'AbortError');

    const duringAnswer = new AbortController();
    const answerRun = streamMock({scenario: 'agent', paceMs: 0, signal: duringAnswer.signal});
    let sawDelta = false;
    let next = await answerRun.next();
    while (!next.done && next.value.type !== 'delta') {
      next = await answerRun.next();
    }
    sawDelta = next.value.type === 'delta';
    duringAnswer.abort();
    await assert.rejects(answerRun.next(), (error) => error.name === 'AbortError');
    assert.equal(sawDelta, true);
  });

  it('uses a multi-second default mock and can stop during progress or the answer', async () => {
    const human = planDefaultMock([{role: 'user', content: 'How do I water a cactus?'}]);
    const total = human.waits.reduce((sum, wait) => sum + wait, 0);
    const body = human.waits.reduce(
      (sum, wait, index) => sum + (human.events[index].type === 'delta' ? wait : 0),
      0,
    );
    assert.ok(total >= 8000 && total <= 12000);
    assert.ok(body >= 4000);
    assert.equal(planDefaultMock([{role: 'user', content: 'Hello'}], 0).waits.every((wait) => wait === 0), true);

    const events = await collect(
      streamMock({
        scenario: 'default',
        paceMs: 0,
        messages: [{role: 'user', content: 'How do I water a cactus?'}],
      }),
    );
    assert.ok(events.filter((event) => event.type === 'delta').length > 1);
    assert.equal(events.some((event) => event.type === 'progress' && event.stepId === 'understanding_request'), true);
    assert.match(events.filter((event) => event.type === 'delta').map((event) => event.text).join(''), /Mock API/);
    assert.match(events.map((event) => event.text || '').join(''), /not a live AI answer/);

    const duringProgress = new AbortController();
    const progressRun = streamMock({
      scenario: 'default',
      paceMs: 0,
      signal: duringProgress.signal,
      messages: [{role: 'user', content: 'Hello'}],
    });
    assert.equal((await progressRun.next()).value.type, 'progress');
    duringProgress.abort();
    await assert.rejects(progressRun.next(), (error) => error.name === 'AbortError');

    const duringAnswer = new AbortController();
    const answerRun = streamMock({
      scenario: 'default',
      paceMs: 0,
      signal: duringAnswer.signal,
      messages: [{role: 'user', content: 'Hello'}],
    });
    let partial = '';
    let next = await answerRun.next();
    while (!next.done && next.value.type !== 'delta') {
      next = await answerRun.next();
    }
    partial = next.value.text;
    duringAnswer.abort();
    await assert.rejects(answerRun.next(), (error) => error.name === 'AbortError');
    assert.match(partial, /Mock API/);
  });

  it('does not invent agent progress for Search API', async () => {
    const original = globalThis.fetch;
    globalThis.fetch = async () =>
      new Response(
        'data: {"choices":[{"delta":{"content":"Related sentence."},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n',
        {status: 200, headers: {'Content-Type': 'text/event-stream'}},
      );
    try {
      const events = await collect(
        streamChat({
          mode: 'real',
          scenario: 'agent',
          conversationId: 'conv_search',
          messages: [{role: 'user', content: 'What is XIAO ESP32S3?'}],
        }),
      );
      assert.equal(events.some((event) => event.type === 'progress'), false);
      assert.equal(events.some((event) => event.type === 'delta'), true);
    } finally {
      globalThis.fetch = original;
    }
  });
});

const MILESTONES = [
  {step: 'understand', elapsedMs: 29},
  {step: 'docs', elapsedMs: 4897},
  {step: 'verify', elapsedMs: 6325},
  {step: 'write', elapsedMs: 27221},
];

function activityRun() {
  let state = createAnswerState(1_000);
  for (const milestone of MILESTONES.slice(0, 3)) {
    state = applyAnswerEvent(state, {type: 'activity', ...milestone, label: '<b>hidden</b>', plan: 'secret'}, 1_100);
  }
  return state;
}

describe('real agent activity', () => {
  it('shows planning, then generating, and keeps a manual choice', () => {
    let state = activityRun();
    assert.equal(state.progress.phase, 'planning');
    assert.equal(state.progress.steps.length, 3);
    assert.equal(JSON.stringify(state.progress).includes('hidden'), false);
    assert.equal(JSON.stringify(state.progress).includes('secret'), false);
    assert.equal(progressDefaultOpen('running', state.progress), true);
    assert.equal(progressTitle('running', state.progress), 'Planning');
    const duplicate = applyAnswerEvent(state, {type: 'activity', step: 'understand', elapsedMs: 40}, 1_200);
    assert.equal(duplicate.progress, state.progress);
    state = applyAnswerEvent(state, {type: 'activity', step: 'write', elapsedMs: 27221, description: '<script>'}, 1_300);
    assert.equal(state.progress.phase, 'generating');
    assert.equal(state.progress.steps.map((step) => step.stepId).join(','), 'understand,docs,verify,write');
    assert.equal(progressDefaultOpen('running', state.progress), false);
    assert.equal(progressTitle('running', state.progress), 'Generating');
    assert.equal(nextProgressOpen(false, 'running', state.progress), false);
    assert.equal(nextProgressOpen(true, 'running', state.progress), null);
    assert.equal(nextProgressOpen(true, 'completed', state.progress), null);
    state = applyAnswerEvent(state, {type: 'delta', text: 'Draft'}, 2_000);
    state = applyAnswerEvent(state, {type: 'reset'}, 2_100);
    assert.equal(state.text, '');
    assert.equal(state.progress.phase, 'generating');
    assert.equal(state.progress.steps.length, 4);
    state = applyAnswerEvent(
      state,
      {
        type: 'result',
        text: 'Use the guide.',
        sources: [],
        activity: MILESTONES,
        turn: {
          conversationId: 'conv_example',
          turnId: 'turn_example',
          attemptId: 'attempt_example',
          feedbackAvailable: true,
          supportAvailable: false,
        },
      },
      31_000,
    );
    assert.equal(state.text, 'Use the guide.');
    assert.equal(state.progress.outcome, 'completed');
    assert.equal(progressDefaultOpen('completed', state.progress), false);
    assert.equal(formatActivityDuration(state.progress), 'Processed in 30 seconds');
    assert.equal(progressTitle('completed', state.progress), 'Seeed Wiki activity · Processed in 30 seconds');
    assert.notEqual(progressTitle('completed', state.progress), 'Processed in 27 seconds');
    assert.equal(state.progress.steps.at(-1).elapsedMs, 27221);
  });

  it('enters generating on the first answer delta and restores a result-only snapshot', () => {
    let state = applyAnswerEvent(createAnswerState(5_000), {type: 'activity', step: 'understand', elapsedMs: 29}, 5_100);
    state = applyAnswerEvent(state, {type: 'delta', text: 'Draft'}, 5_200);
    assert.equal(state.progress.phase, 'generating');
    state = applyAnswerEvent(state, {type: 'reset'}, 5_300);
    assert.equal(state.progress.phase, 'generating');
    assert.equal(state.progress.steps[0].stepId, 'understand');
    const retry = applyAnswerEvent(
      createAnswerState(10_000),
      {
        type: 'result',
        text: 'Use the guide.',
        sources: [],
        activity: [
          {step: 'understand', elapsedMs: 29, plan: 'hidden'},
          {step: 'understand', elapsedMs: 30},
          {step: 'docs', elapsedMs: 4897},
          {step: 'nope', elapsedMs: 1},
          {step: 'write', elapsedMs: 27221},
        ],
        turn: {
          conversationId: 'conv_example',
          turnId: 'turn_example',
          attemptId: 'attempt_saved',
          feedbackAvailable: true,
          supportAvailable: true,
        },
      },
      10_400,
    );
    assert.deepEqual(
      retry.progress.steps.map((step) => step.stepId),
      ['understand', 'docs', 'write'],
    );
    assert.equal(retry.progress.startedAt, 10_000);
    assert.equal(retry.progress.finishedAt, 10_400);
    assert.equal(formatActivityDuration(retry.progress), 'Processed in less than a second');
    assert.equal(JSON.stringify(retry.progress).includes('hidden'), false);
    const stored = sanitizeProgressData(retry.progress);
    assert.equal(stored.source, 'activity');
    assert.equal(stored.steps.length, 3);
  });

  it('keeps partial activity on failure, stop, and refresh without inventing stages', () => {
    const planning = activityRun().progress;
    const failed = finishProgress(planning, 'failed', 8_000);
    assert.equal(failed.steps.length, 3);
    assert.equal(progressTitle('failed', failed), 'Could not finish');
    assert.equal(visibleSteps(failed.steps, 'failed').every((step) => step.status === 'completed'), true);
    assert.equal(resolveProgressOutcome(planning, {type: 'incomplete', reason: 'cancelled'}), 'cancelled');
    assert.equal(progressTitle('cancelled', planning), 'Stopped');
    const interrupted = interruptProgress(planning, 9_000);
    assert.equal(interrupted.outcome, 'interrupted');
    assert.equal(interrupted.steps.map((step) => step.stepId).join(','), 'understand,docs,verify');
    assert.equal(interrupted.steps.every((step) => step.status === 'completed'), true);
    const legacy = sanitizeProgressData({
      steps: [{stepId: 'search_documentation', status: 'completed'}],
      startedAt: 0,
      finishedAt: 8_000,
      outcome: 'completed',
    });
    assert.equal(legacy.source, undefined);
    assert.equal(legacy.steps[0].label, 'Searching Wiki documentation');
    assert.equal(progressTitle('completed', legacy), 'Processed in 8 seconds');
    let kept = applyAnswerEvent(createAnswerState(1), {type: 'activity', step: 'docs', elapsedMs: 4897}, 2);
    kept = applyAnswerEvent(
      kept,
      {
        type: 'result',
        text: 'Older reply',
        sources: [],
        turn: {
          conversationId: 'conv_example',
          turnId: 'turn_example',
          attemptId: 'attempt_example',
          feedbackAvailable: false,
          supportAvailable: false,
        },
      },
      3,
    );
    assert.equal(kept.progress.steps[0].stepId, 'docs');
    assert.equal(kept.progress.outcome, 'completed');
    assert.equal(kept.text, 'Older reply');
    const empty = applyAnswerEvent(createAnswerState(1), {type: 'delta', text: 'Only text'}, 2);
    assert.equal(empty.progress, null);
    assert.equal(answerContent(empty).some((part) => part.name === 'agent-progress'), false);
    const unknown = applyActivityMilestone(null, {type: 'activity', step: 'tool', elapsedMs: 1}, 1);
    assert.equal(unknown, null);
    const replaced = replaceActivitySnapshot(planning, [{step: 'docs', elapsedMs: 10}], 1_000);
    assert.deepEqual(replaced.steps.map((step) => step.stepId), ['docs']);
    assert.equal(replaceActivitySnapshot(legacy, [{step: 'understand', elapsedMs: 1}], 1), legacy);
  });

  it('uses localized activity copy and plain text for every language', async () => {
    const keys = [
      'progress.planning',
      'progress.generating',
      'progress.activityTitle',
      'progress.activity.understand',
      'progress.activity.understandDetail',
      'progress.activity.docs',
      'progress.activity.docsDetail',
      'progress.activity.verify',
      'progress.activity.verifyDetail',
      'progress.activity.write',
      'progress.activity.writeDetail',
    ];
    for (const locale of LOCALES) {
      for (const key of keys) {
        const text = translate(locale, key);
        assert.equal(text.length > 0, true);
        assert.notEqual(text, key);
        assert.equal(text.includes('<'), false);
      }
      assert.equal(translate(locale, 'progress.activityWithDuration', {duration: '8s'}).includes('8s'), true);
    }
    assert.notEqual(translate('zh-CN', 'progress.planning'), translate('en', 'progress.planning'));
    assert.notEqual(translate('ja', 'progress.activity.docsDetail'), translate('es', 'progress.activity.docsDetail'));

    const React = (await import('react')).default;
    const {renderToStaticMarkup} = await import('react-dom/server');
    const AgentProgress = (await import('../../../src/components/WikiAI/components/AgentProgress.jsx')).default;
    const {WikiUiProvider} = await import('../../../src/components/WikiAI/uiContext.jsx');
    const planning = activityRun().progress;
    const renderProgress = (data, locale, t) => {
      globalThis.__WIKI_AI_AUI_MESSAGE = {status: {type: 'running'}};
      const ui = {t: t || ((key, vars) => translate(locale, key, vars))};
      return renderToStaticMarkup(
        React.createElement(WikiUiProvider, {value: ui}, React.createElement(AgentProgress, {data})),
      );
    };
    const open = renderProgress(planning, 'zh-CN');
    assert.equal(open.includes('aria-expanded="true"'), true);
    assert.equal(open.includes('规划中'), true);
    assert.equal(open.includes('我在确认你需要哪方面的帮助。'), true);
    assert.equal(open.includes('27221'), false);
    const generating = applyAnswerEvent(activityRun(), {type: 'activity', step: 'write', elapsedMs: 27221}, 2_000).progress;
    const closed = renderProgress(generating, 'en');
    assert.equal(closed.includes('aria-expanded="false"'), true);
    assert.equal(closed.includes('Generating'), true);
    assert.equal(closed.includes('<ol'), false);
    const completed = finishProgress(generating, 'completed', 31_000);
    const done = renderProgress(completed, 'zh-CN');
    assert.equal(done.includes('Seeed Wiki 活动 · 处理用时 30 秒'), true);
    assert.equal(done.includes('27221'), false);
    assert.equal(done.includes('aria-expanded="false"'), true);
    const escaped = renderProgress(planning, 'en', (key) =>
      key.endsWith('Detail') ? '<script>alert(1)</script>' : translate('en', key),
    );
    assert.equal(escaped.includes('<script>'), false);
    assert.equal(escaped.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), true);
    const legacy = renderProgress(
      {
        steps: [{stepId: 'search_documentation', status: 'running', label: 'Searching Wiki documentation'}],
        outcome: 'running',
        startedAt: 0,
        finishedAt: null,
      },
      'en',
    );
    assert.equal(legacy.includes('data-progress-phase="legacy"'), true);
    assert.equal(legacy.includes('Seeed Wiki activity'), false);
    assert.equal(legacy.includes('Working'), true);
    assert.equal(legacy.includes('Searching Wiki documentation'), true);
  });

  it('applies a streamed activity list and a later snapshot from the agent client', async () => {
    const payload = [
      JSON.stringify({type: 'activity', step: 'understand', label: 'Understanding your question', elapsedMs: 29, plan: 'hidden'}),
      JSON.stringify({type: 'activity', step: 'docs', label: 'Finding relevant information', elapsedMs: 4897}),
      JSON.stringify({type: 'answer_delta', delta: 'Draft'}),
      JSON.stringify({type: 'answer_reset'}),
      JSON.stringify({type: 'answer_delta', delta: 'Use the guide.'}),
      JSON.stringify({
        type: 'result',
        result: {
          conversationId: 'conv_example',
          turnId: 'turn_example',
          attemptId: 'attempt_example',
          reply: {text: 'Use the guide.', sources: [{url: 'https://wiki.seeedstudio.com/'}]},
          actions: {feedbackAvailable: true, supportAvailable: false},
          activity: MILESTONES,
        },
      }),
    ].join('\n');
    const events = [];
    for await (const event of streamWikiAgent({
      conversationId: 'conv_example',
      turnId: 'turn_example',
      message: 'How do I connect this board?',
      url: 'http://127.0.0.1:9/agent',
      fetchImpl: async () =>
        new Response(payload, {status: 200, headers: {'Content-Type': 'application/x-ndjson'}}),
    })) {
      events.push(event);
    }
    let state = createAnswerState(0);
    for (const event of events) {
      state = applyAnswerEvent(state, event, event.type === 'result' || event.type === 'done' ? 30_000 : 1_000);
    }
    assert.equal(state.text, 'Use the guide.');
    assert.deepEqual(
      state.progress.steps.map((step) => step.stepId),
      ['understand', 'docs', 'verify', 'write'],
    );
    assert.equal(state.progress.phase, 'generating');
    assert.equal(measuredProgressMs(state.progress), 30_000);
  });
});
