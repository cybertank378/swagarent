// Files: public/sw.js

const CACHE_NAME = "swagarent-static-v1";
const OFFLINE_ASSETS = ["/", "/manifest.webmanifest", "/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(OFFLINE_ASSETS))
            .catch(() => undefined)
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
            )
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    const request = event.request;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    // Never cache API, dashboard, or auth endpoints
    if (
        url.pathname.startsWith("/api/") ||
        url.pathname.startsWith("/dashboard") ||
        url.pathname.startsWith("/login") ||
        url.pathname.startsWith("/register")
    ) {
        return;
    }

    // Network-first for HTML navigation so DB content stays fresh
    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request).catch(() => caches.match(request).then((res) => res || caches.match("/")))
        );
        return;
    }

    // Cache-first for static assets
    if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/assets/")) {
        event.respondWith(
            caches.match(request).then(
                (cached) =>
                    cached ||
                    fetch(request).then((response) => {
                        if (response.ok) {
                            const copy = response.clone();
                            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                        }
                        return response;
                    })
            )
        );
    }
});
