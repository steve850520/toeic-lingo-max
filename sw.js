const CACHE_NAME = 'toeic-lingo-max-ios-v3.0.0';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest'
];
const STATIC_ASSETS = [
  './data/bank.json',
  './data/bank-ext.json',
  './data/vocab.json',
  './icons/apple-touch-icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll([...APP_SHELL, ...STATIC_ASSETS]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    const pathname = url.pathname;
    const isShell = req.mode === 'navigate'
      || pathname.endsWith('/')
      || /\.(html|js|css|webmanifest)$/i.test(pathname);

    // Network-first for app shell so updates always arrive immediately, falling back to cache offline
    if (isShell) {
      event.respondWith(
        fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
      );
      return;
    }

    // Cache-first for data, Part 1 photos, icons, and neural MP3 audio (supports Range requests safely)
    if (req.headers.has('range')) {
      event.respondWith(
        caches.match(req.url).then((cached) => {
          if (!cached) return fetch(req);
          return cached.arrayBuffer().then((buf) => {
            const range = req.headers.get('range');
            const m = /bytes=(\d+)-(\d*)/.exec(range || '');
            const start = m ? Number(m[1]) : 0;
            const end = m && m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
            const slice = buf.slice(start, end + 1);
            return new Response(slice, {
              status: 206,
              statusText: 'Partial Content',
              headers: {
                'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
                'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': String(slice.byteLength)
              }
            });
          });
        })
      );
      return;
    }

    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req.url, copy));
          }
          return res;
        }).catch(() => new Response('', { status: 504 }));
      })
    );
    return;
  }

  // Cache-first for Free Dictionary API & pronunciation MP3s
  if (url.hostname === 'api.dictionaryapi.dev' || url.hostname.endsWith('.dictionaryapi.dev')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => new Response('', { status: 504 }));
      })
    );
  }
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PRECACHE_URLS' && Array.isArray(event.data.urls)) {
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const u of event.data.urls) {
        try {
          const hit = await cache.match(u);
          if (!hit) {
            const res = await fetch(u);
            if (res && res.ok && res.status === 200) await cache.put(u, res);
          }
        } catch {}
      }
    });
  }
});
