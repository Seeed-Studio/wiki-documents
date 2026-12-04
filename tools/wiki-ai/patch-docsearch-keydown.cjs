'use strict';

const fs = require('fs');
const path = require('path');

const ESM_RELATIVE = path.join('node_modules', 'typesense-docsearch-react', 'dist', 'esm', 'useDocSearchKeyboardEvents.js');
const UMD_RELATIVE = path.join('node_modules', 'typesense-docsearch-react', 'dist', 'umd', 'index.js');

const ESM_EDITING_FROM = `function isEditingContent(event) {
  var element = event.target;
  var tagName = element.tagName;
  return element.isContentEditable || tagName === 'INPUT' || tagName === 'SELECT' || tagName === 'TEXTAREA';
}`;

const ESM_EDITING_TO = `function isEditingContent(event) {
  var element = event && event.target;
  var tagName = element && element.tagName;
  return Boolean(element && (element.isContentEditable || tagName === 'INPUT' || tagName === 'SELECT' || tagName === 'TEXTAREA'));
}`;

const ESM_KEY_FROM = `event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)`;
const ESM_KEY_TO = `typeof event.key === 'string' && event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)`;

const UMD_EDITING_FROM = `function(e){var t=e.target,r=t.tagName;return t.isContentEditable||"INPUT"===r||"SELECT"===r||"TEXTAREA"===r}`;
const UMD_EDITING_TO = `function(e){var t=e&&e.target,r=t&&t.tagName;return Boolean(t&&(t.isContentEditable||"INPUT"===r||"SELECT"===r||"TEXTAREA"===r))}`;
const UMD_KEY_FROM = `"k"===e.key.toLowerCase()`;
const UMD_KEY_TO = `"string"==typeof e.key&&"k"===e.key.toLowerCase()`;

function replaceOnce(source, from, to, label) {
  if (source.includes(to)) {
    const remaining = source.split(to).join('');
    if (remaining.includes(from)) {
      throw new Error(`DocSearch keyboard patch found both patched and unpatched ${label}.`);
    }
    return source;
  }
  if (!source.includes(from)) {
    throw new Error(`DocSearch keyboard patch could not find ${label}.`);
  }
  const count = source.split(from).length - 1;
  if (count !== 1) {
    throw new Error(`DocSearch keyboard patch expected one ${label}, found ${count}.`);
  }
  return source.replace(from, to);
}

function patchFile(filePath, replacements) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`DocSearch keyboard patch could not read ${filePath}.`);
  }
  const source = fs.readFileSync(filePath, 'utf8');
  let next = source;
  for (const replacement of replacements) {
    next = replaceOnce(next, replacement.from, replacement.to, replacement.label);
  }
  if (next !== source) {
    fs.writeFileSync(filePath, next);
  }
  return next;
}

function patchDocSearchKeyboard(root) {
  const base = root || path.join(__dirname, '..', '..');
  const esmPath = path.join(base, ESM_RELATIVE);
  const umdPath = path.join(base, UMD_RELATIVE);
  const esm = patchFile(esmPath, [
    {from: ESM_EDITING_FROM, to: ESM_EDITING_TO, label: 'ESM isEditingContent'},
    {from: ESM_KEY_FROM, to: ESM_KEY_TO, label: 'ESM event.key'},
  ]);
  const umd = patchFile(umdPath, [
    {from: UMD_EDITING_FROM, to: UMD_EDITING_TO, label: 'UMD isEditingContent'},
    {from: UMD_KEY_FROM, to: UMD_KEY_TO, label: 'UMD event.key'},
  ]);
  if (!esm.includes(ESM_KEY_TO) || esm.split(ESM_KEY_TO).join('').includes(ESM_KEY_FROM)) {
    throw new Error('The ESM DocSearch keyboard patch did not apply.');
  }
  if (!umd.includes(UMD_KEY_TO) || umd.split(UMD_KEY_TO).join('').includes(UMD_KEY_FROM)) {
    throw new Error('The UMD DocSearch keyboard patch did not apply.');
  }
  return {esmPath, umdPath};
}

if (require.main === module) {
  patchDocSearchKeyboard(path.join(__dirname, '..', '..'));
}

module.exports = {
  patchDocSearchKeyboard,
  ESM_KEY_TO,
  UMD_KEY_TO,
};
