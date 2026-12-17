/* Lecture d'un Google Sheet publié en CSV + conversion en produits / annonces */
(() => {
  const norm = s => String(s || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

  function parseCSV(text) {
    const rows = []; let row = [], cur = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(cur); cur = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
      else cur += c;
    }
    if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
    const head = (rows.shift() || []).map(norm);
    return rows.filter(r => r.some(v => v.trim() !== "")).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
  }

  const lang = (r, base) => { const o = {}; ["fr", "en"].forEach(l => { const v = r[`${base}_${l}`] || (l === "fr" ? r[base] : ""); if (v) o[l] = v; }); return o; };
  const img = v => !v ? "" : /^(https?:|assets\/|\/|data:)/i.test(v) ? v : "assets/images/" + v;
  const no = v => /^(non|no|0|false|faux|epuise|epuisee|indisponible)$/i.test(norm(v));

  function toProducts(rows) {
    return rows.map(r => {
      const name = lang(r, "nom"); if (!Object.keys(name).length) return null;
      const raw = (r.prix || "").replace(/\s*(mad|dh|dhs)\s*$/i, "");
      const n = Number(raw.replace(",", "."));
      return { name, desc: lang(r, "description"), category: lang(r, "categorie"), badge: lang(r, "badge"),
        price: raw === "" ? null : (isNaN(n) ? r.prix : n), unit: r.unite || "", img: img(r.image), available: !no(r.disponible) };
    }).filter(Boolean);
  }

  function toAnnouncements(rows) {
    return rows.filter(r => !no(r.actif) && (r.titre || r.titre_fr || r.message || r.message_fr)).map(r => ({
      date: r.date, type: norm(r.type) || "info", title: lang(r, "titre"), text: lang(r, "message") }))
      .sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 6);
  }

  async function load(url, kind) {
    if (!url) return null;
    const key = "sheet:" + kind;
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(res.status);
      const rows = parseCSV(await res.text());
      const out = kind === "products" ? toProducts(rows) : toAnnouncements(rows);
      localStorage.setItem(key, JSON.stringify(out)); return out;
    } catch (e) {
      try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; }
    }
  }
  window.Sheets = { parseCSV, toProducts, toAnnouncements, load };
})();
