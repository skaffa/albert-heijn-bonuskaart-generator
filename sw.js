// Lets the page open without a connection, for shops with poor reception.
// A change to index.html needs no change here: the newest page is used whenever the site answers in time.

const CACHE = 'bonuskaart'; // other projects share this domain and its caches, so only ever touch this one
const PAGE = self.registration.scope;
const FONT = PAGE + 'fonts/source-sans-3.woff2';
const PATIENCE = 1000; // ms to wait for the newest page before showing the saved one

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([PAGE, FONT])));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url.split(/[?#]/)[0];
  const answer = url === PAGE || url === PAGE + 'index.html' ? getPage(event) : url === FONT ? getFont() : null;
  if (answer) event.respondWith(answer.catch(() => fetch(event.request)));
});

// A full disk should not stop the page from opening
const save = (cache, url, response) => cache.put(url, response.clone()).catch(() => {});

async function getPage(event) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(PAGE);

  const newest = fetch(PAGE, { cache: 'no-cache' }).then(async response => {
    if (!response.ok) return saved || response;
    await save(cache, PAGE, response); // done once the whole page is in, so a stalled download counts as slow
    return response;
  });
  if (!saved) return newest;

  event.waitUntil(newest.catch(() => {})); // a slow answer is still saved, for next time
  const tooSlow = new Promise(resolve => setTimeout(resolve, PATIENCE, saved));
  return Promise.race([newest, tooSlow]).catch(() => saved);
}

// The font never changes, so the saved one will do
async function getFont() {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(FONT);
  if (saved) return saved;
  const response = await fetch(FONT);
  if (response.ok) await save(cache, FONT, response);
  return response;
}
