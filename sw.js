// Service worker minimal : rend l'appli installable et affiche un message clair hors connexion.
// Aucun cache : les prix sont toujours chargés en direct.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Plein Malin</title><body style="font:16px/1.5 system-ui,sans-serif;padding:32px 20px;max-width:32em;margin:auto">' +
    '<h1 style="font-size:24px">Pas de connexion</h1><p>Plein Malin a besoin d’internet pour charger les prix des stations. ' +
    'Réessayez dès que le réseau revient.</p><button onclick="location.reload()" style="font:inherit;padding:10px 16px;border-radius:10px;border:0;background:#0a8f4e;color:#fff">Réessayer</button></body></html>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  )));
});
