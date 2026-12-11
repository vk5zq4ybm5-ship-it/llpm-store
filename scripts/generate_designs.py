#!/usr/bin/env python3
"""Generate LLPM starter marks and flat product mockups.

Reads the traced lighthouse at designs/lighthouse-line.svg, writes editable
SVGs and PNG exports into designs/, and writes shop mockups into
designs/mockups/.

Needs rsvg-convert and the Cormorant Garamond files in designs/fonts
(already installed on this machine via fontconfig). From the repo root:

    python3 scripts/generate_designs.py
"""

from __future__ import annotations

import math
import re
import shutil
import subprocess
from pathlib import Path

from fontTools.ttLib import TTFont
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
DESIGNS = ROOT / "designs"
MOCKUPS = DESIGNS / "mockups"
FONT_DIR = DESIGNS / "fonts"
FONT_MEDIUM = FONT_DIR / "CormorantGaramond-Medium.ttf"
FONT_SEMIBOLD = FONT_DIR / "CormorantGaramond-SemiBold.ttf"

FOREST = "#1E3D32"
CREAM = "#F4EFE4"
INK = "#1E3D32"
WHITE = "#FCFBF8"
NATURAL = "#E7E0D2"

FAMILY = "Cormorant Garamond"


def load_lighthouse():
    raw = (DESIGNS / "lighthouse-line.svg").read_text()
    transform = re.search(r'transform="([^"]+)"', raw).group(1)
    path = re.search(r'<path[^>]* d="([^"]+)"', raw).group(1)
    view = re.search(r'viewBox="([^"]+)"', raw).group(1)
    _, _, width, height = (float(n) for n in view.split())
    return transform, path, width, height


TRANSFORM, LIGHTHOUSE_D, LH_W, LH_H = load_lighthouse()
MED = TTFont(FONT_MEDIUM)
SEMI = TTFont(FONT_SEMIBOLD)


