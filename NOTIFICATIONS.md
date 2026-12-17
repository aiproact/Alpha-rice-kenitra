# Notifications « nouvel arrivage / promo » (OneSignal, gratuit)

Principe : le client installe l'application, accepte les notifications, puis vous (ou la commerçante) envoyez un message depuis l'application mobile ou le tableau de bord OneSignal. Un site statique ne peut pas envoyer de notifications seul, d'où l'usage de ce service.

## Mise en place (une fois par client, ~15 min)
1. Créer un compte sur onesignal.com > **New App/Website** > plateforme **Web** > intégration **Custom Code**.
2. Site : saisir l'adresse exacte du site (ex. `https://compte.github.io/evamarket/`). Cocher « My site is not fully HTTPS » seulement si besoin (GitHub Pages est en HTTPS). Si OneSignal propose un nom d'icône, mettre `assets/icons/icon-192.png`.
3. Étape « Service Worker » : choisir **Custom** / « I have my own service worker » : fichier `sw.js`, déjà fourni et déjà compatible (il charge le script OneSignal). Le chemin du worker doit être `sw.js`, la portée le dossier du site.
4. Copier l'**App ID** et le coller dans `js/config.js` : `push: { onesignalAppId: "xxxxxxxx-xxxx-..." }`. Publier sur GitHub.
5. Ouvrir le site, cliquer « Être prévenu des nouveautés », accepter. Dans OneSignal > Audience, vous devez voir un abonné.

## Envoyer une notification
OneSignal (site ou application mobile OneSignal) > Messages > New Push > audience « Subscribed Users » > titre, message, et **lien** = adresse du site > Send.
Exemples : « 🚚 Nouvel arrivage : attiéké et gari frais », « 🔥 Promo ce week-end ».
Astuce : ajouter la même annonce dans l'onglet `Annonces` du Google Sheet, pour qu'elle apparaisse aussi dans le site.

## Limites à connaître
- iPhone : les notifications fonctionnent seulement si l'application est ajoutée à l'écran d'accueil (iOS 16.4 ou plus récent).
- Un client qui refuse les notifications ou ne les a pas activées ne recevra rien ; WhatsApp reste le canal principal.
- Respecter les règles WhatsApp/RGPD : n'envoyer que des messages liés aux produits, une à deux fois par semaine maximum.
- Gratuit jusqu'à un volume généreux d'abonnés ; vérifier les conditions actuelles sur le site d'OneSignal.
- Cette intégration est préparée mais doit être testée avec un vrai App ID avant la livraison au client.
