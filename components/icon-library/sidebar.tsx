"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { CATEGORY_OPTIONS, VARIANT_OPTIONS } from "./constants";

interface SidebarProps {
  variant: string;
  category: string;
  onVariantChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  activeItem?: "shadcn";
}

export function IconLibrarySidebar({ variant, category, onVariantChange, onCategoryChange, activeItem }: Readonly<SidebarProps>) {
  return <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md">
    <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto p-6 flex flex-col gap-6">
      <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
        <div className="h-9 w-9 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center font-mono text-sm font-bold">svg</div>
        <h1 className="text-base font-semibold tracking-tight">Grotesk | Icons Library</h1>
      </Link>
      <nav className="flex flex-col gap-1" aria-label="Library navigation">
        <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-200"><SidebarIcon type="home" />Home</Link>
        <button type="button" onClick={() => onCategoryChange(category === "favorites" ? "all" : "favorites")} aria-pressed={category === "favorites"} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${category === "favorites" ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-200"}`}><SidebarIcon type="heart" />Favorites</button>
        <Link href="/docs/shadcn" aria-current={activeItem === "shadcn" ? "page" : undefined} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${activeItem === "shadcn" ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-200"}`}><SidebarIcon type="grid" />shadcn/ui</Link>
      </nav>
      <FilterGroup title="Style" options={VARIANT_OPTIONS} value={variant} onChange={onVariantChange} layoutId="variant-pill" />
      <FilterGroup title="Category" options={CATEGORY_OPTIONS.filter((option) => option !== "all")} value={category} onChange={onCategoryChange} layoutId="category-pill" clearable />

    </div>
  </aside>;
}

function SidebarIcon({ type }: { type: "home" | "heart" | "grid" }) {
  if (type === "home") return <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none"><path d="m2.5 7.2 5.5-4.7 5.5 4.7v5.3a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V7.2Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" /><path d="M6.2 13.5V9.2h3.6v4.3" stroke="currentColor" strokeWidth="1.25" /></svg>;
  if (type === "heart") return <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none"><path d="M8 13.2S2.5 10.1 2.5 6.4A2.7 2.7 0 0 1 8 5.6a2.7 2.7 0 0 1 5.5.8c0 3.7-5.5 6.8-5.5 6.8Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" /></svg>;
  return <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none"><rect x="2.5" y="2.5" width="4" height="4" rx=".5" stroke="currentColor" strokeWidth="1.1" /><rect x="9.5" y="2.5" width="4" height="4" rx=".5" stroke="currentColor" strokeWidth="1.1" /><rect x="2.5" y="9.5" width="4" height="4" rx=".5" stroke="currentColor" strokeWidth="1.1" /><rect x="9.5" y="9.5" width="4" height="4" rx=".5" stroke="currentColor" strokeWidth="1.1" /></svg>;
}

function FilterGroup({ title, options, value, onChange, layoutId, clearable = false }: Readonly<{ title: string; options: readonly string[]; value: string; onChange: (value: string) => void; layoutId: string; clearable?: boolean }>) {
  return <section>
    <h2 className="mb-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400">{title}</h2>
    <div className="flex flex-wrap gap-1 lg:flex-col">{options.map((option) => <button key={option} type="button" onClick={() => onChange(clearable && value === option ? "all" : option)} aria-pressed={value === option} className={`relative flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${value === option ? "text-white dark:text-neutral-900" : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-200"}`}>
      {value === option && <motion.span layoutId={layoutId} className="absolute inset-0 rounded-lg bg-neutral-900 dark:bg-white z-0" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
      {title === "Style" && <StyleIcon styleName={option} />}
      <span className="relative z-10">{formatLabel(option)}</span>
    </button>)}</div>
  </section>;
}

function StyleIcon({ styleName }: { styleName: string }) {
  const common = { className: "relative z-10 h-3.5 w-3.5 shrink-0", viewBox: "0 0 16 16", fill: "none", "aria-hidden": true } as const;
  if (styleName === "solid") return <svg {...common}><rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor" /></svg>;
  if (styleName === "tonal") return <svg {...common}><circle cx="8" cy="8" r="5" fill="currentColor" fillOpacity=".35" /><path d="M8 3a5 5 0 0 1 0 10" fill="currentColor" /></svg>;
  if (styleName === "duotone") return <svg {...common}><circle cx="8" cy="8" r="5" fill="currentColor" fillOpacity=".25" /><path d="M8 3a5 5 0 0 1 0 10" stroke="currentColor" strokeWidth="1.25" /></svg>;
  if (styleName === "glass") return <svg {...common}><path d="m8 2 5 3v6l-5 3-5-3V5l5-3Z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1.1" /></svg>;
  if (styleName === "pixelated") return <svg {...common}><path d="M3 3h3v3H3V3Zm4 4h3v3H7V7Zm3 3h3v3h-3v-3Z" fill="currentColor" /></svg>;
  if (styleName === "dotted") return <svg {...common}><path d="M4 8a4 4 0 0 1 8 0" stroke="currentColor" strokeWidth="1.4" strokeDasharray="1 2" strokeLinecap="round" /></svg>;
  return <svg {...common}><circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.25" /></svg>;
}

const CATEGORY_LABELS: Record<string, string> = {
  "files & storage": "Files",
  "security & accounts": "Security",
  "layout & settings": "Layout",
  "status & feedback": "Status",
  "commerce & analytics": "Commerce",
  "time & appearance": "Time",
  "places & connectivity": "Places",
  "social networks": "Social",
  "messaging & meetings": "Messaging",
  "design & productivity": "Design",
  "developer platforms": "Developer",
  "publishing & creators": "Publishing",
  "streaming & gaming": "Streaming",
  "payment platforms": "Payments",
  social: "Social Brands",
  payment: "Payment Brands",
  "technology brands": "Technology",
};

function formatLabel(value: string) {
  if (CATEGORY_LABELS[value]) return CATEGORY_LABELS[value];
  if (value === "AI") return "AI";
  return value.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}
