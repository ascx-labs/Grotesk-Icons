import { NextResponse } from "next/server";
import { getAllIcons } from "@/lib/icons";
import { getExportSvg, svgToJsx, toPascalCase } from "@/components/icon-library/utils";

export async function GET(request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const searchParams = new URL(request.url).searchParams;
  const variant = searchParams.get("variant") ?? "outline";
  const color = searchParams.get("color");
  const requestedSize = Number(searchParams.get("size"));
  const size = Number.isFinite(requestedSize) && requestedSize > 0 ? requestedSize : 24;
  const icon = getAllIcons().find((item) => item.name === name && item.variant === variant);
  if (!icon) return NextResponse.json({ error: "Icon not found" }, { status: 404 });

  const componentName = toPascalCase(icon.name);
  const svg = color ? getExportSvg(icon.svg, color, size) : icon.svg;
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
