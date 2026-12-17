/* ===================== ALPHA RICE KÉNITRA – fichier de configuration ===================== */
window.SITE = {
  logo: "assets/icons/logo-nav.png",
  heroImage: "assets/images/logo.jpg",
  heroRound: true,
  name: "Alpha Rice Kénitra",
  whatsapp: "212712301413",
  phone: "+212679716144",
  langs: ["fr"],
  accent: "#1c6b35", accent2: "#2a8a47", gold: "#d9a21b", accentText: "#ffffff",
  theme: "light",
  currency: "MAD",
  pill:    { fr: "Votre riz en toute simplicité" },
  tagline: { fr: "Vente de riz au détail et en gros à Kénitra. Qualité, fraîcheur et confiance, avec livraison rapide et fiable." },
  trust:   [ { fr: "🌾 Riz de qualité" }, { fr: "🚚 Livraison à Kénitra et autres villes" }, { fr: "📍 Retrait gratuit" }, { fr: "🤝 Service fiable" } ],
  about:   { fr: "Alpha Rice Kénitra vend du riz au détail et en gros : riz cassé parfumé, riz cassé normal, riz long blanc et riz long jaune premium, en sacs de 5, 10, 25, 30, 50 kg et plus. Retrait sur place gratuit, livraison à domicile à Kénitra et dans d'autres villes, 7j/7. Votre riz, notre priorité." },
  footer:  { fr: "Commandes & infos : 06 79 71 61 44 / 07 12 30 14 13" },
  orderSuffix: { fr: "Quantité souhaitée (kg) :" },
  titles:  { info: { fr: "Retrait, livraison & paiement" }, products: { fr: "Nos tarifs au kg" }, services: { fr: "Livraison et courses à Kénitra" }, gallery: { fr: "Nos affiches" } },
  social:  { facebook: "", instagram: "" },

  /* Google Sheet publié en CSV (voir README). Vide = produits ci-dessous. */
  sheets: { products: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDMZINUI_FO8h5SoQPzi8ouRCkuC5ZuJWDmB6VzW1Hco6F7T-Xq7GayjI2GcQV8w/pub?output=csv", announcements: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTDMZINUI_FO8h5SoQPzi8ouRCkuC5ZuJWDmB6VzW1Hco6F7T-Xq7GayjI2GcQV8w/pub?output=csv" },
  push: { onesignalAppId: "7afeeee8-130e-43e2-b37e-a06208131a4d" },

  products: [
    { name:{fr:"Riz cassé parfumé"}, desc:{fr:"Vente au détail et en gros"}, price:14, unit:"kg", img:"assets/images/riz-casse-parfume.jpg", category:{fr:"Riz"}, available:true },
    { name:{fr:"Riz cassé normal"}, desc:{fr:"Vente au détail et en gros"}, price:12, unit:"kg", img:"assets/images/riz-casse-normal.jpg", category:{fr:"Riz"}, available:true },
    { name:{fr:"Riz long blanc"}, desc:{fr:"Vente au détail et en gros"}, price:14, unit:"kg", img:"assets/images/riz-long-blanc.jpg", category:{fr:"Riz"}, available:true },
    { name:{fr:"Riz long jaune premium"}, desc:{fr:"Vente au détail et en gros"}, price:15, unit:"kg", badge:{fr:"Premium"}, img:"assets/images/riz-long-jaune.jpg", category:{fr:"Riz"}, available:true },
    { name:{fr:"Sacs de riz en gros"}, desc:{fr:"Sacs de 5, 10, 25, 30, 50 kg et plus, disponibles"}, price:null, img:"assets/images/sacs-de-riz.jpg", category:{fr:"Gros"}, available:true }
  ],

  info: [
    { icon:"📍", title:{fr:"Retrait sur place"}, text:{fr:"Gratuit."} },
    { icon:"🚚", title:{fr:"Livraison à Kénitra"}, text:{fr:"Gratuite à partir de 5 kg, 5 DHS pour moins de 5 kg : centre-ville, Maamora, Ville haute, Mimosas. Autres quartiers : tarif selon la distance. Livraison rapide à domicile 7j/7."} },
    { icon:"🌍", title:{fr:"Autres villes"}, text:{fr:"Rabat, Salé, Casablanca, Fès et autres villes : tarif selon la distance."} },
    { icon:"💳", title:{fr:"Paiement"}, text:{fr:"Espèces à la livraison, virement CIH ou paiement mobile via CIH Mobile."} }
  ],

  /* Service annexe : livraison et courses (affiche fournie par le client) */
  services: [
    { icon:"🛒", name:{fr:"Courses au supermarché"}, desc:{fr:"Faites vos achats sans vous déplacer."}, price:null },
    { icon:"🥖", name:{fr:"Courses de proximité"}, desc:{fr:"Pain, boulangerie, commerces…"}, price:null },
    { icon:"📦", name:{fr:"Dépôt et récupération de colis"}, desc:{fr:"Envoyez ou récupérez vos paquets."}, price:null },
    { icon:"🎁", name:{fr:"Livraison de cadeaux"}, desc:{fr:"Faites plaisir à vos proches."}, price:null },
    { icon:"📄", name:{fr:"Dépôt de documents"}, desc:{fr:"Papiers, dossiers et plus encore."}, price:null },
    { icon:"💊", name:{fr:"Pharmacie"}, desc:{fr:"Vos médicaments livrés rapidement."}, price:null },
    { icon:"🍽️", name:{fr:"Livraison de repas"}, desc:{fr:"Profitez de vos plats préférés."}, price:null },
    { icon:"✨", name:{fr:"Autres services sur demande"}, desc:{fr:"Un besoin ? Écrivez-nous."}, price:null }
  ],
  announcements: [],
  booking: { days: [], slots: [] },
  gallery: ["assets/images/affiche-tarifs.jpg", "assets/images/affiche-livraison-courses.jpg"]
};
