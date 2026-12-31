"use client";
import { Reorder, AnimatePresence, MotionConfig, useDragControls } from "framer-motion";
import {
  Type, AlignLeft, MousePointerClick, Image as ImageIcon,
  Minus, Trash2, GripVertical, Plus, ChevronUp, ChevronDown,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type BlockType = "heading" | "text" | "button" | "image" | "divider";

interface Block {
  id: string;
  type: BlockType;
}

const PALETTE: { type: BlockType; label: string; icon: React.ElementType }[] = [
  { type: "heading", label: "Heading", icon: Type },
  { type: "text", label: "Text", icon: AlignLeft },
  { type: "button", label: "Button", icon: MousePointerClick },
  { type: "image", label: "Image", icon: ImageIcon },
  { type: "divider", label: "Divider", icon: Minus },
];

const INITIAL: Block[] = [
  { id: "b1", type: "heading" },
  { id: "b2", type: "text" },
  { id: "b3", type: "button" },
];

const DRAFT_KEY = "editor-draft";

/** The saved draft, or the starting one if there is none or it isn't readable. */
function loadDraft(): Block[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
    if (!Array.isArray(saved)) return INITIAL;
    return saved.filter((b) => typeof b?.id === "string" && PALETTE.some((p) => p.type === b.type));
  } catch {
    return INITIAL;
  }
}

function BlockPreview({ type }: { type: BlockType }) {
  switch (type) {
    case "heading":
      return (
        <div className="space-y-2">
          <div className="h-5 w-2/3 rounded bg-zinc-900" />
          <div className="h-2 w-1/3 rounded-full bg-zinc-300" />
        </div>
      );
    case "text":
      return (
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-zinc-300" />
          <div className="h-2 w-[92%] rounded-full bg-zinc-300" />
          <div className="h-2 w-[78%] rounded-full bg-zinc-300" />
        </div>
      );
    case "button":
      return (
        <div className="inline-flex rounded-md bg-accent px-4 py-2.5">
          <div className="h-2 w-14 rounded-full bg-white" />
        </div>
      );
    case "image":
      return (
        <div className="flex aspect-[4/1] items-center justify-center rounded bg-zinc-200">
          <ImageIcon className="text-zinc-400" size={20} />
        </div>
      );
    case "divider":
      return <div className="h-px bg-zinc-300" />;
  }
}

interface ItemProps {
  block: Block;
  index: number;
  count: number;
  onMove: (by: -1 | 1) => void;
  onRemove: () => void;
}

const ACTION = "grid h-9 w-9 place-items-center rounded text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 aria-disabled:opacity-30";

function EditorBlock({ block, index, count, onMove, onRemove }: ItemProps) {
  const drag = useDragControls();
  const name = `${block.type}, block ${index + 1} of ${count}`;
  return (
    // Only the handle starts a drag, so touching a block still scrolls the page.
    <Reorder.Item
      value={block}
      dragListener={false}
      dragControls={drag}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      whileDrag={{ scale: 1.02, boxShadow: "0 16px 32px -12px rgb(0 0 0 / 0.35)", zIndex: 10 }}
      className="relative flex items-center gap-1 rounded-lg border border-zinc-200 bg-white py-3 pl-1 pr-2 focus-within:border-accent hover:border-accent"
    >
      <div
        onPointerDown={(e) => drag.start(e)}
        style={{ touchAction: "none" }}
        className="grid h-11 w-9 shrink-0 cursor-grab place-items-center text-zinc-400 active:cursor-grabbing"
      >
        <GripVertical size={16} aria-hidden />
      </div>
      <div className="min-w-0 flex-1 py-1">
        <p className="mb-2 font-mono text-[11px] text-zinc-500">{block.type}</p>
        <BlockPreview type={block.type} />
      </div>
      <div className="ml-2 flex shrink-0">
        {/* aria-disabled, not disabled: a button that disables itself would drop keyboard focus. */}
        <button type="button" aria-label={`Move up: ${name}`} aria-disabled={index === 0} onClick={() => onMove(-1)} className={ACTION}>
          <ChevronUp size={16} aria-hidden />
        </button>
        <button type="button" aria-label={`Move down: ${name}`} aria-disabled={index === count - 1} onClick={() => onMove(1)} className={ACTION}>
          <ChevronDown size={16} aria-hidden />
        </button>
        <button type="button" aria-label={`Delete: ${name}`} onClick={onRemove} className={ACTION}>
          <Trash2 size={15} aria-hidden />
        </button>
      </div>
    </Reorder.Item>
  );
}

