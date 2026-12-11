"use client";

import { useState } from "react";
import { SIZE_OPTIONS } from "./constants";

export function SizePicker({ size, onChange }: { size: number; onChange: (size: number) => void }) {
  const [open, setOpen] = useState(false);
  return <div>
    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Size</div>
    <div className="relative">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={`Icon size: ${size}px`} onClick={() => setOpen((current) => !current)} onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const index = SIZE_OPTIONS.indexOf(size as (typeof SIZE_OPTIONS)[number]);
          const delta = event.key === "ArrowDown" ? 1 : -1;
          onChange(SIZE_OPTIONS[(index + delta + SIZE_OPTIONS.length) % SIZE_OPTIONS.length]);
          setOpen(true);
        }
      }} className="flex min-w-24 items-center justify-between gap-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-2 text-sm text-neutral-900 dark:text-neutral-100 outline-none focus:border-neutral-400 dark:focus:border-neutral-600">
        {size}px <span aria-hidden="true" className="text-neutral-500">⌄</span>
      </button>
      {open && <div role="listbox" aria-label="Icon size options" className="absolute left-0 top-full z-40 mt-1 min-w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-1 shadow-lg">
        {SIZE_OPTIONS.map((option) => <button key={option} type="button" role="option" aria-selected={size === option} onClick={() => { onChange(option); setOpen(false); }} className={`block w-full rounded-md px-3 py-1.5 text-left text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 ${size === option ? "font-semibold text-neutral-900 dark:text-white" : "text-neutral-600 dark:text-neutral-300"}`}>{option}px</button>)}
      </div>}
    </div>
  </div>;
}
