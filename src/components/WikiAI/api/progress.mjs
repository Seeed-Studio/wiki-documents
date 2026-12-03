export const PROGRESS_STEP_LABELS = {
  understanding_request: 'Understanding your question',
  recalling_context: 'Reviewing previous context',
  search_documentation: 'Searching Wiki documentation',
  review_evidence: 'Reviewing relevant information',
  drafting_answer: 'Preparing the answer',
  checking_answer: 'Checking the answer',
};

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

export function applyProgressEvent(state, event, now) {
  if (state && state.outcome !== 'running') {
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

export function sanitizeProgressData(data) {
  const source = data && typeof data === 'object' ? data : {};
  const steps = [];
  const seen = new Set();
  const incoming = Array.isArray(source.steps) ? source.steps : [];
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

export function progressDefaultOpen(outcome) {
  return outcome !== 'completed';
}

export function nextProgressOpen(pinned, outcome) {
  if (pinned) {
    return null;
  }
  return progressDefaultOpen(outcome);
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

export function progressTitle(outcome, progress) {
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
