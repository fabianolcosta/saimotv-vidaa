// Ao trocar qualquer arquivo do app, mude VERSAO para a TV baixar de novo.
var VERSAO = "saimo-vidaa-1acb277021";
var ARQUIVOS = [
 "dpad.js",
 "favicon.png",
 "fonts/Roboto-Medium.ttf",
 "fonts/Roboto-Regular.ttf",
 "icon.png",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "img/avatares/abelha.png",
 "img/avatares/alien.png",
 "img/avatares/astronauta.png",
 "img/avatares/cachorro.png",
 "img/avatares/coala.png",
 "img/avatares/coelho.png",
 "img/avatares/coruja.png",
 "img/avatares/dino.png",
 "img/avatares/fantasma.png",
 "img/avatares/gato.png",
 "img/avatares/leao.png",
 "img/avatares/monstro.png",
 "img/avatares/panda.png",
 "img/avatares/pinguim.png",
 "img/avatares/pintinho.png",
 "img/avatares/polvo.png",
 "img/avatares/raposa.png",
 "img/avatares/robo.png",
 "img/avatares/sapo.png",
 "img/avatares/tigre.png",
 "img/avatares/urso.png",
 "img/doacao-qr.png",
 "img/fundo.jpg",
 "img/icone.png",
 "index.html",
 "saimo-tv.js"
];
var BASE = self.registration.scope;
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSAO).then(function (c) {
    return c.addAll(ARQUIVOS.map(function (a) { return new Request(BASE + a, { cache: "reload" }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("saimo-vidaa-") === 0 && k !== VERSAO; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// So os arquivos do app saem do cache; listas, login e video vao sempre pela rede.
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var u = e.request.url.split("#")[0].split("?")[0];
  if (u.indexOf(BASE) !== 0) return;
  var a = u.slice(BASE.length) || "index.html";
  if (ARQUIVOS.indexOf(a) < 0) return;
  e.respondWith(caches.open(VERSAO).then(function (c) { return c.match(BASE + a); }).then(function (r) { return r || fetch(e.request); }));
});
