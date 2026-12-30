"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  ["Discover", "We learn your business, audience and goals, and check what you have today."],
  ["Plan", "You get a channel plan, budget split and the numbers we will measure."],
  ["Create & launch", "We design the creatives, build the pages and set campaigns live."],
  ["Improve", "We test, report and move budget towards what works."],
];
// A snake through a 100 x 1000 box: it swings left for odd steps and right for even ones.
const PATH = "M50 0 C50 60 44 60 44 125 S56 300 56 375 S44 550 44 625 S56 800 56 875 S50 960 50 1000";

// The line lights up, led by a comet, as the visitor scrolls.
export default function Journey() {
  const box = useRef(null);
  const rail = useRef(null);
  const comet = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = box.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * .65 - r.top) / r.height));
      box.current.style.setProperty("--p", p);
      // the path only ever goes down, so search it for the point at this height
      let low = 0, high = rail.current.getTotalLength(), point;
      for (let i = 0; i < 18; i++) {
        const mid = (low + high) / 2;
        point = rail.current.getPointAtLength(mid);
        if (point.y < p * 1000) low = mid; else high = mid;
      }
      comet.current.style.left = `${point.x}%`;
      comet.current.style.top = `${point.y / 10}%`;
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="journey" ref={box}>
      <svg viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
        <path ref={rail} className="rail" d={PATH} />
      </svg>
      <svg className="drawn" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="trail" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4fb8ff" />
            <stop offset=".55" stopColor="#ff4fa3" />
            <stop offset="1" stopColor="#ff8a2b" />
          </linearGradient>
        </defs>
        <path d={PATH} />
      </svg>
      <ol>
        {STEPS.map(([title, text], i) => (
          <li key={title}>
            <div className="reveal">
              <b aria-hidden="true">0{i + 1}</b>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <span className="comet" ref={comet} aria-hidden="true" />
    </div>
  );
}
