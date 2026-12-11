"use strict";
const CACHE_PREFIX = "descalca-te-";
const CACHE_NAME = CACHE_PREFIX + "v1-rc2";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./CONTEUDOS-COMPLEMENTARES.json",
  "./SITUACOES-E-SE-FOSSE-CONTIGO.json",
  "./AUTOCONHECIMENTO-12-PERGUNTAS.json",
  "./fonts/Inter-Regular.otf",
  "./fonts/Inter-Bold.otf",
  "./fonts/Inter-ExtraBold.otf",
  "./assets/icons/emblema-512.png",
  "./assets/icons/emblema-192.png",
  "./assets/institucional/galeria-09.jpeg",
  "./assets/institucional/galeria-26.jpeg",
  "./assets/institucional/galeria-11.jpeg",
  "./assets/institucional/galeria-18.jpeg",
  "./assets/institucional/galeria-06.jpeg",
  "./assets/institucional/galeria-04.jpeg",
  "./assets/institucional/galeria-07.jpeg",
  "./assets/institucional/galeria-17.jpeg",
  "./assets/institucional/galeria-28.jpeg",
  "./assets/institucional/galeria-29.jpeg",
  "./assets/institucional/galeria-25.jpeg",
  "./assets/institucional/galeria-12.jpeg",
  "./assets/institucional/galeria-20.jpeg",
  "./assets/institucional/galeria-24.jpeg",
  "./assets/institucional/galeria-05.jpeg",
  "./assets/institucional/galeria-13.jpeg",
  "./assets/institucional/galeria-08.jpeg",
  "./assets/institucional/galeria-27.jpeg",
  "./assets/institucional/galeria-16.jpeg",
  "./assets/institucional/galeria-22.jpeg",
  "./assets/institucional/galeria-10.jpeg",
  "./assets/institucional/galeria-03.jpeg",
  "./assets/institucional/galeria-19.jpeg",
  "./assets/institucional/galeria-14.jpeg",
  "./assets/institucional/galeria-15.jpeg",
  "./assets/institucional/galeria-23.jpeg",
  "./assets/institucional/galeria-02.jpeg",
  "./assets/institucional/galeria-01.jpeg",
  "./assets/institucional/galeria-21.jpeg",
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          if (response && response.ok) {
            cache.put(request, response.clone()).catch(() => {});
          }
          return response;
        }).catch(() => {
          if (request.mode === "navigate") {
            return cache.match("./index.html").then(fallback => fallback || Response.error());
          }
          return Response.error();
        });
      })
    )
  );
});
