import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CaseStudy, type Study } from "./CaseStudy";
import { KrakenViews } from "./KrakenViews";

// Every claim here comes from the ChaosKraken repository: README.md, docs/ARCHITECTURE.md and PROGRESS.md (31 Dec 2026).
const FEATURES = [
  { title: "Real agents, real terminals", body: "Up to four sessions run side by side, each in its own pseudo-terminal. Hidden ones keep working." },
  { title: "You stay in charge", body: "It shows who needs approval. It never approves a tool or types a prompt for you." },
  { title: "A shared noticeboard", body: "Agents post notices and claim tasks over MCP. Only one can win a claim." },
  { title: "Replay without the secrets", body: "Sessions replay from event metadata. Prompts, replies, commands and files are never recorded." },
];

const STUDY: Study = {
  problem: "Run several coding agents at once and you lose track of who is working, who is waiting for you and who picked up what.",
  solution: "One terminal workspace where each agent has a desk. Hook events drive five views of the same state, and a small MCP server gives the agents a board to coordinate through.",
  challenges: [
    "A session that floods its output must not freeze the screen or fill memory, so each one has its own reader thread and a bounded queue.",
    "Agents race for the same task. The board is one locked file per repository, tested with eight processes competing for twenty tasks.",
    "Seeking a replay has to land on the same state from either direction, so every frame is rebuilt from events and checked by tests.",
  ],
  decisions: [
    "Live, demo and replay share one model, so the demo draws what the real pipeline draws.",
    "Terminal content has no path to the event log. It is drawn and forgotten.",
    "A cloned project can never choose which program runs: launch settings are read only from the user's own config.",
  ],
  flow: ["Coding agents", "Hooks and MCP", "Event router", "Shared model", "Five views"],
  stack: "Rust, Ratatui, portable-pty and MCP over stdio, with event decoding from the open-source Pixtuoid libraries. Run with real Claude Code sessions on macOS; other agents are supported in the launcher but not yet verified.",
};

export function ChaosKraken() {
  return (
    <article data-reveal className="overflow-hidden rounded-2xl border border-line bg-panel">
      <div className="p-6 sm:p-8 lg:p-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <Image src="/chaoskraken/logo.svg" alt="" width={52} height={48} unoptimized />
              <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold tracking-[-0.03em]">
                Chaos<span className="text-glow">Kraken</span>
              </h3>
            </div>
            <p className="mt-4 text-xl font-medium">Orchestrate Chaos.</p>
            <p className="mt-2 max-w-xl text-[17px] leading-relaxed text-dim">
              A terminal-native workspace for running, observing and coordinating AI coding agents.
            </p>
          </div>
          <a href="https://github.com/vaibhav0509/ChaosKraken" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            View on GitHub <ArrowUpRight size={16} aria-hidden className="go-out" />
          </a>
        </div>

        <div className="mt-8"><KrakenViews /></div>

        <ul className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <li key={f.title}>
              <h4 className="font-medium">{f.title}</h4>
              <p className="mt-1 text-[15px] leading-relaxed text-dim">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
      <CaseStudy name="ChaosKraken" study={STUDY} wide />
    </article>
  );
}
