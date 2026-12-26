/* مدار — عامل خدمة بسيط لتثبيت التطبيق؛ البرنامج نفسه يعمل من الإنترنت دائمًا */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
