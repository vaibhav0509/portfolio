"use client";
import { motion } from "framer-motion";
import { Counter } from "./Counter";

const STATS = [
  { value: 5, suffix: "+", label: "Years building frontends" },
  { value: 50, suffix: "+", label: "Components shipped to production" },
  { value: 12, suffix: "", label: "Cross-functional teams worked with" },
  { value: 1, suffix: "", label: "Big AI obsession (current)" },
];

export function About() {
  return (
    <section className="bg-white py-32 relative">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-px bg-brand-500" />
          <p className="font-mono text-[11px] tracking-[0.3em] text-brand-500 uppercase">
            01 — About
          </p>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black text-gray-900 leading-[1.1] max-w-3xl"
        >
          I make interfaces that{" "}
          <span className="relative inline-block">
            <span className="relative z-10">feel right.</span>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-1 left-0 right-0 h-3 sm:h-4 bg-brand-200/80 origin-left -z-0"
            />
          </span>
        </motion.h2>

        {/* Story */}
        <div className="grid md:grid-cols-2 gap-10 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-gray-600 text-base leading-relaxed"
          >
            <p>
              I&apos;ve spent five years writing frontend code — the kind where one
              missed transition makes the whole thing feel cheap, and the right
              one makes a product unforgettable.
            </p>
            <p>
              I obsess about the small details. The way a modal closes. The
              timing on a hover state. The empty state that should never have
              been empty. The accessibility no one asked for but everyone
              benefits from.
            </p>
            <p>
              These days I&apos;m taking that craft into AI: a RAG playground built
              from scratch, and Journey Agent, an assistant that shows visitors
              around a site step by step instead of just telling them.
            </p>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="relative group"
              >
                <p className="text-4xl sm:text-5xl font-black text-gray-900 tabular-nums">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="text-xs text-gray-500 mt-1.5 leading-snug">
                  {s.label}
                </p>
                <div className="absolute -bottom-2 left-0 w-8 h-px bg-brand-500 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
