'use strict';

const fs = require('fs');

// GitHub "List pull request files" documents a hard maximum of 3000 files.
// Past that limit the API returns 200 with a short list and no error, while
// pull.changed_files remains the actual count. Callers must fail closed.
const MAX_PULL_REQUEST_FILES = 3000;
const PAGE_SIZE = 100;
const KNOWN_STATUSES = new Set([
  'added',
  'removed',
  'modified',
  'renamed',
  'copied',
  'changed',
  'unchanged',
]);

function isEnglishDocPath(filePath) {
  if (typeof filePath !== 'string') return false;
  if (filePath.length === 0 || filePath.length > 2048) return false;
  if (filePath.includes('\\') || filePath.includes('\0') || /[\r\n]/.test(filePath)) return false;
  const parts = filePath.split('/');
  if (parts.some((part) => part === '' || part === '.' || part === '..')) return false;
  if (!filePath.startsWith('sites/en/docs/')) return false;
  const base = parts[parts.length - 1];
  return base === '_category_.yml' || base.endsWith('.md') || base.endsWith('.mdx');
}

function isTranslationCommitMessage(message) {
  const text = typeof message === 'string' ? message : '';
  return text.includes('🌍 自动翻译文档') || text.includes('[TRANSLATION_COMMIT]: true');
}

function formatSummary(counts) {
  return `新增:${counts.added} 修改:${counts.modified} 删除:${counts.deleted} 移动:${counts.renamed} 移动+修改:${counts.renamedModified}`;
}

function emptyClassification() {
  const counts = {
    added: 0,
    modified: 0,
    deleted: 0,
    renamed: 0,
    renamedModified: 0,
  };
  return {
    ...counts,
    total: 0,
    summary: formatSummary(counts),
    changedFiles: [],
    operations: {
      added: [],
      modified: [],
      deleted: [],
      renamed: [],
      renamedAndModified: [],
    },
  };
}

function contentChangeCount(file) {
  const hasChanges = Number.isInteger(file.changes);
  const hasAdditions = Number.isInteger(file.additions);
  const hasDeletions = Number.isInteger(file.deletions);
  if ((hasChanges && file.changes < 0) || (hasAdditions && file.additions < 0) || (hasDeletions && file.deletions < 0)) {
    throw new Error(`文件 ${file.filename} 的变更行数无效`);
  }
  if (hasChanges && hasAdditions && hasDeletions && file.additions + file.deletions !== file.changes) {
    throw new Error(
      `文件 ${file.filename} 的 changes=${file.changes} 与 additions+deletions=${file.additions + file.deletions} 不一致`
    );
  }
  if (hasChanges) return file.changes;
  if (hasAdditions && hasDeletions) return file.additions + file.deletions;
  throw new Error(`文件 ${file.filename} 缺少可靠的变更行数`);
}

function assertFileRecord(file) {
  if (!file || typeof file !== 'object') {
    throw new Error('文件列表中存在无效记录');
  }
  if (typeof file.filename !== 'string' || file.filename.length === 0) {
    throw new Error('文件列表中存在缺少 filename 的记录');
  }
  if (typeof file.status !== 'string') {
    throw new Error(`文件 ${file.filename} 缺少 status`);
  }
}

