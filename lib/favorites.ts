const FAVORITES_KEY = "grotesk-icon-favorites";

export function readFavorites(): Set<string> {
  if (typeof window === "undefined") return new Set();

  try {
    const stored = window.localStorage.getItem(FAVORITES_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === "string") : []);
  } catch {
    return new Set();
  }
}

export function writeFavorites(favorites: Iterable<string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
}
