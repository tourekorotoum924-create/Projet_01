// Service worker Sira Mathlab : lecture hors ligne des cours/leçons déjà consultés.
// Jamais mis en cache : auth, paiements, quiz, progression (données personnelles ou sensibles).
const VERSION = "v1"
const STATIC = `static-${VERSION}`
const DATA = `data-${VERSION}`
const CACHEABLE_API = /^\/api\/(courses|modules|lessons|tutorials\/guided|site\/(settings|ads|blog|testimonials))(\/|$)/

self.addEventListener("install", () => self.skipWaiting())

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![STATIC, DATA].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

// À la déconnexion : on efface les données mises en cache (appareil partagé)
self.addEventListener("message", (event) => {
  if (event.data === "clear-data") event.waitUntil(caches.delete(DATA))
})

const networkFirst = async (request, cacheName, timeoutMs) => {
  const cache = await caches.open(cacheName)
  try {
    const response = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), timeoutMs)),
    ])
    if (response.ok) cache.put(request, response.clone())
    return response
  } catch (error) {
    const cached = await cache.match(request)
    if (cached) return cached
    throw error
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event
  if (request.method !== "GET") return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (url.pathname.startsWith("/assets/")) {
    // Fichiers versionnés par leur hash : cache d'abord
    event.respondWith(
      caches.open(STATIC).then(async (cache) => {
        const hit = await cache.match(request)
        if (hit) return hit
        const response = await fetch(request)
        if (response.ok) cache.put(request, response.clone())
        return response
      })
    )
  } else if (CACHEABLE_API.test(url.pathname)) {
    // Réseau d'abord (3 s max sur connexion lente), sinon dernière copie connue
    event.respondWith(networkFirst(request, DATA, 3000))
  } else if (request.mode === "navigate") {
    event.respondWith(
      networkFirst(new Request("/index.html"), STATIC, 4000)
    )
  }
})
