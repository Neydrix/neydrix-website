"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const toggle = () => {
    const next = !dark;
    const apply = () => { document.documentElement.classList.toggle("dark", next); flushSync(() => setDark(next)); };
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) document.startViewTransition(apply);
    else apply();
  };

  return <button type="button" className="nav-icon theme-toggle" onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} title={dark ? "Light theme" : "Dark theme"}>
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d={dark ? "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" : "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"} />
    </svg>
  </button>;
}
