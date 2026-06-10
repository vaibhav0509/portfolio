"use client";
import {
  motion, AnimatePresence, useScroll, useTransform,
  useMotionValue, useSpring, useMotionTemplate, useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

const MESSAGES = [
  "Hey! 👋 Welcome in — make yourself at home.",
  "Click me again — I've got more lines.",
  "Watch me — I walk along the edges as you scroll.",
  "Pro tip: try the drag-and-drop demo below. It's interactive.",
  "Why did the developer cross the road? To avoid centering a div.",
  "I'm a frontend dev who learned RAG. It was quite a journey.",
  "Did you know I'm built with framer-motion and a lot of patience?",
  "Fun fact — this mascot took longer to build than the hero section.",
  "There are 10 kinds of people in the world. Those who get binary jokes, and those who don't.",
  "I once tried to learn machine learning. Six months later, here we are.",
  "Hard things in frontend: naming things, centering a div, and writing this joke.",
  "Vaibhav is currently obsessed with embeddings. Please send help.",
  "If you scroll all the way to the bottom, I'll meet you there.",
];

const HELLOS = [
  "Hi! Click me 👋",
  "Hello there — over here!",
  "psst — try clicking me",
];

// Path along the SIDES of the screen — character walks in the gutters
// alternating right (96%) and left (4%) so it never sits over content
const PATH_X        = [96,  96,   4,    4,    96,  96,   4   ];
const PATH_Y        = [85,  35,   25,   75,   50,  15,   85  ];
const PATH_PROGRESS = [0,   0.18, 0.36, 0.54, 0.72, 0.88, 1   ];

export function Mascot() {
  const [open, setOpen]         = useState(false);
  const [message, setMessage]   = useState(0);
  const [hint, setHint]         = useState(true);
  const [blinking, setBlinking] = useState(false);
  const [pressed, setPressed]   = useState(false);
  const [bubbleSide, setBubbleSide] = useState<"left" | "right">("left");
  const [hasMounted, setHasMounted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // ── Scroll-driven movement ───────────────────────────────────────────────
  const { scrollYProgress } = useScroll();
  const xPct = useTransform(scrollYProgress, PATH_PROGRESS, PATH_X);
  const yPct = useTransform(scrollYProgress, PATH_PROGRESS, PATH_Y);

  const xSpring = useSpring(xPct, { stiffness: 50, damping: 18, mass: 1 });
  const ySpring = useSpring(yPct, { stiffness: 50, damping: 18, mass: 1 });

  // Velocity → which way to face + tilt
  const xVelocity = useVelocity(xSpring);
  const facing = useTransform(xVelocity, [-50, -1, 1, 50], [-1, -1, 1, 1]); // -1 = facing left, 1 = facing right
  const tilt = useTransform(xVelocity, [-30, 30], [-6, 6]);
  const tiltSpring = useSpring(tilt, { stiffness: 180, damping: 20 });
  const scaleX = useTransform(facing, (v) => v < 0 ? -1 : 1);

  const left = useMotionTemplate`${xSpring}%`;
  const top  = useMotionTemplate`${ySpring}%`;

  // ── Eye tracking ─────────────────────────────────────────────────────────
  const eyeOffsetX = useMotionValue(0);
  const eyeOffsetY = useMotionValue(0);
  const eyeX = useSpring(eyeOffsetX, { stiffness: 240, damping: 22 });
  const eyeY = useSpring(eyeOffsetY, { stiffness: 240, damping: 22 });

  useEffect(() => {
    setHasMounted(true);
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / 70;
      const dy = (e.clientY - cy) / 70;
      eyeOffsetX.set(Math.max(-2, Math.min(2, dx)));
      eyeOffsetY.set(Math.max(-1.5, Math.min(1.5, dy)));

      const onRight = rect.left + rect.width / 2 > window.innerWidth / 2;
      setBubbleSide(onRight ? "left" : "right");
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [eyeOffsetX, eyeOffsetY]);

  // ── Blink ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const blink = () => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 140);
    };
    const id = setInterval(blink, 3000 + Math.random() * 2200);
    return () => clearInterval(id);
  }, []);

  // ── Auto-hide hint and dismiss messages ──────────────────────────────────
  useEffect(() => {
    const id = setTimeout(() => setHint(false), 6000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => setOpen(false), 5500);
    return () => clearTimeout(id);
  }, [open, message]);

  const handleClick = () => {
    setHint(false);
    setPressed(true);
    setTimeout(() => setPressed(false), 220);
    if (open) {
      setMessage((m) => (m + 1) % MESSAGES.length);
    } else {
      setMessage(Math.floor(Math.random() * MESSAGES.length));
      setOpen(true);
    }
  };

  if (!hasMounted) return null;

  return (
    <motion.div
      ref={containerRef}
      style={{
        left,
        top,
        translateX: "-50%",
        translateY: "-50%",
        rotate: tiltSpring,
      }}
      className="fixed z-[9000] pointer-events-none w-[64px] h-[88px] hidden md:block"
    >
      {/* Speech bubble — anchored to character, flips side based on screen position */}
      <AnimatePresence>
        {(open || hint) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 8 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
            className={`absolute top-1/2 -translate-y-1/2 pointer-events-none ${
              bubbleSide === "left" ? "right-full mr-5" : "left-full ml-5"
            }`}
          >
            <div
              className={`relative bg-gray-900 border border-gray-700 text-white text-[13px] sm:text-sm font-medium leading-relaxed rounded-2xl px-5 py-3.5 w-[260px] sm:w-[320px] shadow-2xl shadow-brand-500/20 ${
                bubbleSide === "left" ? "rounded-br-md" : "rounded-bl-md"
              }`}
            >
              {open
                ? MESSAGES[message]
                : HELLOS[Math.floor(Math.random() * HELLOS.length)]}
              {/* Tail */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-gray-900 border-gray-700 rotate-45 ${
                  bubbleSide === "left"
                    ? "-right-1.5 border-r border-t"
                    : "-left-1.5 border-l border-b"
                }`}
              />
              {open && (
                <p className="text-[10px] font-mono text-gray-500 mt-2 pt-2 border-t border-gray-800">
                  click me for the next one →
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character — flips horizontally based on walking direction */}
      <motion.button
        onClick={handleClick}
        animate={{
          y: [0, -3, 0],
          rotate: pressed ? [0, -8, 8, 0] : 0,
        }}
        transition={{
          y: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 0.4 },
        }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto relative cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/40 rounded-full"
        aria-label="Mascot — click to interact"
      >
        {/* Soft glow */}
        <div className="absolute inset-0 bg-brand-500 rounded-full blur-xl opacity-25 scale-90" />

        {/* SVG Human */}
        <motion.svg
          width="64"
          height="88"
          viewBox="0 0 64 88"
          className="relative z-10 drop-shadow-xl"
          style={{ scaleX }}
        >
          <defs>
            <linearGradient id="shirt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b88fa" />
              <stop offset="100%" stopColor="#4f6ef7" />
            </linearGradient>
            <linearGradient id="pants" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          {/* Hair — back layer */}
          <path
            d="M 13 22 Q 12 6 32 5 Q 52 6 51 22 Q 51 26 49 28 L 15 28 Q 13 26 13 22 Z"
            fill="#1f2937"
          />

          {/* Face */}
          <ellipse cx="32" cy="22" rx="14" ry="15" fill="#f5d6b3" stroke="#0f172a" strokeWidth="1.4" />

          {/* Hair — front fringe */}
          <path
            d="M 18 16 Q 26 9 32 14 Q 38 9 46 16 Q 46 20 41 18 Q 36 16 32 19 Q 28 16 23 18 Q 18 20 18 16 Z"
            fill="#1f2937"
          />

          {/* Eyebrows */}
          <line x1="25" y1="20" x2="29" y2="20" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="35" y1="20" x2="39" y2="20" stroke="#0f172a" strokeWidth="1.2" strokeLinecap="round" />

          {/* Eyes (with tracking + blink) */}
          <motion.g style={{ x: eyeX, y: eyeY }}>
            <motion.circle
              cx="27" cy="24" r={blinking ? 0.4 : 1.6}
              fill="#0f172a"
            />
            <motion.circle
              cx="37" cy="24" r={blinking ? 0.4 : 1.6}
              fill="#0f172a"
            />
          </motion.g>

          {/* Cheeks (blush) */}
          <ellipse cx="22" cy="28" rx="2" ry="1.2" fill="#fda4af" opacity="0.6" />
          <ellipse cx="42" cy="28" rx="2" ry="1.2" fill="#fda4af" opacity="0.6" />

          {/* Mouth */}
          {open ? (
            <path d="M 28 30 Q 32 34 36 30" stroke="#0f172a" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M 28 30 Q 32 32.5 36 30" stroke="#0f172a" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          )}

          {/* Neck */}
          <rect x="29" y="36" width="6" height="4" fill="#f5d6b3" stroke="#0f172a" strokeWidth="1" />

          {/* Body / shirt */}
          <rect x="20" y="40" width="24" height="20" rx="4" fill="url(#shirt)" stroke="#0f172a" strokeWidth="1.4" />

          {/* Shirt collar detail */}
          <path d="M 29 40 L 32 44 L 35 40" stroke="#0f172a" strokeWidth="1.2" fill="none" />

          {/* Arms — swing while walking */}
          <motion.g
            style={{ originX: "17px", originY: "42px" }}
            animate={{ rotate: [12, -18, 12] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="14" y="41" width="6" height="16" rx="2.5" fill="url(#shirt)" stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="17" cy="59" r="3" fill="#f5d6b3" stroke="#0f172a" strokeWidth="1.2" />
          </motion.g>

          <motion.g
            style={{ originX: "47px", originY: "42px" }}
            animate={{ rotate: [-18, 12, -18] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="44" y="41" width="6" height="16" rx="2.5" fill="url(#shirt)" stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="47" cy="59" r="3" fill="#f5d6b3" stroke="#0f172a" strokeWidth="1.2" />
          </motion.g>

          {/* Legs — opposite phase swing */}
          <motion.g
            style={{ originX: "27px", originY: "60px" }}
            animate={{ rotate: [-18, 12, -18] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="24" y="60" width="6" height="18" rx="2" fill="url(#pants)" />
            {/* Shoe */}
            <ellipse cx="27" cy="80" rx="5" ry="2.5" fill="#0f172a" />
          </motion.g>

          <motion.g
            style={{ originX: "37px", originY: "60px" }}
            animate={{ rotate: [12, -18, 12] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="34" y="60" width="6" height="18" rx="2" fill="url(#pants)" />
            <ellipse cx="37" cy="80" rx="5" ry="2.5" fill="#0f172a" />
          </motion.g>
        </motion.svg>
      </motion.button>
    </motion.div>
  );
}
