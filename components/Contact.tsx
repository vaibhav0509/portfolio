"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, GitFork, AtSign } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const SOCIALS = [
  {
    icon: Mail,
    label: "Email",
    href: "mailto:vaibhav.mishra0509@gmail.com",
    username: "vaibhav.mishra0509",
    domain: "@gmail.com",
    note: "Best for long thoughts, project pitches, or just to say hi.",
    accent: "from-brand-500 to-blue-500",
    iconBg: "bg-brand-50",
    iconColor: "text-brand-600",
  },
  {
    icon: AtSign,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vaibhav-mishra0509/",
    username: "vaibhav-mishra0509",
    domain: "/in/",
    note: "The polished resume version of me. Recruiters welcome.",
    accent: "from-sky-500 to-blue-600",
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  {
    icon: GitFork,
    label: "GitHub",
    href: "https://github.com/vaibhav0509",
    username: "vaibhav0509",
    domain: "github.com/",
    note: "Side projects, late-night commits, and the receipts.",
    accent: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-white py-32 relative overflow-hidden"
    >
      {/* Background ornament */}
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-brand-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-pink-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10">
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
            06 — Contact
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-[0.95] max-w-4xl"
        >
          Say hi.<br />
          <span className="text-brand-500">Or just look around.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-500 mt-6 max-w-xl text-base"
        >
          Not actively job-hunting, not pitching anything. Just building in
          public and happy to talk shop — frontend, AI, weird side projects,
          whatever.
        </motion.p>

        {/* Socials grid */}
        <div className="grid sm:grid-cols-3 gap-5 mt-14">
          {SOCIALS.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative bg-white border border-gray-200 rounded-3xl p-7 overflow-hidden hover:shadow-2xl hover:shadow-gray-900/10 transition-shadow"
            >
              {/* Top gradient bar — animates in on hover */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.accent} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}
              />

              {/* Soft glow blob */}
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${s.accent} rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 pointer-events-none`}
              />

              {/* Index number */}
              <span className="absolute top-5 right-5 font-mono text-[10px] tracking-widest text-gray-300 group-hover:text-gray-400 transition-colors">
                0{i + 1}
              </span>

              {/* Icon */}
              <div className="relative">
                <div
                  className={`w-14 h-14 rounded-2xl ${s.iconBg} group-hover:bg-gradient-to-br ${s.accent} flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}
                >
                  <s.icon
                    size={22}
                    className={`${s.iconColor} group-hover:text-white transition-colors duration-300`}
                  />
                </div>
              </div>

              {/* Label */}
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-gray-400 mt-6">
                {s.label}
              </p>

              {/* Username — own line, breaks gracefully */}
              <p className="text-base sm:text-lg font-bold text-gray-900 mt-2 leading-snug break-all">
                {s.username}
              </p>

              {/* Domain — secondary line */}
              <p className="text-[11px] font-mono text-gray-400 mt-1 truncate">
                {s.domain}
              </p>

              {/* Note */}
              <p className="text-sm text-gray-500 mt-4 leading-relaxed min-h-[40px]">
                {s.note}
              </p>

              {/* Footer with CTA */}
              <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-100 group-hover:border-gray-200 transition-colors">
                <span className="text-xs font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">
                  Open
                </span>
                <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-gray-900 flex items-center justify-center transition-colors">
                  <ArrowUpRight
                    size={14}
                    className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Big CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <MagneticButton
            href="mailto:vaibhav.mishra0509@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 hover:bg-brand-500 text-white text-base font-semibold rounded-full transition-colors cursor-pointer shadow-xl"
          >
            <Mail size={16} />
            Drop me a line
            <ArrowUpRight size={16} />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
