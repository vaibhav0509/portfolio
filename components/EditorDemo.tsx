"use client";
import { motion, Reorder, AnimatePresence } from "framer-motion";
import {
  Type, AlignLeft, MousePointerClick, Image as ImageIcon,
  Minus, Trash2, GripVertical, Plus,
} from "lucide-react";
import { useState } from "react";

type BlockType = "heading" | "text" | "button" | "image" | "divider";

interface Block {
  id: string;
  type: BlockType;
}

const PALETTE: { type: BlockType; label: string; icon: React.ElementType; accent: string }[] = [
  { type: "heading",  label: "Heading",  icon: Type,                 accent: "text-brand-400" },
  { type: "text",     label: "Text",     icon: AlignLeft,            accent: "text-pink-400"  },
  { type: "button",   label: "Button",   icon: MousePointerClick,    accent: "text-amber-400" },
  { type: "image",    label: "Image",    icon: ImageIcon,            accent: "text-violet-400"},
  { type: "divider",  label: "Divider",  icon: Minus,                accent: "text-emerald-400" },
];

const INITIAL: Block[] = [
  { id: "b1", type: "heading" },
  { id: "b2", type: "text" },
  { id: "b3", type: "button" },
];

function BlockPreview({ type }: { type: BlockType }) {
  switch (type) {
    case "heading":
      return (
        <div className="space-y-2">
          <div className="h-5 w-2/3 bg-gray-900 rounded-md" />
          <div className="h-2 w-1/3 bg-gray-300 rounded-full" />
        </div>
      );
    case "text":
      return (
        <div className="space-y-1.5">
          <div className="h-2 w-full bg-gray-300 rounded-full" />
          <div className="h-2 w-[92%] bg-gray-300 rounded-full" />
          <div className="h-2 w-[78%] bg-gray-300 rounded-full" />
        </div>
      );
    case "button":
      return (
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500 rounded-lg">
          <div className="h-2 w-14 bg-white rounded-full" />
        </div>
      );
    case "image":
      return (
        <div className="aspect-[16/8] bg-gradient-to-br from-violet-200 via-pink-200 to-amber-100 rounded-md flex items-center justify-center">
          <ImageIcon className="text-white/70" size={20} />
        </div>
      );
    case "divider":
      return <div className="h-px bg-gray-300" />;
  }
}

