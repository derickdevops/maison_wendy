"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, Sprout } from "lucide-react";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (event.key === "Tab") {
        const items = [
          button.current,
          ...Array.from(
            nav.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = items[0],
          last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const resize = () => {
      if (innerWidth >= 800) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  return (
    <header
      className={`header ${scrolled ? "scrolled" : ""} ${open ? "expanded" : ""}`}
    >
      <a href="#home" className="brand" aria-label="Maison Wendy home">
        <Sprout size={28} strokeWidth={1.2} />
        <span>
          maison <em>wendy</em>
          <small>THE PLEASURE OF GATHERING</small>
        </span>
      </a>
      <button
        ref={button}
        className="icon-button menu-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="primary-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        title={open ? "Close menu" : "Open menu"}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        ref={nav}
        id="primary-nav"
        className={open ? "open" : ""}
        aria-label="Main navigation"
      >
        <a href="#menu" onClick={() => setOpen(false)}>
          The menu
        </a>
        <a href="#story" onClick={() => setOpen(false)}>
          Our table
        </a>
        <a href="#visit" onClick={() => setOpen(false)}>
          Visit us
        </a>
        <a
          className="button header-book"
          href="#reserve"
          onClick={() => setOpen(false)}
        >
          Find your table
        </a>
      </nav>
    </header>
  );
}
