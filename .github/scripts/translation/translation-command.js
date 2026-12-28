'use strict';

const fs = require('fs');
const path = require('path');
const {
  isEnglishDocPath,
  validateOperations,
  formatSummary,
} = require('./pr-doc-changes');

const LANGUAGE_ORDER = ['zh', 'ja', 'es', 'pt'];
const LANGUAGE_MAP = {
  zh: 'zh-CN',
  ja: 'ja',
  es: 'es',
  pt: 'pt-BR',
};
const ALL_LANGUAGES = ['zh-CN', 'ja', 'es', 'pt-BR'];
const SHA_PATTERN = /^[0-9a-f]{40}$/;

function hasControlChars(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code < 32 || code === 127) return true;
  }
  return false;
}

function isSelectableEnglishMarkdownPath(filePath) {
  if (typeof filePath !== 'string' || filePath.length === 0) return false;
  if (filePath.startsWith('/') || /^[A-Za-z]:[\\/]/.test(filePath) || path.isAbsolute(filePath)) {
    return false;
  }
  if (filePath.includes('\\') || hasControlChars(filePath)) return false;
  if (filePath.split('/').includes('..')) return false;
  if (!isEnglishDocPath(filePath)) return false;
  return filePath.endsWith('.md') || filePath.endsWith('.mdx');
}

function parseTranslationCommand(commentBody) {
  if (typeof commentBody !== 'string') {
    throw new Error('翻译命令必须是字符串');
  }

  const firstLine = commentBody.split(/\r?\n/, 1)[0].trim();
  if (!firstLine) {
    throw new Error('翻译命令为空');
  }

  const tokens = firstLine.split(/\s+/);
  if (tokens[0] !== '/translate') {
    throw new Error(`翻译命令必须以 /translate 开头: ${firstLine}`);
  }
  if (tokens.length < 2) {
    throw new Error('翻译命令缺少目标语言');
  }

  const languageTokens = [];
  const files = [];
  const seenFiles = new Set();
  let sawAll = false;

  for (let index = 1; index < tokens.length; index += 1) {
    const token = tokens[index];

    if (token === '--file') {
      const filePath = tokens[index + 1];
      if (!filePath || filePath.startsWith('-')) {
        throw new Error('缺少 --file 对应的文件路径');
      }
      if (!isSelectableEnglishMarkdownPath(filePath)) {
        throw new Error(`无效的翻译文件路径: ${filePath}`);
      }
      if (seenFiles.has(filePath)) {
        throw new Error(`重复指定文件: ${filePath}`);
      }
      seenFiles.add(filePath);
      files.push(filePath);
      index += 1;
      continue;
    }

    if (token.startsWith('-')) {
      throw new Error(`未知参数: ${token}`);
    }

    if (token === 'all') {
      sawAll = true;
      if (!languageTokens.includes('all')) languageTokens.push('all');
      continue;
    }

    if (!Object.prototype.hasOwnProperty.call(LANGUAGE_MAP, token)) {
      throw new Error(`未知语言: ${token}`);
    }
    if (!languageTokens.includes(token)) languageTokens.push(token);
  }

  if (languageTokens.length === 0) {
    throw new Error('翻译命令缺少目标语言');
  }
  if (sawAll && languageTokens.some((token) => token !== 'all')) {
    throw new Error('all 不能与单独语言混用');
  }

  const languages = sawAll
    ? ALL_LANGUAGES.slice()
    : LANGUAGE_ORDER.filter((code) => languageTokens.includes(code)).map((code) => LANGUAGE_MAP[code]);

  return { languages, files };
}

function assertManifestIdentity(manifest) {
  if (!manifest || typeof manifest !== 'object') {
    throw new Error('文档变更清单无效');
  }
  if (manifest.version !== 1) {
    throw new Error('文档变更清单版本无效');
  }
  if (!Number.isInteger(manifest.pull_number) || manifest.pull_number <= 0) {
    throw new Error('文档变更清单缺少有效 pull_number');
  }
  if (typeof manifest.head_sha !== 'string' || !SHA_PATTERN.test(manifest.head_sha)) {
    throw new Error('文档变更清单缺少有效 head_sha');
  }
  if (typeof manifest.base_sha !== 'string' || !SHA_PATTERN.test(manifest.base_sha)) {
    throw new Error('文档变更清单缺少有效 base_sha');
  }
}

