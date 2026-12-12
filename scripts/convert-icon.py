#!/usr/bin/env python3
"""Generate stylized solid, tonal, duotone, glass, pixelated, and dotted SVGs using only Python's standard library."""
import argparse
import copy
import json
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
    if variant == "dotted":
        def dot(node):
            if tag(node) in {"defs", "clipPath", "mask"}:
                return
            if tag(node) in SHAPES:
                styles = dict(re.findall(r"([\w-]+)\s*:\s*([^;]+)", node.get("style", "")))
                properties = {
                    "fill": "none", "stroke": color, "stroke-width": "1.25",
                    "stroke-linecap": "round", "stroke-linejoin": "round",
                    "stroke-dasharray": "0 3", "stroke-dashoffset": "0"
                }
                for key, value in properties.items():
                    styles.pop(key, None)
                    node.set(key, value)
                if node.get("style") is not None:
                    node.set("style", ";".join(f"{k}:{v}" for k,v in styles.items()))
            for child in node:
                dot(child)
        dot(root)
        return ET.tostring(root, encoding="unicode") + "\n"
    if variant == "pixelated":
        masks = json.loads(Path(__file__).with_name("pixelated-masks.json").read_text())
        pixels = masks.get(source.get("viewBox"))
        if pixels is None:
            raise ValueError("Pixelated conversion requires a measured pixel mask for this source viewBox.")
        root = ET.Element(f"{{{NS}}}svg", {
            "width": "32", "height": "32", "viewBox": "0 0 16 16",
            "fill": color, "shape-rendering": "crispEdges"
        })
        for index, filled in enumerate(pixels):
            if filled:
                ET.SubElement(root, f"{{{NS}}}rect", {
                    "x": str(index % 16), "y": str(index // 16), "width": "1", "height": "1"
                })
        return ET.tostring(root, encoding="unicode") + "\n"
    if variant == "solid":
        shapes = []
        def collect_solid(node):
            if tag(node) in {"defs", "clipPath", "mask"}:
                return
            if tag(node) in SHAPES:
                shapes.append(node)
            for child in node:
                collect_solid(child)
        collect_solid(root)
        bounds_file = Path(__file__).with_name("solid-shape-bounds.json")
        bounds = json.loads(bounds_file.read_text()).get(root.get("viewBox"), []) if bounds_file.exists() else []
        def closed(node):
            return tag(node) in {"rect", "circle", "ellipse", "polygon"} or (
                tag(node) == "path" and re.search(r"[zZ]", node.get("d", "")))
        def inside(inner, outer):
            x,y,w,h = inner; a,b,c,d = outer
            return x >= a and y >= b and x+w <= a+c and y+h <= b+d and w*h < c*d*0.9
        parents = {child: parent for parent in root.iter() for child in parent}
        contained = {}
        if len(bounds) == len(shapes):
            for i, node in enumerate(shapes):
                candidates = [j for j, other in enumerate(shapes)
                              if i != j and closed(other) and inside(bounds[i], bounds[j])]
                if candidates:
                    contained[i] = min(candidates, key=lambda j: bounds[j][2]*bounds[j][3])
        defs = ET.SubElement(root, f"{{{NS}}}defs")
        for i, node in enumerate(shapes):
            if i in contained:
                continue
            node.set("fill", color if closed(node) else "none")
            node.set("stroke", color)
            node.set("stroke-width", "2" if closed(node) else "3")
            node.set("stroke-linecap", "round")
            node.set("stroke-linejoin", "round")
            details = [k for k, parent in contained.items() if parent == i]
            if details:
                mask_id = f"solid-detail-{i}"
                while any(e.get("id") == mask_id for e in root.iter()):
                    mask_id += "-1"
                x,y,w,h = bounds[i]
                mask = ET.SubElement(defs, f"{{{NS}}}mask", {
                    "id": mask_id, "maskUnits": "userSpaceOnUse",
                    "x": str(x-4), "y": str(y-4), "width": str(w+8), "height": str(h+8)
                })
                ET.SubElement(mask, f"{{{NS}}}rect", {
                    "x": str(x-4), "y": str(y-4), "width": str(w+8), "height": str(h+8), "fill": "white"
                })
                for k in details:
                    cutout = copy.deepcopy(shapes[k])
                    cutout.set("fill", "black" if closed(cutout) else "none")
                    cutout.set("stroke", "black")
                    cutout.set("stroke-width", "1.5")
                    mask.append(cutout)
                node.set("mask", f"url(#{mask_id})")
        for i in contained:
            parents[shapes[i]].remove(shapes[i])
        return ET.tostring(root, encoding="unicode") + "\n"
    if variant == "duotone":
        # Keep crisp outlines; shade a closed detail, such as a camera lens.
        shapes = []
        def collect(node):
            if tag(node) in {"defs", "clipPath", "mask"}:
                return
            if tag(node) in SHAPES:
                shapes.append(node)
            for child in node:
                collect(child)
        collect(root)
        closed = [node for node in shapes if tag(node) in {"rect", "circle", "ellipse", "polygon"}
                  or (tag(node) == "path" and re.search(r"[zZ]", node.get("d", "")))]
        detail = closed[-1] if closed else None
        for node in root.iter():
            for prop in ("fill", "stroke"):
                if node.get(prop) not in {None, "none", "transparent"}:
                    node.set(prop, color)
        if detail is not None:
            detail.set("fill", color)
            detail.set("fill-opacity", "0.2")
        elif len(shapes) > 1:
            # Open line icons cannot receive a fill without changing geometry.
            shapes[0].set("stroke-opacity", "0.2")
        return ET.tostring(root, encoding="unicode") + "\n"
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
                node.set(prop, color if variant != "glass" else f"url(#{gradient_id})")
                styles.pop(prop, None)
                if variant == "tonal" and prop == "fill":
                    opacity = float(styles.pop("fill-opacity", node.get("fill-opacity", "1")))
                    node.set("fill-opacity", str(opacity * 0.3))
            # Closed outlines receive a solid or translucent interior.
            closed = tag(node) in {"rect", "circle", "ellipse", "polygon"} or (
                tag(node) == "path" and re.search(r"[zZ]", node.get("d", ""))
            )
            if closed and paint.get("fill") == "none" and (variant != "solid" or can_fill_outline):
                node.set("fill", color if variant != "glass" else f"url(#{gradient_id})")
                node.set("fill-opacity", "1" if variant == "solid" else "0.22")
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
    parser.add_argument("--output", type=Path, required=True, help="Destination with solid/, tonal/, duotone/, glass/, pixelated/, and dotted/ subfolders")
    parser.add_argument("--color", default="#94a3b8", help="Base color as #RRGGBB")
    parser.add_argument("--force", action="store_true", help="Replace existing output files")
    args = parser.parse_args()
    if not re.fullmatch(r"#[0-9a-fA-F]{6}", args.color):
        parser.error("--color must be #RRGGBB")
    files = sorted(args.input.rglob("*.svg")) if args.input.is_dir() else [args.input]
    if not files:
        parser.error("No SVG files found")
    catalog = Path(__file__).resolve().parents[1] / "icons"
    custom = json.loads((catalog / "base/social/sources.json").read_text())
    planned = []
    for file in files:
        root = ET.parse(file).getroot()
        if tag(root) != "svg":
            parser.error(f"Not an SVG: {file}")
        relative = file.relative_to(args.input) if args.input.is_dir() else Path(file.name)
        for variant in ("solid", "tonal", "duotone", "glass", "pixelated", "dotted"):
            target = args.output / variant / relative
            if target.exists() and not args.force:
                parser.error(f"Already exists: {target}; use --force to replace")
            if target.resolve() == file.resolve():
                parser.error("Output must not overwrite the input SVG")
            if file.stem in custom and file.resolve() == catalog / "outline" / custom[file.stem]["category"] / file.name:
                artwork = catalog / variant / custom[file.stem]["category"] / file.name
                if target.resolve() == artwork:
                    continue
                planned.append((target, artwork.read_text().replace("currentColor", args.color)))
            else:
                planned.append((target, convert(root, variant, args.color)))
    for target, svg in planned:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(svg)
    print(f"Generated {len(planned)} SVGs in {args.output}")

if __name__ == "__main__":
    main()
