import { useEffect, useRef } from 'react';
import { createNebula, createStars } from './nebulaSky';
import { createKnossosMaze } from './knossosMaze';

const WIDTH = 620;
const HEIGHT = 590;
const TAU = Math.PI * 2;

export default function OrbitGraphic() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    // Listen on the hero so the canvas never steals clicks from its text or buttons.
    const hero = container.closest('.hero');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stars = createStars();
    const nebula = createNebula();
    const drawMaze = createKnossosMaze();
    let frame = 0;
    let visible = true;
    let engaged = false;
    let strength = 0;
    let time = 0;
    let lastTime = 0;
    let scale = 1;
    const pointer = { x: 310, y: 295 };

    const line = (x1, y1, x2, y2, color, width = .6) => {
      context.strokeStyle = color;
      context.lineWidth = width;
      context.beginPath(); context.moveTo(x1, y1); context.lineTo(x2, y2); context.stroke();
    };
    function draw() {
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, WIDTH, HEIGHT);
      const drift = motion.matches ? 0 : strength;
      const dx = (pointer.x - 310) / 310 * drift;
      const dy = (pointer.y - 295) / 295 * drift;
      context.globalAlpha = .88 + strength * .12;
      context.drawImage(nebula, dx * 2, dy * 2);
      context.globalAlpha = 1;
      drawMaze(context, pointer, strength, time, motion.matches, stars);

      stars.forEach(star => {
        const x = star.x + dx * star.depth * 3;
        const y = star.y + dy * star.depth * 3;
        const proximity = Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - y) / 125) ** 2;
        const shimmer = .5 + .5 * Math.sin(time * 1.6 + star.phase);
        const light = proximity * strength;
        const alpha = Math.min(1, star.brightness + light * (.28 + shimmer * .3));
        const radius = star.radius + light * .45;
        context.beginPath(); context.arc(x, y, radius, 0, TAU);
        context.fillStyle = `rgba(${star.color},${alpha})`; context.fill();
        if (star.bright || light > .18) {
          const size = star.bright ? 10 : 6;
          const glow = context.createRadialGradient(x, y, 0, x, y, size);
          glow.addColorStop(0, `rgba(${star.color},${.15 + light * .3})`);
          glow.addColorStop(1, `rgba(${star.color},0)`);
          context.fillStyle = glow; context.fillRect(x - size, y - size, size * 2, size * 2);
          if (star.bright) {
            const length = 2.4 + light * (2 + shimmer);
            line(x - length, y, x + length, y, `rgba(${star.color},${.16 + light * .35})`, .5);
            line(x, y - length, x, y + length, `rgba(${star.color},${.16 + light * .35})`, .5);
          }
        }
      });
    }

    function animate(now) {
      frame = 0;
      const dt = Math.min((now - (lastTime || now)) / 1000, .05);
      lastTime = now;
      strength += ((engaged ? 1 : 0) - strength) * (1 - Math.exp(-dt * 6));
      time += dt * strength;
      if (!engaged && strength < .002) strength = 0;
      draw();
      if (visible && !document.hidden && !motion.matches && (engaged || strength > 0)) frame = requestAnimationFrame(animate);
    }
    function render() {
      if (!visible || document.hidden) return;
      if (motion.matches) { strength = engaged ? .65 : 0; draw(); return; }
      if (!frame) { lastTime = 0; frame = requestAnimationFrame(animate); }
    }
    function disengage() { engaged = false; container.dataset.engaged = 'false'; render(); }
    function move(event) {
      const rect = container.getBoundingClientRect();
      const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside || event.target.closest('a, button')) { if (engaged) disengage(); return; }
      pointer.x = (event.clientX - rect.left) / rect.width * WIDTH;
      pointer.y = (event.clientY - rect.top) / rect.height * HEIGHT;
      engaged = true; container.dataset.engaged = 'true'; render();
    }
    function resize() {
      const rect = container.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      scale = canvas.width / WIDTH;
      draw();
    }
    function stop() { cancelAnimationFrame(frame); frame = 0; lastTime = 0; }
    function visibilityChange() { stop(); engaged = false; strength = 0; container.dataset.engaged = 'false'; render(); }
    function motionChange() { stop(); strength = engaged ? .65 : 0; draw(); if (!motion.matches) render(); }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) { stop(); engaged = false; strength = 0; container.dataset.engaged = 'false'; }
      else render();
    });
    intersectionObserver.observe(container);
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerdown', move, { passive: true });
    hero.addEventListener('pointerleave', disengage);
    hero.addEventListener('pointercancel', disengage);
    const releaseTouch = event => { if (event.pointerType !== 'mouse') disengage(); };
    window.addEventListener('pointerup', releaseTouch);
    window.addEventListener('blur', visibilityChange);
    document.addEventListener('visibilitychange', visibilityChange);
    motion.addEventListener('change', motionChange);
    resize();
    return () => {
      stop(); resizeObserver.disconnect(); intersectionObserver.disconnect();
      hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerdown', move);
      hero.removeEventListener('pointerleave', disengage); hero.removeEventListener('pointercancel', disengage);
      window.removeEventListener('pointerup', releaseTouch); window.removeEventListener('blur', visibilityChange);
      document.removeEventListener('visibilitychange', visibilityChange); motion.removeEventListener('change', motionChange);
    };
  }, []);

  return <div className="orbit-art" ref={containerRef} aria-hidden="true">
    <canvas className="orbit-canvas" ref={canvasRef} />
  </div>;
}
