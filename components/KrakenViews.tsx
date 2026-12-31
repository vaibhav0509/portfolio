"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const VIEWS = [
  {
    name: "Desks",
    caption: "The real program: three agents started at numbered desks, one asking for approval. A labelled stand-in with scripted text takes the place of Claude Code in this recording.",
  },
  {
    name: "Office",
    src: "/chaoskraken/office.png",
    alt: "Pixel-art office with four agents at desks. Codex waits for approval; an inspector lists Claude's activity.",
    caption: "Every agent session gets its own person. Raised flags mean someone needs you. Shown in the built-in demo with a simulated team.",
  },
  {
    name: "Mission Control",
    src: "/chaoskraken/mission-control.png",
    alt: "Mission Control with counts, an agent table, tools used, a call chart and recent events.",
    caption: "The same session as numbers: who is here, what they are doing and which tools they used. Built-in demo.",
  },
  {
    name: "Hive",
    src: "/chaoskraken/hive.png",
    alt: "The Hive with four agents linked to a shared board, beside a collaboration feed.",
    caption: "Who shared what through the board and who claimed whose task. Built-in demo.",
  },
];

export function KrakenViews() {
  const [current, setCurrent] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const view = VIEWS[current];

  // Plays only while on screen, and never by itself for visitors who asked for less motion.
  useEffect(() => {
    const el = video.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const visible = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? void el.play().catch(() => {}) : el.pause()), // autoplay blocked: the controls are there
      { threshold: 0.4 },
    );
    visible.observe(el);
    return () => visible.disconnect();
  }, [current]);

  return (
    <figure>
      <div role="group" aria-label="ChaosKraken views" className="-mx-1 flex flex-wrap gap-1 p-1">
        {VIEWS.map((v, i) => (
          <button
            key={v.name}
            type="button"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            className="min-h-11 shrink-0 rounded-md px-3 font-mono text-[13px] text-dim transition-colors hover:text-fg aria-pressed:bg-raised aria-pressed:text-fg"
          >
            {v.name}
          </button>
        ))}
      </div>
      <div className="relative mt-2 aspect-[16/10] overflow-hidden rounded-lg border border-line bg-[#1a1b26]">
        {view.src ? (
          <Image src={view.src} alt={view.alt} fill sizes="(min-width: 1200px) 1040px, 92vw" className="object-contain" />
        ) : (
          <video
            ref={video}
            className="h-full w-full"
            poster="/chaoskraken/desks-poster.jpg"
            src="/chaoskraken/desks.mp4"
            aria-label="Recording of three agents working at desks in ChaosKraken"
            controls
            muted
            loop
            playsInline
            preload="none"
          />
        )}
      </div>
      <figcaption aria-live="polite" className="mt-3 max-w-3xl text-sm leading-relaxed text-dim">{view.caption}</figcaption>
    </figure>
  );
}
