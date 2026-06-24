const CACHE_NAME = 'pdf-tool-v1';
const ASSETS = [
'./',
'./index.html',
'./manifest.json',
'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js',
'https://cdn.jsdelivr.net/npm/quill@2.0.2/dist/quill.snow.css',
'https://cdn.jsdelivr.net/npm/quill@2.0.2/dist/quill.js'
];

self.addEventListener('install', (e) => {
e.waitUntil(
caches.open(CACHE_NAME).then((cache) => {
return cache.addAll(ASSETS);
}).then(() => self.skipWaiting())
);
});

self.addEventListener('activate', (e) => {
e.waitUntil(
caches.keys().then((keys) => {
return Promise.all(
keys.map((key) => {
if (key !== CACHE_NAME) return caches.delete(key);
})
);
})
);
});

self.addEventListener('fetch', (e) => {
e.respondWith(
caches.match(e.request).then((cachedResponse) => {
return cachedResponse || fetch(e.request);
})
);
});