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
    return () => {
      dispose();
      io?.disconnect();
    };
  }, []);

  return null;
}
