import React, {useEffect, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import data from '@site/src/data/jetson/bspChangelog.json';
import {getChangelogPage, TIME_PERIODS} from './model.mjs';
import styles from './styles.module.css';

const UI_TEXT = {
  en: {
    sectionLabel: 'BSP source changes',
    timePeriod: 'Time period',
    filterByTime: 'Filter changes by time',
    periods: {
      month: 'Last 30 days',
      quarter: 'Last 3 months',
      halfYear: 'Last 6 months',
      year: 'Last year',
      all: 'All time',
    },
    range(start, end) {
      return start ? `${start} – ${end} (UTC)` : `All recorded changes through ${end} (UTC)`;
    },
    showing(first, last, total) {
      return (
        <>
          Showing <strong>{first}–{last}</strong> of <strong>{total}</strong> changes · Newest first
        </>
      );
    },
    pageStatus: (current, count) => `Page ${current} of ${count}`,
    noscript: (date) => `Enable JavaScript to filter by time and browse pages. The list below shows the latest entries as of ${date}.`,
    paginationLabel: 'Changelog pages',
    previous: 'Previous',
    next: 'Next',
    goToPage: (number) => `Go to page ${number}`,
    empty: 'No changes were recorded in this period.',
    viewAll: 'View all changes',
    snapshot(date, count) {
      return (
        <>
          Source snapshot: <time dateTime={date}>{date}</time> · {count} recorded changes
        </>
      );
    },
    importance: 'Importance:',
    importanceLevels: {high: 'High', medium: 'Medium', low: 'Low'},
    changeTypeAndVersions: 'Change type and L4T versions',
    typeLabels: {fix: 'Bug fix', feature: 'Feature', compatibility: 'Compatibility', other: 'Other'},
    boards: 'Boards:',
    boardsUnspecified: 'Not specified in the source record',
    update: 'Update:',
    codeChanges: (count) => `Code changes & commits (${count})`,
    modules: 'Modules:',
    validation: 'Validation:',
    commitLink: (repository, sha) => `${repository} commit ${sha}`,
  },
  cn: {
    sectionLabel: 'BSP 源码变更',
    timePeriod: '时间范围',
    filterByTime: '按时间筛选变更',
    periods: {
      month: '最近 30 天',
      quarter: '最近 3 个月',
      halfYear: '最近 6 个月',
      year: '最近一年',
      all: '全部时间',
    },
    range(start, end) {
      return start ? `${start} – ${end}（UTC）` : `截至 ${end}（UTC）的全部已记录变更`;
    },
    showing(first, last, total) {
      return (
        <>
          正在显示第 <strong>{first}–{last}</strong> 条，共 <strong>{total}</strong> 条变更 · 最新在前
        </>
      );
    },
    pageStatus: (current, count) => `第 ${current} 页，共 ${count} 页`,
    noscript: (date) => `请启用 JavaScript，以便按时间筛选并浏览分页。下方列表显示截至 ${date} 的最新记录。`,
    paginationLabel: '更新日志分页',
    previous: '上一页',
    next: '下一页',
    goToPage: (number) => `转到第 ${number} 页`,
    empty: '此时间范围内没有记录到变更。',
    viewAll: '查看全部变更',
    snapshot(date, count) {
      return (
        <>
          来源快照：<time dateTime={date}>{date}</time> · {count} 条已记录变更
        </>
      );
    },
    importance: '重要程度：',
    importanceLevels: {high: '高', medium: '中', low: '低'},
    changeTypeAndVersions: '变更类型与 L4T 版本',
    typeLabels: {fix: '缺陷修复', feature: '功能', compatibility: '兼容性', other: '其他'},
    boards: '板卡：',
    boardsUnspecified: '源记录中未注明',
    update: '更新：',
    codeChanges: (count) => `代码变更与提交（${count}）`,
    modules: '模块：',
    validation: '验证：',
    commitLink: (repository, sha) => `${repository} 提交 ${sha}`,
  },
  ja: {
    sectionLabel: 'BSP ソースの変更',
    timePeriod: '期間',
    filterByTime: '変更を期間で絞り込む',
    periods: {
      month: '過去 30 日',
      quarter: '過去 3 か月',
      halfYear: '過去 6 か月',
      year: '過去 1 年',
      all: '全期間',
    },
    range(start, end) {
      return start ? `${start} – ${end}（UTC）` : `${end}（UTC）までの記録済み変更すべて`;
    },
    showing(first, last, total) {
      return (
        <>
          全 <strong>{total}</strong> 件中 <strong>{first}–{last}</strong> 件を表示 · 新しい順
        </>
      );
    },
    pageStatus: (current, count) => `${count} ページ中 ${current} ページ`,
    noscript: (date) => `期間で絞り込み、ページを移動するには JavaScript を有効にしてください。以下の一覧は ${date} 時点の最新の記録です。`,
    paginationLabel: '変更履歴のページ',
    previous: '前へ',
    next: '次へ',
    goToPage: (number) => `${number} ページへ移動`,
    empty: 'この期間に記録された変更はありません。',
    viewAll: 'すべての変更を表示',
    snapshot(date, count) {
      return (
        <>
          ソーススナップショット：<time dateTime={date}>{date}</time> · 記録済みの変更 {count} 件
        </>
      );
    },
    importance: '重要度：',
    importanceLevels: {high: '高', medium: '中', low: '低'},
    changeTypeAndVersions: '変更種別と L4T バージョン',
    typeLabels: {fix: '不具合修正', feature: '機能', compatibility: '互換性', other: 'その他'},
    boards: 'ボード：',
    boardsUnspecified: 'ソース記録には記載されていません',
    update: '更新：',
    codeChanges: (count) => `コード変更とコミット（${count}）`,
    modules: 'モジュール：',
    validation: '検証：',
    commitLink: (repository, sha) => `${repository} のコミット ${sha}`,
  },
  es: {
    sectionLabel: 'Cambios del código fuente de BSP',
    timePeriod: 'Período',
    filterByTime: 'Filtrar los cambios por tiempo',
    periods: {
      month: 'Últimos 30 días',
      quarter: 'Últimos 3 meses',
      halfYear: 'Últimos 6 meses',
      year: 'Último año',
      all: 'Todo el historial',
    },
    range(start, end) {
      return start ? `${start} – ${end} (UTC)` : `Todos los cambios registrados hasta ${end} (UTC)`;
    },
    showing(first, last, total) {
      return (
        <>
          Mostrando <strong>{first}–{last}</strong> de <strong>{total}</strong> cambios · Más recientes primero
        </>
      );
    },
    pageStatus: (current, count) => `Página ${current} de ${count}`,
    noscript: (date) => `Active JavaScript para filtrar por tiempo y recorrer las páginas. La lista siguiente muestra las entradas más recientes hasta el ${date}.`,
    paginationLabel: 'Páginas del registro de cambios',
    previous: 'Anterior',
    next: 'Siguiente',
    goToPage: (number) => `Ir a la página ${number}`,
    empty: 'No se registraron cambios en este período.',
    viewAll: 'Ver todos los cambios',
    snapshot(date, count) {
      return (
        <>
          Instantánea de origen: <time dateTime={date}>{date}</time> · {count} cambios registrados
        </>
      );
    },
    importance: 'Importancia:',
    importanceLevels: {high: 'Alta', medium: 'Media', low: 'Baja'},
    changeTypeAndVersions: 'Tipo de cambio y versiones de L4T',
    typeLabels: {fix: 'Corrección de error', feature: 'Función', compatibility: 'Compatibilidad', other: 'Otro'},
    boards: 'Placas:',
    boardsUnspecified: 'No especificado en el registro de origen',
    update: 'Actualización:',
    codeChanges: (count) => `Cambios de código y commits (${count})`,
    modules: 'Módulos:',
    validation: 'Validación:',
    commitLink: (repository, sha) => `Commit ${sha} de ${repository}`,
  },
  'pt-br': {
    sectionLabel: 'Alterações do código-fonte do BSP',
    timePeriod: 'Período',
    filterByTime: 'Filtrar alterações por período',
    periods: {
      month: 'Últimos 30 dias',
      quarter: 'Últimos 3 meses',
      halfYear: 'Últimos 6 meses',
      year: 'Último ano',
      all: 'Todo o período',
    },
    range(start, end) {
      return start ? `${start} – ${end} (UTC)` : `Todas as alterações registradas até ${end} (UTC)`;
    },
    showing(first, last, total) {
      return (
        <>
          Exibindo <strong>{first}–{last}</strong> de <strong>{total}</strong> alterações · Mais recentes primeiro
        </>
      );
    },
    pageStatus: (current, count) => `Página ${current} de ${count}`,
    noscript: (date) => `Ative o JavaScript para filtrar por período e navegar pelas páginas. A lista abaixo mostra as entradas mais recentes até ${date}.`,
    paginationLabel: 'Páginas do registro de alterações',
    previous: 'Anterior',
    next: 'Próxima',
    goToPage: (number) => `Ir para a página ${number}`,
    empty: 'Nenhuma alteração foi registrada neste período.',
    viewAll: 'Ver todas as alterações',
    snapshot(date, count) {
      return (
        <>
          Instantâneo da fonte: <time dateTime={date}>{date}</time> · {count} alterações registradas
        </>
      );
    },
    importance: 'Importância:',
    importanceLevels: {high: 'Alta', medium: 'Média', low: 'Baixa'},
    changeTypeAndVersions: 'Tipo de alteração e versões do L4T',
    typeLabels: {fix: 'Correção de bug', feature: 'Funcionalidade', compatibility: 'Compatibilidade', other: 'Outro'},
    boards: 'Placas:',
    boardsUnspecified: 'Não especificado no registro de origem',
    update: 'Atualização:',
    codeChanges: (count) => `Alterações de código e commits (${count})`,
    modules: 'Módulos:',
    validation: 'Validação:',
    commitLink: (repository, sha) => `Commit ${sha} de ${repository}`,
  },
};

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

const TEXT_FIELDS = ['title', 'summary', 'validation'];

function hasText(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function localizeEntry(entry, locale) {
  if (!locale || locale === 'en') return entry;
  const translation = entry.translations?.[locale];
  if (!translation || typeof translation !== 'object') return entry;
  const localized = {...entry};
  for (const field of TEXT_FIELDS) {
    if (hasText(translation[field])) localized[field] = translation[field];
  }
  if (hasText(entry.note) && hasText(translation.note)) localized.note = translation.note;
  if (Array.isArray(translation.changes)) localized.changes = translation.changes;
  return localized;
}

function ChangeEntry({entry, text}) {
  const importance = IMPORTANCE[entry.importance];
  const type = CHANGE_TYPES[entry.type];
  return (
    <li className={styles.entry}>
      <article aria-labelledby={`bsp-${entry.id}`}>
        <div className={styles.entryHeader}>
          <time dateTime={entry.date}>{entry.date}</time>
          <div className={styles.importance}>
            <span className={styles.importanceLabel}>{text.importance}</span>
            <span className={`${styles.tag} ${importance.className}`}>
              <span aria-hidden="true">{importance.icon}</span> {text.importanceLevels[entry.importance] || importance.label}
            </span>
          </div>
        </div>
        <div className={styles.metadata} aria-label={text.changeTypeAndVersions}>
          <span className={`${styles.tag} ${type.className}`}>
            <span aria-hidden="true">{type.icon}</span><span>{text.typeLabels[entry.type] || type.label}</span>
          </span>
          {entry.versions.map((version) => (
            <span className={`${styles.tag} ${styles.version}`} key={version}>L4T {version}</span>
          ))}
        </div>
        <h3 id={`bsp-${entry.id}`} className={styles.title}>{entry.title}</h3>
        <p className={styles.boards}><strong>{text.boards}</strong> {entry.boards.length ? entry.boards.join(', ') : text.boardsUnspecified}</p>
        <p className={styles.summary}>{entry.summary}</p>
        {entry.note && <p className={styles.note}><strong>{text.update}</strong> {entry.note}</p>}
        <details className={styles.details}>
          <summary>{text.codeChanges(entry.commits.length)}</summary>
          {entry.modules.length > 0 && <p><strong>{text.modules}</strong> {entry.modules.map((module, index) => (
            <React.Fragment key={module}>{index > 0 && ', '}<code>{module}</code></React.Fragment>
          ))}</p>}
          {entry.changes.length > 0 && <ul>{entry.changes.map((change) => <li key={change}>{change}</li>)}</ul>}
          <p><strong>{text.validation}</strong> {entry.validation}</p>
          <ul className={styles.commits}>
            {entry.commits.map(({repository, sha}) => (
              <li key={`${repository}-${sha}`}>
                <code>{repository}</code>{' '}
                <a href={`${data.commitBaseUrl}/${repository}/-/commit/${sha}`} aria-label={text.commitLink(repository, sha)}>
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
  const {i18n} = useDocusaurusContext();
  const text = UI_TEXT[i18n.currentLocale] || UI_TEXT.en;
  const contentLocale = UI_TEXT[i18n.currentLocale] ? i18n.currentLocale : 'en';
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
    <section className={styles.changelog} aria-label={text.sectionLabel}>
      <div className={styles.toolbar}>
        <p className={styles.filterLabel}>{text.timePeriod}</p>
        <div className={styles.periods} role="group" aria-label={text.filterByTime}>
          {TIME_PERIODS.map(({id, label}) => (
            <button type="button" key={id} aria-pressed={period === id} onClick={() => selectPeriod(id)}>{text.periods[id] || label}</button>
          ))}
        </div>
        <p className={styles.range}>{text.range(result.range.start, result.range.end)}</p>
      </div>
      <div className={styles.results} role="status" aria-live="polite" aria-atomic="true">
        <span>{text.showing(result.first, result.last, result.total)}</span>
        {result.total > 0 && <span>{text.pageStatus(result.currentPage, result.pageCount)}</span>}
      </div>
      <noscript><p>{text.noscript(data.snapshotDate)}</p></noscript>
      {result.total > 0 ? (
        <>
          <ol className={styles.entries} start={result.first}>
            {result.entries.map((entry) => <ChangeEntry key={entry.id} entry={localizeEntry(entry, contentLocale)} text={text} />)}
          </ol>
          <nav className={styles.pagination} aria-label={text.paginationLabel}>
            <button type="button" disabled={result.currentPage === 1} onClick={() => setPage(result.currentPage - 1)}>{text.previous}</button>
            {Array.from({length: result.pageCount}, (_, index) => index + 1).map((number) => (
              <button type="button" key={number} aria-label={text.goToPage(number)} aria-current={number === result.currentPage ? 'page' : undefined} onClick={() => setPage(number)}>{number}</button>
            ))}
            <button type="button" disabled={result.currentPage === result.pageCount} onClick={() => setPage(result.currentPage + 1)}>{text.next}</button>
          </nav>
        </>
      ) : (
        <div className={styles.empty}>
          <p>{text.empty}</p>
          <button type="button" onClick={() => selectPeriod('all')}>{text.viewAll}</button>
        </div>
      )}
      <p className={styles.snapshot}>{text.snapshot(data.snapshotDate, data.entries.length)}</p>
    </section>
  );
}
