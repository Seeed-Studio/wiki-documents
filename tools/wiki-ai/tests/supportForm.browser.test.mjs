import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {register} from 'node:module';
import {describe, it} from 'node:test';

process.env.WIKI_AI_STUB_AUI = '1';
await register(new URL('./jsx-loader.mjs', import.meta.url), import.meta.url);

const React = (await import('react')).default;
const {renderToStaticMarkup} = await import('react-dom/server');
const {translate} = await import('../../../src/components/WikiAI/i18n.mjs');
const {WikiUiProvider} = await import('../../../src/components/WikiAI/uiContext.jsx');
const SupportRequest = (await import('../../../src/components/WikiAI/components/SupportRequest.jsx')).default;

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const messages = [
  {
    role: 'assistant',
    status: {type: 'complete', reason: 'stop'},
    content: [
      {type: 'text', text: 'Use the guide.'},
      {
        type: 'data',
        name: 'wiki-agent-turn',
        data: {
          conversationId: 'conv_browser',
          turnId: 'turn_browser',
          attemptId: 'attempt_browser',
          supportAvailable: true,
          feedbackAvailable: true,
        },
      },
    ],
  },
];

function page(title, body) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${title}</title></head><body>${body}</body></html>`;
}

function renderForm(props, integration, extraUi) {
  globalThis.__WIKI_AI_BROWSER_MESSAGES = messages;
  const ui = {
    t: (key, vars) => translate('zh-CN', key, vars),
    locale: 'zh-CN',
    mode: 'agent',
    integration,
    ...(extraUi || {}),
  };
  return renderToStaticMarkup(
    React.createElement(WikiUiProvider, {value: ui}, React.createElement(SupportRequest, {onBack() {}, ...props})),
  );
}

function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
  });
}

function close(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}

function dumpDom(url) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      EDGE,
      ['--headless', '--disable-gpu', '--no-first-run', '--dump-dom', url],
      {windowsHide: true},
    );
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error('Edge dump timed out'));
    }, 20000);
    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8');
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
    });
    child.on('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (!stdout.includes('<html')) {
        reject(new Error(`Edge did not return a document (${code}): ${stderr.slice(0, 500)}`));
        return;
      }
      resolve(stdout);
    });
  });
}

describe('support form in the browser', () => {
  it('shows the real form states without storing personal details', async () => {
    const live = {upstream: 'real', feedbackWrite: false, supportWrite: true};
    const blocked = {upstream: 'real', feedbackWrite: true, supportWrite: false};
    const mock = {upstream: 'mock', feedbackWrite: true, supportWrite: true};
    const screens = {
      blocked: renderForm({initialEmail: 'person@example.com'}, blocked),
      invalid: renderForm({initialEmail: 'not-an-email'}, live),
      ready: renderForm({initialEmail: 'person@example.com', initialName: 'Ada', initialNote: 'Need a cable'}, live),
      created: renderForm(
        {
          initialEmail: 'person@example.com',
          initialPhase: 'created',
          initialReceipt: {reference: 'ref_live', status: 'created', mode: 'live', ticketNumber: '88421'},
        },
        live,
      ),
      noNumber: renderForm(
        {
          initialPhase: 'created',
          initialReceipt: {reference: 'ref_nonum', status: 'created', mode: 'live', ticketNumber: null},
        },
        live,
      ),
      submitting: renderForm(
        {
          initialPhase: 'submitting',
          initialReceipt: {reference: 'ref_submit', status: 'submitting', mode: 'live', ticketNumber: null},
        },
        live,
      ),
      retryable: renderForm(
        {
          initialPhase: 'retryable',
          initialReceipt: {reference: 'ref_retry', status: 'retryable', mode: 'live', ticketNumber: 'should-not-display'},
        },
        live,
      ),
      review: renderForm(
        {
          initialPhase: 'needs_review',
          initialReceipt: {reference: 'ref_review', status: 'needs_review', mode: 'live', ticketNumber: 'should-not-display'},
        },
        live,
      ),
      summary: renderForm({initialPhase: 'summary_unavailable'}, live),
      conflict: renderForm({initialPhase: 'conflict'}, live),
      emailNotice: renderForm(
        {
          initialPhase: 'created',
          initialReceipt: {reference: 'ref_mail', status: 'created', mode: 'live', ticketNumber: '88421'},
        },
        live,
        {supportEmailNotice: true},
      ),
      simulated: renderForm(
        {
          initialPhase: 'created',
          initialReceipt: {reference: 'ref_sim', status: 'created', mode: 'simulated', ticketNumber: '102486'},
        },
        mock,
      ),
    };
    const markup = Object.values(screens).join('\n');
    assert.equal(markup.includes('person@example.com') || screens.ready.includes('person@example.com'), true);
    assert.equal(screens.ready.includes('localStorage'), false);
    assert.equal(screens.created.includes('88421'), true);
    assert.equal(screens.created.includes(translate('zh-CN', 'support.emailConfirm')), false);
    assert.equal(screens.created.includes(translate('zh-CN', 'support.followUp')), true);
    assert.equal(screens.emailNotice.includes(translate('zh-CN', 'support.emailConfirm')), true);
    assert.equal(screens.emailNotice.includes(translate('zh-CN', 'support.followUp')), true);
    assert.equal(screens.noNumber.includes('88421'), false);
    assert.equal(screens.noNumber.includes(translate('zh-CN', 'support.followUp')), true);
    assert.equal(screens.retryable.includes('should-not-display'), false);
    assert.equal(screens.review.includes('should-not-display'), false);
    assert.equal(screens.review.includes('ref_review'), true);
    assert.equal(screens.review.includes(translate('zh-CN', 'support.followUp')), false);
    assert.equal(screens.submitting.includes(translate('zh-CN', 'support.followUp')), false);
    assert.equal(screens.retryable.includes(translate('zh-CN', 'support.followUp')), false);
    assert.equal(screens.simulated.includes(translate('zh-CN', 'support.followUp')), false);
    assert.equal(screens.summary.includes(translate('zh-CN', 'support.followUp')), false);
    assert.equal(screens.blocked.includes(translate('zh-CN', 'support.writeDisabled')), true);
    assert.match(screens.ready, /autoComplete="email"/);
    assert.match(screens.ready, /autoComplete="name"/);
    assert.equal(screens.ready.includes('autoComplete="off"'), false);
    assert.equal(screens.ready.includes(translate('zh-CN', 'support.realBanner')), true);
    assert.equal(screens.ready.includes(translate('zh-CN', 'support.disclosure')), true);
    assert.equal(screens.ready.includes(translate('zh-CN', 'support.scope')), true);

    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-ai-support-'));
    const files = Object.entries(screens).map(([name, body]) => {
      const file = path.join(dir, `${name}.html`);
      fs.writeFileSync(file, page(name, body));
      return [name, file];
    });
    const server = http.createServer((req, res) => {
      const name = decodeURIComponent((req.url || '/').slice(1));
      const file = path.join(dir, name);
      if (!file.startsWith(dir) || !fs.existsSync(file)) {
        res.writeHead(404);
        res.end('missing');
        return;
      }
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(fs.readFileSync(file));
    });
    const port = await listen(server);
    try {
      const blockedDom = await dumpDom(`http://127.0.0.1:${port}/blocked.html`);
      assert.equal(blockedDom.includes(translate('zh-CN', 'support.writeDisabled')), true);
      assert.equal(blockedDom.includes('disabled'), true);
      const invalidDom = await dumpDom(`http://127.0.0.1:${port}/invalid.html`);
      assert.equal(invalidDom.includes(translate('zh-CN', 'support.emailInvalid')), true);
      assert.match(invalidDom, /type="submit"[^>]*disabled/);
      const readyDom = await dumpDom(`http://127.0.0.1:${port}/ready.html`);
      assert.equal(readyDom.includes(translate('zh-CN', 'support.realBanner')), true);
      assert.equal(readyDom.includes(translate('zh-CN', 'support.disclosure')), true);
      assert.equal(readyDom.includes(translate('zh-CN', 'support.scope')), true);
      assert.equal(readyDom.includes('value="person@example.com"'), true);
      assert.equal(readyDom.includes('value="Ada"'), true);
      assert.equal(readyDom.includes('Need a cable'), true);
      assert.equal(/type="submit"(?![^>]*disabled)/.test(readyDom), true);
      const createdDom = await dumpDom(`http://127.0.0.1:${port}/created.html`);
      assert.equal(createdDom.includes('88421'), true);
      assert.equal(createdDom.includes(translate('zh-CN', 'support.emailConfirm')), false);
      assert.equal(createdDom.includes(translate('zh-CN', 'support.followUp')), true);
      const emailDom = await dumpDom(`http://127.0.0.1:${port}/emailNotice.html`);
      assert.equal(emailDom.includes(translate('zh-CN', 'support.emailConfirm')), true);
      assert.equal(emailDom.includes(translate('zh-CN', 'support.followUp')), true);
      assert.equal(createdDom.includes(translate('zh-CN', 'support.copyNumber')), true);
      assert.match(createdDom, /type="submit"[^>]*disabled/);
      const noNumberDom = await dumpDom(`http://127.0.0.1:${port}/noNumber.html`);
      assert.equal(noNumberDom.includes('88421'), false);
      assert.equal(noNumberDom.includes(translate('zh-CN', 'support.copyNumber')), false);
      assert.equal(noNumberDom.includes(translate('zh-CN', 'support.realCreatedNoNumber')), true);
      const submittingDom = await dumpDom(`http://127.0.0.1:${port}/submitting.html`);
      assert.equal(submittingDom.includes(translate('zh-CN', 'support.realSubmitting')), true);
      assert.equal(submittingDom.includes('88421'), false);
      assert.equal(submittingDom.includes(translate('zh-CN', 'support.followUp')), false);
      const retryDom = await dumpDom(`http://127.0.0.1:${port}/retryable.html`);
      assert.equal(retryDom.includes(translate('zh-CN', 'support.realRetryable')), true);
      assert.equal(retryDom.includes(translate('zh-CN', 'support.retry')), true);
      assert.equal(retryDom.includes('should-not-display'), false);
      const reviewDom = await dumpDom(`http://127.0.0.1:${port}/review.html`);
      assert.equal(reviewDom.includes('ref_review'), true);
      assert.equal(reviewDom.includes('should-not-display'), false);
      assert.equal(reviewDom.includes(translate('zh-CN', 'support.retry')), false);
      assert.equal(reviewDom.includes(translate('zh-CN', 'support.followUp')), false);
      assert.match(reviewDom, /type="submit"[^>]*disabled/);
      const summaryDom = await dumpDom(`http://127.0.0.1:${port}/summary.html`);
      assert.equal(summaryDom.includes(translate('zh-CN', 'support.summaryUnavailable')), true);
      const conflictDom = await dumpDom(`http://127.0.0.1:${port}/conflict.html`);
      assert.equal(conflictDom.includes(translate('zh-CN', 'support.conflict')), true);
      assert.match(conflictDom, /type="submit"[^>]*disabled/);
      const simulatedDom = await dumpDom(`http://127.0.0.1:${port}/simulated.html`);
      assert.equal(simulatedDom.includes(translate('zh-CN', 'support.simulated')), true);
      assert.equal(simulatedDom.includes('102486'), true);
      assert.equal(simulatedDom.includes(translate('zh-CN', 'support.followUp')), false);
      assert.equal(blockedDom.includes('Need a cable'), false);
      assert.equal(createdDom.includes('Need a cable'), false);
    } finally {
      await close(server);
      fs.rmSync(dir, {recursive: true, force: true});
    }
  });
});
