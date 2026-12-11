"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import type { IconItem } from "@/lib/icons";
import { downloadSvg, getPreviewSvg, svgToJsx } from "./utils";

export function IconDetailModal({ icon, color, onClose }: { icon: IconItem; color: string; onClose: () => void }) {
  const [copied, setCopied] = useState<"svg" | "jsx" | null>(null);
  const copy = (format: "svg" | "jsx") => {
    navigator.clipboard.writeText(format === "svg" ? icon.svg : svgToJsx(icon.svg, icon.name));
    setCopied(format);
    window.setTimeout(() => setCopied(null), 1500);
  };

  return <AnimatePresence>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.96, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 8 }} onClick={(event) => event.stopPropagation()} className="w-full max-w-lg rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-semibold font-mono">{icon.rawName}</h2><div className="mt-1 flex items-center gap-2 text-xs"><span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 capitalize">{icon.variant.replaceAll("-", " ")}</span><span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 capitalize">{icon.category}</span></div></div><button type="button" onClick={onClose} className="rounded-lg px-2.5 py-1 text-xs text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800">Esc</button></div>
        <div className="my-6 flex items-center justify-center rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 py-12"><Image src={`data:image/svg+xml,${encodeURIComponent(getPreviewSvg(icon.svg, color === "currentColor" ? "#ffffff" : color))}`} alt={icon.name} width={64} height={64} unoptimized /></div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => copy("svg")} className="flex-1 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity">{copied === "svg" ? "Copied SVG!" : "Copy SVG"}</button>
          <button type="button" onClick={() => copy("jsx")} className="flex-1 rounded-lg border border-neutral-200 dark:border-neutral-700 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">{copied === "jsx" ? "Copied JSX!" : "Copy React JSX"}</button>
          <button type="button" onClick={() => downloadSvg(icon)} className="rounded-lg border border-neutral-200 dark:border-neutral-700 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">Download</button>
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>;
}
