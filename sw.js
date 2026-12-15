const CACHE_NAME = 'toeic-lingo-max-ios-v3.5.0';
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
  './data/bank-ext2.json',
  './data/bank-ncue.json',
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

    // Cache-first for data, Part 1 photos, icons, and neural MP3 audio (caches full MP3 on 1st Range play for 0ms instant replay!)
    if (req.headers.has('range')) {
      event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);
        let cached = await cache.match(req.url);
        if (!cached) {
          try {
            const fullRes = await fetch(req.url);
            if (fullRes && fullRes.ok && fullRes.status === 200) {
              await cache.put(req.url, fullRes.clone());
              cached = fullRes;
            } else {
              return fetch(req);
            }
          } catch {
            return new Response('', { status: 504 });
          }
        }
        const buf = await cached.arrayBuffer();
        const range = req.headers.get('range');
        const m = /bytes=(\d+)-(\d*)/.exec(range || '');
        const maxIdx = Math.max(0, buf.byteLength - 1);
        const start = m ? Math.min(Number(m[1]), maxIdx) : 0;
        const end = m && m[2] ? Math.min(Number(m[2]), maxIdx) : maxIdx;
        if (buf.byteLength === 0 || start > end) {
          return new Response('', {
            status: 416,
            headers: { 'Content-Range': `bytes */${buf.byteLength}` }
          });
        }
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
      })());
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
