// Funcionamiento sin señal: guarda la página, las librerías y los mapas ya vistos.
var C="ruta-app-v1",T="ruta-mapas-v1";
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.host==="router.project-osrm.org")return;
  var tile=/arcgisonline\.com$|tile\.openstreetmap\.org$|openfreemap\.(org|com)$/.test(u.host),same=u.origin===self.location.origin;
  e.respondWith(caches.open(tile?T:C).then(function(c){
    var net=function(){return fetch(r).then(function(n){
      if(n&&(n.ok||n.type==="opaque")){c.put(r,n.clone());
        if(tile)c.keys().then(function(k){if(k.length>800)c.delete(k[0])})}
      return n})};
    var hit=function(){return c.match(r,{ignoreSearch:same})};
    return same?net().catch(hit):hit().then(function(m){return m||net()})}))});
