export function createWaitClock() {
  const started = new Map();
  return {
    begin(id, now) {
      if (!id || !Number.isFinite(now)) {
        return null;
      }
      if (!started.has(id)) {
        started.set(id, now);
      }
      return started.get(id);
    },
    seconds(id, now) {
      const start = started.get(id);
      if (start == null || !Number.isFinite(now)) {
        return 0;
      }
      return Math.max(0, Math.floor((now - start) / 1000));
    },
    clear(id) {
      started.delete(id);
    },
    clearAll() {
      started.clear();
    },
  };
}
