import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {NdjsonStreamParser, readNdjsonStream} from '../../../src/components/WikiAI/api/ndjson.mjs';
import {applyAnswerEvent, createAnswerState, safeReplySources} from '../../../src/components/WikiAI/api/snapshot.mjs';

function streamResponse(chunks, status = 200) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(typeof chunk === 'string' ? encoder.encode(chunk) : chunk);
      }
      controller.close();
    },
  });
  return new Response(stream, {
    status,
    headers: {'Content-Type': 'application/x-ndjson; charset=utf-8'},
  });
}

async function collect(generator) {
  const events = [];
  try {
    for await (const event of generator) {
      events.push(event);
    }
    return {events, error: null};
  } catch (error) {
    return {events, error};
  }
}

describe('NDJSON parser', () => {
  it('splits UTF-8, lines, CRLF, blank lines, and a final line without a newline', () => {
    const parser = new NdjsonStreamParser();
    const prefix = new TextEncoder().encode('{"type":"answer_delta","delta":"');
    const character = new TextEncoder().encode('连');
    const first = parser.push(new Uint8Array([...prefix, character[0]]));
    assert.equal(first.events.length, 0);
    const second = parser.push(new Uint8Array([...character.slice(1), ...new TextEncoder().encode('"}\r\n\r\n')]));
    assert.equal(second.events[0].delta, '连');
    const many = parser.push(
      '{"type":"answer_reset"}\n{"type":"trace","secret":"nope"}\n{"type":"answer_delta","delta":"Use the guide."}',
    );
    assert.deepEqual(
      many.events.map((event) => event.type),
      ['answer_reset'],
    );
    assert.equal(JSON.stringify(many.events).includes('nope'), false);
    const done = parser.end();
    assert.equal(done.events.at(-1).type, 'answer_delta');
    assert.equal(done.events.at(-1).delta, 'Use the guide.');
    assert.equal(done.failure.code, 'incomplete_ndjson');
    assert.equal(JSON.stringify(done).includes('nope'), false);
  });

  it('appends deltas, resets, and lets the final result replace the draft', () => {
    let state = createAnswerState(1);
    state = applyAnswerEvent(state, {type: 'delta', text: 'Draft'}, 2);
    state = applyAnswerEvent(state, {type: 'reset'}, 3);
    assert.equal(state.text, '');
    state = applyAnswerEvent(state, {type: 'delta', text: 'Old draft'}, 4);
    state = applyAnswerEvent(
      state,
      {
        type: 'result',
        text: 'Use the guide.',
        sources: safeReplySources([
          {url: 'https://wiki.seeedstudio.com/guide', title: 'SECRET_TITLE'},
          {url: 'javascript:alert(1)'},
          'not a url',
        ]),
        turn: {
          conversationId: 'conv_example',
          turnId: 'turn_example',
          attemptId: 'attempt_example',
          feedbackAvailable: true,
          supportAvailable: false,
        },
      },
      5,
    );
    assert.equal(state.text, 'Use the guide.');
    assert.equal(state.sources.length, 1);
    assert.equal(state.sources[0].url, 'https://wiki.seeedstudio.com/guide');
    assert.equal(state.sources[0].title, 'https://wiki.seeedstudio.com/guide');
    assert.equal(JSON.stringify(state).includes('SECRET_TITLE'), false);
    assert.equal(state.turn.attemptId, 'attempt_example');
  });

  it('treats an HTTP 200 error event as failure and an unterminated stream as interrupted', async () => {
    const failed = await collect(
      readNdjsonStream(
        streamResponse(['{"type":"answer_delta","delta":"Partial"}\n', '{"type":"error","token":"secret-token"}\n']),
      ),
    );
    assert.equal(failed.events[0].delta, 'Partial');
    assert.equal(failed.error.code, 'agent_error');
    assert.equal(failed.error.status, 200);
    assert.equal(failed.error.message.includes('secret-token'), false);

    const cut = await collect(readNdjsonStream(streamResponse(['{"type":"answer_delta","delta":"Partial"}'])));
    assert.equal(cut.events[0].delta, 'Partial');
    assert.equal(cut.error.code, 'incomplete_ndjson');
  });

  it('keeps valid activity milestones and a terminal snapshot when other activity fields are invalid', async () => {
    const payload = [
      JSON.stringify({
        type: 'activity',
        step: 'understand',
        label: '<b>Understanding</b>',
        description: 'I am identifying what you need help with.',
        elapsedMs: 29,
        plan: 'hidden',
      }),
      JSON.stringify({type: 'activity', step: 'understand', elapsedMs: 40}),
      JSON.stringify({type: 'activity', step: 'tool', elapsedMs: 1, trace: 'secret-token'}),
      JSON.stringify({type: 'activity', step: 'docs', elapsedMs: -1}),
      JSON.stringify({type: 'answer_delta', delta: 'Draft'}),
      JSON.stringify({type: 'answer_reset'}),
      JSON.stringify({type: 'answer_delta', delta: 'Use the guide.'}),
      JSON.stringify({
        type: 'result',
        result: {
          conversationId: 'conv_example',
          turnId: 'turn_example',
          attemptId: 'attempt_example',
          reply: {text: 'Use the guide.', sources: []},
          actions: {feedbackAvailable: true, supportAvailable: false},
          plan: 'hidden',
          activity: [
            {step: 'understand', elapsedMs: 29, label: '<script>alert(1)</script>'},
            {step: 'understand', elapsedMs: 30},
            {step: 'docs', elapsedMs: 4897},
            {step: 'not-real', elapsedMs: 1},
            {step: 'write', elapsedMs: 27221},
          ],
        },
      }),
    ].join('\n');
    const parsed = await collect(readNdjsonStream(streamResponse([payload])));
    assert.equal(parsed.error, null);
    assert.deepEqual(
      parsed.events.filter((event) => event.type === 'activity').map((event) => event.step),
      ['understand'],
    );
    assert.equal(JSON.stringify(parsed.events).includes('hidden'), false);
    assert.equal(JSON.stringify(parsed.events).includes('secret-token'), false);
    assert.equal(JSON.stringify(parsed.events).includes('<script>'), false);
    const result = parsed.events.find((event) => event.type === 'result').result;
    assert.deepEqual(
      result.activity.map((item) => item.step),
      ['understand', 'docs', 'write'],
    );
    assert.equal(Object.hasOwn(result, 'plan'), false);
    assert.equal(result.reply.text, 'Use the guide.');
    const types = parsed.events.map((event) => event.type);
    assert.equal(types.includes('answer_reset'), true);
  });

  it('stops when aborted', async () => {
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(control) {
        control.enqueue(encoder.encode('{"type":"answer_delta","delta":"A"}\n'));
      },
    });
    const response = new Response(stream, {status: 200, headers: {'Content-Type': 'application/x-ndjson'}});
    const signal = new AbortController();
    const generator = readNdjsonStream(response, signal.signal);
    assert.equal((await generator.next()).value.delta, 'A');
    signal.abort();
    await assert.rejects(generator.next(), (error) => error.name === 'AbortError');
  });
});
