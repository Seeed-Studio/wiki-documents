import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import { FiArrowUpRight, FiSearch, FiX } from 'react-icons/fi';
import { guideHref, hubRoutes, projects, tools } from './data';
import { glass } from './Effects';
import styles from './styles.module.css';

function catalog(text, locale) {
  const tutorials = Object.entries(text.tutorials.guides).map(([name, [title, description]]) => ({
    title,
    description,
    to: guideHref(name, text.tutorials.anchors),
    category: text.nav.tutorials,
  }));
  const agents = tools.map((tool) => ({
    title: tool.name,
    description: tool.id === 'dsh' ? text.agents.voicePlugin : text.agents.openTool[tool.id],
    to: `${hubRoutes.agents}?agent=${tool.id}#develop`,
    category: text.nav.agents,
  }));
  const examples = projects.map((project) => ({
    ...(project[locale] || project.en),
    to: project.guide || hubRoutes.projects,
    category: text.nav.projects,
  }));
  return [...tutorials, ...agents, ...examples];
}

export default function HubSearch({ text, locale, compact = false }) {
  const [query, setQuery] = useState('');
  const input = useRef(null);
  const firstResult = useRef(null);
  const search = text.search;
  const trimmed = query.trim();
  const words = trimmed.toLocaleLowerCase().split(/\s+/);
  const matches = trimmed ? catalog(text, locale).filter((item) => {
    const searchable = `${item.title} ${item.description} ${item.category}`.toLocaleLowerCase();
    return words.every((word) => searchable.includes(word));
  }) : [];

  useEffect(() => {
    function focusSearch(event) {
      if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey
        || event.defaultPrevented || document.body.classList.contains('DocSearch--active')
        || event.target?.isContentEditable
        || event.target?.matches?.('input, textarea, select')) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      input.current?.focus();
    }

    document.addEventListener('keydown', focusSearch);
    return () => document.removeEventListener('keydown', focusSearch);
  }, []);

  function clear() {
    setQuery('');
    input.current?.focus();
  }

  return (
    <form
      className={`${styles.search} ${compact ? styles.searchCompact : ''}`}
      role="search"
      aria-label={search.label}
      onSubmit={(event) => {
        event.preventDefault();
        firstResult.current?.click();
      }}
    >
      <div className={`${glass} ${styles.searchField}`} data-glass="">
        <FiSearch aria-hidden="true" />
        <input
          aria-label={search.label}
          aria-controls={trimmed ? 'clip-search-results' : undefined}
          placeholder={search.placeholder}
          ref={input}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && query) {
              event.preventDefault();
              clear();
            }
          }}
        />
        {query ? (
          <button type="button" aria-label={search.clear} onClick={clear}><FiX aria-hidden="true" /></button>
        ) : <kbd aria-hidden="true">/</kbd>}
      </div>
      {trimmed && (
        <div className={`${glass} ${styles.searchResults}`} id="clip-search-results">
          <p role="status">{matches.length ? search.results(matches.length) : search.empty}</p>
          {matches.length > 0 && (
            <ul>
              {matches.map((item, index) => (
                <li key={`${item.category}:${item.title}`}>
                  <Link to={item.to} ref={index === 0 ? firstResult : undefined}>
                    <span><strong>{item.title}</strong><span>{item.category}</span></span>
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </form>
  );
}
