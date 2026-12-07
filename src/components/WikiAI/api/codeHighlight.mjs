const LANGUAGE_ALIAS = {
  py: 'python',
  python: 'python',
  js: 'javascript',
  javascript: 'javascript',
  jsx: 'jsx',
  ts: 'typescript',
  typescript: 'typescript',
  tsx: 'tsx',
  c: 'c',
  cpp: 'cpp',
  'c++': 'cpp',
  arduino: 'cpp',
  ino: 'cpp',
  sh: 'bash',
  bash: 'bash',
  shell: 'bash',
  json: 'json',
  yaml: 'yaml',
  yml: 'yaml',
  html: 'markup',
  xml: 'markup',
  css: 'css',
  md: 'markdown',
  markdown: 'markdown',
};

const PLAIN_LANGUAGE = new Set(['text', 'txt', 'plain', 'plaintext']);

export function resolvePrismLanguage(language) {
  const key = String(language || '').trim().toLowerCase();
  if (!key || PLAIN_LANGUAGE.has(key)) {
    return '';
  }
  return LANGUAGE_ALIAS[key] || '';
}

export function canHighlight(language, code, tokenize) {
  const resolved = resolvePrismLanguage(language);
  if (!resolved) {
    return '';
  }
  if (typeof tokenize !== 'function') {
    return resolved;
  }
  try {
    tokenize(resolved, code);
    return resolved;
  } catch {
    return '';
  }
}

export function codeThemeName(colorMode) {
  return colorMode === 'dark' ? 'dark' : 'light';
}
