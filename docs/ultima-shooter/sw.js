/**
 * Ultima Shooter - PWA Service Worker
 *
 * HTTPS / localhost 配信時のみ登録され、アプリシェルの全アセットをプリキャッシュして
 * 完全オフライン起動・高速ロードを提供する（file:// 直接起動時は登録スキップされる）。
 * CACHE_NAME のバージョン部分は scripts/build.mjs により package.json と自動同期される。
 */
const CACHE_NAME = 'ultima-shooter-v1.0.1';

const PRECACHE_ASSETS = [
	'./',
	'./index.html',
	'./css/style.css',
	'./dist/app.bundle.js',
	'./manifest.json',
	'./icons/icon.svg',
	'./icons/icon-192.png',
	'./icons/icon-512.png',
	'./icons/apple-touch-icon.png',
	'./js/lib/three.min.js',
	'./js/lib/EffectComposer.js',
	'./js/lib/RenderPass.js',
	'./js/lib/ShaderPass.js',
	'./js/lib/CopyShader.js',
	'./js/lib/LuminosityHighPassShader.js',
	'./js/lib/UnrealBloomPass.js',
	'./assets/bgm_stage1.mp3',
	'./assets/bgm_stage2.mp3',
	'./assets/bgm_stage3.mp3',
	'./assets/bgm_boss1.mp3',
	'./assets/bgm_boss2.mp3',
	'./assets/bgm_boss3.mp3'
];

self.addEventListener('install', (event) => {
	event.waitUntil(
		caches.open(CACHE_NAME)
			.then((cache) => cache.addAll(PRECACHE_ASSETS))
			.then(() => self.skipWaiting())
	);
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches.keys()
			.then((keys) => Promise.all(
				keys
					.filter((key) => key !== CACHE_NAME)
					.map((oldKey) => caches.delete(oldKey))
			))
			.then(() => self.clients.claim())
	);
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET') return;

	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;

	event.respondWith(
		caches.match(request).then((cached) => {
			if (cached) return cached;

			return fetch(request)
				.then((response) => {
					if (!response || response.status !== 200 || response.type !== 'basic') {
						return response;
					}
					const cloned = response.clone();
					caches.open(CACHE_NAME).then((cache) => cache.put(request, cloned));
					return response;
				})
				.catch(() => {
					if (request.mode === 'navigate') {
						return caches.match('./index.html');
					}
					return Response.error();
				});
		})
	);
});
