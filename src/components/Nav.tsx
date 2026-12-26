"use client";

import { useEffect, useState } from "react";
import { studio } from "@/lib/content";

const links = [
  ["About", "#atelier"],
  ["Menu", "#menu"],
  ["Jewellery", "#jewellery"],
  ["Gallery", "#gallery"],
  ["Visit", "#visit"],
  ["Shop", studio.shopUrl],
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 8);
      setProgress(height > 0 ? window.scrollY / height : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={scrolled || open ? "nav scrolled" : "nav"}>
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <span className="mark">{studio.mark}</span>
        <span>
          <strong>{studio.name}</strong>
          <small>{studio.place}</small>
        </span>
      </a>
      <nav id="nav-links" className={open ? "nav-links open" : "nav-links"} aria-label="Sections">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-end">
        <a className="btn nav-book" href="#visit" onClick={() => setOpen(false)}>
          Book
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <i />
          <i />
        </button>
      </div>
      <span className="progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
