/* Application installable (PWA) + notifications push OneSignal (facultatif) */
(() => {
  const S = window.SITE, T = window.T, $ = id => document.getElementById(id);
  const tr = k => ((T[window.__lang ? window.__lang() : "fr"] || T.fr)[k]) || T.fr[k] || "";
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const appId = S.push && S.push.onesignalAppId;
  let deferred = null, notifOn = false;
  const base = location.pathname.replace(/[^/]*$/, "");

  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !appId) navigator.serviceWorker.register("sw.js").catch(() => {});

  function labels() {
    $("installBtn").textContent = tr("install"); $("notifBtn").textContent = notifOn ? tr("notifOn") : tr("notif");
    $("installBtn").hidden = standalone || !(deferred || ios);
    $("notifBtn").hidden = !appId || notifOn || !("Notification" in window || ios);
  }
  document.addEventListener("site:rendered", labels);
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; labels(); });
  window.addEventListener("appinstalled", () => { deferred = null; $("installBtn").hidden = true; });

  const hint = () => { $("hintText").textContent = tr("iosHint"); $("hint").hidden = false; };
  $("hintOk").onclick = () => $("hint").hidden = true;
  $("installBtn").onclick = async () => { if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; labels(); } else hint(); };

  if (appId) {
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    const s = document.createElement("script"); s.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"; s.defer = true; document.head.append(s);
    OneSignalDeferred.push(async OS => {
      await OS.init({ appId, serviceWorkerPath: "sw.js", serviceWorkerParam: { scope: base }, notifyButton: { enable: false }, allowLocalhostAsSecureOrigin: true });
      notifOn = OS.Notifications.permission === true; labels();
      OS.Notifications.addEventListener("permissionChange", g => { notifOn = g === true; labels(); });
      $("notifBtn").onclick = () => { if (ios && !standalone) return hint(); OS.Notifications.requestPermission(); };
    });
  }
  labels();
})();
