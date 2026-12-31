"use client";
import { useState } from "react";
import { MousePointer2 } from "lucide-react";

declare global {
  interface Window {
    JourneyAgent?: { startJourney(id: string): void };
  }
}

/** The assistant runs on this page, so the card can hand off to it: it shows its usual offer card first. */
export function TryWalkthrough() {
  const [missing, setMissing] = useState(false);
  return (
    <div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => {
          // The widget adds this element only once its server has accepted the site; without it, startJourney does nothing.
          setMissing(!document.querySelector("journey-agent-root"));
          window.JourneyAgent?.startJourney("contact");
        }}
      >
        <MousePointer2 size={16} aria-hidden /> Try a walkthrough on this page
      </button>
      <p role="status" className="mt-3 text-sm text-dim">
        {missing
          ? "The assistant isn't available here. It only runs on www.vaibhav0509.com, and a content blocker can stop it."
          : "Or open the chat in the corner and ask how to get in touch."}
      </p>
    </div>
  );
}
