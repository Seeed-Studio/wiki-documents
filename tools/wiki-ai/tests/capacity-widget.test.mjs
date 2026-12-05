import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {applyActivityMilestone} from '../../../src/components/WikiAI/api/progress.mjs';
import {applyAnswerEvent, createAnswerState} from '../../../src/components/WikiAI/api/snapshot.mjs';
import {NdjsonStreamParser} from '../../../src/components/WikiAI/api/ndjson.mjs';
import {pollDelayMs, shouldRequestAvailability, POLL_MIN_MS, POLL_MAX_MS} from '../../../src/components/WikiAI/api/availabilityPoll.mjs';
import {planAgentRequest} from '../../../src/components/WikiAI/api/ids.mjs';
import {streamWikiAgent} from '../../../src/components/WikiAI/api/wikiAgent.mjs';

describe('capacity widget', () => {
  it('waits out a busy period and otherwise polls every four to six minutes', () => {
    assert.equal(pollDelayMs({retryAfterSeconds: 0, random: () => 0}), POLL_MIN_MS);
    assert.equal(pollDelayMs({retryAfterSeconds: 0, random: () => 1}), POLL_MAX_MS);
    assert.equal(pollDelayMs({retryAfterSeconds: 600, random: () => 0}), 600000);
    const now = 1_000_000;
    assert.equal(
      shouldRequestAvailability({
        force: true,
        lastCheckedAt: now - 30_000,
        now,
        availability: {state: 'open'},
      }),
      false,
    );
    assert.equal(
      shouldRequestAvailability({
        force: true,
        lastCheckedAt: now - 70_000,
        now,
        availability: {state: 'open'},
      }),
      true,
    );
    assert.equal(
      shouldRequestAvailability({
        force: true,
        lastCheckedAt: now - 70_000,
        now,
        availability: {state: 'busy', retryAfterSeconds: 120},
      }),
      false,
    );
    assert.equal(shouldRequestAvailability({streaming: true, force: true, lastCheckedAt: 0, now}), false);
    assert.equal(shouldRequestAvailability({visible: false, lastCheckedAt: 0, now}), false);
  });

  it('replaces the waiting-line label and ignores an unsafe duplicate', () => {
    let progress = applyActivityMilestone(
      null,
      {
        type: 'activity',
        step: 'understand',
        elapsedMs: 12,
        label: 'Waiting for a free assistant',
        description: 'You are number 3 in line. It should take about 40 seconds.',
      },
      1_000,
    );
    assert.equal(progress.steps[0].label, 'Waiting for a free assistant');
    const same = applyActivityMilestone(progress, {type: 'activity', step: 'understand', elapsedMs: 40, label: '<b>hidden</b>'}, 1_100);
    assert.equal(same, progress);
    assert.equal(JSON.stringify(same).includes('hidden'), false);
    progress = applyActivityMilestone(
      progress,
      {type: 'activity', step: 'understand', elapsedMs: 80, label: 'Understanding your question'},
      1_200,
    );
    assert.equal(progress.steps.length, 1);
    assert.equal(progress.steps[0].label, 'Understanding your question');
    assert.equal(progress.steps[0].description, 'You are number 3 in line. It should take about 40 seconds.');
  });

  it('reads queue events and clears the line at position zero', () => {
    const parser = new NdjsonStreamParser();
    const waiting = parser.push(
      `${JSON.stringify({type: 'queue', position: 3, waitSeconds: 40})}\n${JSON.stringify({
        type: 'queue',
        position: 0,
        waitSeconds: 0,
      })}\n`,
    );
    assert.deepEqual(waiting.events, [
      {type: 'queue', position: 3, waitSeconds: 40},
      {type: 'queue', position: 0, waitSeconds: 0},
    ]);
    let state = createAnswerState(1);
    state = applyAnswerEvent(state, waiting.events[0], 2);
    assert.equal(state.queue.position, 3);
    state = applyAnswerEvent(state, waiting.events[1], 3);
    assert.equal(state.queue, null);
  });

  it('sends the queue feature and retries an unfinished turn with the same id', async () => {
    let headers = null;
    const stream = streamWikiAgent({
      conversationId: 'conv_example',
      turnId: 'turn_example',
      message: 'How do I connect this board?',
      url: 'http://127.0.0.1:9/agent',
      fetchImpl: async (_url, options) => {
        headers = options.headers;
        return new Response(JSON.stringify({error: {code: 'busy'}}), {
          status: 429,
          headers: {'content-type': 'application/json', 'retry-after': '30'},
        });
      },
    });
    await assert.rejects(stream.next(), (error) => error && error.code === 'busy' && error.retryAfterSeconds === 30);
    assert.equal(headers['X-Wiki-AI-Features'], 'queue');
    const message = 'How do I connect this board?';
    const first = planAgentRequest({message, thinkingEnabled: false});
    const retry = planAgentRequest({
      pendingRetry: {turnId: first.turnId, message, model: first.model},
      message,
      thinkingEnabled: false,
    });
    assert.equal(retry.reused, true);
    assert.equal(retry.turnId, first.turnId);
  });
});
