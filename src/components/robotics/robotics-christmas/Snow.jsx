import React, {useEffect, useRef} from 'react';

function drawFlake(ctx, flake, time, light) {
  const {x, y, size, phase, driftX, driftY} = flake;
  ctx.save();
  ctx.translate(x + driftX, y + driftY);
  ctx.globalAlpha = (light ? .36 : .52) * size;
  ctx.beginPath();
  if (flake.crystal) {
    ctx.rotate(phase + time * .00045);
    ctx.scale(size, size);
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 6);
      ctx.moveTo(-2, 5);
      ctx.lineTo(0, 3);
      ctx.lineTo(2, 5);
    }
    ctx.stroke();
  } else {
    ctx.arc(0, 0, size * 1.65, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export default function Snow({scene}) {
  const canvas = useRef(null);
  useEffect(() => {
    const layer = canvas.current;
    const ctx = layer.getContext('2d');
    if (!ctx) return undefined;
    const workshop = scene.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width, height, flakes, frame, lastTime;
    let pointer = null;
    let visible = false;

    const paint = (time) => {
      const dt = Math.min((time - lastTime) / 1000 || 0, .05);
      lastTime = time;
      const light = document.documentElement.dataset.theme !== 'dark';
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = ctx.strokeStyle = light ? '#499bb6' : '#efffff';
      const rect = pointer && layer.getBoundingClientRect();
      for (const flake of flakes) {
        if (!motion.matches) {
          flake.y += dt * (10 + 17 * flake.size);
          flake.x += dt * 9 * Math.sin(time * .001 + flake.phase);
          if (flake.y > height + 10) {
            flake.y = -10;
            flake.x = Math.random() * width;
          }
        }
        const dx = pointer ? flake.x - (pointer.x - rect.left) : 0;
        const dy = pointer ? flake.y - (pointer.y - rect.top) : 0;
        const distance = Math.hypot(dx, dy);
        const force = Math.max(0, 1 - distance / 94) * 48 / Math.max(distance, 1);
        flake.driftX += (dx * force - flake.driftX) * dt * 9;
        flake.driftY += (dy * force - flake.driftY) * dt * 9;
        drawFlake(ctx, flake, time, light);
      }
      if (visible && !motion.matches) frame = requestAnimationFrame(paint);
    };

    const refresh = () => {
      cancelAnimationFrame(frame);
      pointer = null;
      workshop.style.removeProperty('--gaze-x');
      workshop.style.removeProperty('--gaze-y');
      width = layer.clientWidth;
      height = layer.clientHeight;
      const scale = Math.min(window.devicePixelRatio, 2);
      layer.width = width * scale;
      layer.height = height * scale;
      ctx.scale(scale, scale);
      flakes = Array.from({length: Math.ceil(width * height / 4800)}, (_, i) => ({
        x: Math.random() * width, y: Math.random() * height,
        phase: Math.random() * Math.PI * 2, size: .48 + Math.random() * .95,
        crystal: i % 6 === 0, driftX: 0, driftY: 0,
      }));
      paint(performance.now());
    };

    const track = (event) => {
      if (!visible || motion.matches || event.pointerType === 'touch') return;
      pointer = {x: event.clientX, y: event.clientY};
      const rect = workshop.getBoundingClientRect();
      const dx = pointer.x - rect.left - rect.width * (235 / 440);
      const dy = pointer.y - rect.top - rect.height * (96 / 190);
      const length = Math.max(Math.hypot(dx, dy), 65);
      workshop.style.setProperty('--gaze-x', `${dx / length * 2.7}px`);
      workshop.style.setProperty('--gaze-y', `${dy / length * 2.4}px`);
    };
    const resize = new ResizeObserver(refresh);
    resize.observe(layer);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(layer);
    motion.addEventListener('change', refresh);
    window.addEventListener('pointermove', track, {passive: true});
    return () => {
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener('change', refresh);
      window.removeEventListener('pointermove', track);
      cancelAnimationFrame(frame);
    };
  }, [scene]);

  return <canvas className="rp-snow" ref={canvas} aria-hidden="true" />;
}
