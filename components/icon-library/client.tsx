"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import categoryNames from "@/lib/icon-categories.json";
import { readFavorites, writeFavorites } from "@/lib/favorites";
import type { IconItem } from "@/lib/icons";
import { IconGrid } from "./icon-grid";
import { IconLibrarySidebar } from "./sidebar";
import { IconLibraryToolbar } from "./toolbar";
import { LibraryNavbar } from "./library-navbar";
import { toast } from "@/components/toast";

const IconDetailModal = dynamic(() => import("./icon-detail-modal").then((module) => module.IconDetailModal), { ssr: false });

export function IconLibraryClient() {
  const [icons, setIcons] = useState<IconItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [variant, setVariant] = useState<string>("outline");
  const [category, setCategory] = useState<string>("all");
  const [liked, setLiked] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [size, setSize] = useState(80);
  const [color, setColor] = useState("currentColor");
  const [selected, setSelected] = useState<IconItem | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const source = new EventSource(`/api/icons?variant=${encodeURIComponent(variant)}`);
    let completed = false;

    source.addEventListener("icon", (event) => {
      const icon = JSON.parse((event as MessageEvent<string>).data) as IconItem;
      setIcons((current) => current.some((currentIcon) => currentIcon.id === icon.id) ? current : [...current, icon]);
      setLoading(false);
    });
    source.addEventListener("complete", () => {
      completed = true;
      setLoading(false);
      source.close();
    });
    source.onerror = () => {
      source.close();
      if (!completed) {
        setLoading(false);
        toast.error("Could not load icons. Please refresh and try again.");
      }
    };

    return () => source.close();
  }, [variant]);

  useEffect(() => {
    const timer = window.setTimeout(() => setFavorites(readFavorites()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleFavorite = (name: string) => {
    const next = new Set(favorites);
    const adding = !next.has(name);
    if (adding) next.add(name); else next.delete(name);
    setFavorites(next);
    writeFavorites(next);
    (adding ? toast.success : toast.neutral)(adding ? `${name} added to favorites.` : `${name} removed from favorites.`);
  };

  const selectCategory = (value: string) => {
    setLiked(false);
    setCategory(value);
    setSidebarOpen(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedVariant = params.get("variant");
    const requestedCategory = params.get("category");
    const timer = window.setTimeout(() => {
      if (requestedVariant && requestedVariant !== variant) {
        setIcons([]);
        setLoading(true);
        setVariant(requestedVariant);
      }
      if (requestedCategory && (requestedCategory === "all" || requestedCategory === "favorites" || Object.hasOwn(categoryNames, requestedCategory))) {
        if (requestedCategory === "favorites") setLiked(true); else setCategory(requestedCategory);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [variant]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const searchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (searchShortcut || (event.key === "/" && document.activeElement !== searchRef.current)) {
        event.preventDefault();
        searchRef.current?.focus();
      } else if (event.key === "Escape") {
        setSelected(null);
        window.setTimeout(() => {
          (document.activeElement as HTMLElement | null)?.blur();
        }, 0);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return icons.filter((icon) => {
      if (icon.variant !== variant) return false;
      if (liked && !favorites.has(icon.name)) return false;
      if (category !== "all" && icon.category !== category) return false;
      return !normalizedQuery || icon.name.toLowerCase().includes(normalizedQuery) || icon.rawName.toLowerCase().includes(normalizedQuery);
    });
  }, [icons, query, variant, category, liked, favorites]);

  return <div className="flex min-h-screen flex-col bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 lg:h-dvh lg:min-h-0 lg:overflow-hidden">
    <LibraryNavbar mobileOpen={sidebarOpen} onMenuToggle={() => setSidebarOpen((current) => !current)} />
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
    <IconLibrarySidebar category={category} onCategoryChange={selectCategory} liked={liked} onLikedChange={() => setLiked((current) => {
      const next = !current;
      if (next) setCategory("all");
      setSidebarOpen(false);
      return next;
    })} mobileOpen={sidebarOpen} />
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      <IconLibraryToolbar variant={variant} onVariantChange={(nextVariant) => { if (nextVariant !== variant) { setIcons([]); setLoading(true); setVariant(nextVariant); } }} color={color} onColorChange={setColor} size={size} onSizeChange={setSize} query={query} onQueryChange={setQuery} searchRef={searchRef} />
      <main className="flex min-h-0 flex-1 p-2 sm:p-3"><div className="flex min-h-0 w-full overflow-hidden rounded-md border border-neutral-300 dark:border-neutral-600"><div className="min-h-0 w-full overflow-y-auto overscroll-contain p-3 sm:p-4">{loading && icons.length === 0 ? <div className="py-24 text-center text-sm text-neutral-500 dark:text-neutral-400">Loading icons…</div> : <><IconGrid icons={filtered} query={query} size={size} color={color} favorites={favorites} onToggleFavorite={toggleFavorite} onSelect={setSelected} />{loading ? <div className="py-4 text-center text-xs text-neutral-500 dark:text-neutral-400">Loading more icons…</div> : null}</>}</div></div></main>
    </div>
    </div>
    {selected ? <IconDetailModal icon={selected} color={color} onClose={() => setSelected(null)} /> : null}
  </div>;
}
