"use client";
import { motion, useReducedMotion } from "framer-motion";
import { MousePointer2, Sparkles } from "lucide-react";

// Numbers measured from the journey-agent repo on 30 Nov 2026 (source lines, unit + e2e tests, built widget file).
const HIGHLIGHTS = [
  { label: "Lines of code", value: "~8,000" },
  { label: "Automated tests", value: "72" },
  { label: "Widget size", value: "33 KB" },
  { label: "Widget dependencies", value: "0" },
];

const STACK = ["TypeScript", "Node", "React", "Playwright", "Postgres", "pgvector", "Better Auth"];

const FEATURES = [
  "Answers in a chat, then offers a walkthrough when one fits the question",
  "Moves a cursor to the right button, highlights it and narrates each step",
  "“Do it for me” clicks through, but never sends, deletes or pays for you",
  "Walkthroughs are recorded in a live browser inside the dashboard",
  "Talk to it: ask by voice and hear the answer read aloud",
];

declare global {
  interface Window {
    JourneyAgent?: { startJourney(id: string): void };
  }
}

/** The assistant runs on this page, so the card can hand off to it: it shows its usual offer card first. */
function tryIt() {
  window.JourneyAgent?.startJourney("contact");
}

export function JourneyAgentCard() {
  const still = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mt-14 relative rounded-3xl overflow-hidden bg-gray-950 text-white"
    >
      <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-brand-500/20 blur-3xl pointer-events-none" />
      <div className="relative grid lg:grid-cols-[1.15fr_1fr] gap-10 p-8 sm:p-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-0.5 bg-green-400/15 text-green-300 text-[10px] font-bold uppercase tracking-widest rounded-full">
              Live on this site
            </span>
            <span className="text-xs text-gray-500 font-mono">2026 — present</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-black">Journey Agent</h3>
          <p className="text-gray-400 mt-3 max-w-xl leading-relaxed">
            An assistant any website can embed with one script tag. Ask it how to do something and,
            instead of a wall of text, it shows you on the page itself.
          </p>

          <ul className="mt-6 space-y-2.5">
            {FEATURES.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-brand-400" />
                {f}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mt-6">
            {STACK.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-full border border-white/10 text-[11px] font-mono text-gray-400">
                {s}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={tryIt}
            className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-200 text-gray-900 text-sm font-semibold rounded-full transition-colors"
          >
            <Sparkles size={14} /> Try a walkthrough on this page
          </button>
          <p className="mt-2 text-xs text-gray-500">Or open the chat in the corner and ask how to get in touch.</p>
        </div>

        {/* What a visitor sees: a cursor travels to the button, the step bubble explains it. */}
        <div className="relative rounded-2xl bg-white/[0.04] border border-white/10 p-5 min-h-[280px]" aria-hidden="true">
          <div className="flex gap-1.5 mb-5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </div>
          <div className="space-y-2.5">
            <div className="h-2.5 w-2/3 rounded bg-white/10" />
            <div className="h-2.5 w-1/2 rounded bg-white/10" />
          </div>
          <div className="mt-8 flex gap-3">
            <div className="h-9 w-24 rounded-lg bg-white/10" />
            <motion.div
              className="h-9 px-4 rounded-lg bg-brand-500 text-xs font-semibold flex items-center"
              animate={still ? undefined : { boxShadow: ["0 0 0 0 rgba(232,154,0,0)", "0 0 0 4px rgba(232,154,0,0.9)", "0 0 0 4px rgba(232,154,0,0.9)", "0 0 0 0 rgba(232,154,0,0)"] }}
              transition={{ duration: 4, times: [0.3, 0.45, 0.85, 1], repeat: Infinity }}
            >
              Get in touch
            </motion.div>
          </div>
          <motion.div
            className="absolute text-white drop-shadow"
            initial={{ left: "18%", top: "78%" }}
            animate={still ? { left: "62%", top: "52%" } : { left: ["18%", "62%", "62%", "18%"], top: ["78%", "52%", "52%", "78%"] }}
            transition={{ duration: 4, times: [0, 0.35, 0.85, 1], repeat: still ? 0 : Infinity, ease: "easeInOut" }}
          >
            <MousePointer2 size={20} fill="currentColor" />
          </motion.div>
          <motion.div
            className="absolute left-5 right-5 bottom-5 rounded-xl bg-white text-gray-900 p-3.5 shadow-xl"
            initial={{ opacity: still ? 1 : 0, y: 6 }}
            animate={still ? { opacity: 1, y: 0 } : { opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 6] }}
            transition={{ duration: 4, times: [0, 0.4, 0.5, 0.85, 1], repeat: still ? 0 : Infinity }}
          >
            <p className="text-[10px] font-mono text-gray-400">Step 1 of 3</p>
            <p className="text-sm mt-0.5">This takes you to the contact section.</p>
            <div className="flex gap-1.5 mt-2.5">
              <span className="px-2 py-0.5 text-[11px] rounded border border-gray-200">Stop</span>
              <span className="px-2 py-0.5 text-[11px] rounded border border-gray-200">Next</span>
              <span className="px-2 py-0.5 text-[11px] rounded bg-brand-500 text-white">Do it for me</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 px-8 sm:px-12 py-8 border-t border-white/10">
        {HIGHLIGHTS.map((h) => (
          <div key={h.label}>
            <p className="text-2xl sm:text-3xl font-black tabular-nums">{h.value}</p>
            <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">{h.label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