export function EditorDemo() {
  const [blocks, setBlocks] = useState<Block[]>(INITIAL);
  const [dragging, setDragging] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const addBlock = (type: BlockType) => {
    setBlocks((prev) => [...prev, { id: `b${Date.now()}`, type }]);
  };
  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };
  const resetBlocks = () => setBlocks(INITIAL);

  return (
    <section className="bg-white py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-px bg-brand-500" />
          <p className="font-mono text-[11px] tracking-[0.3em] text-brand-500 uppercase">
            04 — Interactive demo
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl font-black text-gray-900 leading-[1.1] max-w-3xl"
        >
          A drag-and-drop editor.<br />
          <span className="text-gray-400">Try it — it&apos;s live.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-500 mt-5 text-base max-w-2xl"
        >
          Before AI Studio, I spent two years building an enterprise email
          editor used by thousands of marketers — drag blocks, reorder rows,
          inline editing, autosave, undo/redo. This is a stripped-down version
          you can play with right here.
        </motion.p>

        {/* Demo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white shadow-2xl shadow-gray-200/40 overflow-hidden"
        >
          {/* Toolbar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <p className="ml-4 font-mono text-[11px] text-gray-400">untitled.draft</p>
            </div>
            <button
              onClick={resetBlocks}
              className="text-[11px] font-mono text-gray-400 hover:text-brand-500 transition-colors"
            >
              reset →
            </button>
          </div>

          <div className="grid md:grid-cols-[200px_1fr]">
            {/* Block palette */}
            <div className="border-r border-gray-200 p-4 bg-gray-50/60">
              <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-3 px-2">
                Blocks
              </p>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5">
                {PALETTE.map((item) => (
                  <motion.button
                    key={item.type}
                    onClick={() => addBlock(item.type)}
                    whileHover={{ scale: 1.02, x: 2 }}
                    whileTap={{ scale: 0.97 }}
                    className="group flex items-center gap-2.5 px-3 py-2 bg-white hover:bg-gray-900 border border-gray-200 hover:border-gray-900 rounded-lg transition-all text-left"
                  >
                    <div className="w-7 h-7 rounded-md bg-gray-100 group-hover:bg-white/10 flex items-center justify-center shrink-0 transition-colors">
                      <item.icon size={13} className={`text-gray-600 group-hover:${item.accent}`} />
                    </div>
                    <span className="text-xs font-medium text-gray-700 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                    <Plus size={11} className="ml-auto text-gray-300 group-hover:text-white transition-colors" />
                  </motion.button>
                ))}
              </div>
              <p className="hidden md:block text-[10px] text-gray-400 px-2 mt-4 leading-relaxed">
                Click a block to add it. Drag the handle to reorder.
              </p>
            </div>

            {/* Canvas */}
            <div className="p-6 sm:p-10 min-h-[420px] bg-gray-50/30">
              {blocks.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full min-h-[300px] flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200 rounded-2xl"
                >
                  <p className="text-sm text-gray-400">Canvas is empty</p>
                  <p className="text-xs text-gray-300 mt-1">Pick a block from the left</p>
                </motion.div>
              ) : (
                <Reorder.Group
                  axis="y"
                  values={blocks}
                  onReorder={setBlocks}
                  className="space-y-2"
                >
                  <AnimatePresence>
                    {blocks.map((block) => (
                      <Reorder.Item
                        key={block.id}
                        value={block}
                        onDragStart={() => setDragging(block.id)}
                        onDragEnd={() => setDragging(null)}
                        onMouseEnter={() => setHovered(block.id)}
                        onMouseLeave={() => setHovered(null)}
                        initial={{ opacity: 0, scale: 0.96, y: -6 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, x: 20 }}
                        transition={{ type: "spring", stiffness: 350, damping: 28 }}
                        whileDrag={{
                          scale: 1.02,
                          boxShadow: "0 25px 50px -12px rgba(79,110,247,0.35)",
                          zIndex: 10,
                        }}
                        className={`relative group bg-white border rounded-xl px-4 py-4 sm:px-6 sm:py-5 cursor-grab active:cursor-grabbing transition-colors ${
                          dragging === block.id
                            ? "border-brand-400 shadow-lg"
                            : hovered === block.id
                            ? "border-brand-200"
                            : "border-gray-200"
                        }`}
                      >
                        {/* Drag handle */}
                        <div className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <GripVertical size={14} className="text-gray-300" />
                        </div>

                        {/* Delete */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeBlock(block.id);
                          }}
                          className="absolute right-2 top-2 w-6 h-6 rounded-md bg-white border border-gray-200 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:border-red-300 transition-all"
                        >
                          <Trash2 size={11} className="text-gray-400 hover:text-red-500" />
                        </button>

                        {/* Block type label */}
                        <p className="font-mono text-[9px] uppercase tracking-widest text-gray-300 mb-3">
                          {block.type}
                        </p>

                        <BlockPreview type={block.type} />
                      </Reorder.Item>
                    ))}
                  </AnimatePresence>
                </Reorder.Group>
              )}
            </div>
          </div>

          {/* Footer status bar */}
          <div className="flex items-center justify-between px-5 py-2.5 border-t border-gray-200 bg-white">
            <p className="font-mono text-[10px] text-gray-400 tabular-nums">
              {blocks.length} block{blocks.length === 1 ? "" : "s"} · auto-saved
            </p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <p className="font-mono text-[10px] text-gray-400">in sync</p>
            </div>
          </div>
        </motion.div>

        {/* Footnote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-400"
        >
          <span className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-brand-500" />
            Spring physics
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-pink-500" />
            Reorderable via drag
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-amber-500" />
            Animated add/remove
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-violet-500" />
            Built in &lt; 200 lines
          </span>
        </motion.div>
      </div>
    </section>
  );
}
