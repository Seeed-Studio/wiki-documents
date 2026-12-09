'use strict';

const WINDOW_MS = 60 * 1000;
const MAX_EVENTS = 200000;
const MAX_SAMPLES = 500;

function percentile(values, fraction) {
  if (!values.length) {
    return 0;
  }
  const sorted = [...values].sort((left, right) => left - right);
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * fraction))];
}

/**
 * Counts of gateway events over the last minute and since start, and the duration of chats and queue waits. The
 * gateway logs one `metrics` line a minute from `minute()`; rollout.cjs reads those lines from the journal.
 */
function createGatewayMetrics(now = () => Date.now()) {
  const started = now();
  const totals = Object.create(null);
  let events = [];
  const durations = {chat: [], queue: []};

  const prune = () => {
    const oldest = now() - WINDOW_MS;
    let stale = 0;
    while (stale < events.length && events[stale].at < oldest) {
      stale += 1;
    }
    if (stale) {
      events = events.slice(stale);
    }
    for (const kind of Object.keys(durations)) {
      const list = durations[kind];
      let old = 0;
      while (old < list.length && list[old].at < oldest) {
        old += 1;
      }
      if (old) {
        durations[kind] = list.slice(old);
      }
    }
  };

  const minute = () => {
    prune();
    const counts = Object.create(null);
    for (const event of events) {
      counts[event.name] = (counts[event.name] || 0) + event.n;
    }
    const chat = durations.chat.map((entry) => entry.ms);
    const queue = durations.queue.map((entry) => entry.ms);
    const seconds = (values) => values.slice(-MAX_SAMPLES).map((ms) => Math.round(ms / 100) / 10);
    return {
      counts,
      chats: chat.length,
      chatP50Ms: Math.round(percentile(chat, 0.5)),
      chatP95Ms: Math.round(percentile(chat, 0.95)),
      queued: queue.length,
      queueP95Ms: Math.round(percentile(queue, 0.95)),
      // Each chat and queue wait of the minute, so rollout.cjs can compute exact percentiles over a day.
      chatSeconds: seconds(chat),
      queueSeconds: seconds(queue),
    };
  };

  return {
    count(name, n = 1) {
      totals[name] = (totals[name] || 0) + n;
      events.push({at: now(), name, n});
      if (events.length > MAX_EVENTS) {
        prune();
        if (events.length > MAX_EVENTS) {
          events = events.slice(events.length - MAX_EVENTS);
        }
      }
    },
    time(kind, ms) {
      if (durations[kind] && Number.isFinite(ms) && ms >= 0) {
        durations[kind].push({at: now(), ms});
      }
    },
    minute,
    view(extra) {
      return {
        uptimeSeconds: Math.round((now() - started) / 1000),
        lastMinute: minute(),
        totals: {...totals},
        ...(extra || {}),
      };
    },
  };
}

module.exports = {createGatewayMetrics, percentile};
