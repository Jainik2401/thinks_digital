"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled ? "nav scrolled" : "nav"}>
      <div className="wrap nav-row">
        <a href="#home" className="brand"><img src="/logo.png" alt="Thinks Digital" /></a>
        <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="menu" className={open ? "open" : ""} onClick={(e) => e.target.closest("a") && setOpen(false)}>
          <a href="#world">Explore</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#why">Why us</a>
          <a href="#faq">FAQ</a>
          <a href="#contact" className="btn btn-small">Get a free consult</a>
        </nav>
      </div>
    </header>
  );
}
