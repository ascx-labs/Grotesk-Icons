import { NextResponse } from "next/server";
import { getAllIcons } from "@/lib/icons";
import { getExportSvg, isSafeIconColor, svgToJsx, toPascalCase } from "@/components/icon-library/utils";

const VARIANTS = new Set(["outline", "solid", "tonal", "duotone", "glass", "pixelated", "dotted"]);
const MAX_ICON_SIZE = 1024;

export async function GET(request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const searchParams = new URL(request.url).searchParams;
  const variant = searchParams.get("variant") ?? "outline";
  const color = searchParams.get("color");
  const sizeParam = searchParams.get("size");
  const requestedSize = sizeParam === null ? 24 : Number(sizeParam);

  if (!VARIANTS.has(variant)) {
    return NextResponse.json({ error: "Unsupported icon variant" }, { status: 400 });
  }
  if (color !== null && !isSafeIconColor(color)) {
    return NextResponse.json({ error: "Invalid icon color" }, { status: 400 });
  }
  if (!Number.isInteger(requestedSize) || requestedSize < 1 || requestedSize > MAX_ICON_SIZE) {
    return NextResponse.json({ error: `Icon size must be an integer between 1 and ${MAX_ICON_SIZE}` }, { status: 400 });
  }

  const icon = getAllIcons(variant).find((item) => item.name === name);
  if (!icon) return NextResponse.json({ error: "Icon not found" }, { status: 404 });

  const componentName = toPascalCase(icon.name);
  const svg = color !== null ? getExportSvg(icon.svg, color, requestedSize) : icon.svg;
  return NextResponse.json({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `icon-${icon.name}`,
    type: "registry:ui",
    title: icon.rawName,
    description: `${icon.rawName} icon from Grotesk Icons`,
    files: [{ path: `components/icons/${icon.name}.tsx`, content: svgToJsx(svg, icon.name), type: "registry:ui" }],
    cssVars: { light: {}, dark: {} },
    componentName,
  });
}
