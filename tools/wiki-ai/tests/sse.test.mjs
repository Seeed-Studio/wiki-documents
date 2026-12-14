import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {WikiAIRequestError} from '../../../src/components/WikiAI/api/errors.mjs';
import {isSafeHttpUrl, linkifyPlainUrls} from '../../../src/components/WikiAI/api/linkify.mjs';
import {OpenAISseParser, readChatStream} from '../../../src/components/WikiAI/api/stream.mjs';

function encode(value) {
  return new TextEncoder().encode(value);
}

function concat(chunks) {
  const size = chunks.reduce((total, chunk) => total + chunk.length, 0);
  const out = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

function frame(content, finishReason = null) {
  return `data: ${JSON.stringify({
    id: 'chatcmpl-test',
    object: 'chat.completion.chunk',
    created: 1,
    model: 'example-search',
    choices: [{index: 0, delta: content === undefined ? {} : {content}, finish_reason: finishReason}],
  })}\n\n`;
}

async function collect(generator) {
  const events = [];
  for await (const event of generator) {
    events.push(event);
  }
  return events;
}

describe('OpenAI SSE parser', () => {
  it('joins several events that arrive in one chunk', () => {
    const parser = new OpenAISseParser();
    const events = parser.push(`${frame('First')}${frame('Second')}${frame(undefined, 'stop')}data: [DONE]\n\n`);
    assert.deepEqual(
      events.map((event) => event.type === 'delta' ? event.text : event.type),
      ['First', 'Second', 'done'],
    );
    assert.deepEqual(parser.end(), []);
  });

  it('keeps one event split across chunks', () => {
    const parser = new OpenAISseParser();
    const raw = `${frame('Hello')}data: [DONE]\n\n`;
    const cut = raw.indexOf('Hello') + 2;
    assert.deepEqual(parser.push(raw.slice(0, cut)), []);
    assert.deepEqual(parser.push(raw.slice(cut)).map((event) => event.text || event.type), ['Hello', 'done']);
  });

  it('decodes a UTF-8 character split across bytes', () => {
    const parser = new OpenAISseParser();
    const raw = frame('你');
    const bytes = encode(raw);
    const marker = encode('你');
    const start = bytes.findIndex((_, index) => bytes[index] === marker[0] && bytes[index + 1] === marker[1]);
    const first = parser.push(bytes.slice(0, start + 1));
    const second = parser.push(concat([bytes.slice(start + 1, start + marker.length), bytes.slice(start + marker.length)]));
    assert.deepEqual(first, []);
    assert.equal(second.find((event) => event.type === 'delta').text, '你');
  });

  it('ignores role-only events and emits done from [DONE]', () => {
    const parser = new OpenAISseParser();
    const role = `data: ${JSON.stringify({choices: [{index: 0, delta: {role: 'assistant'}, finish_reason: null}]})}\n\n`;
    const events = parser.push(`${role}${frame('Answer')}\n`);
    assert.deepEqual(events, [{type: 'delta', text: 'Answer'}]);
    assert.deepEqual(parser.push('data: [DONE]\n\n'), [{type: 'done'}]);
    assert.deepEqual(parser.push('data: [DONE]\n\n'), []);
  });

  it('accepts CRLF separators and blank comment lines', () => {
    const parser = new OpenAISseParser();
    const raw = `: keep-alive\r\n\r\ndata: ${JSON.stringify({choices: [{delta: {content: 'A'}, finish_reason: null}]})}\r\n\r\ndata: [DONE]\r\n\r\n`;
    assert.deepEqual(parser.push(raw), [
      {type: 'delta', text: 'A'},
      {type: 'done'},
    ]);
  });

  it('does not turn the accumulated answer into another delta', () => {
    const parser = new OpenAISseParser();
    const first = parser.push(frame('One'));
    const second = parser.push(frame('Two'));
    assert.deepEqual(first, [{type: 'delta', text: 'One'}]);
    assert.deepEqual(second, [{type: 'delta', text: 'Two'}]);
  });

  it('completes when finish_reason stop arrives without [DONE]', () => {
    const parser = new OpenAISseParser();
    const events = parser.push(frame('Done', 'stop'));
    assert.deepEqual(events, [{type: 'delta', text: 'Done'}]);
    assert.deepEqual(parser.end(), [{type: 'done'}]);
  });

  it('rejects a stream that ends without a finish marker', () => {
    const parser = new OpenAISseParser();
    parser.push(frame('Partial'));
    assert.throws(() => parser.end(), (error) => {
      assert.ok(error instanceof WikiAIRequestError);
      assert.equal(error.code, 'incomplete_sse');
      return true;
    });
  });

  it('reads status and JSON errors before treating the body as SSE', async () => {
    const response = new Response(JSON.stringify({error: {message: 'missing key'}}), {
      status: 401,
      headers: {'Content-Type': 'application/json'},
    });
    await assert.rejects(collect(readChatStream(response)), (error) => {
      assert.equal(error.status, 401);
      assert.equal(error.message, 'missing key');
      return true;
    });
  });

  it('stops reading when the request is aborted', async () => {
    const controller = new AbortController();
    const stream = new ReadableStream({
      start(controllerStream) {
        controllerStream.enqueue(encode(frame('Kept')));
      },
    });
    const response = new Response(stream, {
      status: 200,
      headers: {'Content-Type': 'text/event-stream'},
    });
    const iterator = readChatStream(response, controller.signal);
    const first = await iterator.next();
    assert.equal(first.value.text, 'Kept');
    controller.abort();
    await assert.rejects(iterator.next(), (error) => error.name === 'AbortError');
  });
});

describe('linkify', () => {
  it('turns a plain URL into a markdown link and leaves the URL unchanged', () => {
    const url = 'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/';
    assert.equal(linkifyPlainUrls(`See ${url} today.`), `See [${url}](${url}) today.`);
  });

  it('does not wrap a URL that is already a markdown link', () => {
    const value = '[Guide](https://wiki.seeedstudio.com/)';
    assert.equal(linkifyPlainUrls(value), value);
  });

  it('rejects non-http protocols', () => {
    assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
    assert.equal(isSafeHttpUrl('https://wiki.seeedstudio.com/'), true);
  });
});
