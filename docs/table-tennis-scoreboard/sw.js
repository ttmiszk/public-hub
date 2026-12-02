const CACHE_NAME = 'tt-scoreboard-v1.0.0';
const PRECACHE_ASSETS = [
	'./',
	'./index.html',
	'./manifest.json',
	'./css/style.css',
	'./dist/app.bundle.js',
	'./icons/icon.svg',
	'./icons/icon-192.png',
	'./icons/icon-512.png',
	'./icons/apple-touch-icon.png'
];

// Service Worker インストール時: コアリソースを事前キャッシュ
self.addEventListener('install', (event) => {
	event.waitUntil(
		caches
			.open(CACHE_NAME)
			.then((cache) => cache.addAll(PRECACHE_ASSETS))
			.then(() => self.skipWaiting())
	);
});

// Service Worker 有効化時: 古いキャッシュの自動パージ
self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) =>
				Promise.all(
					keys.map((key) => {
						if (key !== CACHE_NAME) {
							return caches.delete(key);
						}
						return undefined;
					})
				)
			)
			.then(() => self.clients.claim())
	);
});

// リソース取得時: Network First（オンライン時は最新、オフライン時はキャッシュ）
self.addEventListener('fetch', (event) => {
	if (event.request.method !== 'GET') return;

	event.respondWith(
		fetch(event.request)
			.then((networkResponse) => {
				if (networkResponse && networkResponse.status === 200) {
					const responseToCache = networkResponse.clone();
					caches.open(CACHE_NAME).then((cache) => {
						cache.put(event.request, responseToCache);
					});
				}
				return networkResponse;
			})
			.catch(() =>
				caches.match(event.request).then((cachedResponse) => {
					if (cachedResponse) {
						return cachedResponse;
					}
					if (event.request.mode === 'navigate') {
						return caches.match('./index.html');
					}
					return undefined;
				})
			)
	);
});
