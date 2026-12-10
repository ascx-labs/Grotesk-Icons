"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { IconItem } from "@/lib/icons";
import { GuideCard } from "./guide-card";

interface IconLibraryProps {
  icons: IconItem[];
}

const VARIANT_OPTIONS = ["all", "outline", "solid", "tonal", "glass"] as const;
const CATEGORY_OPTIONS = ["all", "essential", "social"] as const;
const COLOR_PRESETS = [
  { label: "Default", value: "currentColor" },
  { label: "Sky", value: "#0ea5e9" },
  { label: "Violet", value: "#8b5cf6" },
  { label: "Emerald", value: "#10b981" },
  { label: "Rose", value: "#f43f5e" },
  { label: "Amber", value: "#f59e0b" },
];

function toPascalCase(str: string): string {
  return (
    str
      .split(/[^a-zA-Z0-9]+/)
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join("") + "Icon"
  );
}

function svgToJsx(svg: string, name: string): string {
  const componentName = toPascalCase(name);
  const jsxBody = svg
    .replace(/class=/g, "className=")
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace(/fill-rule=/g, "fillRule=")
    .replace(/clip-rule=/g, "clipRule=")
    .replace(/clip-path=/g, "clipPath=");
  return `export function ${componentName}(props: React.SVGProps<SVGSVGElement>) {\n  return (\n    ${jsxBody.replace("<svg ", "<svg {...props} ")}\n  );\n}`;
}

export function IconLibrary({ icons }: IconLibraryProps) {
  const [query, setQuery] = useState("");
  const [variant, setVariant] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [size, setSize] = useState<number>(48);
  const [color, setColor] = useState<string>("currentColor");
  const [selected, setSelected] = useState<IconItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [modalCopyMode, setModalCopyMode] = useState<"svg" | "jsx" | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return icons.filter((icon) => {
      if (variant !== "all" && icon.variant !== variant) return false;
      if (category !== "all" && icon.category !== category) return false;
      if (q && !icon.name.toLowerCase().includes(q) && !icon.rawName.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [icons, query, variant, category]);

  const copyText = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  const downloadSvg = (icon: IconItem) => {
    const blob = new Blob([icon.svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${icon.rawName}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 flex flex-col lg:flex-row">
      {/* Full-Height Left Sidebar */}
      <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-neutral-200 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md">
        <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto p-6 flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="h-9 w-9 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center font-mono text-sm font-bold">
              svg
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight">Icons Library</h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {icons.length} icons · 4 variants
              </p>
            </div>
          </Link>

          {/* Variant */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
              Variant
            </h2>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {VARIANT_OPTIONS.map((v) => (
                <button
                  key={v}
                  onClick={() => setVariant(v)}
                  className={`relative px-3 py-2 rounded-lg capitalize text-xs font-medium text-left transition-colors ${
                    variant === v
                      ? "text-white dark:text-neutral-900"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                  }`}
                >
                  {variant === v && (
                    <motion.span
                      layoutId="variant-pill"
                      className="absolute inset-0 rounded-lg bg-neutral-900 dark:bg-white -z-0"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{v}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
              Category
            </h2>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {CATEGORY_OPTIONS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`relative px-3 py-2 rounded-lg capitalize text-xs font-medium text-left transition-colors ${
                    category === c
                      ? "text-white dark:text-neutral-900"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                  }`}
                >
                  {category === c && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 rounded-lg bg-neutral-900 dark:bg-white -z-0"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{c}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Size
              </span>
              <span className="font-mono text-neutral-700 dark:text-neutral-300">{size}px</span>
            </div>
            <input
              type="range"
              min={16}
              max={80}
              step={2}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full accent-neutral-900 dark:accent-white"
            />
          </div>

          {/* Color */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2.5">
              Color
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              {COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  title={preset.label}
                  onClick={() => setColor(preset.value)}
                  className={`h-6 w-6 rounded-full border transition-transform ${
                    color === preset.value
                      ? "scale-110 ring-2 ring-neutral-900 dark:ring-white ring-offset-2 dark:ring-offset-neutral-900"
                      : "border-neutral-300 dark:border-neutral-700"
                  }`}
                  style={{
                    backgroundColor:
                      preset.value === "currentColor" ? "#737373" : preset.value,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/80 dark:bg-neutral-950/80 backdrop-blur-md px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            Showing <strong className="text-neutral-900 dark:text-neutral-100">{filtered.length}</strong> icons
          </span>

          <div className="relative w-full sm:w-80">
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search icons... (press /)"
              className="w-full rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm outline-none focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                Clear
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">

        {filtered.length === 0 ? (
          <div className="py-24 text-center text-neutral-500 dark:text-neutral-400">
            No icons match &ldquo;{query}&rdquo;. Try clearing your filters.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {filtered.map((icon) => {
              const isCopied = copiedId === icon.id;
              return (
                <GuideCard
                  key={icon.id}
                  onClick={() => setSelected(icon)}
                  className="cursor-pointer p-6 flex flex-col items-center justify-between gap-5 min-h-[200px]"
                >
                  <div className="flex items-center justify-center flex-1 w-full">
                    <div
                      className="flex items-center justify-center transition-transform duration-150 group-hover:scale-110"
                      style={{ width: size, height: size, color }}
                      dangerouslySetInnerHTML={{
                        __html: icon.svg.replace(
                          /<svg([^>]*)>/,
                          `<svg$1 overflow="visible" style="display:block;width:${size}px;height:${size}px;overflow:visible">`
                        ),
                      }}
                    />
                  </div>
                  <div className="w-full flex items-center justify-between gap-1">
                    <span className="truncate text-[11px] font-mono text-neutral-600 dark:text-neutral-400">
                      {icon.name}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyText(icon.svg, icon.id);
                      }}
                      className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                    >
                      {isCopied ? "Copied" : "SVG"}
                    </button>
                  </div>
                </GuideCard>
              );
            })}
          </div>
        )}
        </main>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold font-mono">{selected.rawName}</h2>
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    <span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 capitalize">
                      {selected.variant}
                    </span>
                    <span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 capitalize">
                      {selected.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-lg px-2.5 py-1 text-xs text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  Esc
                </button>
              </div>

              <div className="my-6 flex items-center justify-center rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 py-12">
                <div
                  style={{ width: 64, height: 64, color }}
                  dangerouslySetInnerHTML={{
                    __html: selected.svg.replace(
                      /<svg([^>]*)>/,
                      `<svg$1 overflow="visible" style="display:block;width:64px;height:64px;overflow:visible">`
                    ),
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selected.svg);
                    setModalCopyMode("svg");
                    setTimeout(() => setModalCopyMode(null), 1500);
                  }}
                  className="flex-1 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  {modalCopyMode === "svg" ? "Copied SVG!" : "Copy SVG"}
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(svgToJsx(selected.svg, selected.name));
                    setModalCopyMode("jsx");
                    setTimeout(() => setModalCopyMode(null), 1500);
                  }}
                  className="flex-1 rounded-lg border border-neutral-200 dark:border-neutral-700 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  {modalCopyMode === "jsx" ? "Copied JSX!" : "Copy React JSX"}
                </button>
                <button
                  onClick={() => downloadSvg(selected)}
                  className="rounded-lg border border-neutral-200 dark:border-neutral-700 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  Download
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
