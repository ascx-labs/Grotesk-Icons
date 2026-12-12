"use client";

import type { IconItem } from "@/lib/icons";
import Image from "next/image";
import { useThemeIconColor } from "@/components/theme-toggle";
import { getPreviewSvg } from "./utils";

export function IconGrid({ icons, query, size, color, favorites, onToggleFavorite, onSelect }: { icons: IconItem[]; query: string; size: number; color: string; favorites: Set<string>; onToggleFavorite: (name: string) => void; onSelect: (icon: IconItem) => void }) {
  const themeIconColor = useThemeIconColor();
  if (icons.length === 0) return <div className="py-24 text-center text-neutral-500 dark:text-neutral-400">No icons match &ldquo;{query}&rdquo;. Try clearing your filters.</div>;
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">{icons.map((icon) => {
    const isFavorite = favorites.has(icon.name);
    return <div key={icon.id} className="group relative flex min-w-0 flex-col rounded-md border border-neutral-300 bg-white pt-9 [content-visibility:auto] [contain-intrinsic-size:0_180px] dark:border-neutral-700 dark:bg-neutral-900">
      <button type="button" onClick={() => onToggleFavorite(icon.name)} aria-label={isFavorite ? `Remove ${icon.name} from favorites` : `Add ${icon.name} to favorites`} aria-pressed={isFavorite} className="absolute right-2 top-2 z-10 rounded-md p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-rose-500 dark:hover:bg-neutral-800"><svg viewBox="0 0 16 16" className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} aria-hidden="true"><path d="M8 13.2S2.5 10.1 2.5 6.4A2.7 2.7 0 0 1 8 5.6a2.7 2.7 0 0 1 5.5.8c0 3.7-5.5 6.8-5.5 6.8Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" /></svg></button>
      <button type="button" onClick={() => onSelect(icon)} aria-label={`Open ${icon.name} details`} className="flex w-full min-w-0 flex-col items-center rounded-md px-3 pb-3 focus:outline-none focus-visible:outline-none">
        <span style={{ height: size + 24 }} className="flex w-full shrink-0 items-center justify-center">
          <Image src={`data:image/svg+xml,${encodeURIComponent(getPreviewSvg(icon.svg, color === "currentColor" ? themeIconColor : color))}`} alt="" width={size} height={size} unoptimized className="block shrink-0 object-contain" />
        </span>
        <span title={icon.name} className="mt-2 block w-full truncate text-center text-[11px] font-medium leading-4 text-neutral-500 dark:text-neutral-400">{icon.name.charAt(0).toUpperCase() + icon.name.slice(1)}</span>
      </button>
    </div>;
  })}</div>;
}
