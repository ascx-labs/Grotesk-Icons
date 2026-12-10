import Link from "next/link";
import { getAllIcons } from "@/lib/icons";
import { GuideCard } from "@/components/guide-card";

export default function HomePage() {
  const icons = getAllIcons();
  const previewIcons = icons.filter((i) => i.variant === "outline").slice(0, 12);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 flex flex-col">
      {/* Top Nav */}
      <header className="border-b border-neutral-200 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-950/70 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center font-mono text-xs font-bold">
              svg
            </div>
            <span className="font-semibold tracking-tight">Icons Library</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link
              href="/library"
              className="rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-4 py-2 font-medium hover:opacity-90 transition-opacity"
            >
              Browse Icons
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-16 sm:py-24 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-1 text-xs font-medium text-neutral-600 dark:text-neutral-300">
          {icons.length} Vector Icons · 4 Variants
        </span>

        <h1 className="mt-6 max-w-3xl text-4xl sm:text-6xl font-bold tracking-tight">
          Crisp SVG icons for modern web apps.
        </h1>

        <p className="mt-5 max-w-xl text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
          Explore outline, solid, tonal, and glass icons. Customize size and color live, then copy raw SVG or React JSX in one click.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/library"
            className="rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-6 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Open Icon Library →
          </Link>
        </div>

        {/* Preview Strip */}
        <div className="mt-16 w-full grid grid-cols-3 sm:grid-cols-6 gap-3">
          {previewIcons.map((icon) => (
            <Link key={icon.id} href="/library">
              <GuideCard className="p-6 flex flex-col items-center justify-center gap-3 min-h-[120px]">
                <div
                  className="flex items-center justify-center"
                  style={{ width: 32, height: 32 }}
                  dangerouslySetInnerHTML={{
                    __html: icon.svg.replace(
                      /<svg([^>]*)>/,
                      `<svg$1 overflow="visible" style="display:block;width:32px;height:32px;overflow:visible">`
                    ),
                  }}
                />
                <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate max-w-full">
                  {icon.name}
                </span>
              </GuideCard>
            </Link>
          ))}
        </div>

        {/* Feature Cards */}
        <div className="mt-16 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <GuideCard className="p-6">
            <h2 className="font-semibold text-base">4 Distinct Variants</h2>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Switch seamlessly between Outline, Solid, Tonal, and Glass styles.
            </p>
          </GuideCard>
          <GuideCard className="p-6">
            <h2 className="font-semibold text-base">SVG &amp; React JSX</h2>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Copy clean SVG markup, ready-to-paste React components, or download files.
            </p>
          </GuideCard>
          <GuideCard className="p-6">
            <h2 className="font-semibold text-base">Live Customization</h2>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Preview icons at any size and color with instant search and filtering.
            </p>
          </GuideCard>
        </div>
      </main>
    </div>
  );
}