function classifyPullRequestFiles(files) {
  if (!Array.isArray(files)) {
    throw new Error('文件列表不是数组');
  }

  const operations = {
    added: [],
    modified: [],
    deleted: [],
    renamed: [],
    renamedAndModified: [],
  };
  const changedFiles = [];

  const remember = (bucket, filePath) => {
    if (!isEnglishDocPath(filePath)) {
      throw new Error(`内部错误：非英文文档进入了处理清单 ${filePath}`);
    }
    operations[bucket].push(filePath);
    changedFiles.push(filePath);
  };

  for (const file of files) {
    assertFileRecord(file);
    const status = file.status.toLowerCase();
    if (!KNOWN_STATUSES.has(status)) {
      throw new Error(`未知的文件状态 ${file.status}: ${file.filename}`);
    }

    const current = file.filename;
    const previous = typeof file.previous_filename === 'string' ? file.previous_filename : '';
    const currentInScope = isEnglishDocPath(current);
    const previousInScope = isEnglishDocPath(previous);

    if (status === 'unchanged' || (!currentInScope && !previousInScope && status !== 'renamed' && status !== 'copied')) {
      continue;
    }

    if ((status === 'modified' || status === 'changed' || status === 'added' || status === 'removed') && previous && previous !== current) {
      throw new Error(`${status} 文件带有不同的 previous_filename: ${previous} -> ${current}`);
    }

    if (status === 'added' || status === 'copied') {
      if (currentInScope) remember('added', current);
      continue;
    }

    if (status === 'removed') {
      if (currentInScope) remember('deleted', current);
      continue;
    }

    if (status === 'modified' || status === 'changed') {
      if (currentInScope) remember('modified', current);
      continue;
    }

    if (status === 'renamed') {
      if (!previous) {
        throw new Error(`重命名文件缺少 previous_filename: ${current}`);
      }
      if (previousInScope && currentInScope) {
        const changes = contentChangeCount(file);
        if (changes > 0) {
          operations.renamedAndModified.push({ from: previous, to: current, changes });
          changedFiles.push(previous, current);
        } else {
          operations.renamed.push({ from: previous, to: current });
          changedFiles.push(previous, current);
        }
      } else if (previousInScope) {
        remember('deleted', previous);
      } else if (currentInScope) {
        remember('added', current);
      }
    }
  }

  const counts = {
    added: operations.added.length,
    modified: operations.modified.length,
    deleted: operations.deleted.length,
    renamed: operations.renamed.length,
    renamedModified: operations.renamedAndModified.length,
  };
  const total = counts.added + counts.modified + counts.deleted + counts.renamed + counts.renamedModified;
  return {
    ...counts,
    total,
    summary: formatSummary(counts),
    changedFiles,
    operations,
  };
}

function assertPullRequestShape(pr) {
  if (!pr || typeof pr !== 'object') {
    throw new Error('PR 响应无效');
  }
  if (!Number.isInteger(pr.changed_files) || pr.changed_files < 0) {
    throw new Error(`PR changed_files 无效: ${pr && pr.changed_files}`);
  }
  if (pr.changed_files > MAX_PULL_REQUEST_FILES) {
    throw new Error(
      `PR 变更文件 ${pr.changed_files} 超过 GitHub pulls.listFiles 可靠上限 ${MAX_PULL_REQUEST_FILES}，拒绝在文件列表不完整时继续`
    );
  }
  if (!pr.head || typeof pr.head.sha !== 'string' || !/^[0-9a-f]{40}$/.test(pr.head.sha)) {
    throw new Error('PR head.sha 无效');
  }
  if (!pr.base || typeof pr.base.sha !== 'string' || !/^[0-9a-f]{40}$/.test(pr.base.sha)) {
    throw new Error('PR base.sha 无效');
  }
}

function fileIdentity(file) {
  return [
    file.status,
    file.previous_filename || '',
    file.filename,
    file.sha || '',
    String(file.changes),
    String(file.additions),
    String(file.deletions),
  ].join('\0');
}

