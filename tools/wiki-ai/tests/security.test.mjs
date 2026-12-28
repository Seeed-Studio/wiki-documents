import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {describe, it} from 'node:test';
import {fileURLToPath} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {toPublicErrorText} from '../../../src/components/WikiAI/api/errors.mjs';
import {
  isSafeHttpUrl,
  markdownUrl,
  safeLinkProps,
  safeMarkdownImageAlt,
  sanitizeChatMarkdown,
} from '../../../src/components/WikiAI/api/linkify.mjs';
import {COPY_FEEDBACK_MS, copyableAnswerText, nextVote, writeAnswerToClipboard} from '../../../src/components/WikiAI/api/messageActions.mjs';
import {sanitizeProgressData} from '../../../src/components/WikiAI/api/progress.mjs';
import {OpenAISseParser, readChatStream} from '../../../src/components/WikiAI/api/stream.mjs';
import {STORAGE_KEY, ensureConversation, upsertStoredMessage} from '../../../src/components/WikiAI/storage/conversation.mjs';

function memoryStorage() {
  const data = new Map();
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

function filesIn(dir) {
  const found = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      found.push(...filesIn(path));
    } else if (/\.(js|jsx|mjs|css)$/.test(entry)) {
      found.push(path);
    }
  }
  return found;
}

function SafeImage({alt}) {
  const label = safeMarkdownImageAlt(alt);
  if (!label) {
    return null;
  }
  return React.createElement('span', null, label);
}

function SafeAnchor({href, children}) {
  const link = safeLinkProps(href);
  if (!link) {
    return React.createElement('span', null, children);
  }
  return React.createElement('a', link, children);
}

function renderMarkdown(source) {
  return renderToStaticMarkup(
    React.createElement(ReactMarkdown, {
      children: sanitizeChatMarkdown(source),
      remarkPlugins: [remarkGfm],
      urlTransform: markdownUrl,
      components: {a: SafeAnchor, img: SafeImage},
    }),
  );
}

describe('message actions', () => {
  it('copies only the assistant text and does not mark a failed copy as successful', async () => {
    assert.equal(COPY_FEEDBACK_MS, 1500);
    const message = {
      role: 'assistant',
      content: [
        {type: 'data', name: 'agent-progress', data: {steps: [{label: 'Searching Wiki documentation'}], secret: 'nope'}},
        {type: 'text', text: 'Visible answer'},
        {type: 'text', text: 'Second paragraph'},
        {type: 'source', sourceType: 'url', url: 'https://wiki.seeedstudio.com/'},
        {type: 'tool-call', args: {apiKey: 'super-secret-key'}},
        {type: 'reasoning', text: 'hidden chain of thought'},
      ],
    };
    let written = '';
    const copied = await writeAnswerToClipboard(message, {
      writeText(value) {
        written = value;
      },
    });
    assert.equal(copied.copied, true);
    assert.equal(written, 'Visible answer\n\nSecond paragraph');
    assert.equal(written.includes('super-secret-key'), false);
    assert.equal(written.includes('Searching Wiki documentation'), false);
    assert.equal(written.includes('chain of thought'), false);
    const failed = await writeAnswerToClipboard(message, {
      writeText() {
        throw new Error('clipboard denied');
      },
    });
    assert.equal(failed.copied, false);
    const missing = await writeAnswerToClipboard(message, null);
    assert.equal(missing.copied, false);
    const empty = await writeAnswerToClipboard(
      {role: 'assistant', content: [{type: 'data', data: {secret: 'nope'}}]},
      {writeText() {
        throw new Error('should not be called');
      }},
    );
    assert.equal(empty.copied, false);
    assert.equal(copyableAnswerText({role: 'user', content: 'Question'}), '');
  });

  it('toggles votes and keeps them mutually exclusive', () => {
    assert.equal(nextVote(null, 'up'), 'up');
    assert.equal(nextVote('up', 'up'), null);
    assert.equal(nextVote('up', 'down'), 'down');
    assert.equal(nextVote('down', 'down'), null);
    assert.equal(nextVote('down', 'other'), 'down');
  });
});

