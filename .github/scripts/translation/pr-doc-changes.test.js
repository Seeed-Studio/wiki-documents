'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {
  PAGE_SIZE,
  MAX_PULL_REQUEST_FILES,
  isEnglishDocPath,
  isTranslationCommitMessage,
  classifyPullRequestFiles,
  detectAndSetOutputs,
  readTranslationOperationsFile,
  writeDetectionFile,
} = require('./pr-doc-changes');

const HEAD = '7233a2657aae94281735c09242264d5b5c8cf7a4';
const BASE = '87a2c087a8fc800c710558cb731f442bc4ec026f';
const OTHER_HEAD = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
const EN_GETTING_STARTED = 'sites/en/docs/Robotics/Robot_Kits/reBot_Arm/T701_HT/reBot_Arm_T701_HT_Getting_Started.md';
const EN_PINOCCHIO = 'sites/en/docs/Robotics/Robot_Kits/reBot_Arm/T701_HT/reBot_Arm_T701_HT_pinocchio.md';
const EN_VR = 'sites/en/docs/Robotics/Robot_Kits/reBot_Arm/T701_HT/reBot_Arm_T701_HT_vr.md';
const ZH_GETTING_STARTED = 'sites/zh-CN/docs/Robotics/Robot_Kits/reBot_Arm/T701_HT/cn_reBot_Arm_T701_HT_Getting_Started.md';
const ZH_PINOCCHIO = 'sites/zh-CN/docs/Robotics/Robot_Kits/reBot_Arm/T701_HT/cn_reBot_Arm_T701_HT_pinocchio.md';
const ZH_VR = 'sites/zh-CN/docs/Robotics/Robot_Kits/reBot_Arm/T701_HT/cn_reBot_Arm_T701_HT_vr.md';

function file(filename, status, extra = {}) {
  const additions = Object.prototype.hasOwnProperty.call(extra, 'additions') ? extra.additions : 0;
  const deletions = Object.prototype.hasOwnProperty.call(extra, 'deletions') ? extra.deletions : 0;
  const record = {
    filename,
    status,
    sha: extra.sha || 'b'.repeat(40),
    additions,
    deletions,
  };
  if (Object.prototype.hasOwnProperty.call(extra, 'changes')) {
    record.changes = extra.changes;
  } else {
    record.changes = additions + deletions;
  }
  if (Object.prototype.hasOwnProperty.call(extra, 'previous_filename')) {
    record.previous_filename = extra.previous_filename;
  }
  return record;
}

function pullRequest(overrides = {}) {
  return Object.assign({
    changed_files: 0,
    head: {
      sha: HEAD,
      ref: 'codex/t701-ht-sdk-guides-en-zh',
      repo: { full_name: 'Welt-liu/wiki-documents', fork: true },
    },
    base: { sha: BASE, ref: 'docusaurus-version', repo: { full_name: 'Seeed-Studio/wiki-documents' } },
  }, overrides);
}

function createGithub({ pullRequests, pages = [], commitMessage = 'docs: update guides', commitError = null }) {
  const calls = { get: 0, list: 0, commit: 0, perPage: null };
  const queue = (Array.isArray(pullRequests) ? pullRequests : [pullRequests]).slice();
  let index = 0;
  return {
    calls,
    rest: {
      pulls: {
        async get() {
          calls.get += 1;
          const current = queue[Math.min(index, queue.length - 1)];
          index += 1;
          if (current instanceof Error) throw current;
          return { data: current };
        },
        async listFiles(params) {
          calls.list += 1;
          calls.perPage = params.per_page;
          const data = pages[params.page - 1];
          if (data instanceof Error) throw data;
          return { data: data === undefined ? [] : data };
        },
      },
      repos: {
        async getCommit() {
          calls.commit += 1;
          if (commitError) throw commitError;
          return { data: { commit: { message: commitMessage } } };
        },
      },
    },
  };
}

function fakeCore() {
  const outputs = {};
  return {
    outputs,
    warnings: [],
    infos: [],
    setOutput(key, value) { outputs[key] = value; },
    warning(message) { this.warnings.push(message); },
    info(message) { this.infos.push(message); },
  };
}

function contextFor(pullNumber = 6290) {
  return {
    repo: { owner: 'Seeed-Studio', repo: 'wiki-documents' },
    payload: { pull_request: { number: pullNumber } },
  };
}

function pr6290Files() {
  return [
    file(EN_GETTING_STARTED, 'modified', { additions: 21, deletions: 32, changes: 53 }),
    file(EN_PINOCCHIO, 'modified', { additions: 12, deletions: 33, changes: 45 }),
    file(EN_VR, 'modified', { additions: 7, deletions: 8, changes: 15 }),
    file(ZH_GETTING_STARTED, 'modified', { additions: 20, deletions: 31, changes: 51 }),
    file(ZH_PINOCCHIO, 'modified', { additions: 11, deletions: 32, changes: 43 }),
    file(ZH_VR, 'modified', { additions: 6, deletions: 7, changes: 13 }),
  ];
}

