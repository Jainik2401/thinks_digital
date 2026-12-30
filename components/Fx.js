"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#4fb8ff", "#9a6bff", "#ff4fa3", "#ff8a2b"];

// Page-wide motion: scroll progress, cursor light trail, click sparks,
// magnetic buttons, self-drawing line art and the particle network.
export default function Fx() {
  const bar = useRef(null);
  const trail = useRef(null);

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
      bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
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
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2, speed = 3 + Math.random() * 4;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: 1, color: COLORS[i % 4] });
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
        for (let j = i + 1; j < dots.length; j++) link(d, dots[j], 120, "120, 150, 255");
        link(d, { x: mx, y: my }, 190, "255, 79, 163");
        c.fillStyle = COLORS[i % 4];
        c.beginPath();
        c.arc(d.x, d.y, 1.6, 0, 7);
        c.fill();
      });
    }

    let frame;
    (function loop() {
      nets.forEach((n) => n.visible && drawNet(n));
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      // three parallel strands that thin out behind the cursor
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        [-1, 0, 1].forEach((s) => {
          ctx.strokeStyle = COLORS[s + 1];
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
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 3, p.y - p.vy * 3);
        ctx.stroke();
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= .94;
        p.vy *= .94;
        p.life -= .03;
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
    </>
  );
}
