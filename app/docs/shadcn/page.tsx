"use client";

import Link from "next/link";
import { useState } from "react";
import { IconLibrarySidebar } from "@/components/icon-library/sidebar";

const commands = ["pnpm dlx shadcn@latest init", "pnpm dlx shadcn@latest add button", "pnpm dlx shadcn@latest add toast"];

export default function ShadcnDocsPage() {
  const [variant, setVariant] = useState("");
  const [category, setCategory] = useState("all");
  return <div className="flex min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100"><IconLibrarySidebar variant={variant} category={category} onVariantChange={setVariant} onCategoryChange={setCategory} activeItem="shadcn" /><main className="min-w-0 flex-1 px-6 py-12 sm:px-10 sm:py-16"><div className="mx-auto max-w-3xl"><Link href="/library" className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">← Back to library</Link><p className="mt-10 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Documentation</p><h1 className="mt-3 text-4xl font-bold tracking-tight">Install shadcn/ui</h1><p className="mt-4 text-base leading-7 text-neutral-600 dark:text-neutral-400">Initialize shadcn/ui and add components directly to your project.</p><section className="mt-10" aria-labelledby="commands-heading"><h2 id="commands-heading" className="text-lg font-semibold">Commands</h2><div className="mt-4 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 p-5 font-mono text-sm text-neutral-100 dark:border-neutral-800">{commands.map((command) => <code key={command} className="block py-1.5"><span className="mr-3 text-neutral-500">$</span>{command}</code>)}</div></section><section className="mt-10 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900"><h2 className="font-semibold">How it works</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-neutral-600 dark:text-neutral-400"><li>Run the initializer once.</li><li>Add the components you need.</li><li>Customize the generated source in your project.</li></ol></section></div></main></div>;
}
