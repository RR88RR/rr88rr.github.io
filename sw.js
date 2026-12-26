// N-Spec moved to https://n-spec1-0.github.io/. Removes only N-Spec's own offline files here; other apps at this address are left alone.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("solar-inspection-")).map(k => caches.delete(k)))).then(() => self.registration.unregister())));
