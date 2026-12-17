#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Both mirror the real page: dark premium dashboard, amber neon, a big
floppy-disk hero on the left and snapshot drawers on the right.
Deterministic: fixed fictional demo numbers, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (20, 13, 4)
AMBER = (251, 191, 36)
AMBER_D = (217, 119, 6)
CREAM = (254, 243, 199)
SOFT = (231, 207, 155)
CARD = (43, 31, 12)
LINE = (120, 88, 28)

DRAWERS = [
    ("W01 · 2001", "biblioteca.example", 100),
    ("W06 · 2015", "museu.example", 100),
    ("W04 · 2010", "jornal.example", 81),
    ("W05 · 2010", "jornal.example · HTTP 404", 76),
    ("W08 · 2022", "radio.example · invalid hash", 52),
    ("W10 · 1998", "observatorio.example · HTTP 503", 24),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for name in names:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def floppy(d, x, y, s, score):
    """Amber floppy disk with shutter and paper label (the page hero)."""
    cut = s // 5
    d.polygon([(x, y), (x + s - cut, y), (x + s, y + cut), (x + s, y + s), (x, y + s)],
              fill=(46, 33, 13), outline=AMBER, width=3)
    sw, sh = int(s * 0.52), int(s * 0.32)
    sx = x + (s - sw) // 2
    d.rounded_rectangle([sx, y + 18, sx + sw, y + 18 + sh], 8, fill=(214, 196, 143))
    d.rounded_rectangle([sx + int(sw * 0.62), y + 26, sx + int(sw * 0.88), y + 10 + sh],
                        4, fill=(36, 24, 6))
    ly = y + 34 + sh
    d.rounded_rectangle([x + 20, ly, x + s - 20, y + s - 20], 10, fill=(253, 233, 184))
    d.text((x + 34, ly + 12), "WEB MEMORY · 1998-2026", font=font(13, True), fill=(146, 96, 10))
    d.text((x + 34, ly + 34), str(score), font=font(58, True), fill=(58, 42, 8))
    d.text((x + 34, ly + 102), "average preservation", font=font(15, True), fill=(107, 77, 18))


def drawer(d, x, y, w, h, title, domain, score, fill_pct):
    d.rounded_rectangle([x, y, x + w, y + h], 14, fill=CARD, outline=LINE, width=2)
    d.rounded_rectangle([x + w // 2 - 32, y + 9, x + w // 2 + 32, y + 18], 5, fill=AMBER_D)
    d.text((x + 16, y + 28), title, font=font(19, True), fill=CREAM)
    d.text((x + 16, y + 54), domain, font=font(14), fill=AMBER)
    d.text((x + 16, y + 78), f"score {score}/100", font=font(14), fill=SOFT)
    bw = w - 32
    d.rounded_rectangle([x + 16, y + h - 24, x + 16 + bw, y + h - 14], 5, fill=(70, 54, 24))
    if fill_pct > 0:
        d.rounded_rectangle([x + 16, y + h - 24, x + 16 + int(bw * fill_pct), y + h - 14],
                            5, fill=AMBER)


def frame(score, fill_pct):
    img = Image.new("RGB", (1200, 720), BG)
    d = ImageDraw.Draw(img)
    d.ellipse([-260, -320, 520, 300], fill=(52, 36, 9))
    d.text((48, 36), "ARA 1397 · ARCHIVE CABINET · LOCAL ONLY", font=font(16, True), fill=AMBER)
    d.text((48, 62), "Internet Memory Archive", font=font(42, True), fill=CREAM)
    d.text((48, 114), "Snapshot drawers: hash, status, duplicates, coverage, preservation.",
           font=font(18), fill=SOFT)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        bx = 1000 + i * 62
        d.rounded_rectangle([bx, 40, bx + 52, 76], 18,
                            fill=AMBER_D if i == 0 else CARD, outline=LINE, width=2)
        d.text((bx + 13, 49), lang, font=font(17, True),
               fill=(28, 18, 4) if i == 0 else CREAM)
    floppy(d, 48, 170, 330, score)
    stats = [("10", "snapshots filed"), ("5", "domains"),
             ("91.25%", "completeness"), ("1", "duplicate group")]
    for i, (n, label) in enumerate(stats):
        x = 48 + (i % 2) * 172
        y = 530 + (i // 2) * 86
        d.rounded_rectangle([x, y, x + 158, y + 74], 16, fill=CARD, outline=LINE, width=2)
        d.text((x + 14, y + 10), n, font=font(28, True), fill=AMBER)
        d.text((x + 14, y + 46), label, font=font(12), fill=SOFT)
    for i, (title, domain, sc) in enumerate(DRAWERS):
        x = 420 + (i % 2) * 368
        y = 170 + (i // 2) * 176
        drawer(d, x, y, 352, 158, title, domain, sc, fill_pct * sc / 100)
    d.text((420, 684), "127.0.0.1:13970 · never fetches a URL · fictional .example demo",
           font=font(14), fill=SOFT)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    frame(81.84, 1.0).save(ASSETS / "print.png")
    frames = [frame(round(81.84 * p, 2), p) for p in (0.15, 0.4, 0.65, 0.85, 1.0, 1.0)]
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=420, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
