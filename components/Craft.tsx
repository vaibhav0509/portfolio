"use client";
import { motion } from "framer-motion";
import { Marquee } from "./Marquee";

const PRINCIPLES = [
  {
    n: "P1",
    title: "Motion has meaning",
    body: "Animation is feedback, not decoration. Every transition should answer 'where did this come from?' or 'what happens next?'",
  },
  {
    n: "P2",
    title: "Empty states matter",
    body: "The first thing a new user sees is the empty state. If it's blank, you've already lost them.",
  },
  {
    n: "P3",
    title: "Accessibility isn't optional",
    body: "Keyboard navigation, screen reader labels, focus rings, prefers-reduced-motion. All of it. Always.",
  },
  {
    n: "P4",
    title: "Performance is UX",
    body: "A janky 60fps button feels worse than a polished click. Profile before you ship. Then profile again.",
  },
  {
    n: "P5",
    title: "Types are documentation",
    body: "If a TypeScript signature needs a comment to explain it, the signature is wrong.",
  },
  {
    n: "P6",
    title: "Mobile is the default",
    body: "It's not 'responsive design'. It's 'designing for the device most of your users actually use.'",
  },
];

const MARQUEE_ITEMS = [
  "Craft",
  "·",
  "Detail",
  "·",
  "Motion",
  "·",
  "Accessibility",
  "·",
  "Performance",
  "·",
  "Typography",
];

export function Craft() {
  return (
    <section className="bg-gray-950 py-32 relative overflow-hidden">
      {/* Background marquee */}
      <div className="absolute inset-0 flex flex-col justify-center gap-12 pointer-events-none">
        <Marquee items={MARQUEE_ITEMS} speed={60} />
        <Marquee items={MARQUEE_ITEMS} speed={80} reverse />
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-px bg-brand-400" />
          <p className="font-mono text-[11px] tracking-[0.3em] text-brand-400 uppercase">
            05 — Principles
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black text-white leading-[1.1] max-w-3xl mb-16"
        >
          Things I obsess about<br />
          <span className="text-gray-500">when nobody&apos;s watching.</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="bg-gray-900/70 backdrop-blur border border-gray-800 rounded-2xl p-6 hover:border-brand-500/50 transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-[10px] tracking-widest text-gray-600 group-hover:text-brand-400 transition-colors">
                  {p.n}
                </span>
                <span className="text-xs text-gray-700 group-hover:text-gray-400 transition-colors">→</span>
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
