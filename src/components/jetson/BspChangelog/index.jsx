import React, {useEffect, useState} from 'react';
import data from '@site/src/data/jetson/bspChangelog.json';
import {getChangelogPage, TIME_PERIODS} from './model.mjs';
import styles from './styles.module.css';

const IMPORTANCE = {
  high: {icon: '🔴', label: 'High', className: styles.high},
  medium: {icon: '🟠', label: 'Medium', className: styles.medium},
  low: {icon: '🟢', label: 'Low', className: styles.low},
};

const CHANGE_TYPES = {
  fix: {icon: '🐛', label: 'Bug fix', className: styles.fix},
  feature: {icon: '✨', label: 'Feature', className: styles.feature},
  compatibility: {icon: '🔧', label: 'Compatibility', className: styles.compatibility},
  other: {icon: '📝', label: 'Other', className: styles.other},
};

function ChangeEntry({entry}) {
  const importance = IMPORTANCE[entry.importance];
  const type = CHANGE_TYPES[entry.type];
  return (
    <li className={styles.entry}>
      <article aria-labelledby={`bsp-${entry.id}`}>
        <div className={styles.entryHeader}>
          <time dateTime={entry.date}>{entry.date}</time>
          <div className={styles.importance}>
            <span className={styles.importanceLabel}>Importance:</span>
            <span className={`${styles.tag} ${importance.className}`}>
              <span aria-hidden="true">{importance.icon}</span> {importance.label}
            </span>
          </div>
        </div>
        <div className={styles.metadata} aria-label="Change type and L4T versions">
          <span className={`${styles.tag} ${type.className}`}>
            <span aria-hidden="true">{type.icon}</span><span>{type.label}</span>
          </span>
          {entry.versions.map((version) => (
            <span className={`${styles.tag} ${styles.version}`} key={version}>L4T {version}</span>
          ))}
        </div>
        <h3 id={`bsp-${entry.id}`} className={styles.title}>{entry.title}</h3>
        <p className={styles.boards}><strong>Boards:</strong> {entry.boards.length ? entry.boards.join(', ') : 'Not specified in the source record'}</p>
        <p className={styles.summary}>{entry.summary}</p>
        {entry.note && <p className={styles.note}><strong>Update:</strong> {entry.note}</p>}
        <details className={styles.details}>
          <summary>Code changes &amp; commits ({entry.commits.length})</summary>
          {entry.modules.length > 0 && <p><strong>Modules:</strong> {entry.modules.map((module, index) => (
            <React.Fragment key={module}>{index > 0 && ', '}<code>{module}</code></React.Fragment>
          ))}</p>}
          {entry.changes.length > 0 && <ul>{entry.changes.map((change) => <li key={change}>{change}</li>)}</ul>}
          <p><strong>Validation:</strong> {entry.validation}</p>
          <ul className={styles.commits}>
            {entry.commits.map(({repository, sha}) => (
              <li key={`${repository}-${sha}`}>
                <code>{repository}</code>{' '}
                <a href={`${data.commitBaseUrl}/${repository}/-/commit/${sha}`} aria-label={`${repository} commit ${sha}`}>
                  <code>{sha.slice(0, 12)}</code>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </article>
    </li>
  );
}

export default function BspChangelog() {
  const [period, setPeriod] = useState('year');
  const [page, setPage] = useState(1);
  // Keep server rendering and the first hydration render identical. Once
  // mounted, rolling periods follow the reader's current UTC date.
  const [today, setToday] = useState(data.snapshotDate);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  const result = getChangelogPage(data.entries, period, page, today);
  const selectPeriod = (nextPeriod) => {
    setPeriod(nextPeriod);
    setPage(1);
  };

  return (
    <section className={styles.changelog} aria-label="BSP source changes">
      <div className={styles.toolbar}>
        <p className={styles.filterLabel}>Time period</p>
        <div className={styles.periods} role="group" aria-label="Filter changes by time">
          {TIME_PERIODS.map(({id, label}) => (
            <button type="button" key={id} aria-pressed={period === id} onClick={() => selectPeriod(id)}>{label}</button>
          ))}
        </div>
        <p className={styles.range}>
          {result.range.start ? `${result.range.start} – ${result.range.end}` : `All recorded changes through ${result.range.end}`} (UTC)
        </p>
      </div>
      <div className={styles.results} role="status" aria-live="polite" aria-atomic="true">
        <span>Showing <strong>{result.first}–{result.last}</strong> of <strong>{result.total}</strong> changes · Newest first</span>
        {result.total > 0 && <span>Page {result.currentPage} of {result.pageCount}</span>}
      </div>
      <noscript><p>Enable JavaScript to filter by time and browse pages. The list below shows the latest entries as of {data.snapshotDate}.</p></noscript>
      {result.total > 0 ? (
        <>
          <ol className={styles.entries} start={result.first}>
            {result.entries.map((entry) => <ChangeEntry key={entry.id} entry={entry} />)}
          </ol>
          <nav className={styles.pagination} aria-label="Changelog pages">
            <button type="button" disabled={result.currentPage === 1} onClick={() => setPage(result.currentPage - 1)}>Previous</button>
            {Array.from({length: result.pageCount}, (_, index) => index + 1).map((number) => (
              <button type="button" key={number} aria-label={`Go to page ${number}`} aria-current={number === result.currentPage ? 'page' : undefined} onClick={() => setPage(number)}>{number}</button>
            ))}
            <button type="button" disabled={result.currentPage === result.pageCount} onClick={() => setPage(result.currentPage + 1)}>Next</button>
          </nav>
        </>
      ) : (
        <div className={styles.empty}>
          <p>No changes were recorded in this period.</p>
          <button type="button" onClick={() => selectPeriod('all')}>View all changes</button>
        </div>
      )}
      <p className={styles.snapshot}>Source snapshot: <time dateTime={data.snapshotDate}>{data.snapshotDate}</time> · {data.entries.length} recorded changes</p>
    </section>
  );
}
