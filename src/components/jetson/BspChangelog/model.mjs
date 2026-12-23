export const PAGE_SIZE = 10;

export const TIME_PERIODS = [
  {id: 'month', label: 'Last 30 days'},
  {id: 'quarter', label: 'Last 3 months'},
  {id: 'halfYear', label: 'Last 6 months'},
  {id: 'year', label: 'Last year'},
  {id: 'all', label: 'All time'},
];

// Use UTC calendar dates throughout; clamp month ends instead of overflowing
// February 29 or the 31st into the following month.
export function getDateRange(period, today) {
  if (period === 'all') return {start: null, end: today};

  const end = new Date(`${today}T00:00:00Z`);
  const start = new Date(end);
  if (period === 'month') {
    start.setUTCDate(start.getUTCDate() - 29);
  } else {
    const months = {quarter: 3, halfYear: 6, year: 12}[period] ?? 12;
    start.setUTCDate(1);
    start.setUTCMonth(start.getUTCMonth() - months);
    const lastDay = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
    start.setUTCDate(Math.min(end.getUTCDate(), lastDay));
  }
  return {start: start.toISOString().slice(0, 10), end: today};
}

export function getChangelogPage(entries, period = 'year', page = 1, today = new Date().toISOString().slice(0, 10)) {
  const range = getDateRange(period, today);
  const filtered = entries
    .filter(({date}) => (!range.start || date >= range.start) && date <= range.end)
    .sort((a, b) => b.date.localeCompare(a.date));
  const total = filtered.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const offset = (currentPage - 1) * PAGE_SIZE;
  return {
    range,
    total,
    pageCount,
    currentPage,
    first: total ? offset + 1 : 0,
    last: Math.min(offset + PAGE_SIZE, total),
    entries: filtered.slice(offset, offset + PAGE_SIZE),
  };
}
