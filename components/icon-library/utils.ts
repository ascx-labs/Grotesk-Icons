import { ICON_GRADIENTS } from "@/lib/icon-gradients";

export function toPascalCase(str: string): string {
  return str.split(/[^a-zA-Z0-9]+/).filter(Boolean).map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("") + "Icon";
}

const SAFE_HEX_COLOR = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;

export function isSafeIconColor(color: string): boolean {
  return color === "currentColor" || Boolean(ICON_GRADIENTS[color]) || SAFE_HEX_COLOR.test(color);
}

export function svgToJsx(svg: string, name: string): string {
  const componentName = toPascalCase(name);
  const jsxBody = svg.replace(/class=/g, "className=").replace(/stroke-width=/g, "strokeWidth=").replace(/stroke-linecap=/g, "strokeLinecap=").replace(/stroke-linejoin=/g, "strokeLinejoin=").replace(/fill-rule=/g, "fillRule=").replace(/clip-rule=/g, "clipRule=").replace(/clip-path=/g, "clipPath=");
  return `export function ${componentName}(props: React.SVGProps<SVGSVGElement>) {\n  return (\n    ${jsxBody.replace("<svg ", "<svg {...props} ")}\n  );\n}`;
}

export function downloadSvg(icon: { svg: string; rawName: string }) {
  const blob = new Blob([icon.svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${icon.rawName}.svg`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function getPreviewSvg(svg: string, color: string): string {
  // Keep every caller from turning a color value into an SVG attribute injection.
  const safeColor = isSafeIconColor(color) ? color : "currentColor";
  const gradient = ICON_GRADIENTS[safeColor];
  if (gradient) {
    const white = getPreviewSvg(svg, "#ffffff");
    const root = white.match(/<svg\b[^>]*>/)?.[0];
    const viewBox = white.match(/viewBox="([^"]+)"/)?.[1];
    if (!root || !viewBox) return white;
    const [x, y, width, height] = viewBox.trim().split(/[ ,]+/).map(Number);
    let id = "preview-gradient";
    while (white.includes(id)) id += "-1";
    const content = white.slice(white.indexOf(root) + root.length, white.lastIndexOf("</svg>"));
    return `${root}<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y}" x2="${x + width}" y2="${y + height}"><stop stop-color="${gradient[0]}"/><stop offset="1" stop-color="${gradient[1]}"/></linearGradient><mask id="${id}-mask" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${width}" height="${height}" style="mask-type:alpha">${content}</mask></defs><rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#${id})" mask="url(#${id}-mask)"/></svg>`;
  }
  const masks: string[] = [];
  const paintable = svg.replace(/<mask\b[\s\S]*?<\/mask>/gi, (mask) => {
    masks.push(mask);
    return `<!--icon-mask-${masks.length - 1}-->`;
  });
  let colored = paintable
    .replace(/\bstroke="currentColor"/gi, `stroke="${safeColor}"`)
    .replace(/\bfill="currentColor"/gi, `fill="${safeColor}"`)
    .replace(/\b(stroke|fill)="(?:black|#000000|#000)"/gi, (_attribute, property: string) => `${property}="${safeColor}"`);
  // Tint gradient stops as well as flat paint, retaining shading and opacity.
  if (safeColor !== "#ffffff" && /^#[\da-f]{6}$/i.test(safeColor)) {
    const channels = [1, 3, 5].map((offset) => Number.parseInt(safeColor.slice(offset, offset + 2), 16));
    colored = colored.replace(/\bstop-color="(#[\da-f]{6}|white|black)"/gi, (_attribute, original: string) => {
      const source = original.toLowerCase() === "white" ? "#ffffff" : original.toLowerCase() === "black" ? "#000000" : original;
      const brightness = [1, 3, 5].reduce((sum, offset) => sum + Number.parseInt(source.slice(offset, offset + 2), 16), 0) / (3 * 255);
      const tinted = channels.map((channel) => Math.round(channel * brightness).toString(16).padStart(2, "0")).join("");
      return `stop-color="#${tinted}"`;
    });
  }
  colored = colored.replace(/stop-color="currentColor"/gi, `stop-color="${safeColor}"`);
  return colored.replace(/<!--icon-mask-(\d+)-->/g, (_match, index: string) => masks[Number(index)]);
}

export function getExportSvg(svg: string, color: string, size: number): string {
  const colored = getPreviewSvg(svg, color);
  return colored.replace(/<svg\b([^>]*)>/i, (_match, attributes: string) => {
    const withoutDimensions = attributes.replace(/\s(?:width|height)="[^"]*"/gi, "");
    return `<svg${withoutDimensions} width="${size}" height="${size}">`;
  });
}
