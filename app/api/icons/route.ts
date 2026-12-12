import { NextResponse } from "next/server";
import { getAllIcons } from "@/lib/icons";

const VARIANTS = new Set(["outline", "solid", "tonal", "duotone", "glass", "pixelated", "dotted"]);

export function GET(request: Request) {
  const requested = new URL(request.url).searchParams.get("variant") ?? "outline";
  const variant = VARIANTS.has(requested) ? requested : "outline";
  const icons = getAllIcons().filter((icon) => icon.variant === variant);
  return NextResponse.json(icons, {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