async function listCompletePullRequestFiles(github, { owner, repo, pull_number: pullNumber }) {
  if (!github || !github.rest || !github.rest.pulls) {
    throw new Error('GitHub API 客户端不可用');
  }
  if (!owner || !repo) {
    throw new Error('缺少仓库坐标');
  }
  if (!Number.isInteger(pullNumber) || pullNumber <= 0) {
    throw new Error(`PR 编号无效: ${pullNumber}`);
  }

  const firstResponse = await github.rest.pulls.get({ owner, repo, pull_number: pullNumber });
  const first = firstResponse.data;
  assertPullRequestShape(first);
  const expected = first.changed_files;
  const files = [];
  const seen = new Set();

  if (expected > 0) {
    let page = 1;
    while (files.length < expected) {
      if (page > MAX_PULL_REQUEST_FILES / PAGE_SIZE) {
        throw new Error(`分页超过 ${MAX_PULL_REQUEST_FILES / PAGE_SIZE} 页，已获取 ${files.length}/${expected}，结果不可靠`);
      }
      const response = await github.rest.pulls.listFiles({
        owner,
        repo,
        pull_number: pullNumber,
        per_page: PAGE_SIZE,
        page,
      });
      const data = response.data;
      if (!Array.isArray(data)) {
        throw new Error(`第 ${page} 页文件列表格式无效`);
      }
      if (data.length === 0) {
        throw new Error(`文件列表在第 ${page} 页提前结束：已获取 ${files.length}，PR changed_files=${expected}`);
      }
      if (data.length > PAGE_SIZE) {
        throw new Error(`第 ${page} 页返回 ${data.length} 个文件，超过 per_page=${PAGE_SIZE}`);
      }
      for (const file of data) {
        assertFileRecord(file);
        const key = fileIdentity(file);
        if (seen.has(key)) {
          throw new Error(`第 ${page} 页出现重复文件 ${file.filename}，分页结果不可靠`);
        }
        seen.add(key);
        files.push(file);
      }
      if (data.length < PAGE_SIZE) break;
      page += 1;
    }
  }

  if (files.length !== expected) {
    throw new Error(`文件列表不完整：API 返回 ${files.length} 个，PR changed_files=${expected}`);
  }

  const secondResponse = await github.rest.pulls.get({ owner, repo, pull_number: pullNumber });
  const second = secondResponse.data;
  assertPullRequestShape(second);
  if (second.head.sha !== first.head.sha || second.changed_files !== first.changed_files || second.base.sha !== first.base.sha) {
    throw new Error('PR 在读取文件列表期间已更新，拒绝使用可能混合的结果');
  }

  return { pullRequest: second, files };
}

async function readTranslationSkip(github, { owner, repo, pull_number: pullNumber }) {
  const response = await github.rest.pulls.get({ owner, repo, pull_number: pullNumber });
  const pr = response.data;
  try {
    if (!pr || !pr.head || !pr.head.repo || !pr.head.repo.full_name || !pr.head.sha) {
      return { skip: false, warning: 'PR head 仓库不可用，继续检测文档变更', headSha: pr && pr.head && pr.head.sha };
    }
    const parts = pr.head.repo.full_name.split('/');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      return { skip: false, warning: 'PR head 仓库坐标无效，继续检测文档变更', headSha: pr.head.sha };
    }
    const commitResponse = await github.rest.repos.getCommit({
      owner: parts[0],
      repo: parts[1],
      ref: pr.head.sha,
    });
    const message = commitResponse.data && commitResponse.data.commit && commitResponse.data.commit.message;
    return {
      skip: isTranslationCommitMessage(message || ''),
      warning: null,
      headSha: pr.head.sha,
    };
  } catch (error) {
    return {
      skip: false,
      warning: `读取 PR 提交信息失败：${error.message}`,
      headSha: pr && pr.head && pr.head.sha,
    };
  }
}

async function detectPullRequestDocChanges(github, coordinates) {
  const skipState = await readTranslationSkip(github, coordinates);
  if (skipState.skip) {
    return {
      ...emptyClassification(),
      skip: true,
      skipWarning: null,
      headSha: skipState.headSha || '',
      baseSha: '',
    };
  }

  const listed = await listCompletePullRequestFiles(github, coordinates);
  const classified = classifyPullRequestFiles(listed.files);
  return {
    ...classified,
    skip: false,
    skipWarning: skipState.warning,
    headSha: listed.pullRequest.head.sha,
    baseSha: listed.pullRequest.base.sha,
  };
}

async function detectAndSetOutputs({ github, context, core }) {
  const pullNumber = context && context.payload && context.payload.pull_request && context.payload.pull_request.number;
  if (!Number.isInteger(pullNumber)) {
    throw new Error('缺少 pull_request 编号');
  }
  const owner = context.repo && context.repo.owner;
  const repo = context.repo && context.repo.repo;
  const result = await detectPullRequestDocChanges(github, { owner, repo, pull_number: pullNumber });
  if (result.skipWarning && core) core.warning(result.skipWarning);
  if (result.skip) {
    if (core) core.info('检测到翻译 commit，跳过文档变更检测和评论');
    if (core) core.setOutput('skip', 'true');
    return result;
  }
  if (core) {
    core.setOutput('skip', 'false');
    core.setOutput('has_docs_changes', result.total > 0 ? 'true' : 'false');
    core.setOutput('changed_files', result.changedFiles.join('\n'));
    core.setOutput('total_files', String(result.total));
    core.setOutput('operation_summary', result.summary);
    core.info(`文档变更 ${result.summary}`);
  }
  return result;
}

