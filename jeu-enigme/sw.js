// Mode hors ligne : change VERSION à chaque mise à jour des énigmes
const VERSION = "enigme-v17";
const FICHIERS = ["./", "index.html", "style.css", "app.js", "art.js", "puzzles.js", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("enigme-") && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
// Réseau d'abord (pour recevoir les nouvelles énigmes), sinon la copie hors ligne
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copie = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copie)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
