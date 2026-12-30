// 每次发布按资源内容换版本。全部下载成功才接管，保留旧版直到安装完成。
const prefix = 'hkdl-map-'
const version = prefix + '648f3d91cea343d9'
const files = ["index.html", "park.png", "bridge.jpg", "register.js", "manifest.webmanifest", "carousel-day.png", "carousel-portrait.png", "carousel-trails.png", "p8-castle.png", "p9-bench.png", "carousel-couple.png", "icon-180.png", "icon-192.png", "icon-512.png"]
const local = name => new URL(name, self.registration.scope).href
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version)
  await cache.addAll(files.map(name => new Request(local(name), {cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== version) await caches.delete(key)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  const url = new URL(req.url)
  url.search = ''
  const key = url.href === self.registration.scope ? local('index.html') : url.href
  event.respondWith(caches.open(version).then(async cache => (await cache.match(key)) || fetch(req)))
})
