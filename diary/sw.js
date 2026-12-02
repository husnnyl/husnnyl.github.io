// Diary Book 앱 포장 페이지의 서비스 워커.
// 다이어리 내용은 저장(캐시)하지 않고 항상 구글에서 새로 불러와요.
// 단, 휴대폰 갤러리에서 "공유 → Diary Book"으로 보낸 사진은 잠깐 맡아 뒀다가 앱 화면(index.html)에 넘겨 줘요.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method === "POST" && url.pathname.endsWith("/share")) {
    e.respondWith(keepShared(e.request));
    return;
  }
  e.respondWith(fetch(e.request));
});
async function keepShared(req) {
  var back = new URL("./?share=1", self.registration.scope).href;
  try {
    var form = await req.formData(), files = form.getAll("photos");
    await caches.delete("diary-share");
    var box = await caches.open("diary-share"), n = 0;
    for (var i = 0; i < files.length; i++) {
      var f = files[i];
      if (!f || typeof f === "string") continue;
      await box.put(new Request(new URL("./shared/" + String(n).padStart(3, "0"), self.registration.scope).href),
        new Response(f, { headers: { "content-type": f.type || "image/jpeg", "x-name": encodeURIComponent(f.name || "photo" + n + ".jpg") } }));
      n++;
    }
  } catch (err) {}
  return Response.redirect(back, 303);
}