describe('markdown safety', () => {
  it('does not load remote images or unsafe links', () => {
    const source = [
      '![track](https://evil.example/pixel.png)',
      '[click](javascript:alert(1))',
      '<img src="https://evil.example/x.png" alt="pixel">',
      '<script>alert(1)</script>',
      '[Guide](https://wiki.seeedstudio.com/)',
    ].join('\n\n');
    const html = renderMarkdown(source);
    assert.equal(html.includes('<img'), false);
    assert.equal(html.includes('evil.example'), false);
    assert.equal(html.includes('javascript:'), false);
    assert.equal(html.includes('<script'), false);
    assert.match(html, /pixel/);
    assert.match(html, /href="https:\/\/wiki\.seeedstudio\.com\/"/);
    assert.match(html, /rel="noopener noreferrer"/);
    assert.match(html, /target="_blank"/);

    const rawImage = renderToStaticMarkup(
      React.createElement(ReactMarkdown, {
        children: '![track](https://evil.example/pixel.png)',
        urlTransform: markdownUrl,
        components: {img: SafeImage, a: SafeAnchor},
      }),
    );
    assert.equal(rawImage.includes('<img'), false);
    assert.equal(rawImage.includes('evil.example'), false);
    assert.match(rawImage, /track/);
  });

  it('keeps an image example inside a code fence and still linkifies plain urls', () => {
    const fenced = '```md\n![x](https://evil.example/a.png)\n```\n![y](https://evil.example/b.png)';
    const sanitized = sanitizeChatMarkdown(fenced);
    assert.match(sanitized, /!\[x\]\(https:\/\/evil\.example\/a\.png\)/);
    assert.equal(sanitized.includes('evil.example/b.png'), false);
    const html = renderMarkdown(fenced);
    assert.equal(html.includes('<img'), false);
    assert.match(
      sanitizeChatMarkdown('See https://wiki.seeedstudio.com/ today.'),
      /\[https:\/\/wiki\.seeedstudio\.com\/\]\(https:\/\/wiki\.seeedstudio\.com\/\)/,
    );
  });

  it('accepts only http and https links', () => {
    assert.equal(isSafeHttpUrl('https://wiki.seeedstudio.com/'), true);
    assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
    assert.equal(isSafeHttpUrl('data:text/html,hi'), false);
    assert.equal(isSafeHttpUrl('https://user:pass@wiki.seeedstudio.com/'), false);
    assert.equal(isSafeHttpUrl('https://wiki.seeedstudio.com/a\\b'), false);
    assert.equal(safeLinkProps('javascript:alert(1)'), null);
    assert.equal(safeLinkProps('https://wiki.seeedstudio.com/').rel, 'noopener noreferrer');
    const markdown = readFileSync(
      new URL('../../../src/components/WikiAI/providers/AssistantUI/markdown.jsx', import.meta.url),
      'utf8',
    );
    const imageView = readFileSync(
      new URL('../../../src/components/WikiAI/providers/AssistantUI/imageView.jsx', import.meta.url),
      'utf8',
    );
    const codeView = readFileSync(
      new URL('../../../src/components/WikiAI/providers/AssistantUI/codeView.jsx', import.meta.url),
      'utf8',
    );
    assert.equal(markdown.includes('useColorMode'), false);
    assert.equal(markdown.includes('@docusaurus/theme-common'), false);
    assert.equal(codeView.includes('useColorMode'), false);
    assert.equal(imageView.includes('trustedImageUrl'), true);
    assert.equal(imageView.includes('referrerPolicy'), true);
    assert.equal(imageView.includes('loading="lazy"'), true);
    assert.equal(markdown.includes('dangerouslySetInnerHTML'), false);
    assert.equal(imageView.includes('dangerouslySetInnerHTML'), false);
    assert.equal(markdown.includes('rehype-raw'), false);
    assert.equal(
      sanitizeChatMarkdown('![Product pinout](https://files.seeedstudio.com/wiki/example/pinout.png)'),
      '![Product pinout](https://files.seeedstudio.com/wiki/example/pinout.png)',
    );
  });

  it('does not render raw html or unsafe markup anywhere in WikiAI', () => {
    const root = fileURLToPath(new URL('../../../src/components/WikiAI/', import.meta.url));
    for (const file of filesIn(root)) {
      const source = readFileSync(file, 'utf8');
      assert.equal(source.includes('dangerouslySetInnerHTML'), false, file);
      assert.equal(source.includes('rehype-raw'), false, file);
      assert.equal(/\.innerHTML\s*=/.test(source), false, file);
    }
  });
});

