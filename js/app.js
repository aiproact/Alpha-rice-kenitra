(() => {
  const S = window.SITE, T = window.T, $ = id => document.getElementById(id);
  const nav = (navigator.language || "fr").slice(0, 2);
  let L = localStorage.getItem("lang"); if (!S.langs.includes(L)) L = S.langs.includes(nav) ? nav : S.langs[0];
  let cat = "", q = "", sel = { service: "", day: "", slot: "" };
  const data = { products: S.products || [], news: S.announcements || [] };
  const tx = o => (o && typeof o === "object") ? (o[L] || o.fr || o.en || "") : (o || "");
  const tr = k => (T[L] && T[L][k]) || T.fr[k] || "";
  const wa = m => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(m)}`;
  const ttl = (k, def) => tx((S.titles || {})[k]) || tr(def || k);
  const money = p => { if (p == null || p === "") return tr("ask"); return typeof p === "number" ? `${p} ${S.currency}` : String(p); };
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const isImg = s => /\.(svg|png|jpe?g|webp|gif)$/i.test(s || "");
  const fold = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const kindIcon = { arrivage: "🚚", promo: "🔥", nouveau: "✨", info: "📣" };
  window.__lang = () => L;

  function logo(node) { node.textContent = ""; if (isImg(S.logo)) { const i = el("img"); i.src = S.logo; i.alt = ""; i.height = 30; i.style.borderRadius = "8px"; node.append(i); } else node.textContent = S.logo; }

  function card(item, isProduct) {
    const c = el("article", "card" + (item.available === false ? " sold" : ""));
    if (item.img) { const i = el("img", "thumb"); i.src = item.img; i.alt = tx(item.name); i.loading = "lazy"; i.decoding = "async"; c.append(i); }
    else if (isProduct) c.append(el("div", "thumb", "✦"));
    if (item.available === false) c.append(el("span", "tag out", tr("out")));
    else if (tx(item.badge)) c.append(el("span", "tag", tx(item.badge)));
    const b = el("div", "b");
    if (!isProduct && !item.img) b.append(el("span", "kind", item.icon || "✦"));
    b.append(el("h3", "", tx(item.name)));
    if (tx(item.desc)) b.append(el("p", "", tx(item.desc)));
    b.append(el("span", "price", money(item.price) + (item.unit && typeof item.price === "number" ? " / " + item.unit : "") + (item.duration ? " · " + item.duration : "")));
    if (item.available !== false) {
      const a = el("a", "btn", isProduct ? tr("order") : tr("request")); a.target = "_blank"; a.rel = "noopener";
      a.href = wa(tr("hello") + tx(item.name) + (isProduct && S.orderSuffix ? "\n" + tx(S.orderSuffix) : "")); b.append(a);
    }
    c.append(b); return c;
  }

  function chips(parent, list, key) {
    list.forEach(v => { const b = el("button", "chip" + (sel[key] === v ? " on" : ""), v); b.type = "button";
      b.onclick = () => { sel[key] = v; renderBook(); }; parent.append(b); });
  }

  function renderBook() {
    const box = $("book"), ok = S.services.length && S.booking.days.length;
    $("s-book").hidden = !ok; if (!ok) return;
    const who = $("who") ? $("who").value : ""; box.textContent = "";
    [["pickService", S.services.map(s => tx(s.name)), "service"], ["pickDay", S.booking.days, "day"], ["pickSlot", S.booking.slots, "slot"]].forEach(([lab, arr, key]) => {
      box.append(el("b", "", tr(lab))); const r = el("div", "row"); chips(r, arr, key); box.append(r); });
    const inp = el("input"); inp.id = "who"; inp.placeholder = tr("yourName"); inp.maxLength = 40; inp.value = who; box.append(inp);
    const send = el("button", "btn", tr("send")); send.type = "button"; send.style.width = "100%";
    send.onclick = () => { if (!sel.service || !sel.day || !sel.slot) return alert(tr("fill"));
      window.open(wa(tr("bookMsg") + sel.service + tr("on") + sel.day + tr("at") + sel.slot + "." + (inp.value ? tr("me") + inp.value : "")), "_blank"); };
    box.append(send);
  }

  function renderProducts() {
    const cats = [...new Set(data.products.map(p => tx(p.category)).filter(Boolean))];
    if (cat && !cats.includes(cat)) cat = "";
    const f = $("filters"); f.textContent = "";
    if (cats.length > 1) [""].concat(cats).forEach(c => { const b = el("button", "chip" + (cat === c ? " on" : ""), c || tr("all")); b.type = "button"; b.onclick = () => { cat = c; renderProducts(); }; f.append(b); });
    $("search").hidden = data.products.length < 8; $("search").placeholder = tr("search");
    const g = $("products"); g.textContent = "";
    const list = data.products.filter(p => (!cat || tx(p.category) === cat) && (!q || fold(tx(p.name) + " " + tx(p.desc)).includes(fold(q))));
    list.forEach(p => g.append(card(p, true)));
    $("empty").hidden = list.length > 0; $("empty").textContent = tr("none");
  }

  function fmtDate(d) { const t = Date.parse(d); return isNaN(t) ? "" : new Date(t).toLocaleDateString(L, { day: "numeric", month: "long" }); }
  function renderNews() {
    const list = data.news; $("s-news").hidden = !list.length; $("t-news").textContent = tr("news");
    const g = $("news"); g.textContent = "";
    list.forEach(n => { const c = el("article", "card"); const b = el("div", "b");
      b.append(el("span", "kind", kindIcon[n.type] || "📣"));
      if (n.date) b.append(el("span", "when", fmtDate(n.date) + (tr(n.type) ? " · " + tr(n.type) : "")));
      if (tx(n.title)) b.append(el("h3", "", tx(n.title)));
      if (tx(n.text)) b.append(el("p", "", tx(n.text)));
      c.append(b); g.append(c); });
    const top = list[0], id = top ? (top.date || "") + tx(top.title) : "";
    const hide = !top || localStorage.getItem("barClosed") === id;
    $("bar").hidden = hide;
    if (!hide) { $("barText").textContent = (kindIcon[top.type] || "📣") + " " + (tx(top.title) || tx(top.text)); $("barClose").onclick = () => { localStorage.setItem("barClosed", id); $("bar").hidden = true; }; }
  }

  function render() {
    document.documentElement.lang = L; localStorage.setItem("lang", L);
    document.title = S.name;
    const r = document.documentElement.style; r.setProperty("--accent", S.accent); r.setProperty("--accent2", S.accent2 || S.accent);
    r.setProperty("--accent-text", S.accentText || "#1b0f08"); if (S.gold) r.setProperty("--gold", S.gold);
    if (S.theme && S.theme !== "auto") document.documentElement.dataset.theme = S.theme;
    logo($("navLogo")); $("navName").textContent = S.name; $("name").textContent = S.name;
    const hi = $("heroImg"); hi.hidden = !S.heroImage; if (S.heroImage) { hi.src = S.heroImage; hi.alt = S.name; hi.classList.toggle("round", !!S.heroRound); $("name").className = "sr-only"; }
    $("heroPill").textContent = tx(S.pill); $("heroPill").hidden = !tx(S.pill);
    $("tagline").textContent = tx(S.tagline);
    const link = wa(tr("hello") + S.name);
    ["mainCta", "navCta", "floatCta"].forEach(i => { $(i).textContent = i === "floatCta" ? "💬 WhatsApp" : tr("cta"); $(i).href = link; });
    const cb = $("callBtn"); cb.hidden = !S.phone; if (S.phone) { cb.textContent = tr("call"); cb.href = "tel:" + S.phone; }
    $("seeCta").textContent = tr("see"); $("seeCta").hidden = !data.products.length;
    $("trust").textContent = ""; (S.trust || []).forEach(t => $("trust").append(el("li", "", tx(t))));
    const lb = $("langBox"); lb.textContent = "";
    if (S.langs.length > 1) S.langs.forEach(l => { const b = el("button", l === L ? "on" : "", l.toUpperCase()); b.onclick = () => { L = l; render(); }; lb.append(b); });

    $("catalogue").hidden = !data.products.length; $("t-products").textContent = ttl("products"); renderProducts();
    renderNews();
    const inf = S.info || []; $("s-info").hidden = !inf.length; $("t-info").textContent = ttl("info", "infoTitle");
    $("info").textContent = ""; inf.forEach(i => { const c = el("article", "card"); const b = el("div", "b"); b.append(el("span", "kind", i.icon || "ℹ️"), el("h3", "", tx(i.title)), el("p", "", tx(i.text))); c.append(b); $("info").append(c); });
    $("s-services").hidden = !S.services.length; $("t-services").textContent = ttl("services");
    $("services").textContent = ""; S.services.forEach(s => $("services").append(card(s, false)));
    $("t-book").textContent = tr("book"); renderBook();
    $("s-gallery").hidden = !S.gallery.length; $("t-gallery").textContent = ttl("gallery");
    $("gallery").textContent = ""; S.gallery.forEach(u => { const i = el("img"); i.src = u; i.alt = ""; i.loading = "lazy"; i.onclick = () => { $("lb").hidden = false; $("lb").querySelector("img").src = u; }; $("gallery").append(i); });
    $("s-about").hidden = !tx(S.about); $("t-about").textContent = tr("about"); $("about").textContent = tx(S.about);
    $("foot").textContent = `© ${new Date().getFullYear()} ${S.name} · ${tx(S.footer)}`; $("made").textContent = tr("made");
    const so = $("social"); so.textContent = ""; Object.entries(S.social || {}).forEach(([k, u]) => { if (u) { const a = el("a", "", k[0].toUpperCase() + k.slice(1)); a.href = u; a.target = "_blank"; a.rel = "noopener"; so.append(a); } });
    document.dispatchEvent(new Event("site:rendered"));
    observe();
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .05 }) : null;
  function observe() { document.querySelectorAll(".reveal:not(.in)").forEach(n => io ? io.observe(n) : n.classList.add("in")); }
  $("lb").onclick = () => $("lb").hidden = true;
  $("search").addEventListener("input", e => { q = e.target.value; renderProducts(); });

  // Contenu : cache local d'abord (affichage instantané), puis Google Sheet
  const cached = k => { try { return JSON.parse(localStorage.getItem("sheet:" + k)); } catch (_) { return null; } };
  if (S.sheets && S.sheets.products && cached("products") && cached("products").length) data.products = cached("products");
  if (S.sheets && S.sheets.announcements && cached("announcements")) data.news = cached("announcements");
  render();
  if (S.sheets && window.Sheets) {
    Sheets.load(S.sheets.products, "products").then(p => { if (p && p.length) { data.products = p; render(); } });
    Sheets.load(S.sheets.announcements, "announcements").then(n => { if (n) { data.news = n; render(); } });
  }
})();
