import categories from "@/lib/icon-categories.json";

export const VARIANT_OPTIONS = ["outline", "solid", "tonal", "duotone", "glass", "pixelated", "dotted"] as const;
export const CATEGORY_OPTIONS = ["all", ...Object.keys(categories).sort((a, b) => a.localeCompare(b))];
export const CATEGORY_COUNTS = Object.fromEntries(Object.entries(categories).map(([name, icons]) => [name, icons.length]));
export const SIZE_OPTIONS = [80, 96, 112, 128, 144] as const;
export const COLOR_PRESETS = [
  { label: "Default", value: "currentColor" },
  { label: "Sky", value: "#0ea5e9" },
  { label: "Violet", value: "#8b5cf6" },
  { label: "Sunset gradient", value: "gradient-sunset" },
  { label: "Ocean gradient", value: "gradient-ocean" },
  { label: "Aurora gradient", value: "gradient-aurora" },
];
