import React, {useEffect, useRef} from 'react';

export default function GraspingDemoVideo({src, poster, label}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let started = false;

    const updateVisibility = (visible) => {
      if (!visible) {
        video.pause();
        return;
      }

      if (video.getAttribute('src') !== src) video.src = src;
      // Start once; returning to the section must not undo a manual pause.
      if (!started) {
        started = true;
        if (!reducedMotion.matches) video.play().catch(() => {});
      }
    };

    const onMotionChange = () => {
      if (reducedMotion.matches) video.pause();
    };
    reducedMotion.addEventListener('change', onMotionChange);

    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => updateVisibility(entry.isIntersecting), {threshold: 0.1});
    if (observer) observer.observe(video);
    else updateVisibility(true);

    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener('change', onMotionChange);
      video.pause();
    };
  }, [src]);

  return (
    <video ref={videoRef} poster={poster} aria-label={label} controls loop muted playsInline preload="none">
      <a href={src}>{label}</a>
    </video>
  );
}