function isRealPathInside(parentReal, childReal) {
  const relative = path.relative(parentReal, childReal);
  if (!relative || path.isAbsolute(relative)) return false;
  const segments = relative.split(/[\\/]/);
  return segments.length > 0 && segments.every((segment) => segment !== '' && segment !== '.' && segment !== '..');
}

function resolveRepoFile(repoRoot, filePath) {
  if (typeof repoRoot !== 'string' || repoRoot.length === 0) {
    throw new Error('缺少仓库根目录');
  }
  if (typeof filePath !== 'string' || filePath.length === 0) {
    throw new Error(`无效的翻译文件路径: ${filePath}`);
  }

  let realRoot;
  try {
    realRoot = fs.realpathSync(repoRoot);
  } catch (error) {
    throw new Error(`无法解析仓库根目录: ${error.message}`);
  }

  const parts = filePath.split('/');
  let current = realRoot;
  for (let index = 0; index < parts.length; index += 1) {
    current = path.join(current, parts[index]);
    let stats;
    try {
      stats = fs.lstatSync(current);
    } catch (error) {
      throw new Error(`指定文件不存在: ${filePath}`);
    }
    if (stats.isSymbolicLink()) {
      throw new Error(`路径包含符号链接或 Junction: ${filePath}`);
    }
    const isFinal = index === parts.length - 1;
    if (isFinal) {
      if (!stats.isFile()) {
        throw new Error(`指定文件不是普通文件: ${filePath}`);
      }
    } else if (!stats.isDirectory()) {
      throw new Error(`中间路径不是普通目录: ${filePath}`);
    }
  }

  const docsPath = path.join(realRoot, 'sites', 'en', 'docs');
  let realDocs;
  let realFile;
  try {
    realDocs = fs.realpathSync(docsPath);
    realFile = fs.realpathSync(current);
  } catch (error) {
    throw new Error(`无法解析真实路径: ${filePath}`);
  }
  if (!isRealPathInside(realDocs, realFile)) {
    throw new Error(`指定文件真实路径不在英文 docs 目录内: ${filePath}`);
  }
  return current;
}

function filterTranslationManifest(manifest, selectedFiles, repoRoot) {
  assertManifestIdentity(manifest);
  if (!Array.isArray(selectedFiles) || selectedFiles.length === 0) {
    throw new Error('未指定需要筛选的文件');
  }

  const operations = validateOperations(manifest.operations);
  const added = new Set(operations.added);
  const modified = new Set(operations.modified);
  const seen = new Set();

  for (const filePath of selectedFiles) {
    if (!isSelectableEnglishMarkdownPath(filePath)) {
      throw new Error(`无效的翻译文件路径: ${filePath}`);
    }
    if (seen.has(filePath)) {
      throw new Error(`重复指定文件: ${filePath}`);
    }
    seen.add(filePath);

    if (!added.has(filePath) && !modified.has(filePath)) {
      throw new Error(`指定文件不属于当前 PR 的新增或修改范围: ${filePath}`);
    }

    resolveRepoFile(repoRoot, filePath);
  }

  const selected = new Set(selectedFiles);
  const filteredAdded = operations.added.filter((filePath) => selected.has(filePath));
  const filteredModified = operations.modified.filter((filePath) => selected.has(filePath));
  const counts = {
    added: filteredAdded.length,
    modified: filteredModified.length,
    deleted: 0,
    renamed: 0,
    renamedModified: 0,
  };

  return {
    version: manifest.version,
    pull_number: manifest.pull_number,
    head_sha: manifest.head_sha,
    base_sha: manifest.base_sha,
    total: counts.added + counts.modified,
    summary: formatSummary(counts),
    operations: {
      added: filteredAdded,
      modified: filteredModified,
      deleted: [],
      renamed: [],
      renamedAndModified: [],
    },
  };
}

module.exports = {
  parseTranslationCommand,
  filterTranslationManifest,
};
