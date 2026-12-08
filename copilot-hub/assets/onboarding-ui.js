/* Onboarding IT (#/onboarding): plan por área y rol, con progreso */
(function () {
  const { D, esc, toast } = window.HUB;
  const ONB = window.COPILOT_ONBOARDING;
  const PR = window.HUB_PROGRESS;
  const AREAS = ['rrhh', 'legal', 'finanzas', 'comercial', 'operaciones', 'marketing', 'digital'];
  let view, active = false, preview = null, open = {};

  const bar = (p, c) => `<div class="pbar"><div style="width:${Math.round(p * 100)}%;background:${c || '#2E8B57'}"></div></div>`;
  const C = ONB.CONFIG;

  function sel(id, val, opts, placeholder) {
    return `<select id="${id}"><option value="">${placeholder}</option>${opts.map(([v, l]) => `<option value="${v}" ${val === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
  }
  const deptOpts = AREAS.map(a => [a, `${D.DEPTS[a].icon} ${D.DEPTS[a].name}`]).concat([['otro', 'Otra área']]);
  const roleOpts = Object.entries(ONB.ROLES).map(([k, r]) => [k, `${r.icon} ${r.name}`]);

  function configBox(t, profile) {
    if (t.config === 'support') {
      const parts = [];
      if (C.itPortal) parts.push(`<a class="btn sm ghost" href="${esc(C.itPortal)}" target="_blank" rel="noopener">Portal de soporte IT ↗</a>`);
      if (C.itEmail) parts.push(`<span class="small">✉️ ${esc(C.itEmail)}</span>`);
      if (C.itPhone) parts.push(`<span class="small">📞 ${esc(C.itPhone)}</span>`);
      return parts.length ? `<div class="row-actions">${parts.join('')}</div>` : '<p class="small muted">IT completará aquí el enlace al portal de soporte.</p>';
    }
    if (t.config === 'site') {
      const url = C.sites[profile.dept];
      return url ? `<div class="row-actions"><a class="btn sm ghost" href="${esc(url)}" target="_blank" rel="noopener">Abrir el sitio de ${esc(D.DEPTS[profile.dept].name)} ↗</a></div>`
        : '<p class="small muted">Pide a tu responsable o a IT el enlace al sitio de tu área.</p>';
    }
    return '';
  }

  function render() {
    active = true;
    const own = PR.profile;
    const profile = preview || own;
    const complete = !!(own.dept && own.role);
    const readOnly = !!preview;
    const plan = ONB.planFor(profile);
    const isDone = t => !readOnly && ONB.isDone(t, PR.done, own);
    const total = plan.length, ok = plan.filter(isDone).length;
    const roleName = profile.role ? ONB.ROLES[profile.role].name : 'Sin rol';
    const deptName = D.DEPTS[profile.dept] ? D.DEPTS[profile.dept].name : (profile.dept === 'otro' ? 'Otra área' : 'Sin área');

    view.innerHTML = `
      <section class="learn-hero">
        <div>
          <h1>Onboarding IT</h1>
          <p>Todo lo que necesitas para empezar a trabajar con las herramientas de la empresa de forma segura, adaptado a tu <b>área</b> y a tu <b>rol</b>. Marca cada tarea al completarla.</p>
          ${!complete && !readOnly ? '<div class="callout warn">Elige tu área y tu rol para ver tu plan personalizado. Mientras tanto, ves las tareas comunes.</div>' : ''}
          <div class="prof-row">
            <label class="fl">Mi área${sel('oDept', own.dept, deptOpts, '— Elige tu área —')}</label>
            <label class="fl">Mi rol${sel('oRole', own.role, roleOpts, '— Elige tu rol —')}</label>
            <label class="fl">Business Central${sel('oBc', own.bc || '', [['si', 'Sí, lo uso'], ['no', 'No lo uso']], 'Según mi área')}</label>
          </div>
        </div>
        <div class="me">
          ${readOnly ? `<div class="callout tip small">👁️ Vista previa del plan de <b>${esc(roleName)} · ${esc(deptName)}</b>. <a href="#" data-onb-own>Volver a mi plan</a></div>`
            : `<div class="small muted">Tu plan</div><div style="font-weight:700;font-size:18px;margin:4px 0 10px">${esc(roleName)} · ${esc(deptName)}</div>
               <div class="small">${ok} de ${total} tareas completadas (${total ? Math.round(ok / total * 100) : 0}%)</div>${bar(total ? ok / total : 0)}`}
          <details style="margin-top:14px"><summary class="small" style="cursor:pointer;font-weight:600">Ver el plan de otro perfil</summary>
            <div class="prof-row" style="margin-top:6px">
              <label class="fl">Área${sel('pvDept', preview ? preview.dept : '', deptOpts, '— Área —')}</label>
              <label class="fl">Rol${sel('pvRole', preview ? preview.role : '', roleOpts, '— Rol —')}</label>
            </div>
            <button class="btn sm ghost" data-onb-preview>Ver plan</button>
          </details>
        </div>
      </section>

      ${ONB.PHASES.map(ph => {
        const items = plan.filter(t => t.phase === ph.id);
        if (!items.length) return '';
        const pOk = items.filter(isDone).length;
        return `<section class="phase">
          <div class="level-head"><span class="lvl" style="--c:#1C2230">${esc(ph.name)}</span><span class="muted small">${esc(ph.desc)}</span>
            <span class="small" style="margin-left:auto">${readOnly ? items.length + ' tareas' : `${pOk}/${items.length}`}</span></div>
          <ol class="route-steps">${items.map(t => {
            const done = isDone(t);
            const tag = t.audience ? `<span class="pill">${t.audience.roles ? t.audience.roles.map(r => ONB.ROLES[r].icon + ' ' + ONB.ROLES[r].name).join(', ') : ''}${t.audience.roles && t.audience.depts ? ' · ' : ''}${t.audience.depts ? t.audience.depts.map(d => D.DEPTS[d].name).join(', ') : ''}</span>` : '';
            const title = t.erp ? t.title + ' (' + C.erpName + ')' : t.title;
            const isOpen = open[t.id] != null ? open[t.id] : !done;
            return `<li class="${done ? 'done' : ''}">
              <div class="step-head" data-onb-toggle="${t.id}" style="cursor:pointer"><span class="chk">${done ? '✓' : '·'}</span>
                <div style="flex:1"><div class="small muted">⏱ ${t.minutes} min ${tag}</div><b>${esc(title)}</b></div><span class="muted">${isOpen ? '▾' : '▸'}</span></div>
              ${isOpen ? `<div class="step-body">
                <p class="small muted">${esc(t.why)}</p>
                <ol class="mini">${t.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
                ${t.link ? `<div class="row-actions"><a class="btn sm ghost" href="${esc(t.link.url)}" target="_blank" rel="noopener">${esc(t.link.label)} ↗</a></div>` : ''}
                ${configBox(t, profile)}
                ${t.route ? `<div class="row-actions"><a class="btn sm ghost" href="#/ruta/${t.route}">Ir a la ruta →</a><span class="small muted">Se marca sola al completar la ruta.</span></div>` : ''}
                ${t.level ? `<div class="row-actions"><a class="btn sm ghost" href="#/aprende">Ir a Aprende →</a><span class="small muted">Se marca sola al alcanzar el nivel ${t.level}.</span></div>` : ''}
                ${!readOnly && !t.route && !t.level ? `<div class="row-actions"><button class="btn sm ${done ? 'ghost' : ''}" data-onb-done="${t.id}" data-val="${done ? 0 : 1}">${done ? '↺ Desmarcar' : '✓ Hecho'}</button></div>` : ''}
              </div>` : ''}</li>`;
          }).join('')}</ol></section>`;
      }).join('')}
      ${!readOnly && total && ok === total ? '<div class="callout tip">🎉 <b>¡Onboarding completado!</b> Sigue con el itinerario en <a href="#/aprende">Aprende</a>.</div>' : ''}`;
  }

  document.addEventListener('change', async e => {
    if (!active) return;
    if (e.target.id === 'oDept' || e.target.id === 'oRole' || e.target.id === 'oBc') {
      await PR.saveProfile({ dept: document.getElementById('oDept').value, role: document.getElementById('oRole').value, bc: document.getElementById('oBc').value });
      toast('Perfil actualizado: tu plan se ha adaptado');
    }
  });
  document.addEventListener('click', async e => {
    if (!active) return;
    const tg = e.target.closest('[data-onb-toggle]');
    if (tg) { const id = tg.dataset.onbToggle; const t = ONB.TASKS.find(x => x.id === id); const cur = open[id] != null ? open[id] : !ONB.isDone(t, PR.done, PR.profile); open[id] = !cur; return render(); }
    const d = e.target.closest('[data-onb-done]');
    if (d) { const id = d.dataset.onbDone; open[id] = false; await PR.setStep('onb', id, d.dataset.val === '1'); return; }
    if (e.target.closest('[data-onb-preview]')) {
      const dept = document.getElementById('pvDept').value, role = document.getElementById('pvRole').value;
      if (!dept || !role) return toast('Elige área y rol');
      preview = { dept, role }; return render();
    }
    if (e.target.closest('[data-onb-own]')) { e.preventDefault(); preview = null; return render(); }
  });

  PR.onChange(() => { if (active) render(); });
  window.ONB_UI = { render: v => { view = v; render(); }, clear: () => { active = false; preview = null; } };
})();
