import { ArrowDown, MousePointer2 } from "lucide-react";

// The first three are Vaibhav's own figures, carried over from the previous version of this site.
const STATS = [
  { value: "5+", label: "years building frontends" },
  { value: "50+", label: "components in production" },
  { value: "12", label: "cross-functional teams" },
  { value: "3", label: "products with public source" },
];

const HANDLES = ["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"];

/** The headline shows what it says: a block selected in the editor I built, and the agent's cursor I built after it. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="top-title" className="wrap flex min-h-[min(100svh,900px)] flex-col justify-center pb-14 pt-28">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-dim">Engineer · Builder · Explorer</p>

      <h1
        id="top-title"
        tabIndex={-1}
        className="mt-9 text-[clamp(2.25rem,5.9vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.045em]"
      >
        <span className="relative inline-block">
          I build interfaces.{" "}
          <span aria-hidden className="hero-select pointer-events-none absolute -inset-x-2 -inset-y-0.5 border border-accent sm:-inset-x-4 sm:-inset-y-1">
            {HANDLES.map((h) => (
              <span key={h} className={`absolute h-2 w-2 border border-accent bg-bg ${h}`} />
            ))}
          </span>
        </span>
        <br />
        <span className="mt-3 inline-block sm:mt-5">
          And the intelligence behind{" "}
          <span className="relative inline-block">
            them.
            <span aria-hidden className="hero-cursor pointer-events-none absolute -bottom-3 -right-4 text-glow sm:-bottom-5 sm:-right-5">
              <MousePointer2 className="h-6 w-6 sm:h-9 sm:w-9" fill="currentColor" strokeWidth={1} />
            </span>
          </span>
        </span>
      </h1>

      <p className="mt-12 max-w-xl text-lg leading-relaxed text-dim">
        I&apos;m <strong className="font-medium text-fg">Vaibhav Mishra</strong>, a software engineer building scalable
        frontend architectures, AI agents and developer tools.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#work" className="btn btn-primary">
          See my work <ArrowDown size={16} aria-hidden className="go-down" />
        </a>
        <a href="#contact" className="btn btn-quiet">Get in touch</a>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm text-dim">{s.label}</dt>
            <dd className="text-2xl font-semibold tabular-nums tracking-tight">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
