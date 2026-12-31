/* Always tries the newest files first. The saved copy is only used when there is no connection. */
var KEEP='andam-v1',FILES=['./','index.html','app.js','data.js','catalogue.js','engine.js','art-face.js','art-scene.js','art-kit.js','install.js','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(KEEP).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('andam-')===0&&n!==KEEP}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET')return;var mine=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
 var save=function(x){if(x&&(x.ok||x.type==='opaque')){var y=x.clone();e.waitUntil(caches.open(KEEP).then(function(c){return c.put(r,y)}))}return x};
 if(font){e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(save)}));return}
 e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(save).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(h){return h||(r.mode==='navigate'?caches.match('./'):Response.error())})}))});
