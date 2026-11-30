const CACHE_NAME = "gocheck-store-v4";

const APP_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./firebase_auth.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // add files one by one so one missing file does not break the install
      .then(cache => Promise.all(APP_FILES.map(file => cache.add(file).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith("gocheck-store") && k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;   // Firebase / weather API: not handled here
  if (url.pathname.startsWith("/__/")) return;       // Firebase auth handler

  // Network first, fall back to cache when offline
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then(cached => cached || caches.match("./index.html"))
      )
  );
});


self.addEventListener("push", event => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {
      title: "Go & Check",
      body: event.data?.text() || "Time to check your belongings!"
    };
  }

  const title = data.title || "Go & Check";

  const options = {
    body: data.body || "Check your belongings before leaving.",
    icon: "./icons/icon-192.png",
    badge: "./icons/icon-192.png",
    tag: data.tag || "gocheck-push",
    data: {
      destinationKey: data.destinationKey || null
    }
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});


self.addEventListener("notificationclick", event => {
  event.notification.close();

  const destination =
    event.notification.data?.destinationKey;

  event.waitUntil((async () => {
    const list = await clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });

    if (list.length > 0) {
      const client = list[0];

      await client.focus();

      if (destination) {
        client.postMessage({
          type: "OPEN_CHECKLIST",
          destinationKey: destination
        });
      }

      return;
    }

    const url = new URL("./", self.location.href);

    if (destination) {
      url.searchParams.set("reminderDestination", destination);
    }

    await clients.openWindow(url.toString());
  })());
});
