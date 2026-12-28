import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {describe, it} from 'node:test';
import {
  SUPPORT_PREVIEW_MESSAGE,
  SUPPORT_TICKET_PATH,
  canSubmitSupport,
  conversationForSupport,
  createSupportPreview,
  hasCompletedAssistantAnswer,
  isValidSupportEmail,
  issueDescriptionFromMessages,
  previewSupportRequest,
} from '../../../src/components/WikiAI/api/support.mjs';
import {STORAGE_KEY, ensureConversation, upsertStoredMessage} from '../../../src/components/WikiAI/storage/conversation.mjs';

const EMAIL = 'person@example.com';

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

function sampleMessages() {
  return [
    {role: 'user', content: 'The board does not boot'},
    {
      role: 'assistant',
      status: {type: 'complete', reason: 'stop'},
      content: [
        {type: 'data', name: 'agent-progress', data: {steps: [{label: 'Searching Wiki documentation'}], secret: 'nope'}},
        {type: 'text', text: 'Try another cable.'},
        {type: 'reasoning', text: 'hidden chain of thought'},
        {type: 'tool-call', toolName: 'search', args: {apiKey: 'super-secret-key'}},
        {type: 'source', sourceType: 'url', url: 'https://wiki.seeedstudio.com/', title: 'Guide'},
      ],
    },
    {role: 'user', content: 'The cable did not help'},
    {role: 'system', content: 'Internal prompt Authorization: Bearer secret-token'},
  ];
}

