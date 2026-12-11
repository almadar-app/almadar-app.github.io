/* صفحة بصمة كنترول شبكة مدار: عامل خدمة فارغ لنطاق control/ — لا يخزّن ولا يعترض أي طلب */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
