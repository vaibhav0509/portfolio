"use client";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-900 py-12 relative overflow-hidden">
      {/* Big background name */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <p className="text-[20vw] sm:text-[15vw] font-black text-white/[0.02] tracking-tighter leading-none whitespace-nowrap">
          VAIBHAV
        </p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-white font-bold text-sm">Vaibhav Mishra</p>
          <p className="text-gray-500 text-xs font-mono mt-0.5">
            frontend dev · building with AI · {new Date().getFullYear()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <p className="font-mono text-[11px] tracking-[0.2em] text-gray-500 uppercase">
            Built with care
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
