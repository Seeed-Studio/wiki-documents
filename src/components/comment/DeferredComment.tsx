import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ErrorBoundaryTryAgainButton} from '@docusaurus/theme-common';

export default function DeferredComment() {
  const container = useRef<HTMLDivElement>(null);
  const [Comment, setComment] = useState<React.ComponentType | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      const widget = await import('./index');
      setComment(() => widget.default);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      void load();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        void load();
      }
    }, {rootMargin: '400px'});
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, [load]);

  return (
    <div id={Comment ? undefined : 'comments'} ref={container} style={{minHeight: 1}}>
      {Comment && <Comment />}
      {failed && <ErrorBoundaryTryAgainButton onClick={load} />}
    </div>
  );
}
