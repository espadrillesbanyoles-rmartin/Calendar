/* Sección "Aprende": niveles, mini-rutas y perfil del usuario (#/aprende, #/ruta/<id>) */
(function () {
  const { D, esc, promptHTML, ALL_PROMPTS, toast } = window.HUB;
  const LRN = window.COPILOT_LEARNING;
  const PR = window.HUB_PROGRESS;
  const ICON = { learn: '🎓', doc: '📘', hub: '📄', practice: '🧪', quiz: '❓', action: '✅' };
  const TYPE = { learn: 'Microsoft Learn', doc: 'Documentación de Microsoft Learn', hub: 'Artículo del blog', practice: 'Práctica', quiz: 'Comprobación', action: 'Tarea' };
  const AREAS = ['rrhh', 'legal', 'finanzas', 'comercial', 'operaciones', 'marketing', 'digital'];
  let view, current = null, quizMsg = {}, fbTmp = {}, fbEdit = {};

  const lvl = n => LRN.LEVELS[n];
  const badge = n => `<span class="lvl" style="--c:${lvl(n).color}">${lvl(n).icon} Nivel ${n} · ${esc(lvl(n).name)}</span>`;
  const BC_C = '#0E7C86';
  const bcBadge = n => `<span class="lvl" style="--c:${BC_C}">🧾 Business Central · ${esc(LRN.BC_STAGES[n] || '')}</span>`;
  const routeBadge = r => r.track === 'bc' ? bcBadge(r.level) : badge(r.level);
  const bar = (pct, color) => `<div class="pbar"><div style="width:${Math.round(pct * 100)}%;background:${color || '#2E8B57'}"></div></div>`;
  const dur = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}` : m + ' min';

  function nextLevelInfo() {
    const n = LRN.levelOf(PR.done, PR.profile);
    if (n >= 4) return { n, next: null, pct: 1 };
    const routes = LRN.routesFor(PR.profile).filter(r => r.level === n + 1);
    const steps = routes.reduce((t, r) => t + r.steps.length, 0);
    const ok = routes.reduce((t, r) => t + r.steps.filter(s => PR.done[r.id + ':' + s.id]).length, 0);
    return { n, next: n + 1, pct: ok / steps, left: routes.filter(r => !LRN.routeDone(r, PR.done)) };
  }

  function renderLearn() {
    current = { kind: 'home' };
    const info = nextLevelInfo();
    const deptOpts = ['<option value="">— Elige tu área —</option>']
      .concat(AREAS.map(a => `<option value="${a}" ${PR.profile.dept === a ? 'selected' : ''}>${D.DEPTS[a].icon} ${esc(D.DEPTS[a].name)}</option>`))
      .concat(`<option value="otro" ${PR.profile.dept === 'otro' ? 'selected' : ''}>Otra área</option>`).join('');
    view.innerHTML = `
      <section class="learn-hero">
        <div>
          <h1>Aprende Copilot paso a paso</h1>
          <p>Mini-rutas de 40-60 minutos que combinan recursos oficiales de <b>Microsoft Learn</b>, artículos del blog y prácticas con tus propias tareas. Completa todas las rutas de un nivel para subir al siguiente.</p>
          <p class="small muted">${PR.mode === 'api' ? '🔒 Tu progreso se guarda con tu usuario corporativo y lo ve el equipo de Formación de RRHH.' : '💾 Vista previa: tu progreso se guarda solo en este navegador.'}</p>
        </div>
        <div class="me">
          <div class="small muted">Tu nivel actual</div>
          <div style="margin:6px 0 12px">${badge(info.n)}</div>
          ${info.next ? `<div class="small">Progreso hacia <b>${esc(lvl(info.next).name)}</b>: ${Math.round(info.pct * 100)}%</div>${bar(info.pct, lvl(info.next).color)}
            <div class="small muted" style="margin-top:6px">Te falta: ${info.left.map(r => `<a href="#/ruta/${r.id}">${esc(r.title)}</a>`).join(', ')}</div>`
          : '<div class="small">🏆 Has completado todo el itinerario. ¡Eres referente de Copilot!</div>'}
          <div class="small" style="margin-top:12px">Itinerario completo: ${Math.round(LRN.totalPct(PR.done, PR.profile) * 100)}%</div>${bar(LRN.totalPct(PR.done, PR.profile), '#1C2230')}
        </div>
      </section>

      ${[1, 2, 3, 4].map(n => {
        const routes = LRN.routesFor(PR.profile).filter(r => r.level === n);
        const unlocked = n <= info.n + 1;
        return `<div class="level-row">
          <div class="level-head" style="--c:${lvl(n).color}">
            <span class="lvl" style="--c:${lvl(n).color}">${lvl(n).icon} Nivel ${n} · ${esc(lvl(n).name)}</span>
            <span class="muted small">${esc(lvl(n).desc)}</span>
            ${!unlocked ? '<span class="small muted">· 🔒 recomendado completar el nivel anterior</span>' : ''}
          </div>
          <div class="grid">${routes.map(r => {
            const pct = LRN.routePct(r, PR.done), done = pct === 1;
            return `<a class="card route ${unlocked ? '' : 'locked'}" style="--c:${lvl(n).color}" href="#/ruta/${r.id}">
              <div class="meta"><span>⏱ ${dur(r.minutes)}</span>·<span>${r.steps.length} pasos</span>·<span>${r.steps.filter(s => s.type === 'learn').length} de Microsoft Learn</span>${done ? '<span class="st ok">Completada</span>' : pct > 0 ? '<span class="st prog">En curso</span>' : ''}</div>
              <h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p>${bar(pct, lvl(n).color)}
            </a>`;
          }).join('')}</div></div>`;
      }).join('')}

      ${bcSection()}

      <div class="cols2">
        <section class="box" id="perfil">
          <h4>Mi perfil formativo</h4>
          <label class="fl">Área<select id="pDept">${deptOpts}</select></label>
          <label class="fl">Rol<select id="pRole"><option value="">— Elige tu rol —</option><option value="staff" ${PR.profile.role === 'staff' ? 'selected' : ''}>👤 Staff</option><option value="director" ${PR.profile.role === 'director' ? 'selected' : ''}>⭐ Director/a de área</option></select></label>
          <label class="fl">¿Usas Business Central?<select id="pBc"><option value="">Según mi área${['finanzas', 'operaciones', 'comercial'].includes(PR.profile.dept) ? ' (sí)' : ' (no)'}</option><option value="si" ${PR.profile.bc === 'si' ? 'selected' : ''}>Sí, lo uso</option><option value="no" ${PR.profile.bc === 'no' ? 'selected' : ''}>No lo uso</option></select></label>
          <label class="fl">Enlace a tu expediente de Microsoft Learn <span class="muted">(opcional)</span>
            <input id="pTr" type="url" placeholder="https://learn.microsoft.com/es-es/users/…/transcript/…" value="${esc(PR.profile.transcript || '')}"></label>
          <p class="small muted">En Microsoft Learn: tu foto › Perfil › Expediente › Compartir vínculo. Así Formación puede ver los módulos y logros que completes en Learn.</p>
          <button class="btn sm" id="pSave">Guardar perfil</button>
        </section>
        <section class="box">
          <h4>Más recursos oficiales</h4>
          ${LRN.MORE.map(m => `<a href="${m.url}" target="_blank" rel="noopener">🎓 ${esc(m.title)} ↗<br><span class="small muted">${esc(m.note)}</span></a>`).join('')}
        </section>
      </div>`;
  }

  function stepBody(r, s) {
    const k = r.id + ':' + s.id, done = !!PR.done[k];
    const toggle = label => `<button class="btn sm ${done ? 'ghost' : ''}" data-step="${r.id}:${s.id}" data-val="${done ? 0 : 1}">${done ? '↺ Desmarcar' : label}</button>`;
    if (s.type === 'learn') return learnEvidence(r, s);
    if (s.type === 'doc') return `<div class="row-actions"><a class="btn sm ghost" href="${s.url}" target="_blank" rel="noopener">Leer en Microsoft Learn ↗</a>${toggle('Leído')}</div>`;
    if (s.type === 'hub') {
      const links = s.post ? `<a class="btn sm ghost" href="#/post/${s.post}">Leer el artículo</a>`
        : (() => {
            const dept = AREAS.includes(PR.profile.dept) ? PR.profile.dept : null;
            const posts = D.POSTS.filter(p => dept ? p.dept === dept : AREAS.includes(p.dept));
            return (dept ? '' : '<p class="small muted">Indica tu área en "Mi perfil" para ver solo tus artículos.</p>') +
              posts.map(p => `<a class="btn sm ghost" style="margin:2px" href="#/post/${p.id}">${D.DEPTS[p.dept].icon} ${esc(p.title)}</a>`).join('');
          })();
      return `<div class="row-actions">${links}${toggle('Leído')}</div>`;
    }
    if (s.type === 'practice') {
      const p = s.prompt && ALL_PROMPTS.find(x => x.id === s.prompt);
      return `<p>${esc(s.task)}</p>${p ? promptHTML(p, false) : ''}<div class="row-actions">${toggle('Lo he hecho')}</div>`;
    }
    if (s.type === 'action') return `<p>${esc(s.task)}</p>${s.profile ? `<p class="small">${PR.profile.transcript ? '✓ Enlace guardado en tu perfil.' : '<a href="#/aprende" data-goprofile>Ir a "Mi perfil" →</a>'}</p>` : ''}<div class="row-actions">${toggle('Hecho')}</div>`;
    if (s.type === 'quiz') {
      const msg = quizMsg[k];
      return `<p><b>${esc(s.question)}</b></p><div class="quiz">${s.options.map((o, i) =>
        `<button class="opt ${done && i === s.answer ? 'right' : ''} ${msg && msg.i === i && !msg.ok ? 'wrong' : ''}" data-quiz="${r.id}:${s.id}:${i}" ${done ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
        ${msg && !msg.ok ? `<p class="callout warn small">No es correcto. Pista: ${esc(s.hint)}</p>` : ''}
        ${done ? `<p class="callout tip small">✓ Correcto. ${esc(s.hint)}</p>` : ''}`;
    }
    return '';
  }

  const EV = { pending: ['Pendiente de validar', 'prog'], approved: ['Validada por Formación', 'ok'], rejected: ['Rechazada', 'bad'] };
  function learnEvidence(r, s) {
    const k = r.id + ':' + s.id, ev = PR.evidence[k], done = !!PR.done[k];
    const open = `<a class="btn sm ghost" href="${s.url}" target="_blank" rel="noopener">Abrir en Microsoft Learn ↗</a>`;
    const picker = label => `<label class="btn sm upl">${label}<input type="file" accept="application/pdf,image/png,image/jpeg,image/webp" data-evidence="${k}" hidden></label>`;
    const help = `<p class="small muted">Para marcarlo como completado, <b>sube tu evidencia</b>: el certificado (si el recurso lo emite) o una captura/PDF de la insignia o el trofeo en tu perfil de Microsoft Learn (<i>Perfil › Logros</i>), donde se vea tu nombre. PDF o imagen, máximo 3 MB.</p>`;
    if (ev && ev.status === 'rejected') return `<div class="callout warn small">Tu evidencia "${esc(ev.filename)}" fue rechazada: <b>${esc(ev.note || 'sin motivo')}</b>. Sube una nueva.</div>${help}<div class="row-actions">${open}${picker('⬆ Subir nueva evidencia')}</div>`;
    if (done && ev) {
      const [lab, cls] = EV[ev.status] || EV.pending;
      const view = PR.mode === 'api' ? `<a href="${PR.evidenceUrl(r.id, s.id)}" target="_blank" rel="noopener">Ver</a>` : '';
      return `<div class="evid"><span>📎 ${esc(ev.filename)}</span><span class="st ${cls}">${lab}</span>${view}${ev.status !== 'approved' ? picker('Sustituir') : ''}</div>${ev.local ? '<p class="small muted">Vista previa: el archivo no se envía; en Azure se guardará de forma privada para Formación.</p>' : ''}`;
    }
    return `${help}<div class="row-actions">${open}${picker('⬆ Subir evidencia y completar')}</div>`;
  }

  /* Itinerario de Business Central: onboarding en el ERP + Copilot en BC (no cuenta para el nivel de Copilot) */
  function bcSection() {
    const routes = LRN.routesFor(PR.profile, 'bc');
    if (!routes.length) return `<div class="callout tip small" id="bc">🧾 <b>¿Usas Business Central?</b> Indícalo en "Mi perfil" y verás el itinerario de onboarding en el ERP y Copilot en Business Central. <a href="#/aprende" data-goprofile>Ir a Mi perfil →</a></div>`;
    const p = LRN.totalPct(PR.done, PR.profile, 'bc');
    return `<section class="bc-track" id="bc">
      <div class="level-head" style="--c:${BC_C}">
        <span class="lvl" style="--c:${BC_C}">🧾 Business Central · Onboarding y Copilot</span>
        <span class="muted small">Itinerario propio para quienes trabajan con el ERP: no afecta a tu nivel de Copilot.</span>
        <span class="small" style="margin-left:auto"><b>${Math.round(p * 100)}%</b> completado</span>
      </div>
      <div class="grid">${routes.map(r => {
        const pct = LRN.routePct(r, PR.done), done = pct === 1;
        return `<a class="card route" style="--c:${BC_C}" href="#/ruta/${r.id}">
          <div class="meta"><span class="pill">${r.level}. ${esc(LRN.BC_STAGES[r.level])}</span><span>⏱ ${dur(r.minutes)}</span>·<span>${r.steps.length} pasos</span>${done ? '<span class="st ok">Completada</span>' : pct > 0 ? '<span class="st prog">En curso</span>' : ''}</div>
          <h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p>${bar(pct, BC_C)}
        </a>`;
      }).join('')}</div>
      <p class="small"><a href="#/dept/bc">🧾 Artículos y prompts de Business Central →</a></p>
    </section>`;
  }

  function renderRoute(id) {
    const r = LRN.ROUTES.find(x => x.id === id);
    if (!r) { view.innerHTML = '<div class="empty">Ruta no encontrada. <a href="#/aprende">Volver</a></div>'; return; }
    current = { kind: 'route', id };
    const c = r.track === 'bc' ? BC_C : lvl(r.level).color, pct = LRN.routePct(r, PR.done);
    const mine = LRN.routesFor(PR.profile, r.track), idx = mine.indexOf(r), next = idx >= 0 ? mine[idx + 1] : null;
    view.innerHTML = `
      <a class="back" href="#/aprende">← Aprende</a>
      <article class="article" style="--c:${c}">
        <div class="meta">${routeBadge(r)}<span>⏱ ${dur(r.minutes)} · ${r.steps.length} pasos</span></div>
        <h1>${esc(r.title)}</h1>
        <p class="lead">${esc(r.summary)}</p>
        <div class="small">${Math.round(pct * 100)}% completado</div>${bar(pct, c)}
        <div class="callout tip">💡 <b>Tip rápido:</b> ${esc(r.tip)}</div>
        ${pct === 1 ? `<div class="callout tip" style="background:#FFF8E1;border-color:#D9A441">🎉 <b>¡Ruta completada!</b> ${next ? `Siguiente: <a href="#/ruta/${next.id}">${esc(next.title)}</a>` : (r.track === 'bc' ? 'Has terminado el itinerario de Business Central.' : 'Has terminado todo el itinerario.')}</div>${feedbackBox(r)}` : ''}
        <ol class="route-steps">${r.steps.map((s, i) => {
          const done = !!PR.done[r.id + ':' + s.id];
          return `<li class="${done ? 'done' : ''}">
            <div class="step-head"><span class="chk">${done ? '✓' : i + 1}</span>
              <div><div class="small muted">${ICON[s.type]} ${TYPE[s.type]}${s.minutes ? ' · ' + dur(s.minutes) : ''}</div><b>${esc(s.title)}</b></div></div>
            <div class="step-body">${stepBody(r, s)}</div></li>`;
        }).join('')}</ol>
        ${next ? `<a class="btn" href="#/ruta/${next.id}">Siguiente ruta: ${esc(next.title)} →</a>` : ''}
      </article>`;
  }

  function feedbackBox(r) {
    const fb = PR.feedback[r.id];
    if (fb && !fbEdit[r.id]) return `<div class="box small">✓ Gracias por tu valoración: ${'★'.repeat(fb.rating)}${'☆'.repeat(5 - fb.rating)} · ahorro estimado ${fb.minutes} min/semana. <a href="#" data-fb-edit="${r.id}">Cambiar</a></div>`;
    const cur = fb || { rating: 0, minutes: 30, comment: '' };
    return `<div class="box fb" data-fb="${r.id}">
      <h4>Tu opinión ayuda a mejorar la formación</h4>
      <div class="small">¿Te ha sido útil esta ruta?</div>
      <div class="stars">${[1, 2, 3, 4, 5].map(n => `<button class="star ${n <= (fbTmp[r.id] || cur.rating) ? 'on' : ''}" data-star="${r.id}:${n}" aria-label="${n} de 5">★</button>`).join('')}</div>
      <label class="fl">¿Cuánto tiempo crees que te ahorrará a la semana?
        <select id="fbMin">${[0, 15, 30, 60, 120, 240].map(m => `<option value="${m}" ${m === cur.minutes ? 'selected' : ''}>${m === 0 ? 'Nada' : m < 60 ? m + ' min' : m / 60 + ' h'}</option>`).join('')}</select></label>
      <label class="fl">Comentario (opcional)<textarea id="fbCom" rows="2" maxlength="300" placeholder="¿Qué mejorarías?">${esc(cur.comment || '')}</textarea></label>
      <button class="btn sm" data-fb-send="${r.id}">Enviar valoración</button>
    </div>`;
  }

  function rerender() { if (!current) return; current.kind === 'route' ? renderRoute(current.id) : renderLearn(); }

  document.addEventListener('click', async e => {
    const st = e.target.closest('[data-step]');
    if (st) {
      const [route, step] = st.dataset.step.split(':');
      const before = LRN.levelOf(PR.done, PR.profile);
      await PR.setStep(route, step, st.dataset.val === '1');
      const after = LRN.levelOf(PR.done, PR.profile);
      if (after > before) toast(`🎉 ¡Has subido a Nivel ${after} · ${lvl(after).name}!`);
      return;
    }
    const q = e.target.closest('[data-quiz]');
    if (q) {
      const [route, step, i] = q.dataset.quiz.split(':');
      const r = LRN.ROUTES.find(x => x.id === route), s = r.steps.find(x => x.id === step);
      const ok = +i === s.answer;
      quizMsg[route + ':' + step] = { i: +i, ok };
      if (ok) { const before = LRN.levelOf(PR.done, PR.profile); await PR.setStep(route, step, true); const after = LRN.levelOf(PR.done, PR.profile); toast(after > before ? `🎉 ¡Has subido a Nivel ${after} · ${lvl(after).name}!` : '✓ Correcto'); }
      else rerender();
      return;
    }
    const star = e.target.closest('[data-star]');
    if (star) { const [rid, n] = star.dataset.star.split(':'); fbTmp[rid] = +n; document.querySelectorAll(`[data-star^="${rid}:"]`).forEach(b => b.classList.toggle('on', +b.dataset.star.split(':')[1] <= +n)); return; }
    const fe = e.target.closest('[data-fb-edit]');
    if (fe) { e.preventDefault(); fbEdit[fe.dataset.fbEdit] = true; return rerender(); }
    const fs = e.target.closest('[data-fb-send]');
    if (fs) {
      const rid = fs.dataset.fbSend, rating = fbTmp[rid] || (PR.feedback[rid] || {}).rating;
      if (!rating) return toast('Elige de 1 a 5 estrellas');
      fbEdit[rid] = false;
      if (await PR.saveFeedback(rid, rating, +document.getElementById('fbMin').value, document.getElementById('fbCom').value.trim().slice(0, 300))) toast('¡Gracias por tu valoración!');
      return;
    }
    if (e.target.closest('#pSave')) {
      const tr = document.getElementById('pTr').value.trim();
      if (tr && !/^https:\/\/learn\.microsoft\.com\//.test(tr)) return toast('El enlace debe empezar por https://learn.microsoft.com/');
      if (await PR.saveProfile({ dept: document.getElementById('pDept').value, role: document.getElementById('pRole').value, bc: document.getElementById('pBc').value, transcript: tr })) toast('Perfil guardado');
      return;
    }
    if (e.target.closest('[data-scroll]')) { const id = e.target.closest('[data-scroll]').dataset.scroll; setTimeout(() => { const x = document.getElementById(id); x && x.scrollIntoView({ behavior: 'smooth' }); }, 80); }
    if (e.target.closest('[data-goprofile]')) setTimeout(() => { const p = document.getElementById('perfil'); p && p.scrollIntoView({ behavior: 'smooth' }); }, 50);
  });

  document.addEventListener('change', async e => {
    const inp = e.target.closest('[data-evidence]');
    if (!inp || !inp.files || !inp.files[0]) return;
    const [route, step] = inp.dataset.evidence.split(':');
    const before = LRN.levelOf(PR.done, PR.profile);
    toast('Subiendo evidencia…');
    try {
      await PR.uploadEvidence(route, step, inp.files[0]);
      const after = LRN.levelOf(PR.done, PR.profile);
      toast(after > before ? `🎉 ¡Has subido a Nivel ${after} · ${lvl(after).name}!` : '✓ Evidencia subida. Formación la validará.');
    } catch (err) { toast('⚠️ ' + err.message); inp.value = ''; }
  });

  PR.onChange(rerender);
  window.LEARN_UI = {
    renderLearn: v => { view = v; renderLearn(); },
    renderRoute: (v, id) => { view = v; renderRoute(id); window.scrollTo(0, 0); },
    clear: () => { current = null; }
  };
})();
