"use strict";
const CACHE_PREFIX = "descalca-te-";
const CACHE_NAME = CACHE_PREFIX + "v1-rc11";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./hero-pe-caminho.jpg",
  "./qr-acesso.svg",
  "./CONTEUDOS-COMPLEMENTARES.json",
  "./SITUACOES-E-SE-FOSSE-CONTIGO.json",
  "./AUTOCONHECIMENTO-12-PERGUNTAS.json",
  "./Inter-Regular.otf",
  "./Inter-Bold.otf",
  "./Inter-ExtraBold.otf",
  "./emblema-512.png",
  "./emblema-192.png",
  "./galeria-09.jpeg",
  "./galeria-26.jpeg",
  "./galeria-11.jpeg",
  "./galeria-18.jpeg",
  "./galeria-06.jpeg",
  "./galeria-04.jpeg",
  "./galeria-07.jpeg",
  "./galeria-17.jpeg",
  "./galeria-28.jpeg",
  "./galeria-29.jpeg",
  "./galeria-25.jpeg",
  "./galeria-12.jpeg",
  "./galeria-20.jpeg",
  "./galeria-24.jpeg",
  "./galeria-05.jpeg",
  "./galeria-13.jpeg",
  "./galeria-08.jpeg",
  "./galeria-27.jpeg",
  "./galeria-16.jpeg",
  "./galeria-22.jpeg",
  "./galeria-10.jpeg",
  "./galeria-03.jpeg",
  "./galeria-19.jpeg",
  "./galeria-14.jpeg",
  "./galeria-15.jpeg",
  "./galeria-23.jpeg",
  "./galeria-02.jpeg",
  "./galeria-01.jpeg",
  "./galeria-21.jpeg",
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
