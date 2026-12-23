import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import styles from './effects.module.css';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Measures the active item so a liquid-glass thumb can glide underneath it.
function useThumb(activeId, itemCount) {
  const railRef = useRef(null);
  const itemRefs = useRef({});
  const [thumb, setThumb] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const measure = useCallback(() => {
    const el = itemRefs.current[activeId];
    if (!railRef.current || !el) return;
    setThumb({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      ready: true,
    });
  }, [activeId]);

  useIsoLayoutEffect(() => {
    measure();
  }, [measure, itemCount]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [measure]);

  const style = {
    height: `${thumb.height}px`,
    opacity: thumb.ready ? 1 : 0,
    transform: `translate3d(${thumb.left}px, ${thumb.top}px, 0)`,
    width: `${thumb.width}px`,
  };

  return { railRef, itemRefs, thumbStyle: style };
}

// Cult UI Halo Tabs (underline variant), rendered as a liquid-glass rail with a gliding thumb.
export function HaloTabs({ items, value, defaultValue, onChange, ariaLabel, className = '' }) {
  const baseId = useId();
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.id ?? '');
  const activeId = isControlled ? value : internal;
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];
  const { railRef, itemRefs, thumbStyle } = useThumb(activeItem?.id, items.length);

  const select = useCallback((id) => {
    if (!isControlled) setInternal(id);
    onChange?.(id);
  }, [isControlled, onChange]);

  function onKeyDown(event, index) {
    let next = null;
    if (event.key === 'ArrowRight') next = (index + 1) % items.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + items.length) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    if (next === null) return;
    event.preventDefault();
    select(items[next].id);
    itemRefs.current[items[next].id]?.focus();
  }

  return (
    <div className={`${styles.haloTabs} ${className}`}>
      <div className={`${styles.glass} ${styles.haloRail}`} ref={railRef} role="tablist" aria-label={ariaLabel}>
        <span className={styles.haloThumb} style={thumbStyle} aria-hidden="true" />
        {items.map((item, index) => {
          const selected = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              ref={(node) => { itemRefs.current[item.id] = node; }}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={styles.haloTab}
              data-active={selected ? 'true' : 'false'}
              onClick={() => select(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {item.icon && <span className={styles.haloTabIcon} aria-hidden="true">{item.icon}</span>}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      {activeItem && (
        <div
          key={activeItem.id}
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          className={styles.haloPanel}
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}

// Compact liquid-glass segmented control (toggle buttons) sharing the same gliding thumb.
export function Segmented({ items, value, onChange, ariaLabel, size = 'md', className = '' }) {
  const { railRef, itemRefs, thumbStyle } = useThumb(value, items.length);

  return (
    <div
      className={`${styles.glass} ${styles.segmented} ${className}`}
      data-size={size}
      ref={railRef}
      role="group"
      aria-label={ariaLabel}
    >
      <span className={styles.segThumb} style={thumbStyle} aria-hidden="true" />
      {items.map((item) => (
        <button
          key={item.id}
          ref={(node) => { itemRefs.current[item.id] = node; }}
          type="button"
          className={styles.segItem}
          aria-pressed={item.id === value}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
