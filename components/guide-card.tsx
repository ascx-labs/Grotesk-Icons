import type { ReactNode } from "react";

interface GuideCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function GuideCard({ children, className = "", onClick }: Readonly<GuideCardProps>) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group w-full text-left rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-colors ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      className={`group rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 transition-colors ${className}`}
    >
      {children}
    </div>
  );
}
