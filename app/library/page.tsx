import { Suspense } from "react";
import { IconLibraryClient } from "@/components/icon-library/client";

function LibraryLoading() {
  return <div className="flex min-h-screen items-center justify-center bg-neutral-50 text-sm text-neutral-500 dark:bg-neutral-950 dark:text-neutral-400">Loading icon library…</div>;
}

export default function LibraryPage() {
  return <Suspense fallback={<LibraryLoading />}><IconLibraryClient /></Suspense>;
}
