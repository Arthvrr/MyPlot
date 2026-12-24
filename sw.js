/* MyPlot — service worker : fonctionnement hors ligne.
   Incrémentez CACHE_VERSION à chaque mise en ligne d'une nouvelle version. */
const CACHE_VERSION = 'myplot-v1';
const APP_SHELL = [
    './',
    './index.html',
    './logo.png',
    './logo-dark.png',
    './icon-192.png',
    './icon-512.png',
    './manifest.webmanifest'
];
const CDN_HOSTS = [
    'unpkg.com',
    'cdn.jsdelivr.net',
    'cdnjs.cloudflare.com',
    'cdn.sheetjs.com',
    'fonts.googleapis.com',
    'fonts.gstatic.com'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);

    // Pages : réseau d'abord (toujours la dernière version), cache si hors ligne
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req)
                .then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_VERSION).then((c) => c.put('./index.html', copy));
                    return res;
                })
                .catch(() => caches.match('./index.html'))
        );
        return;
    }

    // Fichiers du site et bibliothèques CDN : cache d'abord, mis à jour en arrière-plan
    const sameOrigin = url.origin === self.location.origin;
    if (sameOrigin || CDN_HOSTS.includes(url.hostname)) {
        event.respondWith(
            caches.open(CACHE_VERSION).then((cache) =>
                cache.match(req).then((cached) => {
                    const network = fetch(req)
                        .then((res) => {
                            if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
                            return res;
                        })
                        .catch(() => cached);
                    return cached || network;
                })
            )
        );
    }
});
