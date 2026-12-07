export const PROGRESS_STEP_LABELS = {
  understanding_request: 'Understanding your question',
  recalling_context: 'Reviewing previous context',
  search_documentation: 'Searching Wiki documentation',
  review_evidence: 'Reviewing relevant information',
  drafting_answer: 'Preparing the answer',
  checking_answer: 'Checking the answer',
};

export const ACTIVITY_STEP_IDS = ['understand', 'docs', 'verify', 'write'];
export const ACTIVITY_ELAPSED_MAX = 30 * 60 * 1000;
export const ACTIVITY_LIMIT = ACTIVITY_STEP_IDS.length;

const ACTIVITY_STEP_SET = new Set(ACTIVITY_STEP_IDS);
const STEP_STATUSES = new Set(['running', 'completed', 'failed', 'cancelled']);
const OUTCOMES = new Set(['running', 'completed', 'failed', 'cancelled', 'interrupted']);

export const AGENT_PROGRESS_EVENTS = [
  {type: 'progress', stepId: 'understanding_request', status: 'running'},
  {type: 'progress', stepId: 'understanding_request', status: 'completed'},
  {type: 'progress', stepId: 'search_documentation', status: 'running'},
  {type: 'progress', stepId: 'search_documentation', status: 'completed'},
  {type: 'progress', stepId: 'review_evidence', status: 'running'},
  {type: 'progress', stepId: 'review_evidence', status: 'completed'},
  {type: 'progress', stepId: 'drafting_answer', status: 'running'},
];

export function createProgressState(now) {
  return {
    steps: [],
    startedAt: now,
    finishedAt: null,
    outcome: 'running',
  };
}

export function normalizeProgressEvent(event) {
  if (!event || event.type !== 'progress') {
    return null;
  }
  const label = PROGRESS_STEP_LABELS[event.stepId];
  if (!label || !STEP_STATUSES.has(event.status)) {
    return null;
  }
  return {
    stepId: event.stepId,
    label,
    status: event.status,
  };
}

export function normalizeActivityMilestone(entry) {
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return null;
  }
  const stepId = typeof entry.step === 'string' ? entry.step : entry.stepId;
  if (!ACTIVITY_STEP_SET.has(stepId)) {
    return null;
  }
  const elapsedMs = entry.elapsedMs;
  if (typeof elapsedMs !== 'number' || !Number.isInteger(elapsedMs) || elapsedMs < 0 || elapsedMs > ACTIVITY_ELAPSED_MAX) {
    return null;
  }
  const step = {stepId, status: 'completed', elapsedMs};
  const label = safeActivityText(entry.label, 160);
  const description = safeActivityText(entry.description, 300);
  if (label) {
    step.label = label;
  }
  if (description) {
    step.description = description;
  }
  return step;
}

function safeActivityText(value, max) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim();
  if (!text || text.length > max || /[<>]/.test(text) || /[\u0000-\u001f]/.test(text)) {
    return '';
  }
  return text;
}

function activityProgress(startedAt) {
  return {
    source: 'activity',
    phase: 'planning',
    steps: [],
    startedAt: typeof startedAt === 'number' && Number.isFinite(startedAt) ? startedAt : Date.now(),
    finishedAt: null,
    outcome: 'running',
  };
}

export function applyActivityMilestone(progress, event, startedAt) {
  if (progress && progress.source !== 'activity') {
    return progress;
  }
  if (progress && progress.outcome !== 'running') {
    return progress;
  }
  const step = normalizeActivityMilestone(event);
  if (!step) {
    return progress || null;
  }
  const base = progress && progress.source === 'activity' ? progress : activityProgress(startedAt);
  const index = base.steps.findIndex((item) => item.stepId === step.stepId);
  if (index !== -1) {
    if (!step.label && !step.description) {
      return progress && progress.source === 'activity' ? progress : base;
    }
    const previous = base.steps[index];
    if (previous.label === step.label && previous.description === step.description) {
      return progress && progress.source === 'activity' ? progress : base;
    }
    const steps = base.steps.slice();
    const next = {stepId: step.stepId, status: 'completed', elapsedMs: step.elapsedMs};
    if (step.label) {
      next.label = step.label;
    } else if (previous.label) {
      next.label = previous.label;
    }
    if (step.description) {
      next.description = step.description;
    } else if (previous.description) {
      next.description = previous.description;
    }
    steps[index] = next;
    const phase = base.phase === 'generating' || step.stepId === 'write' ? 'generating' : 'planning';
    return {...base, steps, phase};
  }
  if (base.steps.length >= ACTIVITY_LIMIT) {
    return progress && progress.source === 'activity' ? progress : base;
  }
  const steps = base.steps.concat(step);
  const phase = base.phase === 'generating' || step.stepId === 'write' ? 'generating' : 'planning';
  return {...base, steps, phase};
}

