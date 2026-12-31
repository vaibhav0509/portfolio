import { AiStudio } from "./AiStudio";
import { ChaosKraken } from "./ChaosKraken";
import { JourneyAgentCard } from "./JourneyAgentCard";
import { Section } from "./Section";

const TIMELINE = [
  { title: "The dumb chatbot", desc: "A PDF uploader and a vector database. It worked. I didn't fully know why." },
  { title: "Understanding embeddings", desc: "Plotted the embedding space in 2D. Suddenly I could see what “semantic similarity” meant." },
  { title: "Beyond naive retrieval", desc: "Hybrid search, HyDE and multi-query, with evaluation metrics to compare them." },
  { title: "Going agentic", desc: "The ReAct pattern from scratch, with web search, calculator and document tools." },
  { title: "Visual orchestration", desc: "A drag-and-drop workflow builder that runs as a graph." },
  { title: "Multi-agent pipelines", desc: "Specialised agents that pass context along, each streaming live." },
];

export function Work() {
  return (
    <Section
      id="work"
      number="01"
      title="Selected work"
      intro="Products and experiments exploring the intersection of frontend engineering, artificial intelligence and developer infrastructure."
    >
      <ChaosKraken />
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <JourneyAgentCard />
        <AiStudio />
      </div>

      <div data-reveal className="mt-16">
        <h3 className="text-2xl font-semibold tracking-[-0.02em]">How AI Studio came together, month by month</h3>
        <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {TIMELINE.map((t, i) => (
            <li key={t.title} className="border-l-2 border-line pl-5">
              <p className="text-sm text-glow">Month {i + 1}</p>
              <h4 className="mt-1 font-medium">{t.title}</h4>
              <p className="mt-1 text-[15px] leading-relaxed text-dim">{t.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
