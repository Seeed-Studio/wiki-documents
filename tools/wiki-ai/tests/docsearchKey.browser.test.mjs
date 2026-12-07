import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {spawn} from 'node:child_process';
import vm from 'node:vm';
import {describe, it} from 'node:test';
import {fileURLToPath} from 'node:url';
import {watchAutofillField} from '../../../src/components/WikiAI/api/autofillField.mjs';
import {patchDocSearchKeyboard} from '../patch-docsearch-keydown.cjs';

const ROOT = path.resolve(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..'));
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ESM = path.join(ROOT, 'node_modules', 'typesense-docsearch-react', 'dist', 'esm', 'useDocSearchKeyboardEvents.js');

function browserSource(source) {
  return source
    .replace("import React from 'react';", '')
    .replace('export function useDocSearchKeyboardEvents', 'function useDocSearchKeyboardEvents');
}

function loadHook() {
  const patched = patchDocSearchKeyboard(ROOT);
  const listeners = [];
  const sandbox = {
    listeners,
    calls: {open: 0, close: 0, prevented: 0},
    React: {
      useEffect(fn) {
        const cleanup = fn();
        sandbox.cleanup = typeof cleanup === 'function' ? cleanup : () => {};
      },
    },
    window: {
      addEventListener(_type, fn) {
        listeners.push(fn);
      },
      removeEventListener(_type, fn) {
        const index = listeners.indexOf(fn);
        if (index >= 0) {
          listeners.splice(index, 1);
        }
      },
    },
    document: {
      body: {classList: {contains() { return false; }}},
      activeElement: null,
    },
  };
  vm.createContext(sandbox);
  vm.runInContext(`${browserSource(fs.readFileSync(patched.esmPath, 'utf8'))}\nglobalThis.installHook = useDocSearchKeyboardEvents;`, sandbox);
  sandbox.install = (isOpen) => {
    if (sandbox.cleanup) {
      sandbox.cleanup();
    }
    sandbox.installHook({
      isOpen,
      onOpen() {
        sandbox.calls.open += 1;
      },
      onClose() {
        sandbox.calls.close += 1;
      },
      onInput() {},
      searchButtonRef: {current: null},
    });
  };
  return sandbox;
}

function fire(sandbox, event) {
  assert.equal(sandbox.listeners.length, 1);
  sandbox.listeners[0]({
    key: '',
    keyCode: 0,
    metaKey: false,
    ctrlKey: false,
    target: {tagName: 'DIV', isContentEditable: false},
    preventDefault() {
      sandbox.calls.prevented += 1;
    },
    ...event,
  });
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
    const child = spawn(EDGE, ['--headless', '--disable-gpu', '--no-first-run', '--dump-dom', url], {windowsHide: true});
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

describe('DocSearch autofill key guard', () => {
  it('ignores a missing key and keeps the search shortcuts', () => {
    const sandbox = loadHook();
    const source = fs.readFileSync(ESM, 'utf8');
    assert.equal(source.includes("typeof event.key === 'string' && event.key.toLowerCase() === 'k'"), true);
    assert.equal(source.split("typeof event.key === 'string' && event.key.toLowerCase() === 'k'").join('').includes('event.key.toLowerCase()'), false);
    const umd = fs.readFileSync(path.join(ROOT, 'node_modules', 'typesense-docsearch-react', 'dist', 'umd', 'index.js'), 'utf8');
    assert.equal(umd.includes('"string"==typeof e.key&&"k"===e.key.toLowerCase()'), true);

    sandbox.install(false);
    fire(sandbox, {key: undefined, target: {tagName: 'INPUT', isContentEditable: false}});
    fire(sandbox, {key: null, target: null});
    fire(sandbox, {key: 75, ctrlKey: true, target: {tagName: 'INPUT', isContentEditable: false}});
    fire(sandbox, {key: '/', target: {tagName: 'INPUT', isContentEditable: false}});
    assert.equal(sandbox.calls.open, 0);
    assert.equal(sandbox.calls.close, 0);

    fire(sandbox, {key: '/', target: {tagName: 'DIV', isContentEditable: false}});
    fire(sandbox, {key: 'k', ctrlKey: true, target: {tagName: 'INPUT', isContentEditable: false}});
    fire(sandbox, {key: 'K', metaKey: true, target: {tagName: 'INPUT', isContentEditable: false}});
    assert.equal(sandbox.calls.open, 3);
    assert.equal(sandbox.calls.prevented, 3);

    sandbox.install(true);
    fire(sandbox, {key: 'Escape', keyCode: 27, target: {tagName: 'INPUT', isContentEditable: false}});
    assert.equal(sandbox.calls.close, 1);
    sandbox.install(false);
    const closed = sandbox.calls.close;
    fire(sandbox, {key: 'Escape', keyCode: 27, target: {tagName: 'DIV', isContentEditable: false}});
    assert.equal(sandbox.calls.close, closed);
  });

  it('keeps typed and autofilled values in React state without throwing', async () => {
    const node = {
      value: '',
      listeners: new Map(),
      addEventListener(type, fn) {
        const list = this.listeners.get(type) || [];
        list.push(fn);
        this.listeners.set(type, list);
      },
      removeEventListener(type, fn) {
        this.listeners.set(type, (this.listeners.get(type) || []).filter((item) => item !== fn));
      },
      emit(type) {
        for (const fn of this.listeners.get(type) || []) {
          fn();
        }
      },
    };
    let value = '';
    const stop = watchAutofillField(node, (next) => {
      value = next;
    });
    node.value = 'reader@example.com';
    node.emit('input');
    assert.equal(value, 'reader@example.com');
    node.value = 'Ada';
    node.emit('animationstart');
    assert.equal(value, 'Ada');
    stop();
    node.value = 'ignored';
    node.emit('change');
    assert.equal(value, 'Ada');

    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-ai-key-'));
    const keyboard = browserSource(fs.readFileSync(ESM, 'utf8'));
    const helper = fs.readFileSync(path.join(ROOT, 'src', 'components', 'WikiAI', 'api', 'autofillField.mjs'), 'utf8').replace('export function', 'function');
    const page = `<!doctype html><html><head><meta charset="utf-8"></head><body>
<div id="root"></div>
<script src="/react.js"></script>
<script src="/react-dom.js"></script>
<script>
${helper}
${keyboard}
const calls = {open: 0, close: 0, error: ''};
window.addEventListener('error', (event) => { calls.error = event.message || 'error'; });
const savedEffect = React.useEffect;
let cleanup = function() {};
React.useEffect = function(fn) { const next = fn(); cleanup = typeof next === 'function' ? next : function() {}; };
useDocSearchKeyboardEvents({
  isOpen: false,
  onOpen: function() { calls.open += 1; },
  onClose: function() { calls.close += 1; },
  onInput: function() {},
  searchButtonRef: {current: null}
});
React.useEffect = savedEffect;
function Form() {
  const emailState = React.useState('');
  const nameState = React.useState('');
  const emailRef = React.useRef(null);
  const nameRef = React.useRef(null);
  React.useLayoutEffect(function() {
    const stopEmail = watchAutofillField(emailRef.current, emailState[1]);
    const stopName = watchAutofillField(nameRef.current, nameState[1]);
    return function() { stopEmail(); stopName(); };
  }, []);
  return React.createElement('form', null,
    React.createElement('input', {id: 'email', ref: emailRef, type: 'email', autoComplete: 'email', value: emailState[0], onChange: function(event) { emailState[1](event.target.value); }}),
    React.createElement('input', {id: 'name', ref: nameRef, type: 'text', autoComplete: 'name', value: nameState[0], onChange: function(event) { nameState[1](event.target.value); }}),
    React.createElement('span', {id: 'email-state'}, emailState[0]),
    React.createElement('span', {id: 'name-state'}, nameState[0])
  );
}
const root = ReactDOM.createRoot(document.getElementById('root'));
ReactDOM.flushSync(function() { root.render(React.createElement(Form)); });
function keyEvent(values) {
  const event = new Event('keydown', {bubbles: true, cancelable: true});
  Object.keys(values).forEach(function(name) { Object.defineProperty(event, name, {value: values[name]}); });
  return event;
}
const email = document.getElementById('email');
const name = document.getElementById('name');
email.dispatchEvent(keyEvent({key: undefined, keyCode: 0, metaKey: false, ctrlKey: false}));
window.dispatchEvent(keyEvent({key: undefined, keyCode: 0, metaKey: false, ctrlKey: false}));
email.value = 'reader@example.com';
ReactDOM.flushSync(function() { email.dispatchEvent(new Event('input', {bubbles: true})); });
name.value = 'Ada';
ReactDOM.flushSync(function() { name.dispatchEvent(new AnimationEvent('animationstart', {animationName: 'wikiAiAutofillStart', bubbles: true})); });
email.dispatchEvent(keyEvent({key: 'k', keyCode: 75, metaKey: false, ctrlKey: true}));
email.dispatchEvent(keyEvent({key: '/', keyCode: 191, metaKey: false, ctrlKey: false}));
document.body.dataset.email = document.getElementById('email-state').textContent;
document.body.dataset.name = document.getElementById('name-state').textContent;
document.body.dataset.open = String(calls.open);
document.body.dataset.error = calls.error;
document.body.dataset.done = '1';
</script>
</body></html>`;
    fs.writeFileSync(path.join(dir, 'index.html'), page);
    fs.copyFileSync(path.join(ROOT, 'node_modules', 'react', 'umd', 'react.development.js'), path.join(dir, 'react.js'));
    fs.copyFileSync(path.join(ROOT, 'node_modules', 'react-dom', 'umd', 'react-dom.development.js'), path.join(dir, 'react-dom.js'));
    const server = http.createServer((req, res) => {
      const name = (req.url || '/').split('?')[0];
      const file = path.join(dir, name === '/' ? 'index.html' : name.slice(1));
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
      const dom = await dumpDom(`http://127.0.0.1:${port}/`);
      assert.match(dom, /data-done="1"/);
      assert.match(dom, /data-error=""/);
      assert.match(dom, /data-email="reader@example.com"/);
      assert.match(dom, /data-name="Ada"/);
      assert.match(dom, /data-open="1"/);
      assert.match(dom, /autocomplete="email"/);
      assert.match(dom, /autocomplete="name"/);
    } finally {
      await close(server);
      fs.rmSync(dir, {recursive: true, force: true});
    }
  });
});