describe('support request preview', () => {
  it('checks a basic email address and blocks an incomplete form', () => {
    assert.equal(isValidSupportEmail('user@example.com'), true);
    assert.equal(isValidSupportEmail(' user@example.com '), true);
    assert.equal(isValidSupportEmail('not-an-email'), false);
    assert.equal(isValidSupportEmail('user@example'), false);
    assert.equal(isValidSupportEmail('a@b.c'), false);
    assert.equal(isValidSupportEmail('user@@example.com'), false);
    assert.equal(canSubmitSupport('user@example.com', 'The board does not boot'), true);
    assert.equal(canSubmitSupport('not-an-email', 'The board does not boot'), false);
    assert.equal(canSubmitSupport('user@example.com', '   '), false);
    assert.equal(previewSupportRequest({email: 'not-an-email', description: 'Issue'}).ok, false);
  });

  it('prefills the description from user questions and keeps edits', () => {
    const messages = sampleMessages();
    assert.equal(issueDescriptionFromMessages(messages), 'The board does not boot\n\nThe cable did not help');
    assert.equal(issueDescriptionFromMessages(messages).includes('Try another cable.'), false);
    const preview = previewSupportRequest({
      conversationId: 'conv_example',
      email: EMAIL,
      description: 'Edited by the user',
      includeConversation: false,
      messages,
    });
    assert.equal(preview.ticket.description, 'Edited by the user');
  });

  it('omits the conversation until the user includes it, and then keeps only role and text', () => {
    const messages = sampleMessages();
    const before = JSON.stringify(messages);
    const hidden = previewSupportRequest({
      conversationId: 'conv_example',
      email: EMAIL,
      description: issueDescriptionFromMessages(messages),
      includeConversation: false,
      messages,
    });
    assert.deepEqual(hidden.ticket.conversation, []);
    assert.equal(JSON.stringify(hidden.ticket).includes('secret-token'), false);
    assert.equal(JSON.stringify(hidden.ticket).includes('super-secret-key'), false);
    const included = previewSupportRequest({
      conversationId: 'conv_example',
      email: EMAIL,
      description: 'The board does not boot',
      includeConversation: true,
      messages,
    });
    assert.deepEqual(included.ticket.conversation, conversationForSupport(messages));
    assert.deepEqual(included.ticket.conversation, [
      {role: 'user', content: 'The board does not boot'},
      {role: 'assistant', content: 'Try another cable.'},
      {role: 'user', content: 'The cable did not help'},
    ]);
    for (const item of included.ticket.conversation) {
      assert.deepEqual(Object.keys(item).sort(), ['content', 'role']);
    }
    assert.equal(JSON.stringify(included.ticket.conversation).includes(EMAIL), false);
    assert.equal(JSON.stringify(included.ticket.conversation).includes('secret-token'), false);
    assert.equal(JSON.stringify(included.ticket.conversation).includes('super-secret-key'), false);
    assert.equal(JSON.stringify(included.ticket.conversation).includes('chain of thought'), false);
    assert.equal(JSON.stringify(messages), before);
  });

  it('previews the ticket without a network request, ticket id, or second submission', async () => {
    const calls = [];
    const original = globalThis.fetch;
    globalThis.fetch = async (...args) => {
      calls.push(args);
      throw new Error('network');
    };
    try {
      const input = {
        conversationId: 'conv_example',
        email: EMAIL,
        description: 'The board does not boot',
        includeConversation: false,
        messages: sampleMessages(),
      };
      const preview = previewSupportRequest(input);
      assert.equal(preview.ok, true);
      assert.equal(preview.sent, false);
      assert.equal(preview.message, SUPPORT_PREVIEW_MESSAGE);
      assert.equal(preview.message.includes('created'), false);
      assert.equal('id' in preview.ticket, false);
      assert.equal(preview.ticket.source, 'wiki_ai');
      assert.equal(preview.ticket.conversationId, 'conv_example');
      assert.deepEqual(Object.keys(preview.ticket).sort(), [
        'conversation',
        'conversationId',
        'description',
        'email',
        'source',
      ]);
      const submit = createSupportPreview();
      assert.equal(submit(input).ok, true);
      const duplicate = submit(input);
      assert.equal(duplicate.ok, false);
      assert.equal(duplicate.reason, 'duplicate');
      assert.equal(calls.length, 0);
      assert.equal(SUPPORT_TICKET_PATH, '/api/wiki-ai/support/tickets');
    } finally {
      globalThis.fetch = original;
    }
  });

  it('shows the entry after one completed answer and not while an answer is still running', () => {
    assert.equal(hasCompletedAssistantAnswer([]), false);
    assert.equal(
      hasCompletedAssistantAnswer([{role: 'assistant', status: {type: 'running'}, content: 'Partial'}]),
      false,
    );
    assert.equal(
      hasCompletedAssistantAnswer([
        {
          role: 'assistant',
          status: {type: 'complete', reason: 'stop'},
          content: [{type: 'data', name: 'agent-progress', data: {steps: []}}],
        },
      ]),
      false,
    );
    assert.equal(
      hasCompletedAssistantAnswer([
        {role: 'user', content: 'Hi'},
        {role: 'assistant', status: {type: 'complete', reason: 'stop'}, content: [{type: 'text', text: 'Done'}]},
      ]),
      true,
    );
  });

  it('does not write the support email into the saved conversation', () => {
    const storage = memoryStorage();
    const created = ensureConversation('mock', storage);
    const messages = [{role: 'user', content: 'The board does not boot'}];
    previewSupportRequest({
      conversationId: created.record.conversationId,
      email: EMAIL,
      description: 'The board does not boot',
      includeConversation: true,
      messages,
    });
    upsertStoredMessage({
      conversationId: created.record.conversationId,
      mode: 'mock',
      storage,
      item: {
        parentId: null,
        message: {
          id: 'u1',
          role: 'user',
          createdAt: Date.now(),
          content: [{type: 'text', text: 'The board does not boot'}],
        },
      },
    });
    const raw = storage.getItem(STORAGE_KEY);
    assert.equal(raw.includes(EMAIL), false);
    assert.equal(raw.includes('The board does not boot'), true);
  });

  it('keeps the support module from sending mail or storing the form', () => {
    const support = readFileSync(new URL('../../../src/components/WikiAI/api/support.mjs', import.meta.url), 'utf8');
    const form = readFileSync(new URL('../../../src/components/WikiAI/components/SupportRequest.jsx', import.meta.url), 'utf8');
    for (const source of [support, form]) {
      assert.equal(/\bfetch\s*\(/.test(source), false);
      assert.equal(/XMLHttpRequest|navigator\.sendBeacon|localStorage|sessionStorage/i.test(source), false);
      assert.equal(/zoho|smtp|nodemailer/i.test(source), false);
    }
  });
});
