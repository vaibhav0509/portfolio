import { Section } from "./Section";

const PRINCIPLES = [
  { title: "Motion has meaning", body: "Every transition should answer “where did this come from?” or “what happens next?”" },
  { title: "Accessibility isn't optional", body: "Keyboard, screen readers, focus, reduced motion. All of it, always." },
  { title: "Performance is UX", body: "Profile before you ship. Then profile again." },
  { title: "No black boxes", body: "If I depend on something, I want to have built a small one myself." },
];

export function About() {
  return (
    <Section id="about" number="05" title="I make interfaces that feel right.">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal className="max-w-xl space-y-5 text-[17px] leading-relaxed text-dim">
          <p>
            I&apos;ve spent five years writing frontend code, the kind where one missed transition makes the whole thing
            feel cheap. The way a modal closes. The empty state that should never have been empty.
          </p>
          <p>
            Then I got curious about what sits behind the interface. I built a RAG workspace to understand retrieval, an
            agent that guides people around a website, and a terminal office for running coding agents side by side.
          </p>
          <p>I learn hard things by building a working version, then making it something other people can use.</p>
        </div>
        <ul data-reveal className="grid content-start gap-x-10 gap-y-8 sm:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <li key={p.title}>
              <h3 className="font-medium">{p.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-dim">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
