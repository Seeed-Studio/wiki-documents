'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { describe, it, before, after } = require('node:test');
const {
  parseTranslationCommand,
  filterTranslationManifest,
} = require('./translation-command');

const HEAD = '7233a2657aae94281735c09242264d5b5c8cf7a4';
const BASE = '87a2c087a8fc800c710558cb731f442bc4ec026f';
const ADDED_FILE = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_ha_ma.md';
const MODIFIED_FILE = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_intro.md';
const OTHER_MODIFIED = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_xiao.md';
const DELETED_FILE = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_old.md';
const RENAMED_FROM = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_before.md';
const RENAMED_TO = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_after.md';
const RENAMED_MOD_FROM = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_src.md';
const RENAMED_MOD_TO = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_dst.md';
const MISSING_FILE = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_missing.md';
const OUTSIDE_FILE = 'sites/en/docs/Sensor/reSpeaker_44mm/respeaker_44mm_outside.md';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function writeRepoFile(repoRoot, relativePath, contents = '# test\n') {
  const fullPath = path.join(repoRoot, ...relativePath.split('/'));
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, contents);
}

function createManifest(overrides = {}) {
  return {
    version: 1,
    pull_number: 6370,
    head_sha: HEAD,
    base_sha: BASE,
    total: 6,
    summary: '新增:1 修改:2 删除:1 移动:1 移动+修改:1',
    operations: {
      added: [ADDED_FILE],
      modified: [MODIFIED_FILE, OTHER_MODIFIED],
      deleted: [DELETED_FILE],
      renamed: [{ from: RENAMED_FROM, to: RENAMED_TO }],
      renamedAndModified: [{ from: RENAMED_MOD_FROM, to: RENAMED_MOD_TO, changes: 4 }],
    },
    ...overrides,
  };
}

describe('parseTranslationCommand', () => {
  it('parses /translate all to the original four languages', () => {
    assert.deepEqual(parseTranslationCommand('/translate all'), {
      languages: ['zh-CN', 'ja', 'es', 'pt-BR'],
      files: [],
    });
  });

  it('parses /translate zh to Chinese only', () => {
    assert.deepEqual(parseTranslationCommand('/translate zh'), {
      languages: ['zh-CN'],
      files: [],
    });
  });

  it('parses /translate zh ja to Chinese and Japanese', () => {
    assert.deepEqual(parseTranslationCommand('/translate zh ja'), {
      languages: ['zh-CN', 'ja'],
      files: [],
    });
  });

  it('parses /translate all --file with one English markdown path', () => {
    assert.deepEqual(
      parseTranslationCommand('/translate all --file sites/en/docs/test.md'),
      {
        languages: ['zh-CN', 'ja', 'es', 'pt-BR'],
        files: ['sites/en/docs/test.md'],
      }
    );
  });

  it('parses repeated --file arguments', () => {
    assert.deepEqual(
      parseTranslationCommand('/translate zh ja --file sites/en/docs/a.md --file sites/en/docs/b.mdx'),
      {
        languages: ['zh-CN', 'ja'],
        files: ['sites/en/docs/a.md', 'sites/en/docs/b.mdx'],
      }
    );
  });

  it('keeps original multi-language commands without --file', () => {
    assert.deepEqual(parseTranslationCommand('/translate zh es'), {
      languages: ['zh-CN', 'es'],
      files: [],
    });
    assert.deepEqual(parseTranslationCommand('/translate ja'), {
      languages: ['ja'],
      files: [],
    });
    assert.deepEqual(parseTranslationCommand('/translate es'), {
      languages: ['es'],
      files: [],
    });
    assert.deepEqual(parseTranslationCommand('/translate pt'), {
      languages: ['pt-BR'],
      files: [],
    });
  });

  it('parses only the first comment line', () => {
    assert.deepEqual(
      parseTranslationCommand('/translate zh --file sites/en/docs/test.md\nplease ignore this'),
      {
        languages: ['zh-CN'],
        files: ['sites/en/docs/test.md'],
      }
    );
  });

  it('rejects non-English docs paths', () => {
    assert.throws(
      () => parseTranslationCommand('/translate all --file sites/zh-CN/docs/test.md'),
      /无效的翻译文件路径/
    );
  });

  it('rejects parent-directory traversal', () => {
    assert.throws(
      () => parseTranslationCommand('/translate all --file sites/en/docs/../secret.md'),
      /无效的翻译文件路径/
    );
  });

  it('rejects non-Markdown files', () => {
    assert.throws(
      () => parseTranslationCommand('/translate all --file sites/en/docs/test.txt'),
      /无效的翻译文件路径/
    );
    assert.throws(
      () => parseTranslationCommand('/translate all --file sites/en/docs/_category_.yml'),
      /无效的翻译文件路径/
    );
  });

  it('rejects a missing --file path', () => {
    assert.throws(
      () => parseTranslationCommand('/translate all --file'),
      /缺少 --file 对应的文件路径/
    );
    assert.throws(
      () => parseTranslationCommand('/translate all --file --file sites/en/docs/test.md'),
      /缺少 --file 对应的文件路径/
    );
  });

  it('rejects unknown languages and unknown parameters', () => {
    assert.throws(() => parseTranslationCommand('/translate fr'), /未知语言/);
    assert.throws(() => parseTranslationCommand('/translate all --path sites/en/docs/test.md'), /未知参数/);
    assert.throws(() => parseTranslationCommand('/translate all zh'), /all 不能与单独语言混用/);
  });

  it('rejects duplicate files', () => {
    assert.throws(
      () => parseTranslationCommand('/translate all --file sites/en/docs/test.md --file sites/en/docs/test.md'),
      /重复指定文件/
    );
  });

  it('rejects absolute paths, backslashes, and control characters', () => {
    assert.throws(
      () => parseTranslationCommand('/translate all --file /sites/en/docs/test.md'),
      /无效的翻译文件路径/
    );
    assert.throws(
      () => parseTranslationCommand('/translate all --file sites\\en\\docs\\test.md'),
      /无效的翻译文件路径/
    );
    assert.throws(
      () => parseTranslationCommand('/translate all --file sites/en/docs/te\tst.md'),
      /无效的翻译文件路径/
    );
  });
});

