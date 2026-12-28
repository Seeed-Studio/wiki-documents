'use strict';

const http = require('http');

const POLL_MS = 2000;
const POLL_TIMEOUT_MS = 1500;
const ADJUST_MS = 10000;
const UPDATE_MS = 3000;
const EJECT_MS = 30000;
const FAILURES_TO_EJECT = 3;
// Event-loop delay above LAG_LIMIT_MS lowers the limit; a worker above STUCK_LAG_MS is skipped while others are healthy.
const LAG_LIMIT_MS = 500;
const STUCK_LAG_MS = 2000;
const FRESH_MS = 5000;
const AGING_MS = 20000;
const BASELINE_WINDOWS = 360;
const MIN_CALLS = 5;

/** GET a worker route with the API key; resolves {status, body} or rejects on a network error or timeout. */
function getJson(url, apiKey) {
  return new Promise((resolve, reject) => {
    const request = http.get(url, {headers: {Authorization: `Bearer ${apiKey}`, Accept: 'application/json'}}, (response) => {
      const chunks = [];
      let size = 0;
      response.on('data', (chunk) => {
        size += chunk.length;
        if (size <= 65536) {
          chunks.push(chunk);
        }
      });
      response.on('end', () => {
        let body = null;
        try {
          body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        } catch {
          body = null;
        }
        resolve({status: response.statusCode || 0, body});
      });
      response.on('error', reject);
    });
    request.setTimeout(POLL_TIMEOUT_MS, () => request.destroy(Object.assign(new Error('timeout'), {code: 'timeout'})));
    request.on('error', reject);
  });
}

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

/**
 * Chooses a bot worker for each chat and keeps the chats it cannot start yet in a waiting room.
 *
 * The global limit starts at `globalChatConcurrency` and moves between `chatConcurrencyMin` and the smaller of
 * `chatConcurrencyMax` and the healthy workers' capacity: +2 every ten seconds while chats wait and the workers
 * report healthy model and event-loop latency, x0.8 when they report stress. Workers that do not serve
 * /api/v1/load count as `workerChatConcurrency` slots and report no stress.
 */
