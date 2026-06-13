// ====================================
// سَكِينَة | SAKINA Radio
// Service Worker
// ====================================

const CACHE_NAME = 'sakina-v1';
const STATIC_CACHE = 'sakina-static-v1';
const DYNAMIC_CACHE = 'sakina-dynamic-v1';

// الموارد الأساسية للتخزين المؤقت
const STATIC_ASSETS = [
  '/',
  '/offline',
  '/manifest.json',
  '/icons/icon-192.svg',
  '/icons/icon-512.svg',
  '/icons/favicon.svg',
];

// تثبيت Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// تفعيل Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME && name !== STATIC_CACHE && name !== DYNAMIC_CACHE)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// استراتيجية الطلبات
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // لا نخزن البث الصوتي أبدًا
  if (isAudioStream(request)) {
    return;
  }

  // لا نخزن طلبات API الإدارية
  if (url.pathname.startsWith('/api/admin')) {
    return;
  }

  // طلبات API - Network First
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(networkFirst(request));
    return;
  }

  // الموارد الثابتة - Cache First
  if (isStaticAsset(request)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // الصفحات - Stale While Revalidate
  event.respondWith(staleWhileRevalidate(request));
});

// استراتيجية Cache First
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('غير متصل', { status: 503 });
  }
}

// استراتيجية Network First
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    return new Response(JSON.stringify({ success: false, error: 'لا يوجد اتصال' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

// استراتيجية Stale While Revalidate
async function staleWhileRevalidate(request) {
  const cache = await caches.open(DYNAMIC_CACHE);
  const cached = await cache.match(request);

  const fetchPromise = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => cached);

  return cached || fetchPromise;
}

// التحقق من البث الصوتي
function isAudioStream(request) {
  const url = new URL(request.url);
  const audioTypes = [
    'audio/mpeg', 'audio/aac', 'audio/ogg', 'audio/mp4',
    'application/vnd.apple.mpegurl', 'application/x-mpegurl',
    'application/octet-stream',
  ];
  const audioExts = ['.mp3', '.aac', '.ogg', '.m4a', '.m3u8', '.ts'];
  const streamPaths = ['/stream', '/live', '/listen'];

  return (
    audioExts.some((ext) => url.pathname.endsWith(ext)) ||
    streamPaths.some((p) => url.pathname.includes(p)) ||
    audioTypes.some((t) => request.headers.get('accept')?.includes(t))
  );
}

// التحقق من الموارد الثابتة
function isStaticAsset(request) {
  const url = new URL(request.url);
  const staticExts = ['.js', '.css', '.woff', '.woff2', '.ttf', '.svg', '.png', '.jpg', '.ico'];
  return staticExts.some((ext) => url.pathname.endsWith(ext));
}

// إشعار تحديث
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
