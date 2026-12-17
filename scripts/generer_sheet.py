#!/usr/bin/env python3
"""Génère google-sheet-<client>.xlsx (onglets Mode d'emploi, Produits, Annonces) à partir des produits de js/config.js.
Usage : python scripts/generer_sheet.py nom-client      (prérequis : node, pip install openpyxl)
"""
import sys, json, subprocess, pathlib
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation

root = pathlib.Path(__file__).resolve().parent.parent
name = sys.argv[1] if len(sys.argv) > 1 else "client"
js = "global.window={};eval(require('fs').readFileSync(%r,'utf8'));console.log(JSON.stringify(window.SITE.products))" % str(root / "js/config.js")
prods = json.loads(subprocess.check_output(["node", "-e", js]).decode())
fr = lambda o: (o or {}).get("fr", "") if isinstance(o, dict) else (o or "")

wb = Workbook(); ws = wb.active; ws.title = "Produits"
ws.append(["id", "categorie_fr", "nom_fr", "description_fr", "prix", "unite", "image", "badge_fr", "disponible"])
for i, p in enumerate(prods, 1):
    ws.append([i, fr(p.get("category")), fr(p.get("name")), fr(p.get("desc")), "" if p.get("price") is None else p["price"], p.get("unit", ""),
               (p.get("img") or "").replace("assets/images/", ""), fr(p.get("badge")), "OUI" if p.get("available", True) else "NON"])
fill = PatternFill("solid", fgColor="0F6B3A")
def style(sh, widths):
    for c in sh[1]: c.font = Font(bold=True, color="FFFFFF"); c.fill = fill
    for k, w in widths.items(): sh.column_dimensions[k].width = w
    sh.freeze_panes = "A2"
style(ws, {"A": 5, "B": 22, "C": 30, "D": 40, "E": 22, "F": 8, "G": 28, "H": 14, "I": 12})
dv = DataValidation(type="list", formula1='"OUI,NON"', allow_blank=True); ws.add_data_validation(dv); dv.add("I2:I500")
wa = wb.create_sheet("Annonces"); wa.append(["date", "type", "titre", "message", "actif"])
wa.append(["2026-01-01", "arrivage", "EXEMPLE – Nouvel arrivage", "Disponible dès aujourd'hui. Commandez sur WhatsApp !", "NON"])
wa.append(["2026-01-01", "promo", "EXEMPLE – Promotion", "Promotion jusqu'à dimanche.", "NON"])
style(wa, {"A": 12, "B": 12, "C": 44, "D": 60, "E": 8})
for rng, f in (("E2:E200", '"OUI,NON"'), ("B2:B200", '"arrivage,promo,nouveau,info"')):
    d = DataValidation(type="list", formula1=f, allow_blank=True); wa.add_data_validation(d); d.add(rng)
wm = wb.create_sheet("Mode d'emploi", 0)
for l in [f"MODE D'EMPLOI – {name}", "", "ONGLET « Produits » : une ligne = un produit.",
 "• prix : un nombre (14), un texte (À partir de 25 MAD) ou vide (« Prix sur demande »). unite : kg, litre, pièce… (affiche « 14 MAD / kg »).",
 "• image : nom du fichier placé dans assets/images du site (ex. riz.jpg) ou lien https d'une image.",
 "• disponible : OUI ou NON (NON affiche « Épuisé »). categorie_fr : sert aux boutons de filtre. badge_fr : petit label (Nouveau, Promo…).",
 "", "ONGLET « Annonces » : nouvel arrivage, nouveau produit, promotion.",
 "• actif = OUI pour afficher ; la plus récente apparaît en bandeau en haut. type : arrivage, promo, nouveau ou info. date : AAAA-MM-JJ.",
 "", "PUBLICATION : Fichier > Partager > Publier sur le web, choisir l'onglet, format CSV (faire « Produits » puis « Annonces »), envoyer les 2 liens au gestionnaire du site.",
 "Attention : tout ce qui est dans ce fichier est public. Aucune information confidentielle.", "Les modifications peuvent mettre quelques minutes à apparaître."]:
    wm.append([l])
wm.column_dimensions["A"].width = 130; wm["A1"].font = Font(bold=True, size=14)
out = root / f"google-sheet-{name}.xlsx"; wb.save(out); print("Sheet créé :", out, len(prods), "produits")
