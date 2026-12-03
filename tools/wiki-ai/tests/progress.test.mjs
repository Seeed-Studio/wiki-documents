import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {streamChat} from '../../../src/components/WikiAI/api/client.mjs';
import {planDefaultMock, streamMock} from '../../../src/components/WikiAI/api/mock.mjs';
import {
  applyProgressEvent,
  formatProcessedDuration,
  nextProgressOpen,
  progressDefaultOpen,
  progressTitle,
  resolveProgressOutcome,
  visibleSteps,
} from '../../../src/components/WikiAI/api/progress.mjs';
import {answerContent, applyAnswerEvent, createAnswerState} from '../../../src/components/WikiAI/api/snapshot.mjs';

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