def esc(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def svg_doc(body: str, width: float, height: float, title: str, note: str) -> str:
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {width:g} {height:g}" fill="none">
  <!--
    {title}
    {note}
    Ink is every {INK} (forest) or {CREAM} (cream). Change those values to recolor.
    The lighthouse path is traced from Harley's drawing (designs/lighthouse-line.svg).
    Lettering is Cormorant Garamond — files live in designs/fonts (OFL).
  -->
  <title>{esc(title)}</title>
  {body}
</svg>
'''


def lighthouse(x, y, width, fill):
    height = width * LH_H / LH_W
    return (
        f'<svg x="{x:.2f}" y="{y:.2f}" width="{width:.2f}" height="{height:.2f}" '
        f'viewBox="0 0 {LH_W:g} {LH_H:g}" overflow="visible">'
        f'<g transform="{TRANSFORM}" fill="{fill}">'
        f'<path d="{LIGHTHOUSE_D}"/>'
        f"</g></svg>"
    ), height


def text(x, y, content, size, fill, weight=500, tracking=0, anchor="middle", italic=False):
    style = ' font-style="italic"' if italic else ""
    spacing = f' letter-spacing="{tracking:g}"' if tracking else ""
    return (
        f'<text x="{x:.2f}" y="{y:.2f}" font-family="{FAMILY}" font-size="{size:g}" '
        f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{spacing}{style}>'
        f"{esc(content)}</text>"
    )


def glyph_widths(font, content, size, tracking):
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    upem = font["head"].unitsPerEm
    scale = size / upem
    widths = []
    for ch in content:
        name = cmap.get(ord(ch), ".notdef")
        advance = hmtx[name][0] * scale
        widths.append(advance + tracking)
    if widths:
        widths[-1] -= tracking
    return widths


def arc_letters(content, cx, cy, radius, size, fill, center_deg, spread_sign, weight=600, tracking=1.5):
    """Place letters on a circle.

    center_deg uses math angles (90 is the top, -90 is the bottom).
    spread_sign -1 draws left-to-right across the top; +1 across the bottom.
    Top letters face outward. Bottom letters stay upright, tops toward the center.
    """
    font = SEMI if weight >= 600 else MED
    widths = glyph_widths(font, content, size, tracking)
    total = sum(widths)
    center = math.radians(center_deg)
    pos = center - spread_sign * (total / 2) / radius
    parts = []
    for ch, width in zip(content, widths):
        mid = pos + spread_sign * (width / 2) / radius
        x = cx + radius * math.cos(mid)
        y = cy - radius * math.sin(mid)
        if spread_sign < 0:
            rot = math.degrees(math.pi / 2 - mid)
        else:
            rot = math.degrees(-math.pi / 2 - mid)
        if ch != " ":
            parts.append(
                f'<text x="{x:.2f}" y="{y:.2f}" font-family="{FAMILY}" font-size="{size:g}" '
                f'font-weight="{weight}" fill="{fill}" text-anchor="middle" '
                f'transform="rotate({rot:.2f} {x:.2f} {y:.2f})">{esc(ch)}</text>'
            )
        pos += spread_sign * width / radius
    return "\n".join(parts)


def render(svg_text: str, dest: Path, width: int | None = None):
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = Path("/tmp/llpm-render.svg")
    tmp.write_text(svg_text)
    cmd = ["rsvg-convert", "-o", str(dest)]
    if width:
        cmd += ["-w", str(width)]
    cmd.append(str(tmp))
    subprocess.check_call(cmd)


def save_design(name: str, svg_text: str, png_width: int):
    svg_path = DESIGNS / f"{name}.svg"
    png_path = DESIGNS / f"{name}.png"
    svg_path.write_text(svg_text)
    render(svg_text, png_path, png_width)
    return png_path


def build_designs():
    note = "Starter mark for Harley to revise. Not a final logo."
    files = {}

    # 1. Hat embroidery — cream ink, meant for a forest cap.
    # Baseline sits a full cap-height below the drawing so the waves clear the letters.
    mark, height = lighthouse(90, 0, 720, CREAM)
    llpm_size = 108
    llpm_y = height + llpm_size * 0.82 + 48
    name_y = llpm_y + 54
    hat = svg_doc(
        "\n".join(
            [
                mark,
                text(450, llpm_y, "LLPM", llpm_size, CREAM, weight=500, tracking=10),
                text(450, name_y, "LIVE LIKE PATRICK MOORE", 24, CREAM, weight=600, tracking=3.2),
            ]
        ),
        900,
        name_y + 56,
        "Hat embroidery",
        note + " Cream ink, for stitching on forest cloth.",
    )
    files["hat"] = save_design("01-hat-embroidery", hat, 1400)

    # Forest-ink twin, used on the cream cap. Same layout, not a separate concept.
    hat_forest = hat.replace(CREAM, FOREST)
    hat_forest_png = Path("/tmp/llpm-hat-forest.png")
    render(hat_forest, hat_forest_png, 1400)
    files["hat-forest-ink"] = hat_forest_png

    # 2. Circular badge.
    cx = cy = 500
    badge_parts = [
        f'<circle cx="{cx}" cy="{cy}" r="460" stroke="{FOREST}" stroke-width="8"/>',
        f'<circle cx="{cx}" cy="{cy}" r="436" stroke="{FOREST}" stroke-width="2"/>',
        arc_letters("LIVE LIKE", cx, cy, 392, 46, FOREST, 90, -1, weight=600, tracking=6),
        arc_letters("PATRICK MOORE", cx, cy, 398, 42, FOREST, -90, 1, weight=600, tracking=4),
    ]
    mark, _ = lighthouse(300, 168, 400, FOREST)
    badge_parts.append(mark)
    badge = svg_doc("\n".join(badge_parts), 1000, 1000, "Circular badge", note)
    files["badge"] = save_design("02-circular-badge", badge, 1400)
    badge_cream = badge.replace(FOREST, CREAM)
    badge_cream_png = Path("/tmp/llpm-badge-cream.png")
    render(badge_cream, badge_cream_png, 1400)
    files["badge-cream"] = badge_cream_png

    # 3. Wordmark alone.
    word = svg_doc(
        text(700, 250, "LLPM", 210, FOREST, weight=500, tracking=16),
        1400,
        360,
        "LLPM wordmark",
        note + " The letters alone, for a chest, a label, or a hem.",
    )
    files["wordmark"] = save_design("03-wordmark", word, 1600)
    word_cream = word.replace(FOREST, CREAM)
    word_cream_png = Path("/tmp/llpm-word-cream.png")
    render(word_cream, word_cream_png, 1600)
    files["wordmark-cream"] = word_cream_png

    # 4. Tee back print.
    mark, height = lighthouse(80, 20, 940, FOREST)
    back_parts = [
        mark,
        text(550, height + 70, "Live fully. Live generously.", 48, FOREST, weight=500, italic=True),
        text(550, height + 132, "Live like Patrick.", 48, FOREST, weight=500, italic=True),
        text(550, height + 196, "LLPM", 42, FOREST, weight=600, tracking=8),
    ]
    back = svg_doc(
        "\n".join(back_parts),
        1100,
        height + 240,
        "Back print",
        note + " Large lighthouse and the tagline, for the back of a tee.",
    )
    files["back"] = save_design("04-tee-back", back, 1500)
    back_cream = back.replace(FOREST, CREAM)
    back_cream_png = Path("/tmp/llpm-back-cream.png")
    render(back_cream, back_cream_png, 1500)
    files["back-cream"] = back_cream_png

    # 5. Left chest — letters only, kept small.
    chest = svg_doc(
        text(360, 168, "LLPM", 132, FOREST, weight=500, tracking=8),
        720,
        240,
        "Left-chest LLPM",
        note + " A small chest mark. No lighthouse.",
    )
    files["chest"] = save_design("05-left-chest", chest, 1200)
    chest_cream = chest.replace(FOREST, CREAM)
    chest_cream_png = Path("/tmp/llpm-chest-cream.png")
    render(chest_cream, chest_cream_png, 1200)
    files["chest-cream"] = chest_cream_png

    # 6. Die-cut arch sticker.
    sticker, sticker_cream_ink = build_sticker()
    files["sticker"] = save_design("06-sticker", sticker, 1200)
    sticker_forest_png = Path("/tmp/llpm-sticker-forest.png")
    render(sticker_cream_ink, sticker_forest_png, 1200)
    files["sticker-forest"] = sticker_forest_png

    # 7. Vintage crest. The year is a placeholder on purpose.
    crest_parts = [
        f'<circle cx="500" cy="500" r="458" stroke="{FOREST}" stroke-width="10"/>',
        f'<circle cx="500" cy="500" r="430" stroke="{FOREST}" stroke-width="2"/>',
        f'<circle cx="500" cy="500" r="404" stroke="{FOREST}" stroke-width="1.5"/>',
        arc_letters("EST.  [YEAR]", 500, 500, 368, 40, FOREST, 90, -1, weight=600, tracking=3),
        arc_letters("LIVE LIKE PATRICK MOORE", 500, 500, 372, 30, FOREST, -90, 1, weight=600, tracking=2.4),
    ]
    mark, _ = lighthouse(330, 175, 340, FOREST)
    crest_parts.append(mark)
    crest_parts.append(text(500, 760, "LLPM", 72, FOREST, weight=500, tracking=6))
    crest = svg_doc(
        "\n".join(crest_parts),
        1000,
        1000,
        "Vintage crest",
        note + " EST. [YEAR] is a placeholder. Replace [YEAR] when Harley chooses one.",
    )
    files["crest"] = save_design("07-vintage-crest", crest, 1400)
    crest_cream = crest.replace(FOREST, CREAM)
    crest_cream_png = Path("/tmp/llpm-crest-cream.png")
    render(crest_cream, crest_cream_png, 1400)
    files["crest-cream"] = crest_cream_png

    # Hero / site use: forest line art, no type.
    hero_mark, hero_h = lighthouse(0, 0, LH_W, FOREST)
    hero = (
        f'<?xml version="1.0" encoding="UTF-8"?>'
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {LH_W:g} {hero_h:g}" fill="none">'
        f"{hero_mark}</svg>"
    )
    render(hero, DESIGNS / "lighthouse-line.png", 1200)
    return files


def build_sticker():
    """Arch-top die-cut. Cream vinyl with forest print, and the reverse."""
    width, height = 900, 1120
    arch = (
        "M 86,300 "
        "C 86,120 250,48 450,48 "
        "C 650,48 814,120 814,300 "
        "L 814,980 "
        "C 814,1052 750,1084 450,1084 "
        "C 150,1084 86,1052 86,980 Z"
    )
    mark, _ = lighthouse(145, 78, 610, FOREST)
    art = "\n".join(
        [
            f'<path d="{arch}" fill="{CREAM}" stroke="{FOREST}" stroke-width="4"/>',
            mark,
            text(450, 1004, "LLPM", 78, FOREST, weight=500, tracking=8),
            text(450, 1048, "LIVE LIKE PATRICK MOORE", 20, FOREST, weight=600, tracking=2.6),
        ]
    )
    forest_on_cream = svg_doc(
        art,
        width,
        height,
        "Die-cut sticker",
        "Arch die-cut. The cream shape is the vinyl; the forest drawing is the print.",
    )
    # Reverse: forest vinyl, cream print. Swap fills carefully — stroke stays a hairline
    # in the print color so the edge still shows.
    reverse_art = "\n".join(
        [
            f'<path d="{arch}" fill="{FOREST}" stroke="{CREAM}" stroke-width="4"/>',
            lighthouse(145, 78, 610, CREAM)[0],
            text(450, 1004, "LLPM", 78, CREAM, weight=500, tracking=8),
            text(450, 1048, "LIVE LIKE PATRICK MOORE", 20, CREAM, weight=600, tracking=2.6),
        ]
    )
    cream_on_forest = svg_doc(
        reverse_art,
        width,
        height,
        "Die-cut sticker, forest vinyl",
        "Same die-cut, forest vinyl with a cream print.",
    )
    return forest_on_cream, cream_on_forest


def shade(hex_color: str, factor: float) -> str:
    value = hex_color.lstrip("#")
    r, g, b = (int(value[i : i + 2], 16) for i in (0, 2, 4))

    def channel(channel_value):
        return max(0, min(255, int(channel_value * factor)))

    return f"#{channel(r):02x}{channel(g):02x}{channel(b):02x}"


def stage_png(path) -> Path:
    """rsvg only loads images that sit beside the temp SVG, in /tmp."""
    dest = Path("/tmp") / f"llpm-stage-{Path(path).name}"
    shutil.copy(path, dest)
    return dest


def mockup_svg(view_w, view_h, shapes, design_png, box, clip_id, clip_d):
    x, y, w, h = box
    shape_xml = "\n".join(shapes)
    href = stage_png(design_png).resolve().as_uri()
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {view_w} {view_h}" fill="none">
  <defs>
    <clipPath id="{clip_id}"><path d="{clip_d}"/></clipPath>
  </defs>
  {shape_xml}
  <image href="{href}" x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid meet" clip-path="url(#{clip_id})"/>
</svg>
'''


def tee_back(color, design_png):
    body = (
        "M 300,150 "
        "C 330,118 390,96 450,108 "
        "C 510,96 570,118 600,150 "
        "L 760,214 L 832,318 L 748,362 L 700,330 "
        "L 676,860 L 224,860 L 200,330 "
        "L 152,362 L 68,318 L 140,214 Z"
    )
    rib = shade(color, 0.86)
    seam = shade(color, 0.78)
    shapes = [
        f'<path d="{body}" fill="{color}"/>',
        f'<path d="M 318,156 C 380,196 520,196 582,156" stroke="{seam}" stroke-width="10" stroke-linecap="round"/>',
        f'<path d="M 168,300 L 214,334" stroke="{seam}" stroke-width="3"/>',
        f'<path d="M 732,300 L 686,334" stroke="{seam}" stroke-width="3"/>',
    ]
    svg = mockup_svg(900, 980, shapes, design_png, (175, 210, 550, 560), "tee", body)
    return svg


def long_sleeve_body():
    """Flat long-sleeve body. Center is x=700 on a 1400-wide canvas."""
    return (
        "M 40,318 "
        "L 40,430 "
        "C 90,448 220,478 430,498 "
        "L 470,900 "
        "L 930,900 "
        "L 970,498 "
        "C 1180,478 1310,448 1360,430 "
        "L 1360,318 "
        "C 1310,336 1180,372 990,330 "
        "L 900,236 "
        "C 830,176 770,162 700,206 "
        "C 630,162 570,176 500,236 "
        "L 410,330 "
        "C 220,372 90,336 40,318 Z"
    )


def crewneck(color, design_png):
    body = long_sleeve_body()
    rib = shade(color, 0.82)
    seam = shade(color, 0.72)
    shapes = [
        f'<path d="{body}" fill="{color}"/>',
        # collar rib, sitting in the neck opening
        f'<path d="M 545,228 C 620,286 780,286 855,228 C 800,262 750,274 700,274 C 650,274 600,262 545,228 Z" fill="{rib}"/>',
        f'<path d="M 470,868 H 930" stroke="{rib}" stroke-width="26" stroke-linecap="butt"/>',
        f'<path d="M 48,326 L 48,422" stroke="{rib}" stroke-width="18" stroke-linecap="round"/>',
        f'<path d="M 1352,326 L 1352,422" stroke="{rib}" stroke-width="18" stroke-linecap="round"/>',
        f'<path d="M 455,500 L 488,868" stroke="{seam}" stroke-width="2" opacity="0.55"/>',
        f'<path d="M 945,500 L 912,868" stroke="{seam}" stroke-width="2" opacity="0.55"/>',
    ]
    return mockup_svg(1400, 980, shapes, design_png, (500, 250, 400, 400), "crew", body)


def hoodie(color, design_png):
    body = long_sleeve_body()
    # A single arch, tucked behind the shoulders. The high point is the center.
    hood = (
        "M 520,290 "
        "C 520,120 585,36 700,22 "
        "C 815,36 880,120 880,290 Z"
    )
    rib = shade(color, 0.82)
    seam = shade(color, 0.72)
    pocket = shade(color, 0.93)
    shapes = [
        f'<path d="{hood}" fill="{color}" stroke="{seam}" stroke-width="3"/>',
        f'<path d="M 575,250 C 620,310 780,310 825,250" fill="none" stroke="{seam}" stroke-width="10" stroke-linecap="round"/>',
        f'<path d="{body}" fill="{color}"/>',
        f'<path d="M 545,228 C 620,286 780,286 855,228 C 800,262 750,274 700,274 C 650,274 600,262 545,228 Z" fill="{rib}"/>',
        f'<path d="M 545,655 H 855 C 870,655 882,668 882,684 V 820 H 518 V 684 C 518,668 530,655 545,655 Z" fill="{pocket}" stroke="{seam}" stroke-width="3"/>',
        f'<path d="M 700,684 V 820" stroke="{seam}" stroke-width="2"/>',
        f'<path d="M 470,868 H 930" stroke="{rib}" stroke-width="26"/>',
        f'<path d="M 48,326 L 48,422" stroke="{rib}" stroke-width="18" stroke-linecap="round"/>',
        f'<path d="M 1352,326 L 1352,422" stroke="{rib}" stroke-width="18" stroke-linecap="round"/>',
    ]
    return mockup_svg(1400, 980, shapes, design_png, (560, 255, 280, 280), "hood", body)


def quarterzip(color, design_png):
    body = (
        "M 40,300 "
        "L 40,412 "
        "C 90,430 220,460 450,478 "
        "L 490,900 "
        "L 910,900 "
        "L 950,478 "
        "C 1180,460 1310,430 1360,412 "
        "L 1360,300 "
        "C 1310,318 1180,352 980,318 "
        "L 860,210 "
        "L 800,168 "
        "L 600,168 "
        "L 540,210 "
        "L 420,318 "
        "C 220,352 90,318 40,300 Z"
    )
    rib = shade(color, 0.82)
    seam = shade(color, 0.7)
    collar = shade(color, 0.9)
    shapes = [
        f'<path d="{body}" fill="{color}"/>',
        f'<path d="M 615,168 H 785 L 762,228 H 638 Z" fill="{collar}" stroke="{seam}" stroke-width="2"/>',
        f'<path d="M 700,178 V 372" stroke="{seam}" stroke-width="4" stroke-linecap="round"/>',
        f'<circle cx="700" cy="186" r="5" fill="{seam}"/>',
        f'<path d="M 490,868 H 910" stroke="{rib}" stroke-width="26"/>',
        f'<path d="M 48,308 L 48,404" stroke="{rib}" stroke-width="18" stroke-linecap="round"/>',
        f'<path d="M 1352,308 L 1352,404" stroke="{rib}" stroke-width="18" stroke-linecap="round"/>',
    ]
    # Wearer's left chest, clear of the zipper.
    return mockup_svg(1400, 980, shapes, design_png, (790, 300, 240, 110), "zip", body)


def cap(color, design_png):
    crown = (
        "M 205,470 "
        "C 205,280 275,158 450,136 "
        "C 625,158 695,280 695,470 "
        "C 630,512 545,528 450,528 "
        "C 355,528 270,512 205,470 Z"
    )
    brim = (
        "M 108,448 "
        "C 70,530 190,640 450,652 "
        "C 710,640 830,530 792,448 "
        "C 700,470 560,492 450,498 "
        "C 340,492 200,470 108,448 Z"
    )
    seam = shade(color, 0.8)
    brim_shade = shade(color, 0.92)
    shapes = [
        f'<path d="{brim}" fill="{brim_shade}"/>',
        f'<path d="{crown}" fill="{color}"/>',
        f'<path d="M 450,158 C 432,260 392,380 348,500" stroke="{seam}" stroke-width="1.6" fill="none"/>',
        f'<path d="M 450,158 C 468,260 508,380 552,500" stroke="{seam}" stroke-width="1.6" fill="none"/>',
        f'<circle cx="450" cy="140" r="11" fill="{color}" stroke="{seam}" stroke-width="2"/>',
        f'<circle cx="325" cy="268" r="4.5" fill="{seam}"/>',
        f'<circle cx="575" cy="268" r="4.5" fill="{seam}"/>',
    ]
    svg = mockup_svg(900, 720, shapes, design_png, (300, 168, 300, 270), "cap", crown)
    # Brim overlaps the front of the crown.
    svg = svg.replace(
        "</svg>",
        f'<path d="{brim}" fill="{brim_shade}" stroke="{seam}" stroke-width="1.5"/></svg>',
    )
    return svg


def tote(color, design_png):
    body = "M 160,250 H 640 V 820 H 160 Z"
    seam = shade(color, 0.78)
    band = shade(color, 0.9)
    shapes = [
        f'<path d="{body}" fill="{color}"/>',
        f'<path d="M 250,250 C 250,78 355,78 355,250" stroke="{color}" stroke-width="26" stroke-linecap="round"/>',
        f'<path d="M 445,250 C 445,78 550,78 550,250" stroke="{color}" stroke-width="26" stroke-linecap="round"/>',
        f'<path d="M 250,250 C 250,78 355,78 355,250" stroke="{seam}" stroke-width="2.5" fill="none"/>',
        f'<path d="M 445,250 C 445,78 550,78 550,250" stroke="{seam}" stroke-width="2.5" fill="none"/>',
        f'<rect x="160" y="250" width="480" height="26" fill="{band}"/>',
        f'<path d="M 160,250 V 820 H 640 V 250" stroke="{seam}" stroke-width="2.5"/>',
    ]
    return mockup_svg(800, 900, shapes, design_png, (190, 310, 420, 450), "tote", body)


def add_shadow(png_path: Path):
    garment = Image.open(png_path).convert("RGBA")
    pad_x = int(garment.width * 0.06)
    pad_top = int(garment.height * 0.04)
    pad_bottom = int(garment.height * 0.08)
    canvas = Image.new("RGBA", (garment.width + pad_x * 2, garment.height + pad_top + pad_bottom), (0, 0, 0, 0))
    alpha = garment.getchannel("A")
    shadow = Image.new("RGBA", garment.size, (30, 36, 32, 0))
    shadow.putalpha(alpha.point(lambda p: 70 if p > 20 else 0))
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=18))
    canvas.paste(shadow, (pad_x, pad_top + 16), shadow)
    canvas.paste(garment, (pad_x, pad_top), garment)
    canvas.save(png_path)


