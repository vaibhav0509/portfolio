"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "lab", label: "Lab" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // The active section is the one crossing a line 40% down the screen.
    const line = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -60% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => line.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      line.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Links are written "/#work", not "#work": Journey Agent's walkthroughs find the hero buttons by a[href="#work"].
  const links = LINKS.map(({ id, label }) => (
    <li key={id}>
      <a
        href={`/#${id}`}
        aria-current={active === id ? "location" : undefined}
        onClick={() => setOpen(false)}
        className="relative block py-3 text-[15px] text-dim transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-glow after:transition-transform hover:text-fg aria-[current]:text-fg md:aria-[current]:after:scale-x-100"
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? "border-line bg-bg" : "border-transparent"
      }`}
    >
      <a href="/#top" className="btn btn-primary sr-only focus:not-sr-only focus:!absolute focus:left-6 focus:top-2 focus:z-10 focus:!px-5">
        Skip to content
      </a>
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="/#top" className="py-3 text-[15px] font-semibold tracking-tight">
          Vaibhav Mishra
        </a>
        <ul className="hidden gap-8 md:flex">{links}</ul>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="-mr-3 grid h-11 w-11 place-items-center md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <ul id="mobile-menu" hidden={!open} className="wrap border-t border-line pb-4 pt-2 md:hidden">
        {links}
      </ul>
    </header>
  );
}
