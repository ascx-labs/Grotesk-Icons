"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { Copy, Download, X } from "lucide-react";
import type { IconItem } from "@/lib/icons";
import { downloadSvg, getExportSvg, getPreviewSvg } from "./utils";
import { toast } from "@/components/toast";
import { ColorPicker } from "./color-picker";
import { SizePicker } from "./size-picker";
import { CodeBlock } from "@/components/hangry-ui/components/code-block";
import { useThemeIconColor } from "@/components/theme-toggle";

export function IconDetailModal({ icon, color, onClose }: { icon: IconItem; color: string; onClose: () => void }) {
  const themeIconColor = useThemeIconColor();
  const [copied, setCopied] = useState<"svg" | null>(null);
  const [previewColor, setPreviewColor] = useState(color);
  const [previewSize, setPreviewSize] = useState(128);
  const copy = (format: "svg") => {
    const exportedSvg = getExportSvg(icon.svg, previewColor === "currentColor" ? themeIconColor : previewColor, previewSize);
    navigator.clipboard.writeText(exportedSvg);
    setCopied(format);
    toast.success(`${format.toUpperCase()} copied to your clipboard.`);
    window.setTimeout(() => setCopied(null), 1500);
  };
  const iconUrl = `https://icon.razeev.com/r/${icon.name}?variant=${encodeURIComponent(icon.variant)}&color=${encodeURIComponent(previewColor)}&size=${previewSize}`;
  const installCommands = {
    bun: `bunx shadcn@latest add ${iconUrl}`,
    npm: `npx shadcn@latest add ${iconUrl}`,
    pnpm: `pnpm dlx shadcn@latest add ${iconUrl}`,
    yarn: `yarn dlx shadcn@latest add ${iconUrl}`,
  };

  return <AnimatePresence>
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.96, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 8 }} onClick={(event) => event.stopPropagation()} className="w-full max-w-lg rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-semibold font-mono">{icon.rawName.charAt(0).toUpperCase() + icon.rawName.slice(1)}</h2><div className="mt-1 flex items-center gap-2 text-xs"><span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 capitalize">{icon.variant.replaceAll("-", " ")}</span><span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 capitalize">{icon.category}</span></div></div><button type="button" onClick={onClose} aria-label="Close modal" className="rounded-md p-2 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"><X className="h-4 w-4" /></button></div>
        <div className="my-6 flex h-64 items-center justify-center overflow-hidden rounded-md border border-dashed border-neutral-300 bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-950"><Image src={`data:image/svg+xml,${encodeURIComponent(getPreviewSvg(icon.svg, previewColor === "currentColor" ? themeIconColor : previewColor))}`} alt={icon.name} width={previewSize} height={previewSize} className="block shrink-0 object-contain" unoptimized /></div>
        <div className="mb-6 grid grid-cols-1 gap-4 rounded-md border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:grid-cols-[1fr_auto] sm:items-end"><ColorPicker color={previewColor} onColorChange={setPreviewColor} /><SizePicker size={previewSize} onChange={setPreviewSize} /></div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => copy("svg")} aria-label="Copy SVG" className="flex flex-1 items-center justify-center gap-2 rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-neutral-900"><Copy className="h-4 w-4" />{copied === "svg" ? "Copied SVG!" : "SVG"}</button>
            <button type="button" onClick={() => downloadSvg({ ...icon, svg: getExportSvg(icon.svg, previewColor === "currentColor" ? themeIconColor : previewColor, previewSize) })} aria-label="Download SVG" className="flex items-center gap-2 rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"><Download className="h-4 w-4" />Download</button>
          </div>
          <div className="w-full"><CodeBlock commands={installCommands} /></div>
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>;
}