async function detectScenario({ head, commitMessage = 'docs: update guides', commitError = null, files = pr6290Files(), changedFiles = files.length }) {
  const pr = pullRequest({
    changed_files: changedFiles,
    head: Object.assign({
      sha: HEAD,
      ref: 'codex/t701-ht-sdk-guides-en-zh',
      repo: { full_name: 'Welt-liu/wiki-documents', fork: true },
    }, head || {}),
  });
  const github = createGithub({ pullRequests: pr, pages: [files], commitMessage, commitError });
  const core = fakeCore();
  const result = await detectAndSetOutputs({ github, context: contextFor(), core });
  return { github, core, result };
}

function blankOperations() {
  return { added: [], modified: [], deleted: [], renamed: [], renamedAndModified: [] };
}

function assertThrows(fn, pattern) {
  assert.throws(fn, (error) => {
    assert.match(error.message, pattern);
    return true;
  });
}

async function testPullRequest6290AndBranchShapes() {
  const expectedSummary = '新增:0 修改:3 删除:0 移动:0 移动+修改:0';
  const scenarios = [
    { label: 'fork custom branch', head: { ref: 'codex/t701-ht-sdk-guides-en-zh', repo: { full_name: 'Welt-liu/wiki-documents', fork: true } } },
    { label: 'fork same branch name', head: { ref: 'docusaurus-version', repo: { full_name: 'example/wiki-documents', fork: true } } },
    { label: 'internal pull request', head: { ref: 'docs/t701-guides', repo: { full_name: 'Seeed-Studio/wiki-documents', fork: false } } },
  ];
  const outputs = [];
  for (const scenario of scenarios) {
    const { core, result, github } = await detectScenario({ head: scenario.head });
    assert.equal(result.summary, expectedSummary, scenario.label);
    assert.equal(result.total, 3, scenario.label);
    assert.deepEqual(result.operations.modified, [EN_GETTING_STARTED, EN_PINOCCHIO, EN_VR], scenario.label);
    assert.deepEqual(core.outputs, {
      skip: 'false',
      has_docs_changes: 'true',
      changed_files: [EN_GETTING_STARTED, EN_PINOCCHIO, EN_VR].join('\n'),
      total_files: '3',
      operation_summary: expectedSummary,
    }, scenario.label);
    assert.equal(github.calls.perPage, PAGE_SIZE, scenario.label);
    assert.equal(github.calls.list, 1, scenario.label);
    outputs.push(core.outputs);
  }
  assert.deepEqual(outputs[0], outputs[1]);
  assert.deepEqual(outputs[1], outputs[2]);
}

