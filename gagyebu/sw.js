// 가계부 앱 포장 페이지의 서비스 워커 (앱 설치에 필요한 최소한의 스크립트).
// 가계부 내용은 저장(캐시)하지 않고 항상 구글에서 새로 불러와요.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) { e.respondWith(fetch(e.request)); });
