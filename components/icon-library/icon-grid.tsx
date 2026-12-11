"use client";

import type { IconItem } from "@/lib/icons";
import Image from "next/image";
import { GuideCard } from "../guide-card";
import { getPreviewSvg } from "./utils";

export function IconGrid({ icons, query, size, color, onSelect }: { icons: IconItem[]; query: string; size: number; color: string; onSelect: (icon: IconItem) => void }) {
  if (icons.length === 0) return <div className="py-24 text-center text-neutral-500 dark:text-neutral-400">No icons match &ldquo;{query}&rdquo;. Try clearing your filters.</div>;
  return <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fill, ${size + 48}px)` }}>{icons.map((icon) => <GuideCard key={icon.id} onClick={() => onSelect(icon)} className="cursor-pointer aspect-square p-3 flex items-center justify-center">
    <div style={{ width: size + 24, height: size + 24 }} className="flex shrink-0 items-center justify-center rounded-xl bg-neutral-900"><Image src={`data:image/svg+xml,${encodeURIComponent(getPreviewSvg(icon.svg, color === "currentColor" ? "#ffffff" : color))}`} alt={icon.name} width={size} height={size} unoptimized className="block shrink-0 object-contain transition-transform duration-150 group-hover:scale-110" /></div>
  </GuideCard>)}</div>;
}
