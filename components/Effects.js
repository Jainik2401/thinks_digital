"use client";

import { useEffect } from "react";
import initScene from "@/lib/scene";

// Starts the 3D artwork and the scroll-in animations once the page is in the browser.
export default function Effects() {
  useEffect(() => {
    const dispose = initScene();
    let io;
    if ("IntersectionObserver" in window) {
      document.documentElement.classList.add("js");
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }), { threshold: .12 });
      document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    }
    // cards lean towards the pointer, with a spotlight that follows it
    const cleanups = [];
    if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      document.querySelectorAll("[data-tilt]").forEach((card) => {
        const move = (ev) => {
          const r = card.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
          card.style.setProperty("--mx", `${x * 100}%`);
          card.style.setProperty("--my", `${y * 100}%`);
          card.style.transform = `perspective(900px) rotateX(${(.5 - y) * 9}deg) rotateY(${(x - .5) * 9}deg) translateY(-6px)`;
        };
        const leave = () => (card.style.transform = "");
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
    }
    return () => {
      cleanups.forEach((fn) => fn());
      dispose();
      io?.disconnect();
    };
  }, []);

  return null;
}
