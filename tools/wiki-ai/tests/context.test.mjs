import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {streamChat} from '../../../src/components/WikiAI/api/client.mjs';
import {messagesForModel} from '../../../src/components/WikiAI/api/modelMessages.mjs';

const FIRST_QUESTION = 'What is XIAO ESP32S3?';
const SECOND_QUESTION = 'Does it support Wi-Fi?';

async function textOf(generator) {
  let text = '';
  for await (const event of generator) {
    if (event.type === 'delta') {
      text += event.text;
    }
  }
  return text;
}

describe('conversation context', () => {
  it('sends the current question on the first mock turn', async () => {
    const text = await textOf(
      streamChat({
        mode: 'mock',
        scenario: 'context',
        conversationId: 'conv_context',
        messages: [{role: 'user', content: FIRST_QUESTION}],
      }),
    );
    assert.match(text, /Mock API/);
    assert.match(text, /XIAO ESP32S3/);
    assert.equal(text.includes('Earlier you asked'), false);
  });

  it('includes the previous user message and answer on the second mock turn', async () => {
    const first = await textOf(
      streamChat({
        mode: 'mock',
        scenario: 'context',
        conversationId: 'conv_context',
        messages: [{role: 'user', content: FIRST_QUESTION}],
      }),
    );
    const second = await textOf(
      streamChat({
        mode: 'mock',
        scenario: 'context',
        conversationId: 'conv_context',
        messages: [
          {role: 'user', content: FIRST_QUESTION},
          {role: 'assistant', content: first},
          {role: 'user', content: SECOND_QUESTION},
        ],
      }),
    );
    assert.match(second, /Earlier you asked "What is XIAO ESP32S3\?"/);
    assert.match(second, new RegExp(first.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    const withoutHistory = await textOf(
      streamChat({
        mode: 'mock',
        scenario: 'context',
        conversationId: 'conv_context',
        messages: [{role: 'user', content: SECOND_QUESTION}],
      }),
    );
    assert.equal(withoutHistory.includes(first), false);
  });

  it('keeps restored history available and drops it after a new conversation payload', () => {
    const restored = messagesForModel([
      {role: 'user', content: [{type: 'text', text: FIRST_QUESTION}]},
      {
        role: 'assistant',
        content: [
          {type: 'data', name: 'agent-progress', data: {steps: [{label: 'Searching Wiki documentation'}]}},
          {type: 'text', text: 'It is a small board.'},
          {type: 'source', sourceType: 'url', url: 'https://wiki.seeedstudio.com/', title: 'Guide'},
        ],
      },
      {role: 'user', content: [{type: 'text', text: SECOND_QUESTION}]},
    ]);
    assert.deepEqual(restored, [
      {role: 'user', content: FIRST_QUESTION},
      {role: 'assistant', content: 'It is a small board.'},
      {role: 'user', content: SECOND_QUESTION},
    ]);
    const fresh = messagesForModel([{role: 'user', content: 'Where is the pinout?'}]);
    assert.equal(JSON.stringify(fresh).includes('small board'), false);
    assert.equal(JSON.stringify(fresh).includes('Searching Wiki documentation'), false);
  });

  it('uses saved history in the default mock without a scenario picker', async () => {
    const first = await textOf(
      streamChat({
        mode: 'mock',
        scenario: 'default',
        paceMs: 0,
        conversationId: 'conv_default',
        messages: [{role: 'user', content: FIRST_QUESTION}],
      }),
    );
    assert.match(first, /Mock API/);
    const second = await textOf(
      streamChat({
        mode: 'mock',
        scenario: 'default',
        paceMs: 0,
        conversationId: 'conv_default',
        messages: [
          {role: 'user', content: FIRST_QUESTION},
          {role: 'assistant', content: first},
          {role: 'user', content: SECOND_QUESTION},
        ],
      }),
    );
    assert.match(second, /Earlier you asked "What is XIAO ESP32S3\?"/);
    assert.match(second, /Yes, it supports Wi-Fi/);
    assert.match(second, /fixed Mock API script/);
  });

  it('sends only the latest user message to Search API', async () => {
    const original = globalThis.fetch;
    let body;
    globalThis.fetch = async (_url, init) => {
      body = JSON.parse(init.body);
      return new Response(
        'data: {"choices":[{"delta":{"content":"A related sentence."},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n',
        {status: 200, headers: {'Content-Type': 'text/event-stream'}},
      );
    };
    try {
      await textOf(
        streamChat({
          mode: 'real',
          conversationId: 'conv_search',
          messages: [
            {role: 'user', content: [{type: 'text', text: FIRST_QUESTION}]},
            {
              role: 'assistant',
              content: [
                {type: 'data', name: 'agent-progress', data: {steps: [{label: 'Searching Wiki documentation'}]}},
                {type: 'text', text: 'Earlier assistant answer'},
                {type: 'text', text: 'Thumbs up'},
              ],
            },
            {role: 'user', content: [{type: 'text', text: SECOND_QUESTION}]},
          ],
        }),
      );
      assert.deepEqual(body.messages, [{role: 'user', content: SECOND_QUESTION}]);
      assert.equal(JSON.stringify(body).includes('Earlier assistant answer'), false);
      assert.equal(JSON.stringify(body).includes('Searching Wiki documentation'), false);
      assert.equal(JSON.stringify(body).includes('Thumbs up'), false);
      assert.equal(JSON.stringify(body).includes('conv_search'), false);
    } finally {
      globalThis.fetch = original;
    }
  });
});
