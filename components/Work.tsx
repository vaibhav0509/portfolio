"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { JourneyAgentCard } from "./JourneyAgentCard";

const TIMELINE = [
  {
    month: "Month 1",
    title: "The dumb chatbot",
    desc: "Wired up a PDF uploader and a vector database. It worked. I didn't fully know why.",
  },
  {
    month: "Month 2",
    title: "Understanding embeddings",
    desc: "Built a 2D PCA visualization of the embedding space. Suddenly I could SEE what 'semantic similarity' meant.",
  },
  {
    month: "Month 3",
    title: "Beyond naive retrieval",
    desc: "Hand-rolled BM25 + Dense hybrid retrieval, HyDE, and Multi-Query with RRF. Wrote evaluation metrics to compare them.",
  },
  {
    month: "Month 4",
    title: "Going agentic",
    desc: "Implemented the ReAct pattern from scratch — Thought, Action, Observation loops. Hooked up DuckDuckGo, calculator, and document tools.",
  },
  {
    month: "Month 5",
    title: "Visual orchestration",
    desc: "Built a drag-and-drop workflow builder with React Flow. Implemented a DAG executor using Kahn's topological sort.",
  },
  {
    month: "Month 6",
    title: "Multi-agent pipelines",
    desc: "Chained specialized agents that pass context between themselves. Streaming tokens live per agent over SSE.",
  },
];

const HIGHLIGHTS = [
  { label: "Lines of code", value: "~12,000" },
  { label: "Pytest tests", value: "39" },
  { label: "AI tools built", value: "10" },
  { label: "OpenAI dependencies", value: "0" },
];

export function Work() {
  return (
    <section id="work" className="bg-white py-32 relative">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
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
            03 — Featured Work
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black text-gray-900 leading-[1.1] max-w-3xl"
        >
          Two AI products,<br />
          <span className="text-gray-400">built from scratch.</span>
        </motion.h2>

        <JourneyAgentCard />

        {/* Project card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 relative group rounded-3xl overflow-hidden border border-gray-200 bg-gradient-to-br from-gray-50 via-white to-brand-50/30"
        >
          <div className="p-8 sm:p-12">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Live
                  </span>
                  <span className="text-xs text-gray-400 font-mono">
                    2024 — present
                  </span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-black text-gray-900">
                  AI Studio
                </h3>
                <p className="text-gray-500 mt-3 max-w-2xl">
                  A full-stack AI playground I built to learn modern AI
                  engineering — by building it from scratch instead of reading
                  about it.
                </p>
              </div>
              <MagneticButton
                href="https://rag-assistant-pro.vercel.app/"
                external
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-full transition-colors cursor-pointer"
              >
                Open project <ArrowUpRight size={14} />
              </MagneticButton>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-10 border-t border-gray-200">
              {HIGHLIGHTS.map((h) => (
                <div key={h.label}>
                  <p className="text-2xl sm:text-3xl font-black text-gray-900 tabular-nums">
                    {h.value}
                  </p>
                  <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider">
                    {h.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="mt-20">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-10"
          >
            How AI Studio came together →
          </motion.p>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand-500 via-pink-400 to-transparent sm:left-1/2 sm:-translate-x-px" />

            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.month}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex items-start gap-6 sm:gap-12 ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 -translate-y-1 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="w-3 h-3 rounded-full bg-brand-500 ring-4 ring-white shadow-lg"
                    />
                  </div>

                  {/* Content */}
                  <div
                    className={`pl-12 sm:pl-0 sm:w-1/2 ${
                      i % 2 === 0 ? "sm:text-right sm:pr-12" : "sm:pl-12"
                    }`}
                  >
                    <p className="font-mono text-[10px] tracking-[0.3em] text-brand-500 uppercase mb-2">
                      {item.month}
                    </p>
                    <h4 className="text-lg font-bold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="hidden sm:block sm:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Outro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 p-8 sm:p-10 rounded-3xl bg-gray-950 text-center"
        >
          <p className="text-xl sm:text-2xl text-white font-bold max-w-2xl mx-auto leading-relaxed">
            The point was never to build an AI product.<br />
            <span className="text-brand-400">
              It was to stop treating AI as a black box.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