export function markActivityGenerating(progress) {
  if (!progress || progress.source !== 'activity' || progress.outcome !== 'running' || progress.phase === 'generating') {
    return progress;
  }
  return {...progress, phase: 'generating'};
}

export function replaceActivitySnapshot(progress, list, startedAt) {
  if (!Array.isArray(list) || (progress && progress.source !== 'activity')) {
    return progress;
  }
  const steps = [];
  const seen = new Set();
  for (const entry of list) {
    if (steps.length >= ACTIVITY_LIMIT) {
      break;
    }
    const step = normalizeActivityMilestone(entry);
    if (!step || seen.has(step.stepId)) {
      continue;
    }
    seen.add(step.stepId);
    steps.push(step);
  }
  const base = progress && progress.source === 'activity' ? progress : activityProgress(startedAt);
  const phase = base.phase === 'generating' || steps.some((step) => step.stepId === 'write') ? 'generating' : 'planning';
  return {...base, source: 'activity', phase, steps};
}

export function applyProgressEvent(state, event, now) {
  if (state && state.outcome !== 'running') {
    return state;
  }
  if (state && state.source === 'activity') {
    return state;
  }
  const step = normalizeProgressEvent(event);
  if (!step) {
    return state;
  }
  const base = state || createProgressState(now);
  const steps = base.steps.slice();
  const index = steps.findIndex((item) => item.stepId === step.stepId);
  if (index === -1) {
    steps.push(step);
  } else {
    steps[index] = step;
  }
  const outcome = step.status === 'failed' ? 'failed' : 'running';
  return {
    steps,
    startedAt: base.startedAt,
    finishedAt: outcome === 'running' ? null : now,
    outcome,
  };
}

export function finishProgress(state, outcome, now) {
  if (!state || state.outcome !== 'running') {
    return state;
  }
  if (!OUTCOMES.has(outcome) || outcome === 'running') {
    return state;
  }
  return {
    ...state,
    outcome,
    finishedAt: now,
  };
}

function sanitizeActivityProgress(source, incoming) {
  const steps = [];
  const seen = new Set();
  for (const entry of incoming) {
    if (steps.length >= ACTIVITY_LIMIT) {
      break;
    }
    const step = normalizeActivityMilestone(entry);
    if (!step || seen.has(step.stepId)) {
      continue;
    }
    seen.add(step.stepId);
    steps.push({stepId: step.stepId, status: step.status, elapsedMs: step.elapsedMs});
  }
  const outcome = OUTCOMES.has(source.outcome) ? source.outcome : 'running';
  const phase = source.phase === 'generating' || steps.some((step) => step.stepId === 'write') ? 'generating' : 'planning';
  return {
    source: 'activity',
    phase,
    steps,
    startedAt: finiteNumber(source.startedAt),
    finishedAt: source.finishedAt == null ? null : finiteNumber(source.finishedAt),
    outcome,
  };
}

export function sanitizeProgressData(data) {
  const source = data && typeof data === 'object' ? data : {};
  const incoming = Array.isArray(source.steps) ? source.steps : [];
  const activityMode = source.source === 'activity' || incoming.some((step) => step && ACTIVITY_STEP_SET.has(step.stepId));
  if (activityMode) {
    return sanitizeActivityProgress(source, incoming);
  }
  const steps = [];
  const seen = new Set();
  for (let index = incoming.length - 1; index >= 0; index -= 1) {
    const step = normalizeProgressEvent({type: 'progress', ...incoming[index]});
    if (!step || seen.has(step.stepId)) {
      continue;
    }
    seen.add(step.stepId);
    steps.push(step);
  }
  steps.reverse();
  const outcome = OUTCOMES.has(source.outcome) ? source.outcome : 'running';
  return {
    steps,
    startedAt: finiteNumber(source.startedAt),
    finishedAt: source.finishedAt == null ? null : finiteNumber(source.finishedAt),
    outcome,
  };
}

