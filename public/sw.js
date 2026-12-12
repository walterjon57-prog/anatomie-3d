// Service Worker: macht die App offlinefähig (Oberfläche und 3D-Modell werden zwischengespeichert).
// Nur gleiche Herkunft – Anfragen an Supabase & Co. laufen unverändert am Cache vorbei.
// Bei Änderungen am Verhalten VERSION erhöhen, dann wird der alte Cache verworfen.
const VERSION = 'v1'
const CACHE = `anatomie3d-${VERSION}`

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('anatomie3d-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

/** Nur vollständige, erfolgreiche Antworten merken (keine Teilantworten 206, keine Fehler). */
const cacheable = (res) => res && res.status === 200 && res.type === 'basic'

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return

  // Seiten: zuerst das Netz (immer aktuell), offline die gemerkte Version.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (cacheable(res)) {
            const copy = res.clone()
            caches.open(CACHE).then((c) => c.put(self.registration.scope, copy))
          }
          return res
        })
        .catch(() => caches.match(self.registration.scope).then((r) => r ?? Response.error())),
    )
    return
  }

  // Alles andere (Skripte, Styles, Modell, Icons): sofort aus dem Cache, im Hintergrund aktualisieren.
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(req)
      const network = fetch(req)
        .then((res) => {
          if (cacheable(res)) cache.put(req, res.clone())
          return res
        })
        .catch(() => undefined)
      return cached ?? (await network) ?? Response.error()
    }),
  )
})
