"use client";
import { useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";

/** Set by the Journey Agent widget while a walkthrough runs. It then scrolls the page to its next step itself. */
function walkthroughRunning() {
  try {
    return sessionStorage.getItem("journey-agent:progress") !== null;
  } catch {
    return false;
  }
}

/** One listener gives every in-page link the same behaviour; the links stay plain anchors. */
function onClick(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element).closest?.("a");
  if (!a || !a.hash || a.target === "_blank" || a.origin !== location.origin || a.pathname !== location.pathname) return;
  const id = a.hash.slice(1);
  if (!document.getElementById(id)) return;
  e.preventDefault();
  // Pushed before moving, so Back returns to where the visitor clicked.
  if (a.hash !== location.hash) history.pushState(null, "", a.hash);
  if (walkthroughRunning()) {
    // The browser's own jump would cancel the widget's scroll, so wait and only go if the widget didn't.
    const from = window.scrollY;
    setTimeout(() => window.scrollY === from && scrollToSection(id), 200);
  } else {
    scrollToSection(id);
  }
}

export function SiteBehavior() {
  useEffect(() => {
    document.addEventListener("click", onClick);

    const seen = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove("pre");
        target.setAttribute("data-seen", "");
        seen.unobserve(target);
      }
    });
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (!still && el.getBoundingClientRect().top > innerHeight) el.classList.add("pre");
      seen.observe(el);
    });

    return () => {
      document.removeEventListener("click", onClick);
      seen.disconnect();
    };
  }, []);
  return null;
}
