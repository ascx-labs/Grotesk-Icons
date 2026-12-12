"use client";

import { useState } from "react";
import { SIZE_OPTIONS } from "./constants";

export function SizePicker({ size, onChange }: { size: number; onChange: (size: number) => void }) {
  const [open, setOpen] = useState(false);
  return <div>
    <div className="mb-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400">Size</div>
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
      }} className="flex min-w-24 items-center justify-between gap-3 rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:focus:border-neutral-600">
        {size}px <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 text-neutral-500" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && <div role="listbox" aria-label="Icon size options" className="absolute left-0 top-full z-40 mt-1 min-w-full overflow-hidden rounded-md border border-neutral-200 bg-white p-1 shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
        {SIZE_OPTIONS.map((option) => <button key={option} type="button" role="option" aria-selected={size === option} onClick={() => { onChange(option); setOpen(false); }} className={`block w-full rounded-md px-3 py-1.5 text-left text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 ${size === option ? "font-semibold text-neutral-900 dark:text-white" : "text-neutral-600 dark:text-neutral-300"}`}>{option}px</button>)}
      </div>}
    </div>
  </div>;
}
