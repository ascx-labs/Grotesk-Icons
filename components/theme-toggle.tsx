"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

const THEME_KEY = "grotesk-theme";
type Theme = "light" | "dark";

const subscribeToTheme = (onStoreChange: () => void) => {
  window.addEventListener("grotesk-theme-change", onStoreChange);
  return () => window.removeEventListener("grotesk-theme-change", onStoreChange);
};
const getThemeSnapshot = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");
const getServerThemeSnapshot = (): Theme => "dark";

export function useThemeIconColor() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  return theme === "dark" ? "#ffffff" : "#000000";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    const stored = window.localStorage.getItem(THEME_KEY);
    const nextTheme: Theme = stored === "light" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.dispatchEvent(new Event("grotesk-theme-change"));
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(THEME_KEY, nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.dispatchEvent(new Event("grotesk-theme-change"));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-300 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
