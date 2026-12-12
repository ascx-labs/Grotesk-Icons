import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white/70 backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Grotesk Icons home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 font-mono text-xs font-bold text-white dark:bg-white dark:text-neutral-900">svg</span>
          <span className="font-semibold tracking-tight">Grotesk | Icons</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm" aria-label="Main navigation">
          <Link href="/library" className="rounded-lg bg-neutral-900 px-4 py-2 font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-neutral-900">Browse Icons</Link>
        </nav>
      </div>
    </header>
  );
}
