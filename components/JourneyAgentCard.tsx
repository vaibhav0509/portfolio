import { ArrowUpRight, MousePointer2 } from "lucide-react";
import { CaseStudy, type Study } from "./CaseStudy";
import { TryWalkthrough } from "./TryWalkthrough";

// Facts from the Journey-AGENT repository. Widget size: the live widget.js, 40,011 bytes on 31 Dec 2026.
const STUDY: Study = {
  problem: "Help pages explain what to do, but people still have to find the right button themselves.",
  solution: "A person records the walkthrough, the model picks which recording fits the question, and code plays it on the page. Nothing moves until the visitor clicks.",
  challenges: [
    "Finding the right element on a page that has changed: each step has fallback selectors and re-finds the visitor if they wander off.",
    "Surviving page loads: progress is saved, so a walkthrough resumes where it stopped.",
    "Living inside someone else's site: one 40 KB file, no third-party dependencies, and errors never reach the host page.",
  ],
  decisions: [
    "It never sends, deletes or pays, in any mode, and never types into password or payment fields.",
    "Answers cite their sources, from hybrid vector and full-text search.",
    "Walkthroughs are recorded in a live browser in the dashboard and must pass a test before they are saved.",
  ],
  flow: ["Question", "Hybrid search", "Model picks a walkthrough", "Visitor accepts", "Widget plays it"],
  stack: "TypeScript, Node, React, Playwright, Postgres with pgvector. Hosted on Railway.",
};

export function JourneyAgentCard() {
  return (
    <article data-reveal className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel">
      {/* What a visitor sees: a cursor travels to the button and a step bubble explains it. */}
      <div aria-hidden className="relative h-64 border-b border-line bg-raised p-6 sm:h-72 sm:p-8">
        <div className="space-y-2.5">
          <div className="h-2.5 w-2/3 rounded bg-white/10" />
          <div className="h-2.5 w-1/2 rounded bg-white/10" />
        </div>
        <div className="mt-6 flex gap-3">
          <div className="h-9 w-24 rounded-md bg-white/10" />
          <div className="relative">
            <div className="ja-ring flex h-9 items-center rounded-md bg-fg px-4 text-xs font-semibold text-bg shadow-[0_0_0_4px_rgb(167_139_250/0.9)]">
              Get in touch
            </div>
            <MousePointer2 size={22} fill="currentColor" className="ja-cursor absolute -bottom-3 right-2 text-glow drop-shadow" />
          </div>
        </div>
        <div className="ja-bubble absolute inset-x-6 bottom-6 rounded-lg bg-fg p-4 text-bg sm:inset-x-8 sm:bottom-8">
          <p className="text-xs text-zinc-600">Step 1 of 3</p>
          <p className="mt-0.5 text-sm">Click Get in touch to jump to the contact section.</p>
        </div>
      </div>

      <div className="flex-1 p-6 sm:p-8">
        <h3 className="text-[1.75rem] font-semibold tracking-[-0.03em]">Journey Agent</h3>
        <p className="mt-3 text-[17px] leading-relaxed text-dim">
          An assistant any website can add with one script tag. Ask it how, and it shows you on the page itself.
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-4 text-[15px] leading-relaxed text-dim marker:text-muted">
          <li>Answers in chat, then offers a walkthrough when one fits</li>
          <li>Moves a cursor to the right button and narrates each step</li>
          <li>Takes questions by voice and reads answers aloud</li>
        </ul>
        <div className="mt-7"><TryWalkthrough /></div>
        <a href="https://github.com/vaibhav0509/Journey-AGENT" target="_blank" rel="noopener noreferrer" className="link mt-5 inline-flex min-h-11 items-center gap-1 text-[15px]">
          View source <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>
      <CaseStudy name="Journey Agent" study={STUDY} />
    </article>
  );
}
