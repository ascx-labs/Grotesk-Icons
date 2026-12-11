"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CATEGORY_OPTIONS, VARIANT_OPTIONS } from "./constants";

interface SidebarProps {
  variant: string;
  category: string;
  onVariantChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export function IconLibrarySidebar({ variant, category, onVariantChange, onCategoryChange }: Readonly<SidebarProps>) {
  return <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md">
    <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto p-6 flex flex-col gap-6">
      <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="h-9 w-9 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center font-mono text-sm font-bold">svg</div>
        <h1 className="text-base font-semibold tracking-tight">Grotesk | Icons Library</h1>
      </Link>
      <FilterGroup title="Variant" options={VARIANT_OPTIONS} value={variant} onChange={onVariantChange} layoutId="variant-pill" />
      <FilterGroup title="Category" options={CATEGORY_OPTIONS} value={category} onChange={onCategoryChange} layoutId="category-pill" />

    </div>
  </aside>;
}

function FilterGroup({ title, options, value, onChange, layoutId }: Readonly<{ title: string; options: readonly string[]; value: string; onChange: (value: string) => void; layoutId: string }>) {
  return <section>
    <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">{title}</h2>
    <div className="flex flex-wrap lg:flex-col gap-1">{options.map((option) => <button key={option} type="button" onClick={() => onChange(option)} aria-pressed={value === option} className={`relative px-3 py-2 rounded-lg capitalize text-xs font-medium text-left transition-colors ${value === option ? "text-white dark:text-neutral-900" : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"}`}>
      {value === option && <motion.span layoutId={layoutId} className="absolute inset-0 rounded-lg bg-neutral-900 dark:bg-white z-0" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
      <span className="relative z-10">{option.replaceAll("-", " ")}</span>
    </button>)}</div>
  </section>;
}
