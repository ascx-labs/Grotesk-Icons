"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import categoryNames from "@/lib/icon-categories.json";
import type { IconItem } from "@/lib/icons";
import { IconDetailModal } from "./icon-detail-modal";
import { IconGrid } from "./icon-grid";
import { IconLibrarySidebar } from "./sidebar";
import { IconLibraryToolbar } from "./toolbar";

export function IconLibraryClient({ icons }: { icons: IconItem[] }) {
  const [query, setQuery] = useState("");
  const [variant, setVariant] = useState<string>("outline");
  const [category, setCategory] = useState<string>("all");
  const [size, setSize] = useState(48);
  const [color, setColor] = useState("currentColor");
  const [selected, setSelected] = useState<IconItem | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "/" && document.activeElement !== searchRef.current) {
        event.preventDefault();
        searchRef.current?.focus();
      } else if (event.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const members = category === "all" ? null : new Set(categoryNames[category as keyof typeof categoryNames]);
    return icons.filter((icon) => {
      if (icon.variant !== variant) return false;
      if (members && !members.has(icon.name)) return false;
      return !normalizedQuery || icon.name.toLowerCase().includes(normalizedQuery) || icon.rawName.toLowerCase().includes(normalizedQuery);
    });
  }, [icons, query, variant, category]);

  return <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 flex flex-col lg:flex-row">
    <IconLibrarySidebar variant={variant} category={category} onVariantChange={setVariant} onCategoryChange={setCategory} />
    <div className="flex-1 min-w-0 flex flex-col">
      <IconLibraryToolbar color={color} onColorChange={setColor} size={size} onSizeChange={setSize} query={query} onQueryChange={setQuery} searchRef={searchRef} />
      <main className="flex-1 p-4 sm:p-8"><IconGrid icons={filtered} query={query} size={size} color={color} onSelect={setSelected} /></main>
    </div>
    {selected && <IconDetailModal icon={selected} color={color} onClose={() => setSelected(null)} />}
  </div>;
}
