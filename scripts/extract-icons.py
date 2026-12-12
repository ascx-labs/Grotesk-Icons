"""Extract source-sheet artwork using browser-measured element bounds."""
import json
import re
import subprocess
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
CUSTOM_SOCIAL = json.loads((ROOT / 'icons/base/social/sources.json').read_text())
# Requires agent-browser and a running local app.
session = "icon-extraction"
subprocess.run(["agent-browser", "--session", session, "open", "http://localhost:3000/library"], check=True, capture_output=True)
sheets = {str(n): (ROOT / f"icons/base/{n}.svg").read_text() for n in range(1, 5)}
measure = """(()=>{const sheets=SHEETS;const result={};for(const [n,text] of Object.entries(sheets)){const svg=document.importNode(new DOMParser().parseFromString(text,"image/svg+xml").documentElement,true);document.body.append(svg);result[n]=Array.from(svg.querySelectorAll("path,rect,circle,ellipse,line,polygon,polyline")).filter(e=>!e.closest("defs")).map(e=>{const b=e.getBBox();return {xml:e.outerHTML,x:b.x,y:b.y,w:b.width,h:b.height}});svg.remove()}return result})()""".replace("SHEETS", json.dumps(sheets))
BOUNDS = json.loads(subprocess.check_output(["agent-browser", "--session", session, "eval", "--stdin"], input=measure, text=True))
NS = '{http://www.w3.org/2000/svg}'
ET.register_namespace('', NS[1:-1])

def extract(source, original_variant, variant, category, prefix, offset):
    manifest = json.loads((ROOT / 'scripts/icon-sheet-anchors.json').read_text())
    anchors = [(Path(name), x, y) for name, x, y in manifest[variant + '/' + category]]
    root = ET.parse(ROOT / f'icons/base/{source}.svg').getroot()
    defs = root.find(NS + 'defs')
    definitions = ET.tostring(defs, encoding='unicode') if defs is not None else ''
    counts = []
    for file, cx, cy in anchors:
        shapes = []
        for item in BOUNDS[str(source)]:
            x,y,w,h = (item[k] for k in ('x','y','w','h'))
            if x >= cx-18 and y >= cy-18 and x+w <= cx+18 and y+h <= cy+18:
                shapes.append(item)
        if not shapes:
            raise ValueError(f'No artwork: {file}')
        left=min(s['x'] for s in shapes); top=min(s['y'] for s in shapes)
        right=max(s['x']+s['w'] for s in shapes); bottom=max(s['y']+s['h'] for s in shapes)
        center_x=(left+right)/2; center_y=(top+bottom)/2
        # Shared canvas scale, with enough padding for strokes.
        side=32
        if max(right-left,bottom-top)+4 > side:
            side=max(right-left,bottom-top)+4
        if variant == 'glass':
            shapes = [s for s in shapes if not (
                ET.fromstring(s['xml']).tag.split('}')[-1] == 'rect'
                and ET.fromstring(s['xml']).get('width') == '24'
                and ET.fromstring(s['xml']).get('height') == '24'
                and ET.fromstring(s['xml']).get('rx') == '4'
            )]
        body=''.join(s['xml'] for s in shapes)
        references=set(re.findall(r'url\(#([^)]*)\)',body))
        selected=[]
        if defs is not None:
            pending=list(references)
            while pending:
                ref=pending.pop()
                node=next((d for d in defs if d.get('id')==ref),None)
                if node is None:
                    continue
                xml=ET.tostring(node,encoding='unicode')
                selected.append(xml)
                for nested in re.findall(r'url\(#([^)]*)\)',xml):
                    if nested not in references:
                        references.add(nested);pending.append(nested)
        definitions='<defs>'+''.join(selected)+'</defs>' if selected else ''
        name=re.sub(r'^(social-(outline|tonal|glass)-|icon-)', '', file.stem)
        categories = json.loads((ROOT / 'lib/icon-categories.json').read_text())
        label = next(label for label, names in categories.items() if name in names)
        folder = re.sub(r'[^a-z0-9]+', '-', label).strip('-')
        dest=ROOT / 'icons' / variant / folder / (name+'.svg')
        if category == "social" and name in CUSTOM_SOCIAL and dest.exists():
            counts.append(name)
            continue
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="{center_x-side/2:g} {center_y-side/2:g} {side:g} {side:g}" fill="none">{definitions}{body}</svg>')
        counts.append(name)
    return len(counts)

for args in [(4,'outline','outline','essential','icon-',16),(2,'tonal','tonal','essential','icon-',8),(3,'solid','glass','essential','icon-',12),(1,'outline','outline','social','social-outline-',12),(1,'outline','tonal','social','social-tonal-',12),(1,'glass','glass','social','social-glass-',12)]:
    count=extract(*args)
    expected=100 if args[3]=='essential' else 50
    assert count==expected,(args,count)
    print(args[2],args[3],count)
