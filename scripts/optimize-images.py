"""Convertit les images de public/img en WebP légers et crée l'image Open Graph.

Usage : python scripts/optimize-images.py
Les originaux ne sont pas supprimés par ce script.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "public" / "img"

# (fichier source, largeur max, qualité)
TARGETS = [
    ("1.jpg", 1600, 74),
    ("2.jpg", 1600, 74),
    ("3.jpg", 1600, 74),
    ("abou-11.png", 1200, 72),
    ("about-5.png", 1200, 72),
    ("about-8.png", 800, 74),
    ("equi-1.JPG", 1000, 70),
    ("equi-2.JPG", 1000, 70),
    ("equi-3.JPG", 1000, 70),
    ("equi-4.JPG", 1000, 70),
    ("equi-5.JPG", 1000, 70),
    ("equi-6.JPG", 1000, 70),
    ("bio1.png", 765, 76),
    ("bio2.png", 765, 76),
    ("bio3.png", 765, 76),
    ("bio4.png", 765, 76),
    ("bio5.png", 765, 76),
    ("bio6.png", 765, 76),
    ("haz2.png", 765, 76),
    ("haz3.png", 765, 76),
    ("haz4.png", 765, 76),
    ("fond.jpg", 1280, 70),
]


def main() -> None:
    total_before = 0
    total_after = 0
    for name, max_width, quality in TARGETS:
        src = IMG / name
        if not src.exists():
            print(f"[skip] {name} absent")
            continue
        out = src.with_suffix(".webp")
        with Image.open(src) as im:
            im = im.convert("RGB")
            if im.width > max_width:
                h = round(im.height * max_width / im.width)
                im = im.resize((max_width, h), Image.LANCZOS)
            im.save(out, "WEBP", quality=quality, method=6)
        before, after = src.stat().st_size, out.stat().st_size
        total_before += before
        total_after += after
        print(f"{name:14s} {before/1024:8.0f} Ko -> {out.name:14s} {after/1024:6.0f} Ko")

    # Image Open Graph 1200x630 (recadrage centré)
    hero = IMG / "1.jpg"
    if hero.exists():
        with Image.open(hero) as im:
            im = im.convert("RGB")
            target_ratio = 1200 / 630
            ratio = im.width / im.height
            if ratio > target_ratio:
                new_w = round(im.height * target_ratio)
                left = (im.width - new_w) // 2
                im = im.crop((left, 0, left + new_w, im.height))
            else:
                new_h = round(im.width / target_ratio)
                top = (im.height - new_h) // 2
                im = im.crop((0, top, im.width, top + new_h))
            im = im.resize((1200, 630), Image.LANCZOS)
            im.save(ROOT / "public" / "og.jpg", "JPEG", quality=80, optimize=True, progressive=True)
        print(f"og.jpg         {(ROOT / 'public' / 'og.jpg').stat().st_size/1024:.0f} Ko")

    print(f"TOTAL          {total_before/1024/1024:.1f} Mo -> {total_after/1024/1024:.2f} Mo")


if __name__ == "__main__":
    main()
