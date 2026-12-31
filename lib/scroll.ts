let stop: (() => void) | null = null;

/** 350–500 ms within a screen, 500–700 ms for a few, 700–950 ms across the page. */
export function travelTime(px: number) {
  if (px < 900) return 350 + (px / 900) * 150;
  if (px < 3000) return 500 + ((px - 900) / 2100) * 200;
  return Math.min(950, 700 + ((px - 3000) / 5000) * 250);
}

// Picks up speed quickly, then takes most of the time to slow down.
const ease = (t: number) => 1 - Math.pow(1 - Math.pow(t, 1.6), 3);

/** Travels to a section, then moves focus to its heading. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  stop?.();

  // Read again on every frame: the target moves if the mobile toolbar collapses or content above it loads.
  const goal = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.min(max, Math.max(0, target.getBoundingClientRect().top + window.scrollY));
  };
  const jump = (top: number) => window.scrollTo({ top, behavior: "instant" });
  const arrive = () => (target.querySelector<HTMLElement>("h1, h2") ?? target).focus({ preventScroll: true });

  const from = window.scrollY;
  const distance = Math.abs(goal() - from);
  if (distance < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    jump(goal());
    arrive();
    return;
  }

  const duration = travelTime(distance);
  const start = performance.now();
  const listeners = new AbortController();
  let last = from;
  let frame = 0;
  const end = () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    stop = null;
  };
  stop = end;
  // The visitor always wins: any scroll, touch, press, key or Back ends the trip where it is.
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "popstate"]) {
    window.addEventListener(type, end, { capture: true, passive: true, signal: listeners.signal });
  }

  const step = (now: number) => {
    if (Math.abs(window.scrollY - last) > 2) return end(); // something else moved the page
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    jump(from + (goal() - from) * ease(t));
    last = window.scrollY;
    if (t < 1) {
      frame = requestAnimationFrame(step);
    } else {
      end();
      arrive();
    }
  };
  frame = requestAnimationFrame(step);
}
