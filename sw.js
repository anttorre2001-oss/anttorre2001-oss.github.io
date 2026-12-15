// Generated with the exact flattened build. Never skipWaiting or claim clients:
// a new cache activates only after all old sessions have closed.
const VERSION = "deadzone-v5-3-campaign-d3f86e81bb28";
const CORE = [
  [
    "./Three-MIT.txt",
    "4c40a1ef62450b857c3b2aaf294936304cd552d965fbcd9d32d4c5bcf4ba4454"
  ],
  [
    "./apple-touch-icon.png",
    "cbea3a9cdaa41e2d5c29e5d1af9f37aac1761015596623b20d8372481886ad6d"
  ],
  [
    "./icon-192.png",
    "f61985947f8360139f8d837d9655e9e8501b7c4dd033b7dbbcebcf1eaa2dcc01"
  ],
  [
    "./icon-512.png",
    "272a40a48cfbedb6b5442b8059071c33ca85e3334d0b1adee7c5d037d79d194d"
  ],
  [
    "./icon.svg",
    "ca012ad5208b83ddadf469dd6e37cbc74d9b65bb5d5f8eadc02895e5963e81b0"
  ],
  [
    "./index-5MkW5XXn.css",
    "c064f5a0ddc5eadcd91dc2aa6394eb1ed0c08bf6f35423017d6b3d59f1d29e71"
  ],
  [
    "./index-BYiJOXUL.js",
    "82731616f678d74a95dafeb7eefc2efb130350f4efd57691fad5ecc37afab0e3"
  ],
  [
    "./index.html",
    "5acdaf1839736cda81718e4595a54996cd5dfa26dea3de1741ded32e51c44b8c"
  ],
  [
    "./manifest.webmanifest",
    "899c57ae00560da64ddb18dc7c825b647936f8870d0ad3f5de79f2a1b285fc98"
  ]
];
const PREFIX = `deadzone-web:${self.registration.scope}:`;
const CACHE = PREFIX + VERSION;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    try {
      // Verify every byte before installation succeeds. A partial upload or HTML
      // fallback for a missing JS file must never become an offline installation.
      for (const [path, expected] of CORE) {
        const url = new URL(path, self.registration.scope);
        const response = await fetch(new Request(url, { cache: 'reload' }));
        if (!response.ok) throw new Error(`Missing offline file: ${path}`);
        const bytes = await response.clone().arrayBuffer();
        const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), (b) => b.toString(16).padStart(2, '0')).join('');
        if (hash !== expected) throw new Error(`Offline file version mismatch: ${path}`);
        await cache.put(url, response);
      }
    } catch (error) {
      await caches.delete(CACHE);
      throw error;
    }
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const atRoot = new URL(self.registration.scope).pathname === '/';
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE &&
      (key.startsWith(PREFIX) || (atRoot && /^deadzone-v5-\d+$/.test(key))))
      .map((key) => caches.delete(key)));
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') return (await cache.match(new URL('./index.html', self.registration.scope))) || fetch(request);
    return (await cache.match(request)) || fetch(request);
  })());
});
