# Mini-site – Alpha Rice Kénitra

Page de vente unique (HTML + CSS + JavaScript, sans installation), créée par AI Proact Entreprise.

## Structure
```
index.html          page et balises d'aperçu (titre, description, image de partage)
css/style.css       design
js/config.js        ⭐ CONTENU : nom, WhatsApp, couleurs, liens Google Sheet, notifications, produits de secours
js/sheets.js        lecture du Google Sheet (produits + actualités)
js/pwa.js           bouton « Installer l'application » + notifications
sw.js               mode hors-ligne + notifications (OneSignal)
manifest.webmanifest nom, couleurs et icônes de l'application
js/i18n.js          textes FR/EN de l'interface
js/app.js           logique (ne pas modifier)
assets/images/      photos du client
assets/icons/       favicon et logo
scripts/            outils (icônes, optimiser images, vérifier, créer le zip)
```

## Mettre à jour le contenu
Tout se passe dans `js/config.js` : changer un prix, passer `available:false` pour « Épuisé », ajouter un produit en copiant un bloc `{ ... }`, mettre des jours et créneaux. Ajouter les photos dans `assets/images/` puis écrire leur chemin, ex. `"assets/images/mèche1.jpg"` (éviter accents et espaces).

## Avant de publier
```
pip install pillow
python scripts/optimiser_images.py mes-photos      # photos ≤ 200 Ko
python scripts/verifier.py                         # contrôle
```
Changer aussi le titre et les 3 balises `og:` dans `index.html` (aperçu du lien dans WhatsApp). L'image de partage est `assets/images/cover.jpg`.

## Mettre en ligne (GitHub Pages)
1. Créer un dépôt, envoyer tout le contenu du dossier (ou dézipper puis « Upload files »).
2. Settings > Pages > Branch `main`, dossier `/ (root)` > Save.
3. Lien : `https://COMPTE.github.io/DEPOT/` (1-2 minutes).
4. Tester sur téléphone : WhatsApp, commande, réservation.

## Créer un ZIP de sauvegarde
`python scripts/creer_zip.py nom-client`

## Notes
- Aucune donnée n'est collectée : les commandes et réservations arrivent par WhatsApp.
- Les polices viennent de Google Fonts ; sans connexion, des polices système prennent le relais.

## Mises à jour par Google Sheet (sans toucher au code)
1. Importer `google-sheet-modele.xlsx` dans Google Drive > ouvrir avec Google Sheets (onglets `Produits` et `Annonces`).
2. Pour chaque onglet : Fichier > Partager > Publier sur le web > choisir l'onglet, format **CSV** > Publier > copier le lien.
3. Coller les deux liens dans `js/config.js`, bloc `sheets: { products: "...", announcements: "..." }`.
4. Ensuite : modifier une ligne du Sheet = le site se met à jour en quelques minutes (la publication Google peut avoir 5 min de délai).
- Colonne `disponible` : OUI / NON (NON affiche « Épuisé »). Colonne `prix` : un nombre, un texte (« À partir de 25 MAD ») ou vide (« Prix sur demande »).
- Colonne `image` : nom d'un fichier de `assets/images/` (ex. `gari.jpg`) ou lien https d'une image.
- Onglet `Annonces` : `actif` = OUI pour afficher ; la plus récente apparaît en bandeau en haut du site.
- Ne rien mettre de confidentiel dans le Sheet : il est public (publié).

## Application installable et notifications
- Le site est une application installable (PWA) : Android/Chrome propose « Installer l'application » ; sur iPhone, Safari > Partager > « Sur l'écran d'accueil ».
- Notifications gratuites avec OneSignal (voir `NOTIFICATIONS.md`). Tant que `onesignalAppId` est vide, le bouton « Être prévenu des nouveautés » n'apparaît pas.
- Après un changement important de fichiers, augmenter `VERSION` dans `sw.js` pour forcer la mise à jour du cache.
- Icônes : `python scripts/generer_icones.py logo.png`
