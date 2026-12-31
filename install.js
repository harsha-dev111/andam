/* Offline copy and "add to home screen". Everything here is optional: the site works without it. */
(function(){
 if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
 var alone=navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);if(alone)return;
 var foot=document.getElementById('foot'),box=foot&&foot.querySelector('.wrap');if(!box)return;
 var p=document.createElement('div');p.style.margin='18px 0 6px';
 var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),wait=null;
 var put=function(){box.insertBefore(p,box.lastElementChild)};
 if(ios){p.innerHTML='<p class="sm"><b>Keep Andam on your home screen.</b> Tap the Share button, then “Add to Home Screen”.</p>';put();return}
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();wait=e;p.innerHTML='<button class="btn g s" id="install" type="button">Add Andam to this device</button>';put();document.getElementById('install').onclick=function(){if(!wait)return;wait.prompt();wait.userChoice.then(function(){wait=null;p.remove()})}});
 window.addEventListener('appinstalled',function(){if(p.parentNode)p.remove()});
})();
