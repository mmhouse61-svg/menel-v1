// Service worker: najpierw sieć (świeże wersje gry), a offline bierze z pamięci podręcznej.
const WERSJA = 'menel-v79';
const PLIKI = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'img/duch.jpg', 'img/bema.jpg', 'img/jezrynek.jpg', 'img/zoo.jpg', 'img/rusalka.jpg', 'img/teatr.jpg', 'img/rialto.jpg', 'img/botanik.jpg', 'img/golecin.jpg', 'img/solacz.jpg', 'img/malta.jpg', 'img/posnania.jpg', 'img/termy.jpg', 'img/politechnika.jpg', 'img/nowezoo.jpg', 'img/kopiec.jpg', 'img/rondorataje.jpg', 'img/parkrataje.jpg', 'img/pst.jpg', 'img/bloki.jpg', 'img/wieza.jpg', 'img/morasko.jpg', 'img/batorego.jpg', 'img/sobieskiego.jpg', 'img/zurawiniec.jpg', 'img/fort.jpg', 'img/wildarynek.jpg', 'img/wildapark.jpg', 'img/cegielski.jpg', 'img/debina.jpg', 'img/szyca.jpg', 'img/wartostrada.jpg', 'img/hetmanska.jpg', 'img/dworzecp.jpg', 'img/staryrynek.jpg', 'img/browar.jpg', 'img/zamek.jpg', 'img/wolnosci.jpg', 'img/okraglak.jpg', 'img/tumski.jpg', 'img/cytadela.jpg', 'img/zabka.jpg', 'img/t/d1.png', 'img/t/d2.png', 'img/t/d3.png', 'img/t/d4.png', 'img/t/h1.png', 'img/t/h2.png', 'img/t/h3.png', 'img/t/h4.png', 'img/okis.jpg', 'img/dobre.jpg', 'img/zlotniczki.jpg', 'img/wronczyn.jpg', 'img/kosciolw.jpg', 'img/eco.jpg', 'img/steszewko.jpg', 'img/zajazd.jpg', 'img/sklepw.jpg', 'img/trawnik.jpg', 'img/zarosla.jpg', 'img/szosa.jpg', 'img/trawnik-wies.jpg', 'img/zarosla-wies.jpg', 'img/i/kalendarz.png', 'img/i/monety.png', 'img/i/slonce.png', 'img/i/deszcz.png', 'img/i/upal.png', 'img/i/kajak.png', 'img/i/hulajnoga.png', 'img/bohater-stoi-hulajnoga.webp', 'img/bohater-szuka-hulajnoga.webp', 'img/bohater-stoi-auto.webp', 'img/bohater-szuka-auto.webp', 'img/i/auto.png', 'img/i/bulka.png', 'img/i/burger.png', 'img/i/buty.png', 'img/i/cele.png', 'img/i/corndog.png', 'img/i/golonka.png', 'img/i/hotdog.png', 'img/i/kawa.png', 'img/i/kawalerka.png', 'img/i/mapa.png', 'img/i/modlitwa.png', 'img/i/oddaj.png', 'img/i/odpocznij.png', 'img/i/piwo.png', 'img/i/plastik.png', 'img/i/plecak.png', 'img/i/pociag.png', 'img/i/reklamowka.png', 'img/i/rosol.png', 'img/i/rower.png', 'img/i/schabowy.png', 'img/i/schowaj.png', 'img/i/spij.png', 'img/i/spiwor.png', 'img/i/szklo.png', 'img/i/szukaj.png', 'img/i/torba.png', 'img/i/worek.png', 'img/i/wozek.png', 'img/i/wykrzyknik.png', 'img/i/zurek.png', 'img/lawka.jpg', 'img/sklep.jpg', 'img/ulica.jpg', 'img/skansen.jpg', 'img/biezdruchowo.jpg', 'img/kazimierz.jpg', 'img/maciejowa.jpg', 'img/letnisko.jpg', 'img/rynek.jpg', 'img/dworzec.jpg', 'img/kosciol.jpg', 'img/czapka.jpg', 'img/szuwarek.jpg', 'img/bohater-stoi-torba.webp', 'img/bohater-stoi-worek.webp', 'img/bohater-stoi-wozek.webp', 'img/bohater-stoi-rower.webp', 'img/bohater-stoi-rowerwozek.webp', 'img/bohater-szuka-torba.webp', 'img/bohater-szuka-worek.webp', 'img/bohater-szuka-wozek.webp', 'img/bohater-szuka-rower.webp', 'img/bohater-szuka-rowerwozek.webp', 'img/bohater-stoi.webp', 'img/bohater-szuka.webp', 'sfx/qstart.mp3', 'sfx/qdone.mp3', 'sfx/angel.mp3', 'fonts/b600.woff2', 'fonts/b600x.woff2', 'fonts/b800.woff2', 'fonts/b800x.woff2', 'fonts/titan1.woff2', 'fonts/titan2.woff2',
  ...'step ride rummage find empty bottles cash eat drink stash rest wake faint bike bad luck deszcz muzyka'.split(' ').map(n => `sfx/${n}.mp3`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(WERSJA).then(c => c.addAll(PLIKI.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n !== WERSJA).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // no-cache: zawsze pytaj serwer, bo GitHub Pages pozwala trzymać starą kopię 10 min
    fetch(e.request.url, { cache: 'no-cache' })
      .then(r => { const kopia = r.clone(); caches.open(WERSJA).then(c => c.put(e.request, kopia)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});
