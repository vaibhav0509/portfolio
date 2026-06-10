"use client";
import { motion } from "framer-motion";

interface Props {
  items: string[];
  speed?: number;
  reverse?: boolean;
}

export function Marquee({ items, speed = 30, reverse = false }: Props) {
  const duplicated = [...items, ...items];
  return (
    <div className="overflow-hidden relative">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {duplicated.map((item, i) => (
          <span
            key={i}
            className="text-5xl sm:text-7xl font-black text-white/5 tracking-tight shrink-0"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
