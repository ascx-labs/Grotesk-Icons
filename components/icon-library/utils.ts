export function toPascalCase(str: string): string {
  return str.split(/[^a-zA-Z0-9]+/).filter(Boolean).map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join("") + "Icon";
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
  let colored = svg
    .replace(/\bstroke="currentColor"/gi, `stroke="${color}"`)
    .replace(/\bfill="currentColor"/gi, `fill="${color}"`)
    .replace(/\b(stroke|fill)="(?:black|#000000|#000)"/gi, (_attribute, property: string) => `${property}="${color}"`);
  colored = colored.replace(/stop-color="currentColor"/gi, `stop-color="${color}"`);
  // Tint gradient stops as well as flat paint, retaining shading and opacity.
  if (color !== "#ffffff" && /^#[\da-f]{6}$/i.test(color)) {
    const channels = [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16));
    colored = colored.replace(/\bstop-color="(#[\da-f]{6}|white|black)"/gi, (_attribute, original: string) => {
      const source = original.toLowerCase() === "white" ? "#ffffff" : original.toLowerCase() === "black" ? "#000000" : original;
      const brightness = [1, 3, 5].reduce((sum, offset) => sum + Number.parseInt(source.slice(offset, offset + 2), 16), 0) / (3 * 255);
      const tinted = channels.map((channel) => Math.round(channel * brightness).toString(16).padStart(2, "0")).join("");
      return `stop-color="#${tinted}"`;
    });
  }
  return colored;
}
