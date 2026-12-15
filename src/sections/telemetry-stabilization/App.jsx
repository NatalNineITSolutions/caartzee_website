'use client';
import { useEffect, useRef } from 'react';
import './style.css';

// Rendering parameters are kept here to make the illustration easy to tune.
const blue = '78,116,248';
const streams = [
  { rate: .012, amplitude: 40, phase: 0, color: '242,71,105' },
  { rate: .018, amplitude: 30, phase: 100, color: '229,72,77' },
  { rate: .009, amplitude: 50, phase: 200, color: '255,204,86' },
  { rate: .024, amplitude: 20, phase: 50, color: '229,72,77' },
  { rate: .015, amplitude: 35, phase: 150, color: blue },
];
const messages = [
  ['All systems stable', '#4e74f8'], ['Threshold recovered', '#4e74f8'],
  ['Anomaly detected', '#ffcc56'], ['Mayday', '#e5484d'],
  ['System stress resolved', '#f24769'],
];
const rgba = (rgb, a) => `rgba(${rgb},${a})`;

export default function App() {
  const surface = useRef(null), canvas = useRef(null), labels = useRef(null);
  useEffect(() => {
    const host = surface.current, ctx = canvas.current.getContext('2d');
    let width = 0, height = 0, clock = 0, frame, events = [], count = 0;
    let visible = true, disposed = false, pointer = null;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const timers = new Set();
    function addEvent(x, direction, message = count % messages.length) {
      const [text, color] = messages[message];
      const pill = document.createElement('div');
      pill.className = 'event-pill';
      pill.style.setProperty('--accent', color);
      pill.style.left = `${x}px`;
      pill.style.top = `${height / 2 + direction * 84 + (direction < 0 ? -28 : 6)}px`;
      const dot = document.createElement('span'); dot.className = 'event-dot';
      dot.style.animationDelay = `${Math.random() * 1.8}s`;
      const label = document.createElement('span'); label.textContent = text;
      pill.append(dot, label); labels.current.append(pill);
      requestAnimationFrame(() => { if (!disposed) pill.classList.add('visible'); });
      events.push({ x, direction, pill });
    }
    function draw() {
      const mid = width / 2, center = height / 2;
      ctx.clearRect(0, 0, width, height);
      streams.forEach((stream, index) => {
        ctx.beginPath(); ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(stream.color, .45 + .15 * Math.sin(clock * .015 + index));
        for (let x = 0; x <= mid; x += 3) {
          const envelope = 1 - (x / mid) ** 3;
          const wave = Math.sin(x * stream.rate + clock * stream.rate * .5 + stream.phase) * stream.amplitude;
          const jitter = (Math.random() - .5) * 28 * envelope;
          let y = center + (wave + jitter + (index - 2) * 40) * envelope;
          if (pointer && pointer.x < mid) {
            const dy = center + wave * envelope + (index - 2) * 40 * envelope - pointer.y;
            const influence = Math.max(0, 1 - Math.hypot(x - pointer.x, dy) / 120);
            y += dy * influence * .18;
          }
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      });
      ctx.beginPath(); ctx.lineWidth = 1.5; ctx.strokeStyle = rgba(blue, 1);
      for (let x = Math.floor(mid); x <= width; x++) {
        const displacement = events.reduce((sum, event) => {
          const distance = x - event.x;
          return sum + (Math.abs(distance) < 44 ? 38 * event.direction * Math.exp(-((distance / (44 / 3)) ** 2)) : 0);
        }, 0);
        x === Math.floor(mid) ? ctx.moveTo(x, center + displacement) : ctx.lineTo(x, center + displacement);
      }
      ctx.stroke();
      for (const event of events) {
        const end = center + 84 * event.direction;
        ctx.lineWidth = 1; ctx.strokeStyle = rgba(blue, .28); ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(event.x, center + 38 * event.direction); ctx.lineTo(event.x, end); ctx.stroke();
        ctx.setLineDash([]); ctx.strokeStyle = rgba(blue, .4);
        ctx.beginPath(); ctx.moveTo(event.x - 4, end); ctx.lineTo(event.x + 4, end); ctx.stroke();
      }
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(236,238,242,.07)'; ctx.setLineDash([3, 5]);
      ctx.beginPath();
      for (let y = 40; y < height; y += 40) { ctx.moveTo(0, y + .5); ctx.lineTo(width, y + .5); }
      for (let x = 0; x < width; x += 40) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, height); }
      ctx.stroke(); ctx.setLineDash([4, 5]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(236,238,242,.2)';
      ctx.beginPath(); ctx.moveTo(mid, 0); ctx.lineTo(mid, height); ctx.stroke(); ctx.setLineDash([]);
      ctx.lineWidth = 1; ctx.strokeStyle = rgba(blue, .07);
      for (const radius of [90, 180, 270]) { ctx.beginPath(); ctx.arc(mid, center, radius, 0, Math.PI * 2); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(mid, center, 5, 0, Math.PI * 2); ctx.fillStyle = rgba(blue, 1); ctx.fill();
      ctx.strokeStyle = 'rgb(141,165,246)'; ctx.stroke();
    }
    function resize() {
      width = host.clientWidth; height = host.clientHeight;
      const dpr = devicePixelRatio || 1;
      canvas.current.width = Math.round(width * dpr); canvas.current.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motion.matches) {
        events.forEach(e => e.pill.remove()); events = [];
        addEvent(width * .66, -1, 2); addEvent(width * .86, 1, 0);
      }
      draw();
    }
    function tick() {
      if (disposed) return;
      if (visible && !document.hidden && !motion.matches) {
        clock += .2;
        if (Math.random() < .005) { addEvent(width / 2, count % 2 ? 1 : -1); count++; }
        events = events.filter(e => {
          if (e.x > width + 80) {
            e.pill.classList.replace('visible', 'fading');
            const timer = setTimeout(() => { e.pill.remove(); timers.delete(timer); }, 550); timers.add(timer);
            return false;
          }
          e.x += 1.75; e.pill.style.left = `${e.x}px`; return true;
        });
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    const move = e => { const rect = host.getBoundingClientRect(); pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top }; };
    const leave = () => { pointer = null; };
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave);
    const observer = new ResizeObserver(resize); observer.observe(host);
    const intersection = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, {rootMargin: '120px'}); intersection.observe(host);
    motion.addEventListener('change', resize); resize(); frame = requestAnimationFrame(tick);
    return () => { disposed = true; cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect(); motion.removeEventListener('change', resize); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); timers.forEach(clearTimeout); labels.current?.replaceChildren(); };
  }, []);
  return <main><section className="telemetry-section" aria-label="Telemetry stabilization illustration">
    <p className="sr-only">Visualization: noisy telemetry signals converging into a single clear signal with detected events.</p>
    <div className="illustration-border"><div className="telemetry-surface" ref={surface} aria-hidden="true">
      <canvas ref={canvas}/><div className="event-overlay" ref={labels}/>
    </div></div>
  </section></main>;
}
