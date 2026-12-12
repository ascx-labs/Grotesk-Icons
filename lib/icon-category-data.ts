import categories from "./icon-categories.json";

// Keep one deterministic category for each icon. Later entries in the source
// file win, which matches the loader's existing precedence.
export const CATEGORY_BY_ICON_NAME: Record<string, string> = {};
for (const [category, names] of Object.entries(categories).reverse()) {
  for (const name of names) {
    if (!Object.hasOwn(CATEGORY_BY_ICON_NAME, name)) CATEGORY_BY_ICON_NAME[name] = category;
  }
}

export const CATEGORY_OPTIONS = ["all", ...Object.keys(categories).sort((a, b) => a.localeCompare(b))];

export const CATEGORY_COUNTS: Record<string, number> = Object.fromEntries(Object.keys(categories).map((category) => [category, 0]));
for (const category of Object.values(CATEGORY_BY_ICON_NAME)) CATEGORY_COUNTS[category] += 1;
