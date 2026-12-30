"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#2f8cff", "#7c5cff", "#ff4f8b", "#ff8a1f", "#0fb8a5", "#ffc53d"];

// Page-wide motion: scroll progress, cursor light trail, click sparks,
// magnetic buttons, self-drawing line art and the particle network.
export default function Fx() {
  const bar = useRef(null);
  const trail = useRef(null);
  const plane = useRef(null);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover)").matches;
    const cleanups = [];
    const on = (el, type, fn) => {
      el.addEventListener(type, fn, { passive: true });
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    const progress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      bar.current.style.transform = `scaleX(${p})`;
      const x = innerWidth - 42 - (Math.sin(p * 26) + 1) * 8, y = 100 + p * (innerHeight - 190);
      plane.current.style.transform = `translate(${x}px, ${y}px) rotate(${90 + Math.cos(p * 26) * 35}deg)`;
      plane.current.style.opacity = p > .03 && p < .97 ? 1 : 0;
    };
    on(window, "scroll", progress);
    progress();

    const drawer = new IntersectionObserver((entries) => entries.forEach((e) => {
      e.target.classList.toggle("drawn-in", e.isIntersecting);
    }), { threshold: .3 });
    document.querySelectorAll(".draw").forEach((el) => drawer.observe(el));
    cleanups.push(() => drawer.disconnect());

    if (calm) return () => cleanups.forEach((fn) => fn());

    if (fine) {
      document.querySelectorAll(".btn").forEach((btn) => {
        on(btn, "pointermove", (e) => {
          const r = btn.getBoundingClientRect();
          btn.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .3}px`;
        });
        on(btn, "pointerleave", () => (btn.style.translate = ""));
      });
    }

    /* cursor trail and sparks, on one full-screen canvas */
    const canvas = trail.current, ctx = canvas.getContext("2d");
    const points = [], sparks = [];
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    on(window, "resize", resize);
    resize();
    if (fine) on(window, "pointermove", (e) => points.push({ x: e.clientX, y: e.clientY, life: 1 }));
    on(window, "pointerdown", (e) => {
      for (let i = 0; i < 28; i++) {
        const a = Math.random() * Math.PI * 2, speed = 2 + Math.random() * 6;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 3, life: 1, turn: a, color: COLORS[i % COLORS.length] });
      }
    });

    /* particle networks: dots that link to their neighbours and to the pointer */
    const nets = [...document.querySelectorAll("canvas.net")].map((el) => ({ el, ctx: el.getContext("2d"), dots: [], visible: false }));
    const pointer = { x: -999, y: -999 };
    on(window, "pointermove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; });
    const watcher = new IntersectionObserver((entries) => entries.forEach((e) => {
      nets.find((n) => n.el === e.target).visible = e.isIntersecting;
    }));
    nets.forEach((n) => watcher.observe(n.el));
    cleanups.push(() => watcher.disconnect());

    function drawNet(net) {
      const { el, ctx: c, dots } = net;
      const w = el.clientWidth, h = el.clientHeight;
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
        dots.length = 0;
        const count = Math.min(90, Math.round((w * h) / 14000));
        for (let i = 0; i < count; i++) dots.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 });
      }
      c.clearRect(0, 0, w, h);
      const r = el.getBoundingClientRect(), mx = pointer.x - r.left, my = pointer.y - r.top;
      const link = (a, b, reach, rgb) => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > reach) return;
        c.strokeStyle = `rgba(${rgb}, ${(1 - d / reach) * .5})`;
        c.beginPath();
        c.moveTo(a.x, a.y);
        c.lineTo(b.x, b.y);
        c.stroke();
      };
      dots.forEach((d, i) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        for (let j = i + 1; j < dots.length; j++) link(d, dots[j], 120, "124, 92, 255");
        link(d, { x: mx, y: my }, 190, "255, 79, 139");
        c.fillStyle = COLORS[i % COLORS.length];
        c.beginPath();
        c.arc(d.x, d.y, 1.6, 0, 7);
        c.fill();
      });
    }

    let frame;
    (function loop() {
      nets.forEach((n) => n.visible && drawNet(n));
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.lineCap = "round";
      // three parallel strands that thin out behind the cursor
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        [-1, 0, 1].forEach((s) => {
          ctx.strokeStyle = COLORS[s + 2];
          ctx.globalAlpha = b.life * (s ? .5 : .9);
          ctx.lineWidth = b.life * (s ? 1.2 : 3);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y + s * 9 * (1 - a.life));
          ctx.lineTo(b.x, b.y + s * 9 * (1 - b.life));
          ctx.stroke();
        });
      }
      points.forEach((p) => (p.life -= .055));
      while (points.length && points[0].life <= 0) points.shift();
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 2);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.turn);
        ctx.fillRect(-4, -2.5, 8, 5 * Math.abs(Math.cos(p.turn * 1.7)) + 1);
        ctx.restore();
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= .96;
        p.vy = p.vy * .96 + .28;
        p.turn += .2;
        p.life -= .016;
        if (p.life <= 0) sparks.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(loop);
    })();
    cleanups.push(() => cancelAnimationFrame(frame));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <canvas className="trail" ref={trail} aria-hidden="true" />
      <svg className="glider" ref={plane} viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 2 36 36 20 28 4 36Z" fill="#7c5cff" />
        <path d="M20 2 20 28 4 36Z" fill="#ff4f8b" />
      </svg>
    </>
  );
}
