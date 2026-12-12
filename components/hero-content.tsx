import Link from "next/link";
import * as motion from "motion/react-client";

export function HeroContent() {
  const transition = { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const };

  return <div className="mx-auto w-full max-w-6xl px-4 sm:px-6"><div className="flex min-h-[90dvh] max-w-3xl flex-col justify-center text-left">
    <motion.h1 data-motion-entry initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.5 }} className="text-4xl font-bold tracking-tight sm:text-6xl">Crisp SVG icons for modern web apps.</motion.h1>
    <motion.p data-motion-entry initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 0.82 }} className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">Explore outline, solid, tonal, glass, duotone, pixelated, and dotted icons. Customize size and color live, then copy or install them in one click.</motion.p>
    <motion.div data-motion-entry initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition, delay: 1.14 }} className="mt-8 flex flex-wrap items-center gap-4"><Link href="/library" className="rounded-md bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.98] hover:opacity-90 dark:bg-white dark:text-neutral-900">Open Icon Library</Link></motion.div>
  </div></div>;
}
