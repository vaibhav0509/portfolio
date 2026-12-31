import { ChevronDown } from "lucide-react";

export interface Study {
  problem: string;
  solution: string;
  challenges: string[];
  decisions: string[];
  /** What data passes through, in order. */
  flow: string[];
  stack: string;
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-medium text-fg">{title}</h4>
      <ul className="mt-2 list-disc space-y-2 pl-4 marker:text-muted">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  );
}

export function CaseStudy({ name, study, wide }: { name: string; study: Study; wide?: boolean }) {
  return (
    <details className="group border-t border-line">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-6 text-[15px] font-medium transition-colors hover:bg-raised sm:px-8 [&::-webkit-details-marker]:hidden">
        How {name} works
        <ChevronDown size={18} aria-hidden className="text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className={`grid gap-7 px-6 pb-8 pt-3 text-[15px] leading-relaxed text-dim sm:px-8 ${wide ? "md:grid-cols-2 md:gap-x-12" : ""}`}>
        <div>
          <h4 className="font-medium text-fg">The problem</h4>
          <p className="mt-2">{study.problem}</p>
        </div>
        <div>
          <h4 className="font-medium text-fg">The solution</h4>
          <p className="mt-2">{study.solution}</p>
        </div>
        <List title="Hard parts" items={study.challenges} />
        <List title="Decisions" items={study.decisions} />
        <div className={wide ? "md:col-span-2" : ""}>
          <h4 className="font-medium text-fg">Architecture</h4>
          <ol className="mt-3 flex flex-wrap items-center gap-y-2 font-mono text-xs">
            {study.flow.map((f, i) => (
              <li key={f} className="flex items-center">
                {i > 0 && <span aria-hidden className="px-2 text-glow">→</span>}
                <span className="rounded border border-line bg-raised px-2 py-1 text-fg">{f}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4">{study.stack}</p>
        </div>
      </div>
    </details>
  );
}
