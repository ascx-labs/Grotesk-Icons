"use client";

import type { IconItem } from "@/lib/icons";
import Image from "next/image";
import { getPreviewSvg } from "./utils";

export function IconGrid({ icons, query, size, color, favorites, onToggleFavorite, onSelect }: { icons: IconItem[]; query: string; size: number; color: string; favorites: Set<string>; onToggleFavorite: (name: string) => void; onSelect: (icon: IconItem) => void }) {
  if (icons.length === 0) return <div className="py-24 text-center text-neutral-500 dark:text-neutral-400">No icons match &ldquo;{query}&rdquo;. Try clearing your filters.</div>;
  return <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fill, ${size + 48}px)` }}>{icons.map((icon) => {
    const isFavorite = favorites.has(icon.name);
    return <div key={icon.id} className="group relative aspect-square rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
      <button type="button" onClick={() => onToggleFavorite(icon.name)} aria-label={isFavorite ? `Remove ${icon.name} from favorites` : `Add ${icon.name} to favorites`} aria-pressed={isFavorite} className="absolute right-2 top-2 z-10 rounded-md p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-rose-500 dark:hover:bg-neutral-800"><svg viewBox="0 0 16 16" className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} aria-hidden="true"><path d="M8 13.2S2.5 10.1 2.5 6.4A2.7 2.7 0 0 1 8 5.6a2.7 2.7 0 0 1 5.5.8c0 3.7-5.5 6.8-5.5 6.8Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" /></svg></button>
      <button type="button" onClick={() => onSelect(icon)} aria-label={`Open ${icon.name} details`} className="flex h-full w-full items-center justify-center rounded-lg"><div style={{ width: size + 24, height: size + 24 }} className="flex shrink-0 items-center justify-center rounded-xl bg-neutral-900"><Image src={`data:image/svg+xml,${encodeURIComponent(getPreviewSvg(icon.svg, color === "currentColor" ? "#ffffff" : color))}`} alt={icon.name} width={size} height={size} unoptimized className="block shrink-0 object-contain transition-transform duration-150 group-hover:scale-110" /></div></button>
    </div>;
  })}</div>;
}
