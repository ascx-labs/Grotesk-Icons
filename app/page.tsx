import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getAllIcons } from "@/lib/icons";

export default function HomePage() {
  const icons = getAllIcons();
  const variants = ["outline", "solid", "tonal", "duotone", "glass", "pixelated", "dotted"] as const;

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-start px-4 py-0 text-left sm:px-6">
        <section
          className="hero-noise relative left-1/2 w-screen -translate-x-1/2 bg-gradient-to-br from-black via-blue-900 to-white py-8 text-white sm:py-14"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6"><div className="flex min-h-[90dvh] max-w-3xl flex-col justify-center text-left">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Crisp SVG icons for modern web apps.</h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">Explore outline, solid, tonal, glass, duotone, pixelated, and dotted icons. Customize size and color live, then copy or install them in one click.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4"><Link href="/library" className="rounded-md bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-[transform,opacity] duration-150 active:scale-[0.98] hover:opacity-90 dark:bg-white dark:text-neutral-900">Open Icon Library</Link></div>
          </div></div>
        </section>
        <div className="mt-24 w-full max-w-3xl self-start text-left"><h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Find the right style for every interface.</h2><p className="mt-5 text-lg leading-8 text-neutral-500 dark:text-neutral-400">Compare the same icon language across seven treatments, from precise outlines to expressive duotone and pixelated sets, then choose the one that fits your product.</p></div>
        <div className="mt-10 grid w-full grid-cols-1 gap-10 lg:grid-cols-3">
            {variants.map((variant) => <section key={variant}><div className="mb-3"><h2 className="text-left text-base font-semibold capitalize">{variant}</h2></div><div className="grid grid-cols-4 gap-2">{icons.filter((icon) => icon.variant === variant).slice(0, 8).map((icon) => <Link key={icon.id} href={`/library?variant=${variant}`} aria-label={`Browse ${icon.name} ${variant} icon`} className="flex min-h-24 items-center justify-center rounded-md border border-neutral-300 bg-white p-3 transition-colors hover:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-neutral-500"><div className="flex h-7 w-7 items-center justify-center" dangerouslySetInnerHTML={{ __html: icon.svg.replace(/<svg([^>]*)>/, `<svg$1 overflow="visible" style="display:block;width:28px;height:28px;overflow:visible">`) }} /></Link>)}</div></section>)}
        </div>

        <section className="mt-24 w-full border-t border-neutral-200 pt-16 pb-20 dark:border-neutral-800">
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">A few quick answers.</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-neutral-300 bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800">
            <details className="group bg-white p-5 dark:bg-neutral-900"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">Are the icons free to use?<span className="text-xl font-normal text-neutral-400 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">Yes. Explore and use the collection freely in your web projects.</p></details>
            <details className="group bg-white p-5 dark:bg-neutral-900"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">Can I customize an icon before exporting?<span className="text-xl font-normal text-neutral-400 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">Choose the style, color, and size in the library before copying or downloading.</p></details>
            <details className="group bg-white p-5 dark:bg-neutral-900"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">Can I install icons with shadcn?<span className="text-xl font-normal text-neutral-400 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">Yes. Open any icon and copy the package-manager command from its install panel.</p></details>
            <details className="group bg-white p-5 dark:bg-neutral-900"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">Do the icons work with React?<span className="text-xl font-normal text-neutral-400 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">Yes. Copy the SVG or install it as a React-ready shadcn component.</p></details>
            <details className="group bg-white p-5 dark:bg-neutral-900"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">Can I save icons for later?<span className="text-xl font-normal text-neutral-400 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">Use the heart on any icon card to save it in your Liked section.</p></details>
            <details className="group bg-white p-5 dark:bg-neutral-900"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">Which colors are available?<span className="text-xl font-normal text-neutral-400 transition-transform group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">The library includes three solid colors and three gradient presets, with live preview before export.</p></details>
          </div>
        </section>


      </main>
      <Footer />
    </div>
  );
}
