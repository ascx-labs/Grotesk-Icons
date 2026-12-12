"use client";

import { memo } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/hangry-ui/components/button";

export const ThemeSwitcher = memo(function ThemeSwitcher({ className = "" }: Readonly<{ className?: string }>) {
  return (
    <Button
      variant="ghost"
      aria-label="Toggle light and dark mode"
      className={`size-9 p-0! ${className}`}
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("grotesk-theme", dark ? "dark" : "light");
        } catch {
          // The switch still works when browser storage is unavailable.
        }
        window.dispatchEvent(new Event("grotesk-theme-change"));
      }}
    >
      <Sun aria-hidden="true" size={20} className="hidden dark:block" />
      <Moon aria-hidden="true" size={20} className="dark:hidden" />
    </Button>
  );
});
