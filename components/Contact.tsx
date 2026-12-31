import { ArrowUpRight, Mail } from "lucide-react";
import { Section } from "./Section";

const EMAIL = "vaibhav.mishra0509@gmail.com";
const PROFILES = [
  { label: "LinkedIn", handle: "in/vaibhav-mishra0509", href: "https://www.linkedin.com/in/vaibhav-mishra0509/" },
  { label: "GitHub", handle: "vaibhav0509", href: "https://github.com/vaibhav0509" },
];

export function Contact() {
  return (
    <Section
      id="contact"
      number="06"
      title="Let's build something meaningful."
      intro="I'm interested in challenging engineering problems, AI-powered products and opportunities to build thoughtful developer experiences."
    >
      <div data-reveal>
        <a href={`mailto:${EMAIL}`} className="btn btn-primary">
          <Mail size={16} aria-hidden /> Email me
        </a>
        <p className="mt-4 select-all break-all text-dim">{EMAIL}</p>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {PROFILES.map((p) => (
            <li key={p.label}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-16 items-center gap-4 py-4">
                <span className="w-24 text-lg font-medium">{p.label}</span>
                <span className="min-w-0 flex-1 truncate text-dim transition-colors group-hover:text-fg">{p.handle}</span>
                <ArrowUpRight size={18} aria-hidden className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
