/* Analítica de uso: visitas, tiempo activo por recurso y prompts copiados.
   - El tiempo solo cuenta con la pestaña visible y actividad en el último minuto.
   - Se envía a /api/track cada 30 s y al salir; el usuario lo identifica el servidor. */
(function () {
  const ENDPOINT = '/api/track';
  const IDLE_MS = 60000, FLUSH_MS = 30000;
  let enabled = /^https?:$/.test(location.protocol);
  let queue = [], secs = {}, current = null, lastActive = Date.now();

  function resourceFromLocation() {
    if (/newsletter\.html$/.test(location.pathname)) return 'newsletter';
    const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
    if (a === 'post' && b) return 'post/' + b;
    if (a === 'prompts') return b ? 'prompts/' + b : 'prompts';
    if (a === 'dept' && b) return 'dept/' + b;
    if (a === 'calendario') return 'calendario';
    if (a === 'aprende') return 'aprende';
    if (a === 'novedades') return 'novedades';
    if (a === 'onboarding') return 'onboarding';
    if (a === 'ruta' && b) return 'ruta/' + b;
    return 'home';
  }

  function setResource() {
    const r = resourceFromLocation();
    if (r === current) return;
    current = r;
    queue.push({ type: 'view', resource: r });
  }

  function drain() {
    const events = queue;
    Object.entries(secs).forEach(([resource, s]) => { if (s > 0) events.push({ type: 'time', resource, seconds: s }); });
    queue = []; secs = {};
    return events;
  }

  function flush(beacon) {
    if (!enabled) { drain(); return; }
    const events = drain();
    if (!events.length) return;
    for (let i = 0; i < events.length; i += 50) {
      const body = JSON.stringify({ events: events.slice(i, i + 50) });
      if (beacon && navigator.sendBeacon) {
        navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'application/json' }));
      } else {
        fetch(ENDPOINT, { method: 'POST', body, keepalive: true, credentials: 'same-origin', headers: { 'Content-Type': 'application/json' } })
          .then(r => { if (r.status === 404 || r.status === 405) enabled = false; }) // sin API (local/preview)
          .catch(() => {});
      }
    }
  }

  const active = () => { lastActive = Date.now(); };
  ['mousemove', 'keydown', 'scroll', 'click', 'touchstart', 'wheel'].forEach(ev =>
    window.addEventListener(ev, active, { passive: true }));

  setInterval(() => {
    if (document.visibilityState === 'visible' && Date.now() - lastActive < IDLE_MS && current) {
      secs[current] = (secs[current] || 0) + 1;
    }
  }, 1000);
  setInterval(() => flush(false), FLUSH_MS);

  window.addEventListener('hashchange', () => { setResource(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); });
  window.addEventListener('pagehide', () => flush(true));

  // Prompts copiados
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (b) queue.push({ type: 'copy', resource: current || resourceFromLocation(), prompt: b.dataset.copy });
    if (e.target.closest('#copyHtml')) queue.push({ type: 'copy', resource: 'newsletter', prompt: 'newsletter-outlook' });
  }, true);

  setResource();
  setTimeout(() => flush(false), 3000);
})();
