import { Section } from "./Section";

// Job titles, dates and awards are left out on purpose until Vaibhav confirms them for public display.
const AREAS = [
  {
    title: "The drag-and-drop email editor",
    body: "Two years on an enterprise editor used by thousands of marketers: dragging blocks, reordering rows, inline editing, autosave, undo and redo. Mostly it was a problem of complex state that had to stay fast.",
    link: { href: "/#lab", label: "Try the small version" },
  },
  {
    title: "Frontend architecture and shared components",
    body: "Reusable component systems and the structure around them, plus integrations that have to behave the same way across several products.",
  },
  {
    title: "AI-powered onboarding",
    body: "Helping new customers get started by asking for what they need. This is where my frontend work and my AI work meet.",
  },
  {
    title: "Ownership beyond the code",
    body: "Taking features from design to production, mentoring other engineers, and working closely with product, design and backend.",
  },
];

export function Experience() {
  return (
    <Section id="experience" number="02" title="Professional experience">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <h3 className="text-3xl font-semibold tracking-[-0.03em]">Brevo</h3>
          <p className="mt-3 max-w-xs leading-relaxed text-dim">
            Building the product side of a marketing and customer relationship platform.
          </p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {AREAS.map((a) => (
            <li key={a.title} data-reveal className="py-7">
              <h4 className="text-xl font-medium tracking-[-0.01em]">{a.title}</h4>
              <p className="mt-2 max-w-2xl leading-relaxed text-dim">{a.body}</p>
              {a.link && <a href={a.link.href} className="link mt-2 inline-flex min-h-11 items-center text-[15px]">{a.link.label}</a>}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
