/* Progreso formativo del usuario: en Azure se guarda en /api/progress;
   sin API (local / vista previa) se guarda en este navegador. */
(function () {
  const KEY = 'copilothub.progress';
  const P = { mode: 'local', done: {}, feedback: {}, profile: { dept: '', role: '', transcript: '' }, ready: null, listeners: [] };

  const readLocal = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const writeLocal = () => { try { localStorage.setItem(KEY, JSON.stringify({ done: P.done, profile: P.profile, feedback: P.feedback })); } catch (e) {} };
  const emit = () => P.listeners.forEach(f => { try { f(); } catch (e) {} });

  P.ready = (async () => {
    try {
      if (!/^https?:$/.test(location.protocol)) throw 0;
      const r = await fetch('/api/progress', { cache: 'no-store', credentials: 'same-origin' });
      if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw 0;
      const d = await r.json();
      P.mode = 'api'; P.done = d.done || {}; P.profile = d.profile || P.profile; P.feedback = d.feedback || {};
    } catch (e) {
      const l = readLocal(); P.mode = 'local'; P.done = l.done || {}; P.profile = l.profile || P.profile; P.feedback = l.feedback || {};
    }
    emit();
  })();

  async function post(body) {
    if (P.mode !== 'api') { writeLocal(); return true; }
    try {
      const r = await fetch('/api/progress', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) { const e = await r.json().catch(() => ({})); throw new Error(e.error || 'Error'); }
      return true;
    } catch (e) { window.HUB && window.HUB.toast('No se pudo guardar: ' + e.message); return false; }
  }

  P.setStep = async (route, step, done) => {
    const k = route + ':' + step;
    if (done) P.done[k] = Date.now(); else delete P.done[k];
    emit();
    return post({ action: 'step', route, step, done: !!done });
  };
  P.saveProfile = async patch => {
    P.profile = Object.assign({ dept: '', role: '', transcript: '' }, P.profile, patch);
    emit();
    return post(Object.assign({ action: 'profile' }, P.profile));
  };
  P.saveFeedback = async (route, rating, minutes, comment) => {
    P.feedback[route] = { rating, minutes, comment, ts: Date.now() };
    emit();
    return post({ action: 'feedback', route, rating, minutes, comment });
  };
  P.onChange = f => P.listeners.push(f);

  window.HUB_PROGRESS = P;
})();
