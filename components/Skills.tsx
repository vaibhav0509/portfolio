"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, Sparkles, Wand2, Server } from "lucide-react";
import { MouseEvent, useRef } from "react";

const SKILLS = [
  {
    icon: Code2,
    title: "React & TypeScript",
    description:
      "Component architecture, hooks, custom state primitives, strict types. Five years of writing it and refactoring my own past mistakes.",
    points: ["React 18 · Next.js · Vite", "Type-safe API contracts", "Custom hooks · Context patterns"],
    accent: "from-brand-500 to-blue-500",
    dotColor: "bg-brand-400",
  },
  {
    icon: Wand2,
    title: "CSS & Animation",
    description:
      "Layouts that don't break. Motion that has reason. Designs that translate cleanly from Figma into code that holds up under real content.",
    points: ["Tailwind · CSS Modules · Stylex", "Framer Motion · GSAP", "Responsive · Accessible · Dark mode"],
    accent: "from-pink-500 to-rose-500",
    dotColor: "bg-pink-400",
  },
  {
    icon: Server,
    title: "Node.js & APIs",
    description:
      "Backend-for-frontend layers, REST and SSE consumption, auth flows, third-party integrations. The full surface between the UI and the database.",
    points: ["Node · Express · FastAPI", "REST · SSE · WebSockets", "Auth · Caching · Rate limiting"],
    accent: "from-amber-500 to-orange-500",
    dotColor: "bg-amber-400",
  },
  {
    icon: Sparkles,
    title: "AI Engineering",
    description:
      "Newest chapter — last 6 months. Built RAG pipelines, ReAct agents, multi-agent orchestration, vector DB integrations from scratch.",
    points: ["RAG · Vector search · Embeddings", "ReAct · Multi-agent pipelines", "Ollama · Groq · ChromaDB"],
    accent: "from-violet-500 to-purple-500",
    dotColor: "bg-violet-400",
  },
];

function TiltCard({ skill, index }: { skill: (typeof SKILLS)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 18 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 18 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = skill.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group bg-gray-900 border border-gray-800 rounded-3xl p-7 overflow-hidden"
    >
      {/* Animated gradient on hover */}
      <div
        className={`absolute -top-px -right-px w-32 h-32 bg-gradient-to-bl ${skill.accent} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl pointer-events-none`}
      />

      {/* Icon */}
      <div
        style={{ transform: "translateZ(40px)" }}
        className="relative inline-flex"
      >
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${skill.accent} flex items-center justify-center shadow-lg`}
        >
          <Icon size={20} className="text-white" />
        </div>
      </div>

      {/* Title */}
      <h3
        style={{ transform: "translateZ(30px)" }}
        className="text-xl font-bold text-white mt-5"
      >
        {skill.title}
      </h3>

      {/* Description */}
      <p
        style={{ transform: "translateZ(20px)" }}
        className="text-sm text-gray-300 leading-relaxed mt-3"
      >
        {skill.description}
      </p>

      {/* Tech list */}
      <ul
        style={{ transform: "translateZ(15px)" }}
        className="mt-5 space-y-2.5"
      >
        {skill.points.map((p) => (
          <li key={p} className="text-[13px] text-gray-300 flex items-center gap-2.5">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${skill.dotColor} shadow-[0_0_8px_currentColor]`} />
            {p}
          </li>
        ))}
      </ul>

      {/* Number */}
      <div
        style={{ transform: "translateZ(10px)" }}
        className="absolute top-6 right-6 font-mono text-[10px] text-gray-700"
      >
        0{index + 1}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section className="bg-gray-950 py-32 relative overflow-hidden">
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
            02 — Skills
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black text-white leading-[1.1] max-w-3xl"
        >
          The stack I think in.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-500 mt-5 text-base max-w-xl"
        >
          Move your cursor across the cards — each one tilts in 3D, because the
          fastest way to show I care about details is to build them.
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-6 mt-16">
          {SKILLS.map((s, i) => (
            <TiltCard key={s.title} skill={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
