// Service Worker - Daftar Nilai Santri

const CACHE = "daftar-nilai-santri-cache-v1";

importScripts(
  "https://storage.googleapis.com/workbox-cdn/releases/5.1.2/workbox-sw.js"
);

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

workbox.routing.registerRoute(
  ({ url }) => url.pathname.startsWith("/daftar-nilai-santri/"),
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: CACHE
  })
);