export function EditorDemo() {
  const [blocks, setBlocks] = useState<Block[]>(loadDraft);
  const [message, setMessage] = useState("");
  const canvas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(blocks));
    } catch {
      // storage blocked: the editor still works, the draft just isn't kept
    }
  }, [blocks]);

  const add = (type: BlockType) => {
    setBlocks((prev) => [...prev, { id: `b${Date.now()}-${prev.length}`, type }]);
    setMessage(`Added ${type}.`);
  };
  const move = (from: number, by: -1 | 1) => {
    const to = from + by;
    if (to < 0 || to >= blocks.length) return;
    const next = [...blocks];
    [next[from], next[to]] = [next[to], next[from]];
    setBlocks(next);
    setMessage(`Moved ${blocks[from].type} to position ${to + 1}.`);
  };
  const remove = (block: Block) => {
    setBlocks((prev) => prev.filter((b) => b.id !== block.id));
    setMessage(`Deleted ${block.type}.`);
    canvas.current?.focus({ preventScroll: true }); // the button that had focus is gone
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-hidden rounded-2xl border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line pl-5 pr-2">
          <p className="font-mono text-[13px] text-dim">untitled.draft</p>
          {/* The label is matched by a Journey Agent walkthrough. */}
          <button
            type="button"
            onClick={() => {
              setBlocks(INITIAL);
              setMessage("Editor reset.");
            }}
            className="min-h-11 px-3 font-mono text-[13px] text-dim transition-colors hover:text-fg"
          >
            reset →
          </button>
        </div>

        <div className="grid md:grid-cols-[200px_1fr]">
          <div className="border-b border-line p-4 md:border-b-0 md:border-r">
            <p className="mb-3 text-sm leading-relaxed text-dim">Click a block to add it. Drag its handle or use the arrows to reorder.</p>
            <div className="grid grid-cols-2 gap-1.5 md:grid-cols-1">
              {PALETTE.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => add(item.type)}
                  className="group flex min-h-11 items-center gap-2.5 rounded-lg border border-line bg-raised px-3 text-left text-sm transition-[transform,border-color] hover:border-muted active:scale-[0.98]"
                >
                  <item.icon size={15} aria-hidden className="text-dim" />
                  {item.label}
                  <Plus size={14} aria-hidden className="ml-auto text-muted transition-colors group-hover:text-fg" />
                </button>
              ))}
            </div>
          </div>

          <div ref={canvas} tabIndex={-1} role="group" aria-label="Email draft" className="min-h-[420px] bg-zinc-100 p-4 sm:p-8">
            {blocks.length === 0 ? (
              <div className="flex min-h-[340px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 text-center text-zinc-600">
                <p className="font-medium">This email is empty</p>
                <p className="mt-1 text-sm">Add a block to start it.</p>
              </div>
            ) : (
              <Reorder.Group axis="y" values={blocks} onReorder={setBlocks} className="mx-auto max-w-xl space-y-2">
                <AnimatePresence>
                  {blocks.map((block, i) => (
                    <EditorBlock key={block.id} block={block} index={i} count={blocks.length} onMove={(by) => move(i, by)} onRemove={() => remove(block)} />
                  ))}
                </AnimatePresence>
              </Reorder.Group>
            )}
          </div>
        </div>

        <p className="border-t border-line px-5 py-3 font-mono text-[13px] text-dim">
          {blocks.length} block{blocks.length === 1 ? "" : "s"} · auto-saved in this browser
        </p>
        <p role="status" className="sr-only">{message}</p>
      </div>
    </MotionConfig>
  );
}
