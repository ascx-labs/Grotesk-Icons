"use client";

import type { RefObject } from "react";
import { ColorPicker } from "./color-picker";
import { SizePicker } from "./size-picker";
import { StylePicker } from "./style-picker";

export function IconLibraryToolbar({ variant, onVariantChange, color, onColorChange, size, onSizeChange, query, onQueryChange, searchRef }: { variant: string; onVariantChange: (value: string) => void; color: string; onColorChange: (value: string) => void; size: number; onSizeChange: (size: number) => void; query: string; onQueryChange: (query: string) => void; searchRef: RefObject<HTMLInputElement | null> }) {
  return <div className="flex flex-wrap items-center justify-between gap-2 overflow-visible px-4 py-4 sm:gap-3 sm:px-8 md:grid md:grid-cols-[minmax(0,1fr)_14rem] md:items-center">
    <div className="flex min-w-0 flex-1 flex-wrap items-start gap-3 sm:gap-4 lg:flex-nowrap lg:items-end">
      <StylePicker variant={variant} onChange={onVariantChange} />
      <ColorPicker color={color} onColorChange={onColorChange} />
      <SizePicker size={size} onChange={onSizeChange} />
    </div>
    <div className="relative min-w-0 w-full shrink-0 rounded-lg border border-neutral-300 bg-neutral-100 p-0.5 dark:border-neutral-700 dark:bg-neutral-900 sm:w-72 md:w-full">
      <input ref={searchRef} type="text" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search icons..." aria-label="Search icons" className="w-full rounded-md border border-neutral-100 bg-white px-3.5 py-2 pr-16 text-sm outline-none transition-colors dark:border-neutral-900 dark:bg-neutral-900" />
      {query ? <button type="button" onClick={() => onQueryChange("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">Clear</button> : <span className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-md border border-neutral-300 bg-neutral-50 p-0.5 dark:border-neutral-700 dark:bg-neutral-800"><kbd className="rounded border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-400">/</kbd><kbd className="flex items-center gap-1 rounded border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-400"><span className="text-sm leading-none">⌘</span><span>K</span></kbd></span>}
    </div>
  </div>;
}