describe('filterTranslationManifest', () => {
  let repoRoot;

  before(() => {
    repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-command-'));
    for (const relativePath of [
      ADDED_FILE,
      MODIFIED_FILE,
      OTHER_MODIFIED,
      DELETED_FILE,
      RENAMED_TO,
      RENAMED_MOD_TO,
      OUTSIDE_FILE,
    ]) {
      writeRepoFile(repoRoot, relativePath);
    }
  });

  after(() => {
    fs.rmSync(repoRoot, { recursive: true, force: true });
  });

  it('rejects a selected file that is not in the PR added or modified list', () => {
    const manifest = createManifest();
    assert.throws(
      () => filterTranslationManifest(manifest, [OUTSIDE_FILE], repoRoot),
      /不属于当前 PR 的新增或修改范围/
    );
    assert.throws(
      () => filterTranslationManifest(manifest, [DELETED_FILE], repoRoot),
      /不属于当前 PR 的新增或修改范围/
    );
    assert.throws(
      () => filterTranslationManifest(manifest, [RENAMED_TO], repoRoot),
      /不属于当前 PR 的新增或修改范围/
    );
  });

  it('rejects a selected file that does not exist in the workspace', () => {
    const manifest = createManifest({
      operations: {
        added: [MISSING_FILE],
        modified: [MODIFIED_FILE],
        deleted: [],
        renamed: [],
        renamedAndModified: [],
      },
    });
    assert.throws(
      () => filterTranslationManifest(manifest, [MISSING_FILE], repoRoot),
      /指定文件不存在/
    );
  });

  it('keeps only the selected added or modified files', () => {
    const filtered = filterTranslationManifest(createManifest(), [ADDED_FILE, OTHER_MODIFIED], repoRoot);
    assert.deepEqual(filtered.operations.added, [ADDED_FILE]);
    assert.deepEqual(filtered.operations.modified, [OTHER_MODIFIED]);
    assert.equal(filtered.total, 2);
    assert.equal(filtered.summary, '新增:1 修改:1 删除:0 移动:0 移动+修改:0');
    assert.equal(filtered.version, 1);
    assert.equal(filtered.pull_number, 6370);
    assert.equal(filtered.head_sha, HEAD);
    assert.equal(filtered.base_sha, BASE);
  });

  it('does not carry deleted or renamed operations into the filtered manifest', () => {
    const filtered = filterTranslationManifest(createManifest(), [MODIFIED_FILE], repoRoot);
    assert.deepEqual(filtered.operations, {
      added: [],
      modified: [MODIFIED_FILE],
      deleted: [],
      renamed: [],
      renamedAndModified: [],
    });
  });

  it('does not mutate the original manifest', () => {
    const manifest = createManifest();
    const snapshot = clone(manifest);
    filterTranslationManifest(manifest, [ADDED_FILE], repoRoot);
    assert.deepEqual(manifest, snapshot);
  });

  it('filters a single requested documentation file for later translation', () => {
    const filtered = filterTranslationManifest(createManifest(), [ADDED_FILE], repoRoot);
    assert.deepEqual(filtered.operations.added, [ADDED_FILE]);
    assert.deepEqual(filtered.operations.modified, []);
    assert.equal(filtered.total, 1);
  });
});

