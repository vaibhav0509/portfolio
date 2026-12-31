"use client";
import dynamic from "next/dynamic";
import { Section } from "./Section";

// Loaded separately so its drag-and-drop library doesn't delay the page. The heights match the editor, so nothing jumps.
const EditorDemo = dynamic(() => import("./EditorDemo").then((m) => m.EditorDemo), {
  ssr: false,
  loading: ({ error }) => (
    <div className="grid min-h-[746px] place-items-center rounded-2xl border border-line bg-panel p-6 text-center text-dim md:min-h-[512px]">
      <p role="status">{error ? "The editor didn't load. Reload the page to try again." : "Loading the editor…"}</p>
    </div>
  ),
});

export function Lab() {
  return (
    <Section
      id="lab"
      number="03"
      title="Interactive lab"
      intro="Engineering ideas you can interact with, not just read about. This is a stripped-down version of the enterprise email editor I spent two years building."
    >
      <EditorDemo />
    </Section>
  );
}
