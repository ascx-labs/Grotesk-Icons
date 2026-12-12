import Link from "next/link";
import * as motion from "motion/react-client";
import { GroteskLogo } from "@/components/grotesk-logo";
import { ThemeSwitcher } from "@/components/hangry-ui/components/theme-switcher";

export function Navbar() {
  return (
    <motion.header data-motion-entry initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-0 top-0 z-20 border-b-0 bg-transparent text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Grotesk Icons home">
          <GroteskLogo />
          <span className="font-semibold tracking-tight">Grotesk | Icons</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm" aria-label="Main navigation">
          <Link href="/library" className="rounded-lg bg-neutral-900 px-4 py-2 font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-neutral-900">Browse Icons</Link>
          <ThemeSwitcher className="text-white hover:bg-white/10" />
        </nav>
      </div>
    </motion.header>
  );
}
