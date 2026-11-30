"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { TextReveal, CharReveal } from "./TextReveal";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden min-h-screen flex items-center"
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,110,247,0.25) 1px, transparent 1px),linear-gradient(90deg, rgba(79,110,247,0.25) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Animated glow */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -30, 50, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-500 rounded-full opacity-[0.08] blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -60, 50, 0],
          y: [0, 60, -40, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-pink-500 rounded-full opacity-[0.06] blur-3xl pointer-events-none"
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-24 w-full"
      >
        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <p className="font-mono text-[11px] tracking-[0.3em] text-gray-400 uppercase">
            Available · Just showcasing work
          </p>
        </motion.div>

        {/* Name — character reveal */}
        <h1 className="text-[clamp(2.5rem,9vw,7rem)] font-black text-white leading-[0.95] tracking-tight">
          <span className="block">
            <CharReveal delay={0.3}>Vaibhav</CharReveal>
          </span>
          <span className="block text-brand-400">
            <CharReveal delay={0.6}>Mishra.</CharReveal>
          </span>
        </h1>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-10 max-w-2xl"
        >
          <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed">
            <TextReveal delay={1.4}>
              Frontend engineer · 5 years building products users actually enjoy using.
            </TextReveal>
          </p>
          <p className="mt-3 text-base text-gray-500 leading-relaxed">
            <TextReveal delay={1.8}>
              Now building AI products end to end — like the assistant in the corner of this page.
            </TextReveal>
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="flex flex-wrap gap-4 mt-12"
        >
          <MagneticButton
            href="#work"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded-full text-sm shadow-2xl shadow-brand-500/30 transition-colors cursor-pointer"
          >
            See my work <ArrowDown size={15} />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-full text-sm border border-white/10 transition-colors cursor-pointer"
          >
            Get in touch
          </MagneticButton>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-transparent via-white/30 to-white/60"
          />
          <p className="font-mono text-[10px] tracking-[0.3em] text-gray-500 uppercase">
            Scroll
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
