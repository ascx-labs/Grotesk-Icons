"use client";

import type { RefObject } from "react";
import { ColorPicker } from "./color-picker";
import { SizePicker } from "./size-picker";

export function IconLibraryToolbar({ color, onColorChange, size, onSizeChange, query, onQueryChange, searchRef }: { color: string; onColorChange: (value: string) => void; size: number; onSizeChange: (size: number) => void; query: string; onQueryChange: (query: string) => void; searchRef: RefObject<HTMLInputElement | null> }) {
  return <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/80 dark:bg-neutral-950/80 backdrop-blur-md px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
    <div className="flex flex-wrap items-start gap-6">
      <SizePicker size={size} onChange={onSizeChange} />
      <ColorPicker color={color} onColorChange={onColorChange} />
    </div>
    <div className="relative w-full rounded-lg border border-neutral-300 bg-neutral-100 p-0.5 dark:border-neutral-700 dark:bg-neutral-900 sm:w-80">
      <input ref={searchRef} type="text" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search icons..." aria-label="Search icons" className="w-full rounded-md border border-neutral-100 bg-white px-3.5 py-2 pr-16 text-sm outline-none transition-colors focus:border-neutral-300 dark:border-neutral-900 dark:bg-neutral-900 dark:focus:border-neutral-700" />
      {query ? <button type="button" onClick={() => onQueryChange("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">Clear</button> : <span className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-md border border-neutral-200 bg-neutral-50 p-0.5 dark:border-neutral-700 dark:bg-neutral-800"><kbd className="rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-400">/</kbd><kbd className="flex items-center gap-1 rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-400"><span className="text-sm leading-none">⌘</span><span>K</span></kbd></span>}
    </div>
  </header>;
}
