import fs from "node:fs";
import path from "node:path";

export interface IconItem {
  id: string;
  name: string;
  rawName: string;
  variant: string;
  category: string;
  svg: string;
}

const VARIANTS = ["outline", "solid", "tonal", "glass"] as const;

function cleanIconName(rawName: string): string {
  return rawName
    .replace(/^social-glass-/, "")
    .replace(/^social-outline-/, "")
    .replace(/^social-solid-/, "")
    .replace(/^social-/, "")
    .replace(/^icon-/, "");
}

export function getAllIcons(): IconItem[] {
  const iconsRoot = path.join(process.cwd(), "icons");
  const items: IconItem[] = [];

  for (const variant of VARIANTS) {
    const variantDir = path.join(iconsRoot, variant);
    if (!fs.existsSync(variantDir)) continue;

    const categories = fs
      .readdirSync(variantDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    for (const category of categories) {
      const catDir = path.join(variantDir, category);
      const files = fs
        .readdirSync(catDir, { withFileTypes: true })
        .filter((f) => f.isFile() && f.name.endsWith(".svg"))
        .map((f) => f.name)
        .sort();

      for (const file of files) {
        const rawName = file.replace(/\.svg$/, "");
        let svg = fs.readFileSync(path.join(catDir, file), "utf-8");
        if (variant !== "glass") {
          svg = svg
            .replace(/<rect[^>]*width="24"[^>]*height="24"[^>]*\/?>(\s*<\/rect>)?/gi, "")
            .replace(/stroke="(black|#000000|#000)"/gi, 'stroke="currentColor"')
            .replace(/fill="(black|#000000|#000)"/gi, 'fill="currentColor"');
        }
        items.push({
          id: `${variant}/${category}/${rawName}`,
          name: cleanIconName(rawName),
          rawName,
          variant,
          category,
          svg,
        });
      }
    }
  }

  return items;
}
