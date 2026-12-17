#!/usr/bin/env python3
"""Contrôle rapide avant livraison : numéro WhatsApp, images manquantes, poids."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
import re as _re
cfg = _re.sub(r"//[^\n]*|/\*.*?\*/", "", (root / "js/config.js").read_text(encoding="utf-8"), flags=_re.S)
num = re.search(r'whatsapp:\s*"(\d+)"', cfg)
print("WhatsApp :", num.group(1) if num else "⚠ introuvable", "⚠ numéro d'exemple !" if num and num.group(1) == "212600000000" else "")
for m in set(re.findall(r'"(assets/[^"]+)"', cfg)):
    p = root / m
    print(("✔" if p.exists() else "✘ MANQUANT"), m, f"({p.stat().st_size//1024} Ko)" if p.exists() else "")
for p in (root / "assets/images").glob("*"):
    if p.is_file() and p.stat().st_size > 300_000: print("⚠ image lourde :", p.name, p.stat().st_size // 1024, "Ko")
if "Nom du Business" in cfg or "Nom du Business" in (root / "index.html").read_text(encoding="utf-8"):
    print("⚠ 'Nom du Business' encore présent (config.js ou balises meta de index.html)")

if re.search(r'onesignalAppId:\s*""', cfg): print("ℹ Notifications push non configurées (onesignalAppId vide)")
if re.search(r'products:\s*""', cfg): print("ℹ Google Sheet non relié (produits lus depuis config.js)")
man = (root / "manifest.webmanifest").read_text(encoding="utf-8")
if "Nom du Business" in man: print("⚠ manifest.webmanifest : nom du business à personnaliser")
