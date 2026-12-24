/* تطبيق كنترول شبكة مدار: عامل خدمة فارغ (شرط التثبيت) — لا يخزّن ولا يعترض أي طلب */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