function testClassificationMatrix() {
  const spaced = 'sites/en/docs/Network/LoRa_Wio_Series/Wio-LR2021_Dev_Kit/Application/FLRC Image Transmission.md';
  const classified = classifyPullRequestFiles([
    file('sites/en/docs/new.md', 'added', { additions: 3, deletions: 0, changes: 3 }),
    file('sites/en/docs/edit.md', 'modified', { additions: 1, deletions: 1, changes: 2 }),
    file('sites/en/docs/gone.md', 'removed', { additions: 0, deletions: 4, changes: 4 }),
    file('sites/en/docs/moved.md', 'renamed', { previous_filename: 'sites/en/docs/move-me.md', additions: 0, deletions: 0, changes: 0 }),
    file('sites/en/docs/moved-edit.md', 'renamed', { previous_filename: 'sites/en/docs/edit-move.md', additions: 2, deletions: 1, changes: 3 }),
    file('sites/en/docs/guide/_category_.yml', 'modified', { additions: 1, deletions: 0, changes: 1 }),
    file('sites/en/docs/_category_.yml', 'added', { additions: 2, deletions: 0, changes: 2 }),
    file(spaced, 'modified', { additions: 1, deletions: 0, changes: 1 }),
    file(ZH_GETTING_STARTED, 'modified', { additions: 1, deletions: 0, changes: 1 }),
    file('sites/en/docs/picture.png', 'added', { additions: 1, deletions: 0, changes: 1 }),
    file('sites/en/docs/notes.txt', 'modified', { additions: 1, deletions: 0, changes: 1 }),
    file('README.md', 'modified', { additions: 1, deletions: 0, changes: 1 }),
    file('sites/en/docs/Foo.MD', 'modified', { additions: 1, deletions: 0, changes: 1 }),
    file('sites/en/docs/foo.md.bak', 'modified', { additions: 1, deletions: 0, changes: 1 }),
    file('sites/zh-CN/docs/cn_a.md', 'renamed', { previous_filename: 'sites/en/docs/leave.md', additions: 0, deletions: 0, changes: 0 }),
    file('sites/en/docs/leave-ext.txt', 'renamed', { previous_filename: 'sites/en/docs/leave-ext.md', additions: 0, deletions: 0, changes: 0 }),
    file('sites/en/docs/from-notes.md', 'renamed', { previous_filename: 'notes.txt', additions: 4, deletions: 0, changes: 4 }),
    file('sites/en/docs/renamed.mdx', 'renamed', { previous_filename: 'sites/en/docs/renamed.md', additions: 0, deletions: 0, changes: 0 }),
    file('sites/en/docs/copy.md', 'copied', { previous_filename: 'sites/en/docs/source.md', additions: 10, deletions: 0, changes: 10 }),
    file('elsewhere/copy.txt', 'copied', { previous_filename: 'sites/en/docs/stay.md', additions: 1, deletions: 0, changes: 1 }),
    file('sites/en/docs/mode.md', 'changed', { additions: 1, deletions: 1, changes: 2 }),
    file('sites/en/docs/same.md', 'unchanged', { additions: 0, deletions: 0, changes: 0 }),
  ]);

  assert.deepEqual(classified.operations.added, [
    'sites/en/docs/new.md',
    'sites/en/docs/_category_.yml',
    'sites/en/docs/from-notes.md',
    'sites/en/docs/copy.md',
  ]);
  assert.deepEqual(classified.operations.modified, [
    'sites/en/docs/edit.md',
    'sites/en/docs/guide/_category_.yml',
    spaced,
    'sites/en/docs/mode.md',
  ]);
  assert.deepEqual(classified.operations.deleted, [
    'sites/en/docs/gone.md',
    'sites/en/docs/leave.md',
    'sites/en/docs/leave-ext.md',
  ]);
  assert.deepEqual(classified.operations.renamed, [
    { from: 'sites/en/docs/move-me.md', to: 'sites/en/docs/moved.md' },
    { from: 'sites/en/docs/renamed.md', to: 'sites/en/docs/renamed.mdx' },
  ]);
  assert.deepEqual(classified.operations.renamedAndModified, [
    { from: 'sites/en/docs/edit-move.md', to: 'sites/en/docs/moved-edit.md', changes: 3 },
  ]);
  assert.equal(classified.summary, '新增:4 修改:4 删除:3 移动:2 移动+修改:1');
  assert.equal(classified.total, 14);
  assert.equal(classified.changedFiles.includes(spaced), true);
  assert.equal(classified.changedFiles.includes('sites/en/docs/stay.md'), false);
  assert.equal(classified.changedFiles.includes(ZH_GETTING_STARTED), false);
  assert.equal(isEnglishDocPath(spaced), true);
  assert.equal(isEnglishDocPath('sites/en/docs/../../secret.md'), false);
}

function testNoEnglishDocs() {
  const classified = classifyPullRequestFiles([
    file(ZH_GETTING_STARTED, 'modified', { additions: 1, deletions: 1, changes: 2 }),
    file('src/app.js', 'added', { additions: 4, deletions: 0, changes: 4 }),
  ]);
  assert.equal(classified.total, 0);
  assert.equal(classified.summary, '新增:0 修改:0 删除:0 移动:0 移动+修改:0');
}

function testInvalidRecords() {
  assertThrows(
    () => classifyPullRequestFiles([
      file('sites/en/docs/a.md', 'renamed', { additions: 0, deletions: 0, changes: 0 }),
    ]),
    /previous_filename/
  );
  assertThrows(
    () => classifyPullRequestFiles([
      file('sites/en/docs/a.md', 'mystery', { additions: 1, deletions: 0, changes: 1 }),
    ]),
    /未知的文件状态/
  );
  assertThrows(
    () => classifyPullRequestFiles([
      file('sites/en/docs/b.md', 'renamed', {
        previous_filename: 'sites/en/docs/a.md',
        additions: 1,
        deletions: 1,
        changes: 3,
      }),
    ]),
    /不一致/
  );
  const withoutChanges = {
    filename: 'sites/en/docs/b.md',
    status: 'renamed',
    previous_filename: 'sites/en/docs/a.md',
    additions: 0,
    deletions: 0,
    sha: 'c'.repeat(40),
  };
  const pure = classifyPullRequestFiles([withoutChanges]);
  assert.equal(pure.renamed, 1);
}

