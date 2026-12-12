import Link from "next/link";
import { GroteskLogo } from "@/components/grotesk-logo";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.7fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Grotesk Icons home">
              <GroteskLogo />
              <span className="font-semibold tracking-tight text-neutral-900 dark:text-white">Grotesk | Icons</span>
            </Link>
            <p className="mt-4 text-sm leading-6 text-neutral-500 dark:text-neutral-400">A focused collection of crisp, customizable SVG icons for modern web products.</p>
            <Link href="/library" className="mt-5 inline-flex rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-neutral-900">Browse the library</Link>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">Library</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-neutral-500 dark:text-neutral-400">
              <Link href="/library" className="transition-colors hover:text-neutral-900 dark:hover:text-white">All icons</Link>
              <Link href="/library" className="transition-colors hover:text-neutral-900 dark:hover:text-white">Outline</Link>
              <Link href="/library" className="transition-colors hover:text-neutral-900 dark:hover:text-white">Solid</Link>
              <Link href="/library" className="transition-colors hover:text-neutral-900 dark:hover:text-white">Duotone</Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">Resources</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-neutral-500 dark:text-neutral-400">
              <Link href="/library" className="transition-colors hover:text-neutral-900 dark:hover:text-white">Icon browser</Link>
              <Link href="/library" className="transition-colors hover:text-neutral-900 dark:hover:text-white">Categories</Link>
              <Link href="/library" className="transition-colors hover:text-neutral-900 dark:hover:text-white">Copy SVG &amp; JSX</Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">Quick start</h2>
            <p className="mt-4 text-sm leading-6 text-neutral-500 dark:text-neutral-400">Find an icon, choose a style, customize the color, and copy it into your project.</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800 dark:text-neutral-400">
          <p>© Grotesk Icons. Built for the web.</p>
          <p>Built by <a href="https://x.com/razeevascx" target="_blank" rel="noreferrer" className="transition-colors hover:text-neutral-900 dark:hover:text-white">x.com/razeevascx</a></p>
        </div>
      </div>
    </footer>
  );
}
