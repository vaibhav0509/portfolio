import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CaseStudy, type Study } from "./CaseStudy";

const STUDY: Study = {
  problem: "I could wire up AI libraries without knowing why they worked, or how to tell when they didn't.",
  solution: "Build each piece by hand: retrieval, agents, orchestration and evaluation, in one app where you can watch every step run.",
  challenges: [
    "Choosing a retrieval strategy on evidence: dense, BM25 hybrid, HyDE and multi-query are compared with the app's own evaluation metrics.",
    "Running a user-drawn workflow: nodes are sorted topologically and each one streams its progress.",
    "Making the invisible visible: a map of the embedding space and a view of exactly what enters the prompt.",
  ],
  decisions: [
    "The same code runs on local models through Ollama or in the cloud through Groq.",
    "ReAct loop and rank fusion written from scratch, because understanding them was the point.",
  ],
  flow: ["Upload", "Chunk", "Embed", "Retrieve", "Re-rank", "Stream the answer"],
  stack: "FastAPI and Python, React and TypeScript, ChromaDB, React Flow, server-sent events. 39 backend tests.",
};

export function AiStudio() {
  return (
    <article data-reveal style={{ "--i": 1 } as React.CSSProperties} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel">
      <div className="relative h-64 border-b border-line bg-raised sm:h-72">
        <Image
          src="/ai-studio-workflow.png"
          alt="AI Studio's workflow builder: a question fans out to document and web search, merges, and becomes an answer."
          fill
          sizes="(min-width: 1024px) 560px, 92vw"
          className="object-cover object-[60%_30%]"
        />
      </div>
      <div className="flex-1 p-6 sm:p-8">
        <h3 className="text-[1.75rem] font-semibold tracking-[-0.03em]">AI Studio</h3>
        <p className="mt-3 text-[17px] leading-relaxed text-dim">
          A full-stack AI workspace I built to learn AI engineering by doing it, instead of reading about it.
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-4 text-[15px] leading-relaxed text-dim marker:text-muted">
          <li>Chat with your documents, with four retrieval strategies</li>
          <li>Draw a workflow and watch each node run</li>
          <li>Chain agents that pass their work along, streamed live</li>
        </ul>
        <div className="mt-7">
          <a href="https://rag-assistant-pro.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open project <ArrowUpRight size={16} aria-hidden className="go-out" />
          </a>
          <p className="mt-3 text-sm text-dim">Runs in the browser, nothing to install.</p>
        </div>
        <a href="https://github.com/vaibhav0509/RAG-Assistant" target="_blank" rel="noopener noreferrer" className="link mt-5 inline-flex min-h-11 items-center gap-1 text-[15px]">
          View source <ArrowUpRight size={14} aria-hidden />
        </a>
      </div>
      <CaseStudy name="AI Studio" study={STUDY} />
    </article>
  );
}