async function testPaginationAndFailures() {
  const empty = await detectScenario({ files: [], changedFiles: 0 });
  assert.equal(empty.result.total, 0);
  assert.equal(empty.core.outputs.has_docs_changes, 'false');
  assert.equal(empty.core.outputs.total_files, '0');
  assert.equal(empty.github.calls.list, 0);

  const page = (count, offset, docAt = -1) => Array.from({ length: count }, (_, index) => {
    const id = offset + index;
    if (id === docAt) {
      return file(`sites/en/docs/page-${id}.md`, 'modified', { additions: 1, deletions: 0, changes: 1, sha: `d${id}`.padEnd(40, 'e') });
    }
    return file(`images/${id}.png`, 'modified', { additions: 1, deletions: 0, changes: 1, sha: `f${id}`.padEnd(40, 'a') });
  });

  const multi = createGithub({
    pullRequests: pullRequest({ changed_files: 205 }),
    pages: [page(100, 0), page(100, 100, 150), page(5, 200)],
  });
  const multiCore = fakeCore();
  const multiResult = await detectAndSetOutputs({ github: multi, context: contextFor(), core: multiCore });
  assert.equal(multi.calls.list, 3);
  assert.equal(multi.calls.perPage, 100);
  assert.equal(multiResult.total, 1);
  assert.deepEqual(multiResult.operations.modified, ['sites/en/docs/page-150.md']);
  assert.equal(multiCore.outputs.operation_summary, multiResult.summary);

  const duplicatePage = page(100, 0);
  await assert.rejects(
    () => detectAndSetOutputs({
      github: createGithub({
        pullRequests: pullRequest({ changed_files: 200 }),
        pages: [duplicatePage, duplicatePage.map((item) => Object.assign({}, item))],
      }),
      context: contextFor(),
      core: fakeCore(),
    }),
    /重复文件/
  );

  await assert.rejects(
    () => detectAndSetOutputs({
      github: createGithub({
        pullRequests: pullRequest({ changed_files: 150 }),
        pages: [page(100, 0), []],
      }),
      context: contextFor(),
      core: fakeCore(),
    }),
    /提前结束/
  );

  await assert.rejects(
    () => detectAndSetOutputs({
      github: createGithub({
        pullRequests: pullRequest({ changed_files: 10 }),
        pages: [page(3, 0)],
      }),
      context: contextFor(),
      core: fakeCore(),
    }),
    /不完整/
  );

  await assert.rejects(
    () => detectAndSetOutputs({
      github: createGithub({
        pullRequests: pullRequest({ changed_files: 1 }),
        pages: [{ filename: 'sites/en/docs/a.md' }],
      }),
      context: contextFor(),
      core: fakeCore(),
    }),
    /格式无效/
  );

  await assert.rejects(
    () => detectAndSetOutputs({
      github: createGithub({
        pullRequests: pullRequest({ changed_files: MAX_PULL_REQUEST_FILES + 1 }),
      }),
      context: contextFor(),
      core: fakeCore(),
    }),
    /可靠上限/
  );

  const exactPages = Array.from({ length: 30 }, (_, pageIndex) => page(100, pageIndex * 100, 2999));
  const exactGithub = createGithub({
    pullRequests: pullRequest({ changed_files: MAX_PULL_REQUEST_FILES }),
    pages: exactPages,
  });
  const exact = await detectAndSetOutputs({ github: exactGithub, context: contextFor(), core: fakeCore() });
  assert.equal(exactGithub.calls.list, 30);
  assert.deepEqual(exact.operations.modified, ['sites/en/docs/page-2999.md']);

  const moved = pullRequest({ changed_files: 1, head: { sha: OTHER_HEAD, ref: 'moved', repo: { full_name: 'Welt-liu/wiki-documents', fork: true } } });
  const stable = pullRequest({ changed_files: 1 });
  await assert.rejects(
    () => detectAndSetOutputs({
      github: createGithub({
        pullRequests: [stable, stable, moved],
        pages: [pr6290Files().slice(0, 1)],
      }),
      context: contextFor(),
      core: fakeCore(),
    }),
    /读取文件列表期间已更新/
  );

  await assert.rejects(
    () => detectAndSetOutputs({
      github: createGithub({
        pullRequests: pullRequest({ changed_files: '6' }),
        pages: [pr6290Files()],
      }),
      context: contextFor(),
      core: fakeCore(),
    }),
    /changed_files 无效/
  );
}

async function testTranslationSkipAndCommitReadFailure() {
  assert.equal(isTranslationCommitMessage('🌍 自动翻译文档 for #6286'), true);
  assert.equal(isTranslationCommitMessage('update\n\n[TRANSLATION_COMMIT]: true'), true);
  assert.equal(isTranslationCommitMessage('docs: update guide'), false);
  assert.equal(isTranslationCommitMessage(''), false);

  const skipped = await detectScenario({ commitMessage: '🌍 自动翻译文档 for #6290' });
  assert.equal(skipped.result.skip, true);
  assert.equal(skipped.github.calls.list, 0);
  assert.deepEqual(skipped.core.outputs, { skip: 'true' });

  const marker = await detectScenario({ commitMessage: 'chore\n[TRANSLATION_COMMIT]: true' });
  assert.equal(marker.result.skip, true);
  assert.equal(marker.github.calls.list, 0);

  const warned = await detectScenario({ commitError: new Error('fork commit API down') });
  assert.equal(warned.result.skip, false);
  assert.equal(warned.result.total, 3);
  assert.equal(warned.core.outputs.operation_summary, warned.result.summary);
  assert.match(warned.core.warnings[0], /读取 PR 提交信息失败/);

  const missingHead = pullRequest({
    changed_files: 6,
    head: { sha: HEAD, ref: 'deleted', repo: null },
  });
  const missingGithub = createGithub({ pullRequests: missingHead, pages: [pr6290Files()] });
  const missingCore = fakeCore();
  const missing = await detectAndSetOutputs({ github: missingGithub, context: contextFor(), core: missingCore });
  assert.equal(missing.total, 3);
  assert.match(missingCore.warnings[0], /head 仓库不可用/);
}

