import type { ReactNode } from "react";

interface GuideCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function GuideCard({ children, className = "", onClick }: GuideCardProps) {
  return (
    <div
      onClick={onClick}
      className={`group relative rounded-xl border border-neutral-200/80 bg-white/80 dark:border-neutral-800/80 dark:bg-neutral-900/60 backdrop-blur-sm transition-all duration-200 hover:border-neutral-300 dark:hover:border-neutral-700 hover:shadow-md ${className}`}
    >
      {/* Subtle corner cross marks (Hangry UI GuideCard style) */}
      <span className="pointer-events-none absolute -top-1 -left-1 text-[10px] leading-none text-neutral-300 dark:text-neutral-700 select-none">
        +
      </span>
      <span className="pointer-events-none absolute -top-1 -right-1 text-[10px] leading-none text-neutral-300 dark:text-neutral-700 select-none">
        +
      </span>
      <span className="pointer-events-none absolute -bottom-1 -left-1 text-[10px] leading-none text-neutral-300 dark:text-neutral-700 select-none">
        +
      </span>
      <span className="pointer-events-none absolute -bottom-1 -right-1 text-[10px] leading-none text-neutral-300 dark:text-neutral-700 select-none">
        +
      </span>
      {children}
    </div>
  );
}