export function interruptProgress(data, now) {
  const progress = sanitizeProgressData(data);
  if (progress.outcome === 'completed' || progress.outcome === 'failed') {
    return progress;
  }
  return {
    ...progress,
    outcome: 'interrupted',
    finishedAt: progress.finishedAt || now,
    steps: progress.steps.map((step) =>
      step.status === 'running' ? {...step, status: 'cancelled'} : step,
    ),
  };
}

export function resolveProgressOutcome(progress, messageStatus) {
  if (progress?.outcome === 'interrupted') {
    return 'interrupted';
  }
  if (progress?.outcome === 'failed') {
    return 'failed';
  }
  if (messageStatus?.type === 'incomplete') {
    if (messageStatus.reason === 'cancelled') {
      return 'cancelled';
    }
    if (messageStatus.reason === 'error') {
      return 'failed';
    }
    return 'interrupted';
  }
  if (messageStatus?.type === 'complete' || progress?.outcome === 'completed') {
    return 'completed';
  }
  return 'running';
}

export function visibleSteps(steps, outcome) {
  const list = Array.isArray(steps) ? steps : [];
  if (outcome === 'running' || outcome === 'completed') {
    return list;
  }
  return list.map((step) =>
    step.status === 'running' ? {...step, status: 'cancelled'} : step,
  );
}

export function progressDefaultOpen(outcome, progress) {
  if (progress && progress.source === 'activity') {
    if (outcome === 'completed') {
      return false;
    }
    if (outcome === 'running' && progress.phase === 'generating') {
      return false;
    }
    return true;
  }
  return outcome !== 'completed';
}

export function nextProgressOpen(pinned, outcome, progress) {
  if (pinned) {
    return null;
  }
  return progressDefaultOpen(outcome, progress);
}

export function formatProcessedDuration(startedAt, finishedAt) {
  const elapsed = finiteNumber(finishedAt) - finiteNumber(startedAt);
  if (!Number.isFinite(elapsed) || elapsed < 0) {
    return null;
  }
  const seconds = Math.round(elapsed / 1000);
  if (seconds <= 0) {
    return 'Processed in less than a second';
  }
  if (seconds === 1) {
    return 'Processed in 1 second';
  }
  return `Processed in ${seconds} seconds`;
}

export function measuredProgressMs(progress) {
  if (!progress || typeof progress.startedAt !== 'number' || typeof progress.finishedAt !== 'number') {
    return null;
  }
  if (!Number.isFinite(progress.startedAt) || !Number.isFinite(progress.finishedAt)) {
    return null;
  }
  const elapsed = progress.finishedAt - progress.startedAt;
  if (elapsed < 0) {
    return null;
  }
  return elapsed;
}

export function formatActivityDuration(progress) {
  const elapsed = measuredProgressMs(progress);
  if (elapsed == null) {
    return null;
  }
  return formatProcessedDuration(0, elapsed);
}

export function progressTitle(outcome, progress) {
  if (progress && progress.source === 'activity') {
    if (outcome === 'completed') {
      const duration = formatActivityDuration(progress);
      return duration ? `Seeed Wiki activity · ${duration}` : 'Seeed Wiki activity';
    }
    if (outcome === 'failed') {
      return 'Could not finish';
    }
    if (outcome === 'cancelled') {
      return 'Stopped';
    }
    if (outcome === 'interrupted') {
      return 'Interrupted';
    }
    if (progress.phase === 'generating') {
      return 'Generating';
    }
    return 'Planning';
  }
  if (outcome === 'completed') {
    return formatProcessedDuration(progress?.startedAt, progress?.finishedAt) || 'Processed';
  }
  if (outcome === 'failed') {
    return 'Could not finish';
  }
  if (outcome === 'cancelled') {
    return 'Stopped';
  }
  if (outcome === 'interrupted') {
    return 'Interrupted';
  }
  return 'Working';
}

function finiteNumber(value) {
  const number = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(number) ? number : Date.now();
}
