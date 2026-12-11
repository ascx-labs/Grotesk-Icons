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
    <div className="relative w-full sm:w-80">
      <input ref={searchRef} type="text" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search icons... (press /)" aria-label="Search icons" className="w-full rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm outline-none focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors" />
      {query && <button type="button" onClick={() => onQueryChange("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">Clear</button>}
    </div>
  </header>;
}
