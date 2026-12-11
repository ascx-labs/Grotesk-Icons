#!/usr/bin/env python3
"""Generate stylized solid, tonal, duotone, and glass SVGs using only Python's standard library."""
import argparse
import copy
import re
from pathlib import Path
import xml.etree.ElementTree as ET

NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)
SHAPES = {"path", "rect", "circle", "ellipse", "polygon", "polyline", "line"}

def tag(node):
    return node.tag.rsplit("}", 1)[-1]

def convert(source, variant, color):
    root = copy.deepcopy(source)
    if variant == "duotone":
        identifiers = {node.get("id") for node in root.iter()}
        gradient_id = "generated-duotone"
        while gradient_id in identifiers:
            gradient_id += "-1"
        x, y, width, height = map(float, root.get("viewBox", "0 0 24 24").split())
        defs = ET.SubElement(root, f"{{{NS}}}defs")
        gradient = ET.SubElement(defs, f"{{{NS}}}linearGradient", {
            "id": gradient_id, "gradientUnits": "userSpaceOnUse",
            "x1": str(x), "y1": str(y), "x2": str(x + width), "y2": str(y + height)
        })
        for offset, opacity in [("0%", "0.35"), ("50%", "0.35"), ("50%", "1"), ("100%", "1")]:
            ET.SubElement(gradient, f"{{{NS}}}stop", {
                "offset": offset, "stop-color": color, "stop-opacity": opacity
            })
    if variant == "glass":
        # Object bounding box gradients remain valid under existing transforms.
        identifiers = {node.get("id") for node in root.iter()}
        gradient_id = "generated-glass"
        while gradient_id in identifiers:
            gradient_id += "-1"
        defs = ET.SubElement(root, f"{{{NS}}}defs")
        gradient = ET.SubElement(defs, f"{{{NS}}}linearGradient", {
            "id": gradient_id, "x1": "0%", "y1": "0%", "x2": "100%", "y2": "100%"
        })
        for offset, paint, opacity in [
            ("0%", "white", "0.95"), ("45%", color, "0.7"), ("100%", color, "0.35")
        ]:
            ET.SubElement(gradient, f"{{{NS}}}stop", {
                "offset": offset, "stop-color": paint, "stop-opacity": opacity
            })

    def visit(node, inherited):
        # Definitions retain their geometry, clipping, and original references.
        if tag(node) in {"defs", "clipPath", "mask", "metadata", "title", "desc"}:
            return
        paint = dict(inherited)
        paint.update({k: node.get(k) for k in ("fill", "stroke") if node.get(k) is not None})
        styles = dict(re.findall(r"([\w-]+)\s*:\s*([^;]+)", node.get("style", "")))
        paint.update({k: styles[k].strip() for k in ("fill", "stroke") if k in styles})
        if variant == "solid":
            for property_name in ("opacity", "fill-opacity", "stroke-opacity"):
                styles.pop(property_name, None)
                node.set(property_name, "1")
            if node.get("style") is not None:
                node.set("style", ";".join(f"{k}:{v}" for k, v in styles.items()))
        if tag(node) in SHAPES:
            for prop in ("fill", "stroke"):
                value = paint.get(prop, "black" if prop == "fill" else "none")
                if value in {"none", "transparent"}:
                    continue
                node.set(prop, color if variant not in {"glass", "duotone"} else f"url(#{gradient_id})")
                styles.pop(prop, None)
                if variant == "tonal" and prop == "fill":
                    opacity = float(styles.pop("fill-opacity", node.get("fill-opacity", "1")))
                    node.set("fill-opacity", str(opacity * 0.3))
            # Closed outlines receive a solid or translucent interior.
            closed = tag(node) in {"rect", "circle", "ellipse", "polygon"} or (
                tag(node) == "path" and re.search(r"[zZ]", node.get("d", ""))
            )
            if closed and paint.get("fill") == "none":
                node.set("fill", color if variant not in {"glass", "duotone"} else f"url(#{gradient_id})")
                node.set("fill-opacity", "1" if variant in {"solid", "duotone"} else "0.22")
                styles.pop("fill", None)
            if node.get("style") is not None:
                node.set("style", ";".join(f"{k}:{v}" for k, v in styles.items()))
        for child in node:
            visit(child, paint)

    visit(root, {})
    return ET.tostring(root, encoding="unicode") + "\n"

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="SVG file or folder of SVGs")
    parser.add_argument("--output", type=Path, required=True, help="Destination with solid/, tonal/, duotone/, and glass/ subfolders")
    parser.add_argument("--color", default="#94a3b8", help="Base color as #RRGGBB")
    parser.add_argument("--force", action="store_true", help="Replace existing output files")
    args = parser.parse_args()
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", args.color):
        parser.error("--color must be #RRGGBB")
    files = sorted(args.input.rglob("*.svg")) if args.input.is_dir() else [args.input]
    if not files:
        parser.error("No SVG files found")
    planned = []
    for file in files:
        root = ET.parse(file).getroot()
        if tag(root) != "svg":
            parser.error(f"Not an SVG: {file}")
        relative = file.relative_to(args.input) if args.input.is_dir() else Path(file.name)
        for variant in ("solid", "tonal", "duotone", "glass"):
            target = args.output / variant / relative
            if target.exists() and not args.force:
                parser.error(f"Already exists: {target}; use --force to replace")
            if target.resolve() == file.resolve():
                parser.error("Output must not overwrite the input SVG")
            planned.append((target, convert(root, variant, args.color)))
    for target, svg in planned:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(svg)
    print(f"Generated {len(planned)} SVGs in {args.output}")

if __name__ == "__main__":
    main()
