"use client";

import { Toaster } from "@/components/hangry-ui/components/toast";
import { toast } from "@/components/hangry-ui/components/toast-store";

export { Toaster, toast };
export type { ToastOptions, ToastVariant } from "@/components/hangry-ui/components/toast-store";

export function ToastDemo() {
  return <div className="flex flex-wrap gap-2"><button type="button" onClick={() => toast.neutral("Neutral notification")} className="rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800">Neutral</button><button type="button" onClick={() => toast.info("Information updated")} className="rounded-lg border border-sky-200 px-4 py-2 text-sm font-medium text-sky-700 hover:bg-sky-50 dark:border-sky-900 dark:text-sky-300 dark:hover:bg-sky-950">Info</button><button type="button" onClick={() => toast.success("Changes saved")} className="rounded-lg border border-emerald-200 px-4 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:text-emerald-300 dark:hover:bg-emerald-950">Success</button><button type="button" onClick={() => toast.warning("Check this value")} className="rounded-lg border border-amber-200 px-4 py-2 text-sm font-medium text-amber-700 hover:bg-amber-50 dark:border-amber-900 dark:text-amber-300 dark:hover:bg-amber-950">Warning</button><button type="button" onClick={() => toast.error("Something went wrong")} className="rounded-lg border border-rose-200 px-4 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950">Error</button></div>;
}