function createSingleFileManifest(filePath) {
  return {
    version: 1,
    pull_number: 1,
    head_sha: HEAD,
    base_sha: BASE,
    total: 1,
    summary: '新增:1 修改:0 删除:0 移动:0 移动+修改:0',
    operations: {
      added: [filePath],
      modified: [],
      deleted: [],
      renamed: [],
      renamedAndModified: [],
    },
  };
}

function createDirLink(target, linkPath) {
  if (process.platform === 'win32') {
    fs.symlinkSync(target, linkPath, 'junction');
    return;
  }
  fs.symlinkSync(target, linkPath, 'dir');
}

function sameFsPath(left, right) {
  const resolvedLeft = path.resolve(String(left));
  const resolvedRight = path.resolve(String(right));
  if (process.platform === 'win32') {
    return resolvedLeft.toLowerCase() === resolvedRight.toLowerCase();
  }
  return resolvedLeft === resolvedRight;
}

function createSymlinkStats() {
  return {
    isSymbolicLink() {
      return true;
    },
    isFile() {
      return false;
    },
    isDirectory() {
      return false;
    },
  };
}

describe('filterTranslationManifest path safety', () => {
  it('accepts a normal English markdown file', () => {
    const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-ok-'));
    try {
      writeRepoFile(repoRoot, ADDED_FILE);
      const filtered = filterTranslationManifest(createSingleFileManifest(ADDED_FILE), [ADDED_FILE], repoRoot);
      assert.deepEqual(filtered.operations.added, [ADDED_FILE]);
      assert.equal(filtered.total, 1);
    } finally {
      fs.rmSync(repoRoot, { recursive: true, force: true });
    }
  });

  it('rejects a selected file that is itself a symlink', (t) => {
    const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-filelink-'));
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-filelink-out-'));
    try {
      const outsideFile = path.join(outsideDir, 'secret.md');
      fs.writeFileSync(outsideFile, '# outside\n');
      const linkPath = path.join(repoRoot, ...ADDED_FILE.split('/'));
      fs.mkdirSync(path.dirname(linkPath), { recursive: true });

      let createdRealSymlink = false;
      try {
        fs.symlinkSync(outsideFile, linkPath, 'file');
        createdRealSymlink = true;
      } catch (error) {
        const code = error && error.code;
        if (code !== 'EPERM' && code !== 'EACCES') {
          throw error;
        }
        writeRepoFile(repoRoot, ADDED_FILE);
        const mockedPath = path.join(fs.realpathSync(repoRoot), ...ADDED_FILE.split('/'));
        const originalLstatSync = fs.lstatSync.bind(fs);
        t.mock.method(fs, 'lstatSync', (targetPath, options) => {
          if (sameFsPath(targetPath, mockedPath) || sameFsPath(targetPath, linkPath)) {
            return createSymlinkStats();
          }
          return originalLstatSync(targetPath, options);
        });
      }

      assert.equal(createdRealSymlink || fs.lstatSync(linkPath).isSymbolicLink(), true);
      assert.throws(
        () => filterTranslationManifest(createSingleFileManifest(ADDED_FILE), [ADDED_FILE], repoRoot),
        /符号链接|Junction|真实路径/
      );
    } finally {
      fs.rmSync(repoRoot, { recursive: true, force: true });
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });

  it('rejects a parent directory symlink that points outside the repository', () => {
    const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-parent-'));
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-parent-out-'));
    try {
      fs.writeFileSync(path.join(outsideDir, 'secret.md'), '# outside\n');
      fs.mkdirSync(path.join(repoRoot, 'sites', 'en', 'docs'), { recursive: true });
      const linkPath = path.join(repoRoot, 'sites', 'en', 'docs', 'linked-parent');
      createDirLink(outsideDir, linkPath);
      const selected = 'sites/en/docs/linked-parent/secret.md';
      assert.throws(
        () => filterTranslationManifest(createSingleFileManifest(selected), [selected], repoRoot),
        /符号链接|Junction|真实路径/
      );
    } finally {
      fs.rmSync(repoRoot, { recursive: true, force: true });
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });

  it('rejects a Windows junction that points outside the repository', () => {
    const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-junction-'));
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-junction-out-'));
    try {
      fs.writeFileSync(path.join(outsideDir, 'secret.md'), '# outside\n');
      fs.mkdirSync(path.join(repoRoot, 'sites', 'en', 'docs'), { recursive: true });
      const linkPath = path.join(repoRoot, 'sites', 'en', 'docs', 'junction-parent');
      if (process.platform === 'win32') {
        fs.symlinkSync(outsideDir, linkPath, 'junction');
      } else {
        fs.symlinkSync(outsideDir, linkPath, 'dir');
      }
      const selected = 'sites/en/docs/junction-parent/secret.md';
      assert.throws(
        () => filterTranslationManifest(createSingleFileManifest(selected), [selected], repoRoot),
        /符号链接|Junction|真实路径/
      );
    } finally {
      fs.rmSync(repoRoot, { recursive: true, force: true });
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });

  it('rejects sites/en/docs when it is itself a link to an external directory', () => {
    const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-docs-'));
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-docs-out-'));
    try {
      fs.writeFileSync(path.join(outsideDir, 'secret.md'), '# outside\n');
      fs.mkdirSync(path.join(repoRoot, 'sites', 'en'), { recursive: true });
      createDirLink(outsideDir, path.join(repoRoot, 'sites', 'en', 'docs'));
      const selected = 'sites/en/docs/secret.md';
      assert.throws(
        () => filterTranslationManifest(createSingleFileManifest(selected), [selected], repoRoot),
        /符号链接|Junction|真实路径/
      );
    } finally {
      fs.rmSync(repoRoot, { recursive: true, force: true });
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });

  it('rejects a file whose real path is outside the English docs directory', () => {
    const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-realpath-'));
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), 'translation-safe-realpath-out-'));
    try {
      fs.writeFileSync(path.join(outsideDir, 'secret.md'), '# outside\n');
      fs.mkdirSync(path.join(repoRoot, 'sites', 'en', 'docs'), { recursive: true });
      createDirLink(outsideDir, path.join(repoRoot, 'sites', 'en', 'docs', 'escape'));
      const selected = 'sites/en/docs/escape/secret.md';
      const realDocs = fs.realpathSync(path.join(repoRoot, 'sites', 'en', 'docs'));
      const realFile = fs.realpathSync(path.join(repoRoot, 'sites', 'en', 'docs', 'escape', 'secret.md'));
      const relative = path.relative(realDocs, realFile);
      assert.equal(relative.split(/[\\/]/).includes('..') || path.isAbsolute(relative), true);
      assert.throws(
        () => filterTranslationManifest(createSingleFileManifest(selected), [selected], repoRoot),
        /符号链接|Junction|真实路径/
      );
    } finally {
      fs.rmSync(repoRoot, { recursive: true, force: true });
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });
});
