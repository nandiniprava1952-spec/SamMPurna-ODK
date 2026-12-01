/* SamMPurna service worker — app-shell cache with a user-controlled update flow.
   The cached app opens instantly and fully offline. A newer index.html is NOT swapped in silently:
   the page (see the "Update flow" script in index.html) checks for a new version, downloads it into
   a staging cache with a progress ring, asks the user to tap Update, then copies it into this cache
   and restarts. Requests carrying ?__chk=… always go straight to the network (used by those checks). */
const CACHE = 'sammpurna-shell-v2';      // active app shell
const STAGE = 'sammpurna-stage';         // a downloaded-but-not-yet-installed update (managed by the page)
const VER   = './__ver.json';            // {etag, lm, size, t} of the index.html held in CACHE
const SHELL = ['./index.html', './manifest.webmanifest',
               './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

const metaOf = (res, size) => ({
  etag: res.headers.get('etag') || '',
  lm: res.headers.get('last-modified') || '',
  size: size || 0,
  t: Date.now()
});

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of SHELL) {
      const res = await fetch(new Request(u, { cache: 'reload' }));
      if (!res.ok) throw new Error(u + ' ' + res.status);
      if (u === './index.html') {
        const b = await res.blob();
        await c.put(u, new Response(b, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
        await c.put(VER, new Response(JSON.stringify(metaOf(res, b.size)),
                                      { headers: { 'Content-Type': 'application/json' } }));
      } else {
        await c.put(u, res);
      }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== STAGE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'PING' && e.ports && e.ports[0]) e.ports[0].postMessage({ v: 2 });   // lets the page know this worker supports the update flow
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;          // leave Google Apps Script sync etc. untouched
  if (url.searchParams.has('__chk')) return;           // update check / download → always network
  if (/\/(install\.html|share\/)/.test(url.pathname)) return;   // share / install page and QR files → always network (not the app shell)
  const key = req.mode === 'navigate' ? new Request('./index.html') : req;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;                               // cache-first: no silent background swap
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') cache.put(key, res.clone());
      return res;
    } catch (_) {
      return (await cache.match('./index.html')) || Response.error();
    }
  })());
});