function assertEnglishOperationPath(filePath, label) {
  if (!isEnglishDocPath(filePath)) {
    throw new Error(`${label} 不是英文文档路径: ${filePath}`);
  }
}

function validateOperations(operations) {
  if (!operations || typeof operations !== 'object') {
    throw new Error('文档变更清单缺少 operations');
  }
  for (const key of ['added', 'modified', 'deleted']) {
    if (!Array.isArray(operations[key])) {
      throw new Error(`文档变更清单的 ${key} 不是数组`);
    }
    for (const filePath of operations[key]) {
      assertEnglishOperationPath(filePath, key);
    }
  }
  for (const key of ['renamed', 'renamedAndModified']) {
    if (!Array.isArray(operations[key])) {
      throw new Error(`文档变更清单的 ${key} 不是数组`);
    }
    for (const entry of operations[key]) {
      if (!entry || typeof entry !== 'object') {
        throw new Error(`文档变更清单的 ${key} 记录无效`);
      }
      assertEnglishOperationPath(entry.from, `${key}.from`);
      assertEnglishOperationPath(entry.to, `${key}.to`);
      if (entry.from === entry.to) {
        throw new Error(`重命名的前后路径相同: ${entry.from}`);
      }
    }
  }
  return {
    added: operations.added.slice(),
    modified: operations.modified.slice(),
    deleted: operations.deleted.slice(),
    renamed: operations.renamed.map((entry) => ({ from: entry.from, to: entry.to })),
    renamedAndModified: operations.renamedAndModified.map((entry) => ({
      from: entry.from,
      to: entry.to,
      changes: entry.changes,
    })),
  };
}

function readTranslationOperationsFile(filePath, options = {}) {
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    throw new Error(`无法读取文档变更清单 ${filePath}: ${error.message}`);
  }
  if (!parsed || parsed.version !== 1) {
    throw new Error('文档变更清单版本无效');
  }
  if (typeof parsed.head_sha !== 'string' || !/^[0-9a-f]{40}$/.test(parsed.head_sha)) {
    throw new Error('文档变更清单缺少有效 head_sha');
  }
  if (options.headSha && options.headSha !== parsed.head_sha) {
    throw new Error(`文档变更清单对应的提交 ${parsed.head_sha} 与当前 HEAD ${options.headSha} 不一致`);
  }
  return validateOperations(parsed.operations);
}

async function writeDetectionFile({ github, owner, repo, pullNumber, outputPath, headSha }) {
  if (!outputPath) {
    throw new Error('缺少文档变更清单输出路径');
  }
  const listed = await listCompletePullRequestFiles(github, {
    owner,
    repo,
    pull_number: pullNumber,
  });
  if (headSha && listed.pullRequest.head.sha !== headSha) {
    throw new Error(`已检出的提交 ${headSha} 与 PR 当前 head ${listed.pullRequest.head.sha} 不一致，请重新运行翻译`);
  }
  const classified = classifyPullRequestFiles(listed.files);
  const payload = {
    version: 1,
    pull_number: pullNumber,
    head_sha: listed.pullRequest.head.sha,
    base_sha: listed.pullRequest.base.sha,
    total: classified.total,
    summary: classified.summary,
    operations: classified.operations,
  };
  fs.writeFileSync(outputPath, JSON.stringify(payload));
  return payload;
}

module.exports = {
  MAX_PULL_REQUEST_FILES,
  PAGE_SIZE,
  isEnglishDocPath,
  isTranslationCommitMessage,
  formatSummary,
  classifyPullRequestFiles,
  listCompletePullRequestFiles,
  detectPullRequestDocChanges,
  detectAndSetOutputs,
  readTranslationOperationsFile,
  validateOperations,
  writeDetectionFile,
};