describe('public errors and progress', () => {
  it('hides stacks, paths, and credentials while keeping ordinary messages', () => {
    assert.equal(toPublicErrorText('missing key'), 'missing key');
    assert.equal(
      toPublicErrorText(
        'The local proxy is not configured. Add an API key to tools/wiki-ai/proxy.config.local.json.',
      ),
      'The local proxy is not configured. Add an API key to tools/wiki-ai/proxy.config.local.json.',
    );
    assert.equal(
      toPublicErrorText('Authorization: Bearer secret-token', 'Request failed (401)'),
      'Request failed (401)',
    );
    assert.equal(
      toPublicErrorText('Cannot read D:\\secret\\server.js', 'Request failed (500)'),
      'Request failed (500)',
    );
    assert.equal(toPublicErrorText('failed at /home/app/server.js', 'Request failed (500)'), 'Request failed (500)');
    assert.equal(toPublicErrorText('Error: fail\n    at readChat (proxy.cjs:10:5)'), 'The response did not finish.');
  });

  it('does not pass raw error bodies or unsafe finish reasons to the chat', async () => {
    const raw = new Response('Error at /var/www/app.js Authorization: Bearer secret-token', {
      status: 500,
      headers: {'Content-Type': 'text/plain'},
    });
    await assert.rejects(collect(readChatStream(raw)), (error) => {
      assert.equal(error.message, 'Request failed (500)');
      assert.equal(error.message.includes('Bearer'), false);
      assert.equal(error.message.includes('/var/www'), false);
      return true;
    });

    const json = new Response(JSON.stringify({error: {message: 'failed at /home/app/server.js'}}), {
      status: 500,
      headers: {'Content-Type': 'application/json'},
    });
    await assert.rejects(collect(readChatStream(json)), (error) => {
      assert.equal(error.message, 'Request failed (500)');
      assert.equal(error.message.includes('/home/app'), false);
      return true;
    });

    const parser = new OpenAISseParser();
    parser.push(`data: ${JSON.stringify({choices: [{delta: {}, finish_reason: 'D:\\secret\\stack.js'}]})}\n\n`);
    assert.throws(
      () => parser.end(),
      (error) => {
        assert.equal(error.message.includes('secret'), false);
        assert.equal(error.message.includes('stack.js'), false);
        assert.match(error.message, /stopped early/);
        return true;
      },
    );
    assert.throws(
      () => new OpenAISseParser().push(`data: ${JSON.stringify({error: {message: 'Authorization: Bearer secret-token'}})}\n\n`),
      (error) => {
        assert.equal(error.message.includes('Bearer'), false);
        assert.equal(error.message.includes('secret-token'), false);
        return true;
      },
    );
  });

  it('renders only whitelisted progress fields', () => {
    const clean = sanitizeProgressData({
      steps: [
        {stepId: 'search_documentation', status: 'running', label: 'SECRET_PAYLOAD', args: {apiKey: 'super-secret-key'}},
        {stepId: 'tool_started', status: 'running', label: 'raw payload'},
      ],
      outcome: 'running',
      raw: 'Bearer secret-token',
    });
    assert.equal(clean.steps.length, 1);
    assert.equal(clean.steps[0].label, 'Searching Wiki documentation');
    assert.equal(JSON.stringify(clean).includes('SECRET_PAYLOAD'), false);
    assert.equal(JSON.stringify(clean).includes('super-secret-key'), false);
    assert.equal(JSON.stringify(clean).includes('Bearer'), false);
    assert.equal(JSON.stringify(clean).includes('tool_started'), false);
  });

  it('does not persist an error that contains a path or credential', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'a1',
          role: 'assistant',
          createdAt: Date.now(),
          status: {
            type: 'incomplete',
            reason: 'error',
            error: 'Authorization: Bearer secret-token open D:\\secret\\server.js',
          },
          content: [{type: 'text', text: 'Visible answer'}],
        },
      },
    });
    const raw = storage.getItem(STORAGE_KEY);
    assert.equal(raw.includes('secret-token'), false);
    assert.equal(raw.includes('server.js'), false);
    assert.equal(raw.includes('Visible answer'), true);
  });
});

async function collect(generator) {
  const events = [];
  for await (const event of generator) {
    events.push(event);
  }
  return events;
}
