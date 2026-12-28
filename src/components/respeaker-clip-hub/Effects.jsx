import React, { lazy, Suspense, useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import styles from './effects.module.css';

const Particles = lazy(() => import('./backgrounds/Particles'));

// Shared liquid-glass surface class. Pair it with data-glass to get the pointer specular highlight.
export const glass = styles.glass;

// React Bits WebGL Particles background, locked to the viewport across the whole hub.
export function HeroBackground() {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReduced(media.matches);
      setReady(true);
    };
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <div className={styles.backgroundTrack} data-background="particles" aria-hidden="true">
      <div className={styles.background}>
        {ready && !reduced && (
          <Suspense fallback={null}>
            <Particles
              particleCount={190}
              particleColors={['#c1ee76', '#9bc9ff', '#eef6ff']}
              particleBaseSize={108}
              speed={0.14}
              glow={0.78}
              twinkle={0.3}
              particleSpread={10}
              moveParticlesOnHover
              particleHoverFactor={0.8}
              connections
              connectionDistance={98}
              pixelRatio={1.5}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
}

// Aceternity 3D Card Effect: pointer-driven tilt. The glass surface supplies the moving specular highlight.
export function TiltCard({ as: Tag = 'div', className = '', children, ...props }) {
  function move(event) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = event.currentTarget;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    el.style.setProperty('--tilt-x', `${-y * 7}deg`);
    el.style.setProperty('--tilt-y', `${x * 7}deg`);
  }

  function reset(event) {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  }

  return (
    <Tag {...props} className={`${styles.tiltCard} ${className}`} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </Tag>
  );
}

// Aceternity Hover Border Gradient on a liquid-glass pill.
export function GradientButton({ as: Tag = Link, variant = 'primary', children, className = '', ...props }) {
  const tone = variant === 'secondary' ? styles.gradientSecondary : styles.gradientPrimary;
  return (
    <Tag {...props} className={`${styles.gradientButton} ${tone} ${className}`}>
      <span className={styles.borderLight} aria-hidden="true" />
      <span className={styles.buttonContent}>{children}</span>
    </Tag>
  );
}
