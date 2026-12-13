/* Onboarding IT · app independiente: plan por área y rol, progreso y ayuda */
(function () {
  const ONB = window.COPILOT_ONBOARDING, C = ONB.CONFIG;
  const view = document.getElementById('view');
  const DEPTS = {
    rrhh: { name: 'RRHH', icon: '👥' }, legal: { name: 'Legal', icon: '⚖️' }, finanzas: { name: 'Finanzas', icon: '📊' },
    comercial: { name: 'Comercial', icon: '🤝' }, operaciones: { name: 'Operaciones', icon: '🏭' }, marketing: { name: 'Marketing', icon: '📣' },
    digital: { name: 'Digital', icon: '💻' }, otro: { name: 'Otra área', icon: '🏢' }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bar = (p, c) => `<div class="pbar"><div style="width:${Math.round(p * 100)}%;background:${c || '#2E8B57'}"></div></div>`;
  function toast(msg) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
  }

  /* Progreso: en esta versión se guarda en el navegador. En Azure se puede conectar a la API /api/progress del Campus. */
  const KEY = 'onboardingit.v1';
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  st.done = st.done || {}; st.profile = st.profile || { dept: '', role: '', bc: '' };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  const sel = (id, val, opts, ph) => `<select id="${id}"><option value="">${ph}</option>${opts.map(([v, l]) => `<option value="${v}" ${val === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
  const deptOpts = Object.entries(DEPTS).map(([k, d]) => [k, `${d.icon} ${d.name}`]);
  const roleOpts = Object.entries(ONB.ROLES).map(([k, r]) => [k, `${r.icon} ${r.name}`]);
  const campusUrl = h => C.campus ? C.campus.replace(/\/$/, '') + '/' + h : '';
  const open = {};
  let preview = { dept: 'finanzas', role: 'staff', bc: '' };

  function support() {
    const p = [];
    if (C.itPortal) p.push(`<a class="btn sm ghost" href="${esc(C.itPortal)}" target="_blank" rel="noopener">Portal de soporte IT ↗</a>`);
    if (C.itEmail) p.push(`<span class="small">✉️ ${esc(C.itEmail)}</span>`);
    if (C.itPhone) p.push(`<span class="small">📞 ${esc(C.itPhone)}</span>`);
    return p.length ? `<div class="row-actions">${p.join('')}</div>` : '<p class="small muted">IT completará aquí el portal de soporte, el correo y el teléfono.</p>';
  }
  function extra(t, profile) {
    let h = '';
    if (t.link) h += `<div class="row-actions"><a class="btn sm ghost" href="${esc(t.link.url)}" target="_blank" rel="noopener">${esc(t.link.label)} ↗</a></div>`;
    if (t.config === 'support') h += support();
    if (t.config === 'site') {
      const u = C.sites[profile.dept];
      h += u ? `<div class="row-actions"><a class="btn sm ghost" href="${esc(u)}" target="_blank" rel="noopener">Abrir el sitio de ${esc(DEPTS[profile.dept].name)} ↗</a></div>` : '<p class="small muted">Pide a tu responsable o a IT el enlace al sitio de tu área.</p>';
    }
    if (t.campus) h += campusUrl(t.campus) ? `<div class="row-actions"><a class="btn sm ghost" href="${esc(campusUrl(t.campus))}" target="_blank" rel="noopener">Ir al Campus Tecnológico ↗</a></div>` : '<p class="small muted">Se hace en el Campus Tecnológico de formación.</p>';
    return h;
  }
  const tag = t => t.audience && (t.audience.roles || t.audience.depts || t.audience.bc) ? `<span class="pill">${[
    t.audience.roles ? t.audience.roles.map(r => ONB.ROLES[r].icon + ' ' + ONB.ROLES[r].name).join(', ') : '',
    t.audience.depts ? t.audience.depts.map(d => DEPTS[d].name).join(', ') : '',
    t.audience.bc ? '🧾 Business Central' : ''].filter(Boolean).join(' · ')}</span>` : '';

  function phases(profile, readOnly) {
    const plan = ONB.planFor(profile);
    return ONB.PHASES.map(ph => {
      const items = plan.filter(t => t.phase === ph.id); if (!items.length) return '';
      const ok = items.filter(t => ONB.isDone(t, st.done)).length;
      return `<section class="phase">
        <div class="level-head"><span class="lvl" style="--c:#1C2230">${esc(ph.name)}</span><span class="muted small">${esc(ph.desc)}</span>
          <span class="small" style="margin-left:auto">${readOnly ? items.length + ' tareas' : ok + '/' + items.length}</span></div>
        <ol class="route-steps">${items.map(t => {
          const done = !readOnly && ONB.isDone(t, st.done);
          const isOpen = readOnly ? !!open[t.id] : (open[t.id] != null ? open[t.id] : !done);
          const title = t.erp ? t.title + ' (' + C.erpName + ')' : t.title;
          return `<li class="${done ? 'done' : ''}">
            <div class="step-head" data-toggle="${t.id}" style="cursor:pointer"><span class="chk">${done ? '✓' : '·'}</span>
              <div style="flex:1"><div class="small muted">⏱ ${t.minutes} min ${tag(t)}</div><b>${esc(title)}</b></div><span class="muted">${isOpen ? '▾' : '▸'}</span></div>
            ${isOpen ? `<div class="step-body"><p class="small muted">${esc(t.why)}</p>
              <ol class="mini">${t.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${extra(t, profile)}
              ${readOnly ? '' : `<div class="row-actions"><button class="btn sm ${done ? 'ghost' : ''}" data-done="${t.id}" data-val="${done ? 0 : 1}">${done ? '↺ Desmarcar' : '✓ Hecho'}</button></div>`}
            </div>` : ''}</li>`;
        }).join('')}</ol></section>`;
    }).join('');
  }

  function renderPlan() {
    const p = st.profile, complete = !!(p.dept && p.role);
    const plan = ONB.planFor(p), ok = plan.filter(t => ONB.isDone(t, st.done)).length, pc = plan.length ? ok / plan.length : 0;
    const next = plan.find(t => !ONB.isDone(t, st.done));
    const shapes = ['c-navy q-tl', 'c-sun circle', 'c-mint half-b', 'c-coral circle', 'c-sky sq', 'c-navy ring', 'c-lilac half-r', 'c-mint q-br', 'c-sun sq'];
    view.innerHTML = `
      <section class="hero campus-hero">
        <div class="hero-text">
          <span class="kicker">Incorporación · Onboarding IT</span>
          <h1>Empieza a trabajar con las herramientas de la empresa, <span>sin perderte</span>.</h1>
          <p>Tu plan de incorporación tecnológica adaptado a tu área y a tu rol: cuentas y seguridad el primer día, herramientas de tu puesto la primera semana y buenos hábitos el primer mes.</p>
          <div class="prof-row">
            <label class="fl">Mi área${sel('oDept', p.dept, deptOpts, '— Elige tu área —')}</label>
            <label class="fl">Mi rol${sel('oRole', p.role, roleOpts, '— Elige tu rol —')}</label>
            <label class="fl">Business Central${sel('oBc', p.bc || '', [['si', 'Sí, lo uso'], ['no', 'No lo uso']], 'Según mi área')}</label>
          </div>
          ${complete ? '' : '<div class="callout warn small">Elige tu área y tu rol para ver tu plan personalizado. Mientras tanto ves las tareas comunes.</div>'}
          ${next ? `<div class="hero-cta"><a class="btn" href="#/" data-goto="${next.id}">Siguiente: ${esc(next.title)} →</a><span class="small muted">⏱ ${next.minutes} min</span></div>` : '<div class="callout tip">🎉 <b>¡Onboarding completado!</b> Sigue formándote en el Campus Tecnológico.</div>'}
          <div class="stats">
            <div class="stat"><b>${Math.round(pc * 100)}%</b><span>completado</span></div>
            <div class="stat"><b>${ok}<small>/${plan.length}</small></b><span>tareas</span></div>
            <div class="stat"><b>${Math.round(plan.filter(t => !ONB.isDone(t, st.done)).reduce((m, t) => m + t.minutes, 0) / 6) / 10}<small> h</small></b><span>pendientes</span></div>
          </div>
          ${bar(pc)}
        </div>
        <div class="blocks" aria-hidden="true">${shapes.map(c => `<i class="${c}"></i>`).join('')}</div>
      </section>
      ${phases(p, false)}`;
  }

  function renderProfiles() {
    view.innerHTML = `
      <section class="learn-hero"><div>
        <h1>Planes por perfil</h1>
        <p>Consulta el plan de cualquier área y rol: útil para responsables que preparan la llegada de una persona nueva y para IT y RRHH.</p>
        <div class="prof-row">
          <label class="fl">Área${sel('pvDept', preview.dept, deptOpts, '— Área —')}</label>
          <label class="fl">Rol${sel('pvRole', preview.role, roleOpts, '— Rol —')}</label>
          <label class="fl">Business Central${sel('pvBc', preview.bc, [['si', 'Sí'], ['no', 'No']], 'Según el área')}</label>
        </div></div>
        <div class="me"><div class="small muted">Plan de</div><div style="font-weight:700;font-size:18px;margin:4px 0 6px">${esc(preview.role ? ONB.ROLES[preview.role].name : 'Sin rol')} · ${esc(preview.dept ? DEPTS[preview.dept].name : 'Sin área')}</div>
          <div class="small">${ONB.planFor(preview).length} tareas · ${Math.round(ONB.planFor(preview).reduce((m, t) => m + t.minutes, 0) / 6) / 10} h en total</div></div>
      </section>
      ${phases(preview, true)}`;
  }

  function renderHelp() {
    view.innerHTML = `
      <section class="learn-hero"><div>
        <h1>Ayuda IT</h1>
        <p>Dónde pedir ayuda, qué contar al abrir una incidencia y qué hacer si algo no va bien con la seguridad.</p>
        ${support()}</div>
        <div class="me"><div class="small muted">Urgente</div><p class="small">Si crees que te han robado la contraseña o has abierto un enlace sospechoso, <b>avisa a IT de inmediato</b> por teléfono.</p></div>
      </section>
      <div class="cols2">
        <section class="box"><h4>Cómo abrir una incidencia</h4><ol class="mini small">
          <li>Qué ha pasado y qué esperabas que pasara.</li><li>Desde cuándo ocurre y si se repite.</li><li>A quién afecta (solo a ti, a tu equipo…).</li><li>Una captura de pantalla con el error.</li></ol></section>
        <section class="box"><h4>Enlaces útiles</h4>
          <a href="https://aka.ms/mfasetup" target="_blank" rel="noopener">🔐 Verificación en dos pasos ↗</a>
          <a href="https://aka.ms/ssprsetup" target="_blank" rel="noopener">🔑 Recuperación de contraseña ↗</a>
          ${C.intranet ? `<a href="${esc(C.intranet)}" target="_blank" rel="noopener">🏠 Intranet ↗</a>` : ''}
          ${C.campus ? `<a href="${esc(C.campus)}" target="_blank" rel="noopener">🎓 Campus Tecnológico ↗</a>` : ''}
        </section>
      </div>`;
  }

  function route() {
    const a = location.hash.replace(/^#\/?/, '').split('/')[0];
    document.querySelectorAll('.nav a[data-r]').forEach(n => n.classList.toggle('on', n.dataset.r === (a || 'plan')));
    if (a === 'perfiles') return renderProfiles();
    if (a === 'ayuda') return renderHelp();
    renderPlan();
  }

  document.addEventListener('change', e => {
    const id = e.target.id;
    if (id === 'oDept' || id === 'oRole' || id === 'oBc') {
      st.profile = { dept: document.getElementById('oDept').value, role: document.getElementById('oRole').value, bc: document.getElementById('oBc').value };
      save(); toast('Perfil actualizado: tu plan se ha adaptado'); route();
    }
    if (id === 'pvDept' || id === 'pvRole' || id === 'pvBc') {
      preview = { dept: document.getElementById('pvDept').value, role: document.getElementById('pvRole').value, bc: document.getElementById('pvBc').value }; route();
    }
  });
  document.addEventListener('click', e => {
    const tg = e.target.closest('[data-toggle]');
    if (tg) { const id = tg.dataset.toggle, t = ONB.TASKS.find(x => x.id === id); const ro = location.hash.includes('perfiles');
      const cur = open[id] != null ? open[id] : (!ro && !ONB.isDone(t, st.done)); open[id] = !cur; return route(); }
    const d = e.target.closest('[data-done]');
    if (d) { const k = 'onb:' + d.dataset.done; if (d.dataset.val === '1') st.done[k] = Date.now(); else delete st.done[k];
      open[d.dataset.done] = false; save(); toast(d.dataset.val === '1' ? '✓ Tarea completada' : 'Tarea desmarcada'); return route(); }
    const g = e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); open[g.dataset.goto] = true; route(); const el = document.querySelector(`[data-toggle="${g.dataset.goto}"]`); el && el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });
  const cl = document.getElementById('campusLink'); if (C.campus) { cl.href = C.campus; cl.hidden = false; }
  window.addEventListener('hashchange', route);
  route();
})();
