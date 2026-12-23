/* الصفحة الرئيسية لم تعد تطبيقًا دون اتصال: لوحة المهام انتقلت إلى mahami/ ولها عامل خدمة خاص.
   هذا العامل يحذف ذاكرة النسخة القديمة ولا يعترض أي طلب، ويوجّه نقرات التذكيرات القديمة إلى لوحة المهام. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('madar-v')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const data = e.notification.data || {};
  e.waitUntil(self.clients.openWindow('./mahami/#task-' + (data.id || '')));
});
