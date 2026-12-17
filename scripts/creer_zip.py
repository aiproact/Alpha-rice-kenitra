#!/usr/bin/env python3
"""Crée le ZIP à envoyer sur GitHub. Usage : python scripts/creer_zip.py nom-client"""
import sys, zipfile, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
name = sys.argv[1] if len(sys.argv) > 1 else "site-client"
skip = {".git", "__pycache__", ".DS_Store"}
dest = root.parent / f"{name}.zip"
with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as z:
    for f in root.rglob("*"):
        if f.is_file() and not (set(f.parts) & skip) and f.suffix != ".zip":
            z.write(f, f.relative_to(root))
print("ZIP créé :", dest)
