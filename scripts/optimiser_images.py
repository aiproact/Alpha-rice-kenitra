#!/usr/bin/env python3
"""Réduit et compresse les images du client (cible ≤ 200 Ko).
Usage : python scripts/optimiser_images.py dossier_source [dossier_sortie]
Prérequis : pip install pillow
"""
import sys, pathlib
from PIL import Image, ImageOps

src = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "assets/images")
out.mkdir(parents=True, exist_ok=True)
for p in sorted(src.iterdir()):
    if p.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp", ".heic"}: continue
    try:
        im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
    except Exception as e:
        print("ignoré", p.name, e); continue
    im.thumbnail((1400, 1400))
    q = 82
    dest = out / (p.stem.lower().replace(" ", "-") + ".jpg")
    while True:
        im.save(dest, "JPEG", quality=q, optimize=True, progressive=True)
        if dest.stat().st_size <= 200_000 or q <= 50: break
        q -= 6
    print(f"{p.name} -> {dest} ({dest.stat().st_size // 1024} Ko, q={q})")