def build_mockup(name, svg_text, width=1200):
    dest = MOCKUPS / name
    render(svg_text, dest, width)
    add_shadow(dest)
    return dest


def build_sticker_mockup(src, name):
    im = Image.open(src).convert("RGBA")
    im.thumbnail((880, 1100), Image.Resampling.LANCZOS)
    dest = MOCKUPS / name
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = Path("/tmp") / f"llpm-sticker-{name}"
    im.save(tmp)
    add_shadow(tmp)
    shutil.copy(tmp, dest)


def build_mockups(files):
    MOCKUPS.mkdir(parents=True, exist_ok=True)
    jobs = [
        ("hat-forest.png", cap(FOREST, files["hat"]), 1100),
        ("hat-cream.png", cap(CREAM, files["hat-forest-ink"]), 1100),
        ("tee-forest.png", tee_back(FOREST, files["back-cream"]), 1100),
        ("tee-cream.png", tee_back(CREAM, files["back"]), 1100),
        ("tee-white.png", tee_back(WHITE, files["back"]), 1100),
        ("crewneck-forest.png", crewneck(FOREST, files["badge-cream"]), 1400),
        ("crewneck-cream.png", crewneck(CREAM, files["badge"]), 1400),
        ("hoodie-forest.png", hoodie(FOREST, files["crest-cream"]), 1400),
        ("hoodie-cream.png", hoodie(CREAM, files["crest"]), 1400),
        ("quarterzip-forest.png", quarterzip(FOREST, files["chest-cream"]), 1400),
        ("quarterzip-cream.png", quarterzip(CREAM, files["chest"]), 1400),
        ("tote-natural.png", tote(NATURAL, files["back"]), 1000),
        ("tote-forest.png", tote(FOREST, files["back-cream"]), 1000),
    ]
    for name, svg, width in jobs:
        print("mockup", name)
        build_mockup(name, svg, width)
    print("mockup sticker-cream.png")
    build_sticker_mockup(files["sticker"], "sticker-cream.png")
    print("mockup sticker-forest.png")
    build_sticker_mockup(files["sticker-forest"], "sticker-forest.png")


def main():
    print("designs")
    files = build_designs()
    print("mockups")
    build_mockups(files)
    print("done")


if __name__ == "__main__":
    main()