function createScheduler({urls, apiKey, getLimits, tiersEnabled = () => true, logEvent = () => {}, load = getJson, now = () => Date.now()}) {
  const workers = urls.map((url) => ({
    url,
    known: false,
    healthy: true,
    draining: false,
    reportsLoad: false,
    failures: 0,
    ejectedUntil: 0,
    max: null,
    reportedActive: 0,
    seenAt: 0,
    inflight: 0,
    loopP99: 0,
    llm: null,
    omega: null,
  }));
  const queue = [];
  const baselines = [];
  let active = 0;
  let limit = null;
  let turnSeconds = 30;
  let signals = {llmCalls: 0, llmErrorRate: 0, llmFirstByteP90: 0, llmRateLimited: 0, loopP99: 0, omegaP90: 0};
  let baseline = 0;
  let rotation = 0;
  const timers = [];

  const limits = () => getLimits() || {};
  const capacityOf = (worker) => (worker.max || limits().workerChatConcurrency || 8);
  const usable = (worker, at = now()) => worker.healthy && !worker.draining && at >= worker.ejectedUntil;
  const usableWorkers = () => workers.filter((worker) => usable(worker));
  const capacity = () => usableWorkers().reduce((total, worker) => total + capacityOf(worker), 0);
  const fresh = (worker) => now() - worker.seenAt < FRESH_MS;
  const free = (worker) => capacityOf(worker) - Math.max(worker.inflight, fresh(worker) ? worker.reportedActive : 0);

  const ceiling = () => {
    const configured = limits();
    const low = configured.chatConcurrencyMin || 1;
    const high = Math.min(configured.chatConcurrencyMax || configured.globalChatConcurrency || 8, capacity() || low);
    return {low: Math.min(low, Math.max(1, high)), high: Math.max(1, high)};
  };

  const currentLimit = () => {
    const {low, high} = ceiling();
    if (limit === null) {
      limit = clamp(limits().globalChatConcurrency || low, low, high);
    }
    limit = clamp(limit, low, high);
    return limit;
  };

  const estimateWait = (position) => Math.ceil((position * turnSeconds) / Math.max(1, currentLimit()));

  /** The worker with the most free slots, preferring one whose event loop keeps up. */
  const pick = () => {
    let best = null;
    for (const worker of usableWorkers()) {
      const room = free(worker);
      if (room <= 0) {
        continue;
      }
      const lagging = worker.loopP99 > LAG_LIMIT_MS;
      if (!best || (best.lagging && !lagging) || (best.lagging === lagging &&
          (room > best.room || (room === best.room && worker.loopP99 < best.worker.loopP99)))) {
        best = {worker, room, lagging};
      }
    }
    return best ? best.worker : null;
  };

  const tierNow = () => {
    if (!tiersEnabled()) {
      return 0;
    }
    const configured = limits();
    const wait = queue.length ? estimateWait(queue.length + 1) : 0;
    const counted = signals.llmCalls >= MIN_CALLS;
    if ((queue.length && wait > (configured.tier2WaitSeconds || 45)) || (counted && signals.llmErrorRate > 0.02)) {
      return 2;
    }
    if ((queue.length && wait > (configured.tier1WaitSeconds || 15)) || (counted && baseline && signals.llmFirstByteP90 > 1.5 * baseline)) {
      return 1;
    }
    return 0;
  };

  const grant = (worker, queuedMs) => {
    worker.inflight += 1;
    active += 1;
    const started = now();
    let released = false;
    return {
      ok: true,
      worker: worker.url,
      tier: tierNow(),
      queuedMs,
      release(outcome = {}) {
        if (released) {
          return;
        }
        released = true;
        worker.inflight = Math.max(0, worker.inflight - 1);
        active = Math.max(0, active - 1);
        if (outcome.completed) {
          turnSeconds = 0.8 * turnSeconds + 0.2 * Math.max(1, (now() - started) / 1000);
        }
        if (outcome.workerFailed) {
          worker.failures += 1;
          if (worker.failures >= FAILURES_TO_EJECT) {
            eject(worker, 'chat_failures');
          }
        }
        dispatch();
      },
    };
  };

  const removeQueued = (entry) => {
    const index = queue.indexOf(entry);
    if (index !== -1) {
      queue.splice(index, 1);
    }
    clearTimeout(entry.timer);
  };

  const dispatch = () => {
    while (queue.length && active < currentLimit()) {
      const worker = pick();
      if (!worker) {
        return;
      }
      const at = now();
      let index = queue.findIndex((entry) => entry.followUp || at - entry.enqueuedAt >= AGING_MS);
      if (index === -1) {
        index = 0;
      }
      const entry = queue[index];
      removeQueued(entry);
      entry.resolve(grant(worker, at - entry.enqueuedAt));
    }
  };

  const eject = (worker, reason) => {
    worker.ejectedUntil = now() + EJECT_MS;
    logEvent({event: 'worker_ejected', worker: worker.url, reason});
  };

  const poll = async (worker) => {
    let response;
    try {
      response = await load(`${worker.url}/api/v1/load`, apiKey);
      if (response.status === 404) {
        const health = await load(`${worker.url}/healthz`, apiKey);
        worker.known = true;
        worker.reportsLoad = false;
        worker.healthy = health.status === 200;
        worker.draining = health.status === 503;
        worker.max = null;
        worker.failures = worker.healthy ? 0 : worker.failures;
        return;
      }
    } catch {
      worker.failures += 1;
      worker.healthy = worker.failures < FAILURES_TO_EJECT && worker.healthy;
      if (worker.failures === FAILURES_TO_EJECT) {
        eject(worker, 'unreachable');
      }
      return;
    }
    const body = response.body || {};
    worker.known = true;
    if (response.status !== 200) {
      worker.healthy = false;
      worker.draining = response.status === 503;
      return;
    }
    worker.reportsLoad = true;
    worker.failures = 0;
    worker.healthy = true;
    worker.draining = body.draining === true;
    worker.max = Number.isInteger(body.max) && body.max > 0 ? body.max : null;
    worker.reportedActive = Number.isInteger(body.active) ? body.active : 0;
    worker.seenAt = now();
    worker.loopP99 = body.loop && Number.isFinite(body.loop.p99Ms) ? body.loop.p99Ms : 0;
    worker.llm = body.llm && typeof body.llm === 'object' ? body.llm : null;
    worker.omega = body.omega && typeof body.omega === 'object' ? body.omega : null;
    const others = workers.some((other) => other !== worker && usable(other) && other.loopP99 <= LAG_LIMIT_MS);
    if (worker.loopP99 > STUCK_LAG_MS && others && now() >= worker.ejectedUntil) {
      eject(worker, 'event_loop_lag');
    }
  };

  const pollAll = async () => {
    await Promise.all(workers.map((worker) => poll(worker)));
    dispatch();
  };

  const aggregate = () => {
    const reporting = workers.filter((worker) => worker.reportsLoad && fresh(worker));
    let calls = 0;
    let errors = 0;
    let rateLimited = 0;
    let firstByte = 0;
    let loop = 0;
    let omega = 0;
    for (const worker of reporting) {
      const llm = worker.llm || {};
      calls += llm.calls || 0;
      errors += llm.errors || 0;
      rateLimited += llm.rateLimited || 0;
      firstByte = Math.max(firstByte, llm.firstByteP90Ms || 0);
      loop = Math.max(loop, worker.loopP99 || 0);
      omega = Math.max(omega, (worker.omega && worker.omega.p90Ms) || 0);
    }
    return {llmCalls: calls, llmErrorRate: calls ? errors / calls : 0, llmFirstByteP90: firstByte, llmRateLimited: rateLimited, loopP99: loop, omegaP90: omega};
  };

  const adjust = () => {
    signals = aggregate();
    if (signals.llmCalls >= MIN_CALLS && signals.llmFirstByteP90 > 0) {
      baselines.push(signals.llmFirstByteP90);
      if (baselines.length > BASELINE_WINDOWS) {
        baselines.shift();
      }
    }
    baseline = baselines.length ? Math.min(...baselines) : 0;
    const counted = signals.llmCalls >= MIN_CALLS;
    const stressed = (counted && signals.llmErrorRate > 0.02) ||
      (counted && baseline > 0 && signals.llmFirstByteP90 > 2 * baseline) ||
      signals.loopP99 > LAG_LIMIT_MS;
    const before = currentLimit();
    const {low, high} = ceiling();
    let next = before;
    if (stressed) {
      next = Math.floor(before * 0.8);
    } else if (queue.length > 0 || active >= before) {
      next = before + 2;
    }
    limit = clamp(next, low, high);
    if (limit !== before) {
      logEvent({event: 'limit', from: before, to: limit, stressed, queue: queue.length, active, ...signals});
    }
    dispatch();
  };

  const update = () => {
    queue.forEach((entry, index) => {
      if (typeof entry.onUpdate === 'function') {
        entry.onUpdate(index + 1, estimateWait(index + 1));
      }
    });
  };

  return {
    start() {
      void pollAll();
      for (const [run, every] of [[pollAll, POLL_MS], [adjust, ADJUST_MS], [update, UPDATE_MS]]) {
        const timer = setInterval(() => void run(), every);
        if (typeof timer.unref === 'function') {
          timer.unref();
        }
        timers.push(timer);
      }
    },
    stop() {
      while (timers.length) {
        clearInterval(timers.pop());
      }
      for (const entry of queue.splice(0)) {
        clearTimeout(entry.timer);
        entry.resolve({ok: false, reason: 'closed', retryAfter: 5});
      }
    },
    pollAll,
    adjust,
    /**
     * Starts a chat now or queues it. `onQueued(position, waitSeconds)` runs once when the chat waits and
     * `onUpdate` every three seconds after. The ticket's promise resolves with a grant or a refusal.
     */
    acquire({followUp = false, onQueued, onUpdate} = {}) {
      if (!usableWorkers().length) {
        return {promise: Promise.resolve({ok: false, reason: 'no_workers', retryAfter: 30}), cancel() {}};
      }
      if (!queue.length && active < currentLimit()) {
        const worker = pick();
        if (worker) {
          return {promise: Promise.resolve(grant(worker, 0)), cancel() {}};
        }
      }
      const configured = limits();
      const maxWait = configured.queueMaxWaitSeconds || 90;
      if (!configured.queueMax || queue.length >= configured.queueMax) {
        return {promise: Promise.resolve({ok: false, reason: 'queue_full', retryAfter: Math.max(30, estimateWait(queue.length + 1))}), cancel() {}};
      }
      const wait = estimateWait(queue.length + 1);
      if (wait > maxWait) {
        return {promise: Promise.resolve({ok: false, reason: 'too_long', retryAfter: wait}), cancel() {}};
      }
      let entry;
      const promise = new Promise((resolve) => {
        entry = {followUp, enqueuedAt: now(), resolve, onUpdate, timer: null};
        entry.timer = setTimeout(() => {
          removeQueued(entry);
          resolve({ok: false, reason: 'too_long', retryAfter: Math.max(30, estimateWait(queue.length + 1))});
        }, maxWait * 1000);
        queue.push(entry);
      });
      if (typeof onQueued === 'function') {
        onQueued(queue.length, wait);
      }
      return {
        promise,
        cancel() {
          if (entry && queue.includes(entry)) {
            removeQueued(entry);
            entry.resolve({ok: false, reason: 'left', retryAfter: 0});
          }
        },
      };
    },
    /** What availability and /healthz report: open, or busy when a new chat would not get a slot in time. */
    state() {
      if (!usableWorkers().length) {
        return {state: 'busy', reason: 'no_workers', waitSeconds: 0, retryAfterSeconds: 30, pressure: 'shedding'};
      }
      const configured = limits();
      const waiting = queue.length > 0 || active >= currentLimit();
      const wait = waiting ? estimateWait(queue.length + 1) : 0;
      const full = configured.queueMax ? queue.length >= configured.queueMax || wait > (configured.queueMaxWaitSeconds || 90) : waiting;
      if (full) {
        return {state: 'busy', reason: 'queue_full', waitSeconds: wait, retryAfterSeconds: Math.max(30, wait), pressure: 'shedding'};
      }
      return {state: 'open', waitSeconds: wait, retryAfterSeconds: 0, pressure: waiting ? 'holding' : 'clear'};
    },
    /** A healthy worker for sessions, ratings and tickets, taken in turn. */
    anyWorker() {
      const candidates = usableWorkers();
      const list = candidates.length ? candidates : workers;
      rotation = (rotation + 1) % list.length;
      return list[rotation].url;
    },
    snapshot() {
      return {
        limit: currentLimit(),
        active,
        queued: queue.length,
        capacity: capacity(),
        tier: tierNow(),
        turnSeconds: Math.round(turnSeconds * 10) / 10,
        baselineFirstByteMs: baseline,
        signals,
        workers: workers.map((worker) => ({
          url: worker.url,
          usable: usable(worker),
          known: worker.known,
          reportsLoad: worker.reportsLoad,
          draining: worker.draining,
          inflight: worker.inflight,
          reportedActive: worker.reportedActive,
          max: capacityOf(worker),
          loopP99Ms: worker.loopP99,
          llmFirstByteP90Ms: worker.llm ? worker.llm.firstByteP90Ms || 0 : 0,
        })),
      };
    },
  };
}

module.exports = {createScheduler, getJson};
