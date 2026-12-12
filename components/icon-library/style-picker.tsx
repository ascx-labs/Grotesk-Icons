"use client";

import { VARIANT_OPTIONS } from "./constants";

export function StylePicker({ variant, onChange }: { variant: string; onChange: (value: string) => void }) {
  return <section className="min-w-0 w-full max-w-full md:w-auto"><div className="grid h-auto max-w-full grid-cols-2 gap-1 rounded-md border border-neutral-300 bg-white p-1 dark:border-neutral-700 dark:bg-neutral-900 sm:grid-cols-4 md:flex md:h-10">{VARIANT_OPTIONS.map((option) => <button key={option} type="button" onClick={() => onChange(option)} aria-pressed={variant === option} className={`w-full rounded border px-3 py-2 text-sm capitalize transition-colors md:w-auto md:py-0 ${variant === option ? "border-neutral-900 bg-neutral-900 font-medium text-white dark:border-white dark:bg-white dark:text-neutral-900" : "border-transparent text-neutral-500 hover:border-neutral-200 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"}`}>{option}</button>)}</div></section>;
}
