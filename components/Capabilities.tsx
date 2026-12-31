import { Section } from "./Section";

const GROUPS = [
  {
    title: "Frontend engineering",
    skills: "React, TypeScript, Next.js, state management, frontend architecture, accessibility, performance, testing",
    proof: "Enterprise email editor, and the lab above",
  },
  {
    title: "AI engineering",
    skills: "LLM integration, retrieval-augmented generation, agent systems, MCP, streaming, model fallback, evaluation",
    proof: "Journey Agent, AI Studio",
  },
  {
    title: "Backend and infrastructure",
    skills: "Node, Python, FastAPI, REST, server-sent events, Postgres, pgvector, Docker, Railway",
    proof: "Journey Agent, AI Studio",
  },
  {
    title: "Developer tooling",
    skills: "Rust, terminal interfaces, browser automation, agent observability, developer experience",
    proof: "ChaosKraken",
  },
];

export function Capabilities() {
  return (
    <Section id="capabilities" number="04" title="Technical capabilities">
      <dl data-reveal className="divide-y divide-line border-y border-line">
        {GROUPS.map((g) => (
          <div key={g.title} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-16">
            <dt className="text-lg font-medium">{g.title}</dt>
            <dd className="leading-relaxed text-dim">
              {g.skills}
              <span className="mt-1 block text-sm">Used in: <span className="text-fg">{g.proof}</span></span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
