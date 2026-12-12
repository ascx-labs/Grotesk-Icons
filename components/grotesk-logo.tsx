import Image from "next/image";

export function GroteskLogo({ className = "h-8 w-8" }: Readonly<{ className?: string }>) {
  return <Image src="/logo.svg" alt="" width={32} height={32} aria-hidden="true" className={`shrink-0 transition-[filter] duration-200 dark:invert ${className}`} />;
}
