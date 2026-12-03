self.onfetch = e => e.respondWith(fetch(e.request).then(r => (caches.open('t').then(c => c.put(e.request, r.clone())), r)).catch(() => caches.match(e.request)))
