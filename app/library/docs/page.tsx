"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IconLibrarySidebar } from "@/components/icon-library/sidebar";
import { CodeBlock } from "@/components/hangry-ui/components/code-block";

type PackageManager = "bun" | "npm" | "pnpm" | "yarn";

const setupCommands = { bun: "bunx shadcn@latest init", npm: "npx shadcn@latest init", pnpm: "pnpm dlx shadcn@latest init", yarn: "yarn dlx shadcn@latest init" } as const;
const iconCommands = { bun: "bunx shadcn@latest add https://icon.razeev.com/r/icon-name?variant=outline", npm: "npx shadcn@latest add https://icon.razeev.com/r/icon-name?variant=outline", pnpm: "pnpm dlx shadcn@latest add https://icon.razeev.com/r/icon-name?variant=outline", yarn: "yarn dlx shadcn@latest add https://icon.razeev.com/r/icon-name?variant=outline" } as const;
const cameraCommands = { bun: "bunx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline", npm: "npx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline", pnpm: "pnpm dlx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline", yarn: "yarn dlx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline" } as const;

export default function ShadcnDocsPage() {
  const router = useRouter();
  const [packageManager, setPackageManager] = useState<PackageManager>("pnpm");

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 lg:h-dvh lg:min-h-0 lg:flex-row lg:overflow-hidden">
      <IconLibrarySidebar category="all" onCategoryChange={(category) => router.push(`/library?category=${encodeURIComponent(category)}`)} activeItem="shadcn" />
      <main className="flex min-h-0 min-w-0 flex-1 p-2 sm:p-3">
        <div className="flex min-h-0 w-full overflow-hidden rounded-md border border-neutral-300 dark:border-neutral-600">
          <div className="min-h-0 w-full overflow-y-auto overscroll-contain px-6 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight">Install shadcn/ui</h1>
          <p className="mt-4 text-base leading-7 text-neutral-600 dark:text-neutral-400">Initialize shadcn/ui, install icons, and add components directly to your project.</p>

          <nav aria-label="Documentation sections" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-500 dark:text-neutral-400"><a href="#setup" className="hover:text-neutral-900 dark:hover:text-white">Setup</a><a href="#install-icon" className="hover:text-neutral-900 dark:hover:text-white">Install an icon</a><a href="#use-icon" className="hover:text-neutral-900 dark:hover:text-white">Use an icon</a></nav>

          <section id="setup" className="mt-10" aria-labelledby="commands-heading">
            <h2 id="commands-heading" className="text-lg font-semibold">Setup commands</h2>
            <div className="mt-4"><CodeBlock commands={setupCommands} packageManager={packageManager} onPackageManagerChange={setPackageManager} /></div>
          </section>

          <section id="install-icon" className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
            <h2 className="font-semibold">Install an icon</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">Replace <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs dark:bg-neutral-800">icon-name</code> with any icon name from the library.</p>
            <div className="mt-4"><CodeBlock code={iconCommands[packageManager]} language="bash" /></div>
            <p className="mt-4 text-sm leading-6 text-neutral-600 dark:text-neutral-400">The generated component is placed in <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs dark:bg-neutral-800">components/icons</code>.</p>
            <h3 className="mt-6 text-sm font-semibold">Example: Camera</h3>
            <div className="mt-3"><CodeBlock code={cameraCommands[packageManager]} language="bash" /></div>
            <div className="mt-5 border-t border-neutral-200 dark:border-neutral-800"><h3 className="text-sm font-semibold">Available styles</h3><p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">Change the URL query to install a different style: <code className="font-mono text-xs">outline</code>, <code className="font-mono text-xs">solid</code>, <code className="font-mono text-xs">tonal</code>, <code className="font-mono text-xs">duotone</code>, <code className="font-mono text-xs">glass</code>, <code className="font-mono text-xs">pixelated</code>, or <code className="font-mono text-xs">dotted</code>.</p></div>
          </section>

          <section id="use-icon" className="mt-10 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="font-semibold">Use the icon</h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">Import the generated component and style it with your usual classes.</p>
            <div className="mt-4"><CodeBlock filename="example.tsx" code={`import { CameraIcon } from "@/components/icons/camera";\n\nexport function Example() {\n  return <CameraIcon className="size-5" aria-label="Camera" />;\n}`} language="tsx" /></div>
          </section>

        </div>
          </div>
        </div>
      </main>
    </div>
  );
}
