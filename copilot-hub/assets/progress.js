/* Progreso formativo del usuario: en Azure se guarda en /api/progress;
   sin API (local / vista previa) se guarda en este navegador. */
(function () {
  const KEY = 'copilothub.progress';
  const P = { mode: 'local', done: {}, feedback: {}, evidence: {}, profile: { dept: '', role: '', transcript: '' }, ready: null, listeners: [] };

  const readLocal = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const writeLocal = () => { try { localStorage.setItem(KEY, JSON.stringify({ done: P.done, profile: P.profile, feedback: P.feedback, evidence: P.evidence })); } catch (e) {} };
  const emit = () => P.listeners.forEach(f => { try { f(); } catch (e) {} });

  P.ready = (async () => {
    try {
      if (!/^https?:$/.test(location.protocol)) throw 0;
      const r = await fetch('/api/progress', { cache: 'no-store', credentials: 'same-origin' });
      if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw 0;
      const d = await r.json();
      P.mode = 'api'; P.done = d.done || {}; P.profile = d.profile || P.profile; P.feedback = d.feedback || {}; P.evidence = d.evidence || {};
    } catch (e) {
      const l = readLocal(); P.mode = 'local'; P.done = l.done || {}; P.profile = l.profile || P.profile; P.feedback = l.feedback || {}; P.evidence = l.evidence || {};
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
    P.profile = Object.assign({ dept: '', role: '', bc: '', transcript: '' }, P.profile, patch);
    emit();
    return post(Object.assign({ action: 'profile' }, P.profile));
  };
  P.saveFeedback = async (route, rating, minutes, comment) => {
    P.feedback[route] = { rating, minutes, comment, ts: Date.now() };
    emit();
    return post({ action: 'feedback', route, rating, minutes, comment });
  };
  /* Evidencia de un recurso de Microsoft Learn: PDF o imagen ≤ 3 MB. Al subirla, el paso queda completado
     y pendiente de validación por Formación. En la vista previa solo se guarda el nombre del archivo. */
  P.MAX_EVIDENCE = 3 * 1024 * 1024;
  P.uploadEvidence = async (route, step, file) => {
    const okType = /^(application\/pdf|image\/(png|jpeg|webp))$/.test(file.type);
    if (!okType) throw new Error('Sube un PDF o una imagen (PNG, JPG o WEBP)');
    if (file.size > P.MAX_EVIDENCE) throw new Error('El archivo supera los 3 MB');
    const k = route + ':' + step;
    if (P.mode === 'api') {
      const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1]); fr.onerror = rej; fr.readAsDataURL(file); });
      const r = await fetch('/api/evidence', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ route, step, filename: file.name, contentType: file.type, data }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'No se pudo subir');
      P.done[k] = j.ts; P.evidence[k] = { status: 'pending', filename: file.name, size: file.size, ts: j.ts, note: '' };
    } else {
      P.done[k] = Date.now(); P.evidence[k] = { status: 'pending', filename: file.name, size: file.size, ts: Date.now(), note: '', local: true };
      writeLocal();
    }
    emit();
    return true;
  };
  P.evidenceUrl = (route, step) => `/api/evidence?route=${encodeURIComponent(route)}&step=${encodeURIComponent(step)}`;
  P.onChange = f => P.listeners.push(f);

  window.HUB_PROGRESS = P;
})();