async function testBaseAdvanceAndRenameThreshold() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-doc-changes-'));
  const git = (args) => execFileSync('git', args, { cwd: directory, encoding: 'utf8' });
  const write = (relativePath, contents) => {
    const fullPath = path.join(directory, relativePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, contents.replace(/\n/g, '\n'), 'utf8');
    git(['add', '--', relativePath]);
  };
  try {
    git(['init', '-b', 'base-tip']);
    git(['config', 'user.email', 'test@example.com']);
    git(['config', 'user.name', 'Doc Change Test']);
    git(['config', 'core.autocrlf', 'false']);
    write('sites/en/docs/edit.md', 'one\ntwo\nthree\nfour\nfive\n');
    write('sites/en/docs/keep.md', 'keep\n');
    git(['commit', '-m', 'base']);
    git(['checkout', '-b', 'pr']);
    write('sites/en/docs/edit.md', 'one\ntwo\nTHREE\nfour\nfive\n');
    write('sites/en/docs/new.md', 'new\n');
    git(['commit', '-m', 'pr']);
    git(['checkout', 'base-tip']);
    write('sites/en/docs/base-only.md', 'from base\n');
    write('sites/en/docs/edit.md', 'one\ntwo\nthree\nfour\nfive\nBASE\n');
    git(['commit', '-m', 'base moves']);
    const baseSha = git(['rev-parse', 'base-tip']).trim();
    git(['checkout', 'pr']);
    const twoDot = git(['diff', '--name-status', '-M90', `${baseSha}..HEAD`, '--', 'sites/en/docs/']);
    const threeDot = git(['diff', '--name-status', '-M90', `${baseSha}...HEAD`, '--', 'sites/en/docs/']);
    assert.match(twoDot, /D\tsites\/en\/docs\/base-only\.md/);
    assert.equal(threeDot.includes('base-only.md'), false);

    const apiFiles = [
      file('sites/en/docs/edit.md', 'modified', { additions: 1, deletions: 1, changes: 2 }),
      file('sites/en/docs/new.md', 'added', { additions: 1, deletions: 0, changes: 1 }),
    ];
    const classified = classifyPullRequestFiles(apiFiles);
    assert.equal(classified.operations.deleted.includes('sites/en/docs/base-only.md'), false);
    assert.deepEqual(classified.operations.added, ['sites/en/docs/new.md']);
    assert.deepEqual(classified.operations.modified, ['sites/en/docs/edit.md']);

    git(['checkout', '-b', 'similarity']);
    const original = Array.from({ length: 20 }, (_, index) => `word ${index + 1}`).join('\n') + '\n';
    const rewritten = Array.from({ length: 20 }, (_, index) => `word ${index + 8}`).join('\n') + '\n';
    write('sites/en/docs/sim.md', original);
    git(['commit', '-m', 'add sim']);
    git(['mv', 'sites/en/docs/sim.md', 'sites/en/docs/sim-renamed.md']);
    fs.writeFileSync(path.join(directory, 'sites/en/docs/sim-renamed.md'), rewritten, 'utf8');
    git(['add', '--', 'sites/en/docs/sim-renamed.md']);
    git(['commit', '-m', 'rename sim']);
    const strict = git(['diff', '--name-status', '-M90', 'HEAD~1..HEAD', '--', 'sites/en/docs/']);
    const loose = git(['diff', '--name-status', '-M50', 'HEAD~1..HEAD', '--', 'sites/en/docs/']);
    assert.match(strict, /D\tsites\/en\/docs\/sim\.md/);
    assert.match(strict, /A\tsites\/en\/docs\/sim-renamed\.md/);
    assert.match(loose, /R0\d\d\tsites\/en\/docs\/sim\.md\tsites\/en\/docs\/sim-renamed\.md/);
    const apiRename = classifyPullRequestFiles([
      file('sites/en/docs/sim-renamed.md', 'renamed', {
        previous_filename: 'sites/en/docs/sim.md',
        additions: 12,
        deletions: 12,
        changes: 24,
      }),
    ]);
    assert.equal(apiRename.renamedModified, 1);
    assert.equal(apiRename.added, 0);
    assert.equal(apiRename.deleted, 0);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

async function testOperationFileRoundTrip() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-doc-list-'));
  const outputPath = path.join(directory, 'changes.json');
  try {
    const github = createGithub({
      pullRequests: pullRequest({ changed_files: 6 }),
      pages: [pr6290Files()],
    });
    const payload = await writeDetectionFile({
      github,
      owner: 'Seeed-Studio',
      repo: 'wiki-documents',
      pullNumber: 6290,
      outputPath,
      headSha: HEAD,
    });
    assert.equal(payload.summary, '新增:0 修改:3 删除:0 移动:0 移动+修改:0');
    assert.equal(payload.base_sha, BASE);
    const operations = readTranslationOperationsFile(outputPath, { headSha: HEAD });
    assert.deepEqual(operations.modified, [EN_GETTING_STARTED, EN_PINOCCHIO, EN_VR]);
    assert.throws(
      () => readTranslationOperationsFile(outputPath, { headSha: OTHER_HEAD }),
      /不一致/
    );

    const evilPath = path.join(directory, 'evil.json');
    fs.writeFileSync(evilPath, JSON.stringify({
      version: 1,
      head_sha: HEAD,
      operations: Object.assign(blankOperations(), {
        added: ['sites/en/docs/../../.github/workflows/pr-translation.yml'],
      }),
    }));
    assert.throws(() => readTranslationOperationsFile(evilPath, { headSha: HEAD }), /不是英文文档路径/);

    const movedGithub = createGithub({
      pullRequests: [
        pullRequest({ changed_files: 6 }),
        pullRequest({
          changed_files: 6,
          head: { sha: OTHER_HEAD, ref: 'moved', repo: { full_name: 'Welt-liu/wiki-documents', fork: true } },
        }),
      ],
      pages: [pr6290Files()],
    });
    await assert.rejects(
      () => writeDetectionFile({
        github: movedGithub,
        owner: 'Seeed-Studio',
        repo: 'wiki-documents',
        pullNumber: 6290,
        outputPath: path.join(directory, 'moved.json'),
        headSha: HEAD,
      }),
      /不一致|已更新/
    );
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

function testWorkflowContract() {
  const workflowPath = path.resolve(__dirname, '../../workflows/pr-translation.yml');
  const workflow = fs.readFileSync(workflowPath, 'utf8');
  const translateSource = fs.readFileSync(path.join(__dirname, 'translate.js'), 'utf8');
  assert.equal(workflow.includes('tj-actions/changed-files'), false);
  assert.equal(translateSource.includes('readTranslationOperationsFile'), true);
  assert.ok(translateSource.indexOf('PR_DOC_CHANGES_FILE') < translateSource.indexOf('git diff --name-status -M90'));

  const scripts = [];
  const lines = workflow.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    if (!lines[index].includes("const scriptPath = '.github/scripts/translation/pr-doc-changes.js';")) continue;
    let end = index;
    while (end < lines.length && !lines[end].includes('detectAndSetOutputs')) end += 1;
    scripts.push(lines.slice(index, end + 1).join('\n'));
  }
  assert.equal(scripts.length, 2);
  assert.equal(scripts[0], scripts[1]);

  const jobBody = (name) => {
    const token = `\n  ${name}:`;
    const start = workflow.indexOf(token);
    assert.ok(start >= 0, name);
    const rest = workflow.slice(start + token.length);
    const next = rest.search(/\r?\n  [A-Za-z0-9-]+:/);
    return rest.slice(0, next === -1 ? rest.length : next);
  };
  const detectJob = jobBody('detect-docs-changes');
  const commentJob = jobBody('add-translation-comment');
  const translateJob = jobBody('manual-translate');
  for (const forbidden of ['actions/checkout', 'tj-actions/changed-files', 'git fetch', 'git diff', 'continue-on-error']) {
    assert.equal(detectJob.includes(forbidden), false, forbidden);
  }
  assert.equal(commentJob.includes('actions/checkout'), false);
  assert.equal(commentJob.includes('listFiles'), false);
  assert.match(detectJob, /github\.event_name == 'pull_request'/);
  assert.match(detectJob, /contents: read/);
  assert.match(detectJob, /pull-requests: read/);
  assert.equal(detectJob.includes('pull-requests: write'), false);
  assert.match(commentJob, /success\(\) && steps\.analyze\.outputs\.skip != 'true'/);
  assert.match(translateJob, /ref: \$\{\{ steps\.pr-info\.outputs\.head-sha \}\}/);
  assert.equal(translateJob.includes('steps.pr-info.outputs.head-ref'), false);
  assert.match(translateJob, /PR_DOC_CHANGES_FILE: \$\{\{ steps\.parse\.outputs\.doc_changes_file \}\}/);
  assert.match(translateJob, /\/tmp\/pr-doc-changes\.json/);
  assert.match(translateJob, /\/tmp\/pr-doc-changes-selected\.json/);
  assert.match(translateJob, /writeDetectionFile/);
  assert.match(translateJob, /_trusted\/\.github\/scripts\/translation\/pr-doc-changes\.js/);
  assert.match(translateJob, /steps\.doc-changes\.outputs\.base_sha/);
  assert.match(translateJob, /fetch-base-commit\.sh/);
  assert.match(translateJob, /UPSTREAM_REPO: https:\/\/github\.com\/\$\{\{ github\.repository \}\}\.git/);
  assert.equal(translateJob.includes('git fetch --depth=1 origin ${{ steps.doc-changes.outputs.base_sha }}'), false);
  assert.equal(detectJob.includes('head.sha'), false);
  assert.equal(commentJob.includes('head.sha'), false);
  assert.match(workflow, /无法读取文档检测脚本，拒绝把结果当成没有文档变更/);
  assert.match(workflow, /eventName === 'pull_request_target'/);
  assert.match(translateJob, /continue-on-error: true/);
  assert.match(workflow, /has-docs-changes:/);
  assert.match(workflow, /skip-comment:/);
  assert.match(workflow, /operation-summary:/);
}

function testTranslationConsumerContract() {
  const translateSource = fs.readFileSync(path.join(__dirname, 'translate.js'), 'utf8');
  const workflow = fs.readFileSync(path.resolve(__dirname, '../../workflows/pr-translation.yml'), 'utf8');
  const classified = classifyPullRequestFiles([
    file('sites/en/docs/moved.md', 'renamed', {
      previous_filename: 'sites/en/docs/old.md',
      additions: 0,
      deletions: 0,
      changes: 0,
    }),
    file('sites/en/docs/changed.md', 'renamed', {
      previous_filename: 'sites/en/docs/before.md',
      additions: 3,
      deletions: 1,
      changes: 4,
    }),
    file('sites/en/docs/gone.md', 'removed', { additions: 0, deletions: 2, changes: 2 }),
    file('sites/en/docs/section/_category_.yml', 'removed', { additions: 0, deletions: 1, changes: 1 }),
  ]);
  assert.deepEqual(classified.operations.renamed, [
    { from: 'sites/en/docs/old.md', to: 'sites/en/docs/moved.md' },
  ]);
  assert.deepEqual(classified.operations.renamedAndModified, [
    { from: 'sites/en/docs/before.md', to: 'sites/en/docs/changed.md', changes: 4 },
  ]);
  assert.deepEqual(classified.operations.deleted, [
    'sites/en/docs/gone.md',
    'sites/en/docs/section/_category_.yml',
  ]);
  assert.match(translateSource, /translateRenamedAndModifiedFile\(rename\.from, rename\.to, lang\)/);
  assert.match(translateSource, /moveTranslationFile\(rename\.from, rename\.to, lang\)/);
  assert.match(translateSource, /deleteTranslationFile\(file, lang\)/);
  assert.match(translateSource, /shouldSkipLangByFrontMatter/);
  assert.match(translateSource, /translation\.skip/);
  const apiBranch = translateSource.slice(
    translateSource.indexOf('process.env.PR_DOC_CHANGES_FILE'),
    translateSource.indexOf('本地回退')
  );
  assert.match(apiBranch, /execSync\('git rev-parse HEAD'/);
  assert.equal(/execSync\([^)]*\$\{/.test(apiBranch), false);
  assert.equal(apiBranch.includes('execFileSync'), false);
  assert.match(translateSource, /execFileSync\('git', \['show'/);
  assert.equal(workflow.split('${{ steps.analyze.outputs.changed_files }}').length - 1, 1);
  assert.match(workflow, /changed-files: \$\{\{ steps\.analyze\.outputs\.changed_files \}\}/);
}

function findBash() {
  const gitPaths = execFileSync('where.exe', ['git'], { encoding: 'utf8' })
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const candidates = gitPaths.map((gitPath) => path.resolve(path.dirname(gitPath), '..', 'bin', 'bash.exe'));
  candidates.push('D:\\software\\Git\\Git\\bin\\bash.exe');
  for (const candidate of candidates) {
    if (!fs.existsSync(candidate)) continue;
    execFileSync(candidate, ['-c', 'echo ok'], { stdio: 'pipe' });
    return candidate;
  }
  throw new Error('找不到 Git Bash，无法验证主仓库 base SHA 获取脚本');
}

function testForkFetchesBaseFromUpstream() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-base-fetch-'));
  const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8' });
  const toGitPath = (value) => value.replace(/\\/g, '/');
  const fileUrl = (value) => 'file:///' + toGitPath(value);
  const write = (cwd, relativePath, contents) => {
    const fullPath = path.join(cwd, relativePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, contents, 'utf8');
    git(cwd, ['add', '--', relativePath]);
  };
  try {
    const seed = path.join(root, 'seed');
    const upstream = path.join(root, 'upstream.git');
    const fork = path.join(root, 'fork.git');
    fs.mkdirSync(seed);
    git(seed, ['init', '-b', 'docusaurus-version']);
    git(seed, ['config', 'user.email', 'test@example.com']);
    git(seed, ['config', 'user.name', 'Base Fetch Test']);
    git(seed, ['config', 'core.autocrlf', 'false']);
    write(seed, 'sites/en/docs/keep.md', 'old\n');
    git(seed, ['commit', '-m', 'base old']);
    git(root, ['init', '--bare', upstream]);
    git(seed, ['remote', 'add', 'upstream', upstream]);
    git(seed, ['push', 'upstream', 'docusaurus-version']);
    const oldSha = git(seed, ['rev-parse', 'HEAD']).trim();
    git(upstream, ['symbolic-ref', 'HEAD', 'refs/heads/docusaurus-version']);
    git(root, ['clone', '--bare', fileUrl(upstream), fork]);
    write(seed, 'sites/en/docs/base-new.md', 'from-base\n');
    git(seed, ['commit', '-m', 'base new']);
    git(seed, ['push', 'upstream', 'docusaurus-version']);
    const latestBase = git(seed, ['rev-parse', 'HEAD']).trim();
    assert.throws(() => git(fork, ['cat-file', '-e', `${latestBase}^{commit}`]));

    const work = path.join(root, 'work');
    git(root, ['clone', '--depth', '1', '--branch', 'docusaurus-version', fileUrl(fork), work]);
    const originBefore = git(work, ['remote', 'get-url', 'origin']).trim();
    assert.throws(() => git(work, ['cat-file', '-e', `${latestBase}^{commit}`]));
    const script = toGitPath(path.join(__dirname, 'fetch-base-commit.sh'));
    execFileSync(findBash(), [script], {
      cwd: work,
      env: {
        ...process.env,
        UPSTREAM_REPO: fileUrl(upstream),
        BASE_REF: 'docusaurus-version',
        BASE_SHA: latestBase,
      },
      encoding: 'utf8',
    });
    assert.match(git(work, ['show', `${latestBase}:sites/en/docs/base-new.md`]), /from-base/);
    assert.equal(git(work, ['remote', 'get-url', 'origin']).trim(), originBefore);
    assert.equal(git(work, ['rev-parse', 'refs/remotes/origin/docusaurus-version']).trim(), oldSha);
    assert.throws(() => git(fork, ['cat-file', '-e', `${latestBase}^{commit}`]));

    write(seed, 'sites/en/docs/later.md', 'later\n');
    git(seed, ['commit', '-m', 'base later']);
    git(seed, ['push', 'upstream', 'docusaurus-version']);
    const workBehindTip = path.join(root, 'work-behind-tip');
    git(root, ['clone', '--depth', '1', '--branch', 'docusaurus-version', fileUrl(fork), workBehindTip]);
    const behindOrigin = git(workBehindTip, ['remote', 'get-url', 'origin']).trim();
    execFileSync(findBash(), [script], {
      cwd: workBehindTip,
      env: {
        ...process.env,
        UPSTREAM_REPO: fileUrl(upstream),
        BASE_REF: 'docusaurus-version',
        BASE_SHA: latestBase,
      },
      encoding: 'utf8',
    });
    assert.equal(git(workBehindTip, ['cat-file', '-t', latestBase]).trim(), 'commit');
    assert.equal(git(workBehindTip, ['remote', 'get-url', 'origin']).trim(), behindOrigin);
    assert.notEqual(git(workBehindTip, ['rev-parse', 'refs/remotes/origin/docusaurus-version']).trim(), latestBase);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function testTrustedSourceRoundTrip() {
  const sourcePath = path.join(__dirname, 'pr-doc-changes.js');
  const source = fs.readFileSync(sourcePath, 'utf8');
  const encoded = Buffer.from(source, 'utf8').toString('base64').replace(/(.{60})/g, '$1\n');
  const decoded = Buffer.from(encoded, 'base64').toString('utf8');
  const Module = require('node:module');
  const loaded = new Module(sourcePath);
  loaded.filename = sourcePath;
  loaded.paths = Module._nodeModulePaths(path.dirname(sourcePath));
  loaded._compile(decoded, sourcePath);
  assert.equal(typeof loaded.exports.detectAndSetOutputs, 'function');
  assert.equal(typeof loaded.exports.writeDetectionFile, 'function');
  assert.equal(typeof loaded.exports.classifyPullRequestFiles, 'function');
}

(async () => {
  await testPullRequest6290AndBranchShapes();
  testClassificationMatrix();
  testNoEnglishDocs();
  testInvalidRecords();
  await testPaginationAndFailures();
  await testTranslationSkipAndCommitReadFailure();
  await testBaseAdvanceAndRenameThreshold();
  await testOperationFileRoundTrip();
  testWorkflowContract();
  testTranslationConsumerContract();
  testForkFetchesBaseFromUpstream();
  testTrustedSourceRoundTrip();
  console.log('pr-doc-changes tests passed');
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
