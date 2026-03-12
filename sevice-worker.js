self.addEventListener("install", e => {

e.waitUntil(

caches.open("app-cache").then(cache => {

return cache.addAll([
"/",
"/index.html",
"/style.css",
"/app.js",
"/dados.js",
"/icons/icon-192.png",
"/icons/icon-512.png"
]);

})

);

});