import Link from "next/link";
import { Menu, X } from "lucide-react";
import { GroteskLogo } from "@/components/grotesk-logo";
import { ThemeSwitcher } from "@/components/hangry-ui/components/theme-switcher";

export function LibraryNavbar({ onMenuToggle, mobileOpen }: Readonly<{ onMenuToggle: () => void; mobileOpen: boolean }>) {
  return <nav className="relative z-50 flex min-h-14 items-center justify-between gap-4 border-b border-neutral-300/60 bg-transparent px-4 py-3 sm:px-8 md:hidden" aria-label="Library navigation">
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight"><GroteskLogo className="h-7 w-7" />Grotesk | Icon</Link>
    <div className="flex items-center gap-3 text-sm"><div className="hidden items-center gap-4 lg:flex"><Link href="/library" className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">Library</Link><Link href="/library/docs" className="text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">Docs</Link></div><ThemeSwitcher /><button type="button" onClick={onMenuToggle} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} className="rounded-md border border-neutral-300 bg-white p-2 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 lg:hidden">{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button></div>
  </nav>;
}
