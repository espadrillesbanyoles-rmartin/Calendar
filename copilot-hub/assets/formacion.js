/* Panel de Formación (roles formacion/admin): avance por persona en onboarding IT e itinerario Copilot */
(function () {
  const { D, esc } = window.HUB;
  const LRN = window.COPILOT_LEARNING, ONB = window.COPILOT_ONBOARDING;
  const $ = id => document.getElementById(id);
  const AREAS = ['rrhh', 'legal', 'finanzas', 'comercial', 'operaciones', 'marketing', 'digital'];
  const store = {
    get: k => { try { return localStorage.getItem('copilothub.formacion.' + k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem('copilothub.formacion.' + k, v); } catch (e) {} }
  };
  const state = { users: [], demo: false, sel: null, sort: ['level', -1], evFilter: 'pending' };
  const EVST = { pending: ['Pendiente', 'prog'], approved: ['Validada', 'ok'], rejected: ['Rechazada', 'bad'] };
  const stepInfo = k => { const [rid, sid] = k.split(':'); const r = LRN.ROUTES.find(x => x.id === rid); const st = r && r.steps.find(x => x.id === sid); return { rid, sid, r, st }; };
  const DAY = 864e5;

  const pct = p => Math.round(p * 100) + '%';
  const when = ts => ts ? new Date(ts).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
  const bar = (p, c) => `<div class="pbar" style="min-width:70px"><div style="width:${Math.round(p * 100)}%;background:${c || '#2E8B57'}"></div></div>`;
  const lvlBadge = n => `<span class="lvl" style="--c:${LRN.LEVELS[n].color};font-size:12px;padding:3px 9px">${LRN.LEVELS[n].icon} ${n} · ${esc(LRN.LEVELS[n].name)}</span>`;
  const deptName = d => D.DEPTS[d] ? D.DEPTS[d].name : (d === 'otro' ? 'Otra' : 'Sin indicar');
  const roleName = r => ONB.ROLES[r] ? ONB.ROLES[r].icon + ' ' + ONB.ROLES[r].name : '—';

  function parseExpected() {
    return ($('expected').value || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const [email, name, area] = l.split(/[,;\t]/).map(x => (x || '').trim());
      return { email: (email || '').toLowerCase(), name, area };
    }).filter(x => x.email.includes('@'));
  }

  function enrich(u, expected) {
    const prof = { dept: u.dept, role: u.role, bc: u.bc };
    const ts = Object.values(u.done);
    const x = expected.find(e => e.email === u.user);
    const routes = LRN.routesFor(prof);
    return Object.assign({}, u, {
      name: x && x.name ? x.name : u.user,
      level: LRN.levelOf(u.done, prof),
      learn: LRN.totalPct(u.done, prof),
      onb: ONB.pct(u.done, prof),
      bcUser: LRN.usesBC(prof),
      bcPct: LRN.usesBC(prof) ? LRN.totalPct(u.done, prof, 'bc') : -1,
      routesDone: routes.filter(r => LRN.routeDone(r, u.done)).length,
      routesTotal: routes.length,
      inProgress: routes.find(r => !LRN.routeDone(r, u.done) && LRN.routePct(r, u.done) > 0),
      last: ts.length ? Math.max(...ts) : 0,
      first: ts.length ? Math.min(...ts) : 0
    });
  }

  async function load() {
    $('notice').innerHTML = '';
    try {
      const r = await fetch('/api/progress-report', { cache: 'no-store', credentials: 'same-origin' });
      if (r.status === 401 || r.status === 403) {
        $('notice').innerHTML = '<div class="banner err">No tienes el rol <b>formacion</b> ni <b>admin</b>. Pide que te lo asignen en la Static Web App.</div>';
        state.users = []; return render();
      }
      if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw 0;
      state.users = (await r.json()).users || []; state.demo = false;
    } catch (e) {
      state.users = demo(); state.demo = true;
      $('notice').innerHTML = '<div class="banner demo">⚠️ <b>Datos de ejemplo.</b> La API no está disponible aquí (vista previa o entorno local). En Azure verás el progreso real de la plantilla.</div>';
    }
    render();
  }

  function render() {
    const expected = parseExpected();
    const all = state.users.map(u => enrich(u, expected));
    const fd = $('fDept').value, q = ($('fQ').value || '').toLowerCase();
    const users = all.filter(u => (!fd || u.dept === fd) && (!q || (u.name + ' ' + u.user).toLowerCase().includes(q)));
    const n = users.length || 1;
    const now = Date.now();

    // KPIs
    const avgLvl = users.reduce((t, u) => t + u.level, 0) / n;
    const onbDone = users.filter(u => u.onb === 1).length;
    const lvl2 = users.filter(u => u.level >= 2).length;
    const inactive = users.filter(u => now - u.last > 14 * DAY).length;
    const notStarted = expected.filter(x => !all.find(u => u.user === x.email) && (!fd || (x.area || '').toLowerCase().startsWith(deptName(fd).toLowerCase().slice(0, 4)))).length;
    $('kpis').innerHTML = [
      ['Participantes', users.length, expected.length ? `${notStarted} de la plantilla objetivo sin empezar` : 'con algún avance'],
      ['Onboarding IT completado', `${onbDone}`, `${pct(users.length ? onbDone / users.length : 0)} · medio ${pct(users.reduce((t, u) => t + u.onb, 0) / n)}`],
      ['Nivel medio Copilot', avgLvl.toFixed(1).replace('.', ','), `${lvl2} con nivel 2 o más`],
      (() => { const b = users.filter(u => u.bcUser); return ['Business Central', b.length ? pct(b.reduce((t, u) => t + u.bcPct, 0) / b.length) : '—', `${b.length} usuarios de BC · ${b.filter(u => u.bcPct === 1).length} con el itinerario completo`]; })(),
      ['Itinerario medio', pct(users.reduce((t, u) => t + u.learn, 0) / n), 'pasos completados'],
      ['Evidencias por validar', users.reduce((t, u) => t + Object.values(u.evidence || {}).filter(e => e.status === 'pending').length, 0), 'certificados de Microsoft Learn'],
      ['Sin actividad 14 días', inactive, 'necesitan un empujón'],
      ...(() => { const fbs = users.flatMap(u => Object.values(u.feedback || {})); const avg = fbs.length ? fbs.reduce((t, f) => t + f.rating, 0) / fbs.length : 0;
        const perUser = users.map(u => Object.values(u.feedback || {}).reduce((m, f) => Math.max(m, f.minutes || 0), 0)); const hrs = perUser.reduce((t, m) => t + m, 0) / 60;
        return [['Valoración media', fbs.length ? avg.toFixed(1).replace('.', ',') + ' ★' : '—', `${fbs.length} valoraciones de rutas`], ['Ahorro estimado', hrs.toFixed(0) + ' h/sem', 'declarado por los participantes']]; })()
    ].map(([l, v, s]) => `<div class="kpi"><span>${l}</span><b>${v}</b><small>${s}</small></div>`).join('');

    // Distribución por nivel
    const counts = [0, 1, 2, 3, 4].map(l => users.filter(u => u.level === l).length);
    const maxC = Math.max(1, ...counts);
    $('levels').innerHTML = counts.map((c, l) => `<div class="hbar"><span>${LRN.LEVELS[l].icon} ${l} · ${esc(LRN.LEVELS[l].name)}</span><div class="track"><div class="fill" style="width:${c / maxC * 100}%;background:${LRN.LEVELS[l].color}"></div></div><span class="v">${c} (${pct(users.length ? c / users.length : 0)})</span></div>`).join('');

    // Por área
    const areaRows = AREAS.concat(['otro', '']).map(a => {
      const us = all.filter(u => (u.dept || '') === a); if (!us.length) return '';
      const m = k => us.reduce((t, u) => t + u[k], 0) / us.length;
      return `<tr><td>${a && D.DEPTS[a] ? D.DEPTS[a].icon + ' ' : ''}${esc(deptName(a))}</td><td class="num">${us.length}</td><td class="num">${us.filter(u => u.role === 'director').length}</td>
        <td class="num">${m('level').toFixed(1).replace('.', ',')}</td><td>${bar(m('onb'), '#2F6F8F')}</td><td>${bar(m('learn'))}</td></tr>`;
    }).join('');
    $('areas').innerHTML = `<thead><tr><th>Área</th><th class="num">Personas</th><th class="num">Directores</th><th class="num">Nivel medio</th><th>Onboarding</th><th>Itinerario</th></tr></thead><tbody>${areaRows || '<tr><td colspan="6" class="muted">Sin datos.</td></tr>'}</tbody>`;

    // Evidencias de Microsoft Learn
    const evs = users.flatMap(u => Object.entries(u.evidence || {}).map(([key, e]) => ({ u, key, e })))
      .filter(x => state.evFilter === 'all' || x.e.status === state.evFilter).sort((a, b) => a.e.ts - b.e.ts);
    const tabs = [['pending', 'Pendientes'], ['rejected', 'Rechazadas'], ['approved', 'Validadas'], ['all', 'Todas']]
      .map(([v, l]) => `<button class="btn sm ${state.evFilter === v ? '' : 'ghost'}" data-evf="${v}">${l}</button>`).join(' ');
    $('evidence').innerHTML = `<caption style="text-align:left;padding-bottom:8px">${tabs}</caption><thead><tr><th>Persona</th><th>Recurso</th><th>Archivo</th><th class="num">Subida</th><th>Estado</th><th>Acción</th></tr></thead><tbody>` +
      (evs.map(({ u, key, e }) => { const { rid, sid, r, st } = stepInfo(key); const [lab, cls] = EVST[e.status] || EVST.pending;
        const url = `/api/evidence?route=${encodeURIComponent(rid)}&step=${encodeURIComponent(sid)}&user=${encodeURIComponent(u.user)}`;
        const file = state.demo ? `📎 ${esc(e.filename)}` : `<a href="${url}" target="_blank" rel="noopener">📎 ${esc(e.filename)}</a>`;
        const act = e.status === 'pending' ? `<div class="evact" data-ev="${esc(u.user)}|${esc(key)}"><button class="btn sm" data-evd="approved">✓ Validar</button> <input class="search" placeholder="Motivo si rechazas" style="min-width:150px;padding:6px 10px"> <button class="btn sm ghost" data-evd="rejected">Rechazar</button></div>`
          : `<span class="small muted">${e.reviewer ? 'por ' + esc(e.reviewer) : ''}${e.note ? ' · ' + esc(e.note) : ''}</span>`;
        return `<tr><td>${esc(u.name)}<br><span class="muted small">${esc(deptName(u.dept))}</span></td><td class="small">${esc(r ? r.title : rid)}<br><span class="muted">${esc(st ? st.title : sid)}</span></td>
          <td class="small">${file}</td><td class="num">${when(e.ts)}</td><td><span class="st ${cls}">${lab}</span></td><td>${act}</td></tr>`; }).join('') ||
        `<tr><td colspan="6" class="muted">${state.evFilter === 'pending' ? 'No hay evidencias pendientes. 🎉' : 'Sin evidencias.'}</td></tr>`) + '</tbody>';

    // Personas
    const [k, dir] = state.sort;
    const rows = users.slice().sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * dir);
    const th = (key, label, num) => `<th class="${num ? 'num' : ''}" data-sort="${key}">${label}${k === key ? (dir < 0 ? ' ↓' : ' ↑') : ''}</th>`;
    $('people').innerHTML = `<thead><tr>${th('name', 'Persona')}${th('dept', 'Área')}${th('role', 'Rol')}${th('onb', 'Onboarding IT', 1)}${th('level', 'Nivel', 1)}${th('learn', 'Itinerario', 1)}${th('bcPct', 'Business Central', 1)}${th('last', 'Último avance', 1)}<th>Learn</th></tr></thead>
      <tbody>${rows.map(u => `<tr class="click ${state.sel === u.user ? 'sel' : ''}" data-user="${esc(u.user)}">
        <td>${esc(u.name)}${u.name !== u.user ? `<br><span class="muted small">${esc(u.user)}</span>` : ''}</td>
        <td>${esc(deptName(u.dept))}</td><td class="small" style="white-space:nowrap">${u.role === 'director' ? '⭐ Director' : u.role === 'staff' ? '👤 Staff' : '—'}</td>
        <td class="num">${pct(u.onb)}${bar(u.onb, '#2F6F8F')}</td><td class="num">${lvlBadge(u.level)}</td>
        <td class="num">${pct(u.learn)} <span class="muted small">(${u.routesDone}/${u.routesTotal})</span></td>
        <td class="num">${u.bcUser ? pct(u.bcPct) + bar(u.bcPct, '#0E7C86') : '<span class="muted small">No usa</span>'}</td>
        <td class="num">${when(u.last)}</td>
        <td>${u.transcript ? `<a href="${esc(u.transcript)}" target="_blank" rel="noopener" title="Expediente de Microsoft Learn">🎓 Ver</a>` : '<span class="muted small">—</span>'}</td></tr>`).join('') || '<tr><td colspan="9" class="muted">Sin datos.</td></tr>'}</tbody>`;

    renderDetail(all);

    // Rutas
    const base = users.length ? users : [];
    $('routes').innerHTML = `<thead><tr><th>Ruta</th><th>Nivel</th><th>Recursos Learn</th><th class="num">Iniciada</th><th class="num">Completada</th><th>% de participantes</th><th class="num">Valoración</th><th class="num">Ahorro medio</th></tr></thead><tbody>` +
      LRN.ROUTES.map(r => {
        const target = base.filter(u => LRN.applies(r, { dept: u.dept, role: u.role, bc: u.bc }));
        const started = target.filter(u => LRN.routePct(r, u.done) > 0).length;
        const comp = target.filter(u => LRN.routeDone(r, u.done)).length;
        const learn = r.steps.filter(s => s.type === 'learn');
        return `<tr><td><a href="index.html#/ruta/${r.id}">${esc(r.title)}</a>${r.audience && r.audience.roles ? ' <span class="pill">⭐ Directores</span>' : ''}</td><td>${r.track === 'bc' ? `<span class="lvl" style="--c:#0E7C86;font-size:12px;padding:3px 9px">🧾 BC · ${esc(LRN.BC_STAGES[r.level])}</span>` : lvlBadge(r.level)}</td>
          <td class="small">${learn.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.title.replace(/^(Módulo|Ruta|Ruta de Learn): /, ''))}</a>`).join('<br>') || '—'}</td>
          <td class="num">${started}</td><td class="num">${comp}</td><td>${bar(target.length ? comp / target.length : 0, LRN.LEVELS[r.level].color)}</td>
          ${(() => { const f = target.map(u => (u.feedback || {})[r.id]).filter(Boolean); return f.length ? `<td class="num">${(f.reduce((t, x) => t + x.rating, 0) / f.length).toFixed(1).replace('.', ',')} ★ <span class="muted small">(${f.length})</span></td><td class="num">${Math.round(f.reduce((t, x) => t + x.minutes, 0) / f.length)} min/sem</td>` : '<td class="num muted">—</td><td class="num muted">—</td>'; })()}</tr>`;
      }).join('') + '</tbody>';

    // Comentarios
    const comments = users.flatMap(u => Object.entries(u.feedback || {}).filter(([, f]) => f.comment).map(([rid, f]) => ({ u, rid, f }))).sort((a, b) => b.f.ts - a.f.ts).slice(0, 30);
    $('comments').innerHTML = comments.map(c => { const r = LRN.ROUTES.find(x => x.id === c.rid);
      return `<div class="recent"><div><span>${'★'.repeat(c.f.rating)}</span><span><b>${esc(r ? r.title : c.rid)}</b> · ${esc(c.u.name)}<br>${esc(c.f.comment)}</span></div></div>`; }).join('') || '<p class="muted">Todavía no hay comentarios.</p>';

    // Seguimiento
    const follow = users.filter(u => now - u.last > 14 * DAY && u.level < 2).map(u => ({ u, why: `Sin avances desde ${when(u.last)} · onboarding ${pct(u.onb)} · nivel ${u.level}` }));
    const missing = expected.filter(x => !all.find(u => u.user === x.email));
    $('follow').innerHTML = (follow.map(f => `<div class="recent"><div><b>${esc(f.u.name)}</b><span class="small muted">${esc(deptName(f.u.dept))} · ${f.why}</span></div></div>`).join('') +
      missing.map(x => `<div class="recent"><div><b>${esc(x.name || x.email)}</b><span class="small muted">${esc(x.area || '')} · No ha empezado</span></div></div>`).join('')) || '<p class="muted">Nadie necesita seguimiento ahora mismo. 🎉</p>';
  }

  function renderDetail(all) {
    const u = all.find(x => x.user === state.sel);
    if (!u) { $('detail').innerHTML = '<h2>Itinerario individual</h2><p class="muted">Selecciona una persona.</p>'; return; }
    const prof = { dept: u.dept, role: u.role, bc: u.bc };
    const plan = ONB.planFor(prof);
    $('detail').innerHTML = `<h2>${esc(u.name)}</h2>
      <p class="muted small" style="margin:-6px 0 10px">${esc(u.user)} · ${esc(deptName(u.dept))} · ${roleName(u.role)} · desde ${when(u.first)}</p>
      <div style="margin-bottom:10px">${lvlBadge(u.level)} ${u.transcript ? `<a class="btn sm ghost" href="${esc(u.transcript)}" target="_blank" rel="noopener">🎓 Expediente de Microsoft Learn ↗</a>` : '<span class="small muted">Sin expediente de Learn compartido</span>'}</div>
      <h4 style="margin:12px 0 4px;font-size:13px">Onboarding IT · ${pct(u.onb)}</h4>
      ${ONB.PHASES.map(ph => { const it = plan.filter(t => t.phase === ph.id); const ok = it.filter(t => ONB.isDone(t, u.done, prof)).length;
        return `<div class="hbar" style="grid-template-columns:90px minmax(0,1fr) 50px"><span>${esc(ph.name)}</span><div class="track"><div class="fill" style="width:${it.length ? ok / it.length * 100 : 0}%;background:#2F6F8F"></div></div><span class="v">${ok}/${it.length}</span></div>`; }).join('')}
      <h4 style="margin:12px 0 4px;font-size:13px">Itinerario Copilot · ${pct(u.learn)}</h4>
      ${LRN.routesFor(prof).map(r => { const p = LRN.routePct(r, u.done);
        const end = LRN.routeDone(r, u.done) ? Math.max(...r.steps.map(s => u.done[r.id + ':' + s.id])) : 0;
        return `<div class="hbar" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) 80px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(r.title)}">${LRN.LEVELS[r.level].icon} ${esc(r.title)}</span><div class="track"><div class="fill" style="width:${p * 100}%;background:${LRN.LEVELS[r.level].color}"></div></div><span class="v">${end ? when(end) : pct(p)}</span></div>`; }).join('')}
      ${u.bcUser ? `<h4 style="margin:12px 0 4px;font-size:13px">🧾 Business Central · ${pct(u.bcPct)}</h4>${LRN.routesFor(prof, 'bc').map(r => { const p = LRN.routePct(r, u.done);
        return `<div class="hbar" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) 80px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(r.title)}">${esc(r.title)}</span><div class="track"><div class="fill" style="width:${p * 100}%;background:#0E7C86"></div></div><span class="v">${pct(p)}</span></div>`; }).join('')}` : ''}
      ${Object.keys(u.evidence || {}).length ? `<h4 style="margin:12px 0 4px;font-size:13px">Evidencias de Microsoft Learn</h4><ul class="small" style="margin:0;padding-left:18px">${Object.entries(u.evidence).map(([key, e]) => { const { st } = stepInfo(key); const [lab, cls] = EVST[e.status] || EVST.pending; return `<li>${esc(st ? st.title : key)} · <span class="st ${cls}">${lab}</span></li>`; }).join('')}</ul>` : ''}
      ${plan.filter(t => !ONB.isDone(t, u.done, prof)).length ? `<details style="margin-top:10px"><summary class="small" style="cursor:pointer">Tareas de onboarding pendientes</summary><ul class="small">${plan.filter(t => !ONB.isDone(t, u.done, prof)).map(t => `<li>${esc(t.title)}</li>`).join('')}</ul></details>` : ''}`;
  }

  function csv() {
    const expected = parseExpected();
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [['usuario', 'nombre', 'area', 'rol', 'onboarding_pct', 'nivel', 'nivel_nombre', 'itinerario_pct', 'rutas_completadas', 'rutas_total', 'ultimo_avance', 'expediente_learn', 'valoracion_media', 'ahorro_min_semana', 'usa_bc', 'bc_pct'].join(';')];
    state.users.map(u => enrich(u, expected)).forEach(u => lines.push([u.user, u.name, deptName(u.dept), u.role, Math.round(u.onb * 100), u.level, LRN.LEVELS[u.level].name,
      Math.round(u.learn * 100), u.routesDone, u.routesTotal, u.last ? new Date(u.last).toISOString().slice(0, 10) : '', u.transcript || '',
      (() => { const f = Object.values(u.feedback || {}); return f.length ? (f.reduce((t, x) => t + x.rating, 0) / f.length).toFixed(1) : ''; })(),
      Object.values(u.feedback || {}).reduce((m, f) => Math.max(m, f.minutes || 0), 0), u.bcUser ? 'si' : 'no', u.bcUser ? Math.round(u.bcPct * 100) : ''].map(q).join(';')));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv' }));
    a.download = 'campus-digital-progreso.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* Datos de ejemplo (solo sin API) */
  function demo() {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const names = ['ana', 'jordi', 'marta', 'pau', 'laura', 'sergi', 'nuria', 'david', 'elena', 'oriol', 'carla', 'marc', 'irene', 'alex', 'sofia', 'joan', 'clara', 'pol', 'julia', 'victor', 'berta', 'arnau'];
    const now = Date.now();
    return names.map((nm, i) => {
      const dept = AREAS[i % AREAS.length], role = i < AREAS.length ? 'director' : 'staff';
      const prof = { dept, role }, done = {};
      const skill = rnd() * (role === 'director' ? 1.1 : 0.9);
      const lastAgo = Math.floor(rnd() * (skill < 0.25 ? 40 : 12)) * DAY;
      let t = now - lastAgo - 30 * DAY;
      ONB.planFor(prof).forEach(task => { if (!task.route && !task.level && rnd() < Math.min(1, skill * 1.6)) done[ONB.key(task)] = (t += rnd() * DAY); });
      LRN.routesFor(prof).forEach((r, ri) => r.steps.forEach((s, si) => { if ((ri + si / 10) / LRN.routesFor(prof).length < skill) done[r.id + ':' + s.id] = (t += rnd() * DAY); }));
      const bcSkill = rnd() * 1.2; LRN.routesFor(prof, 'bc').forEach((r, ri, a) => r.steps.forEach((s, si) => { if ((ri + si / 10) / a.length < bcSkill) done[r.id + ':' + s.id] = (t += rnd() * DAY); }));
      Object.keys(done).forEach(k => { if (done[k] > now - lastAgo) done[k] = now - lastAgo - rnd() * DAY; });
      const feedback = {}; const COM = ['Muy práctico, lo uso a diario', 'Me gustaría más ejemplos de mi área', 'El test es demasiado fácil', 'Me ha ahorrado mucho tiempo con las actas', ''];
      LRN.routesFor(prof).forEach(r => { if (LRN.routeDone(r, done) && rnd() < 0.7) feedback[r.id] = { rating: 3 + Math.floor(rnd() * 3), minutes: [15, 30, 30, 60, 120][Math.floor(rnd() * 5)], comment: COM[Math.floor(rnd() * COM.length)], ts: now - rnd() * 20 * DAY }; });
      const evidence = {}; const FILES = ['insignia-learn.png', 'trofeo-copilot.pdf', 'logros-learn.jpg', 'certificado.pdf'];
      Object.keys(done).filter(k => LRN.LEARN_KEYS ? LRN.LEARN_KEYS.has(k) : (stepInfo(k).st || {}).type === 'learn').forEach(k => {
        const x = rnd(); evidence[k] = { status: x < 0.12 ? 'pending' : x < 0.93 ? 'approved' : 'rejected', filename: FILES[Math.floor(rnd() * FILES.length)], size: 200000, ts: done[k], note: x >= 0.93 ? 'No se ve el nombre del participante' : '', reviewer: x >= 0.12 ? 'formacion@ejemplo.com' : '' };
        if (evidence[k].status === 'rejected') delete done[k];
      });
      return { evidence, feedback, user: `${nm}.${dept}@ejemplo.com`, dept, role, transcript: rnd() < 0.3 ? 'https://learn.microsoft.com/es-es/users/ejemplo/transcript/demo' : '', done };
    });
  }

  $('fDept').innerHTML = '<option value="">Todas las áreas</option>' + AREAS.map(a => `<option value="${a}">${D.DEPTS[a].icon} ${esc(D.DEPTS[a].name)}</option>`).join('');
  $('expected').value = store.get('expected') || '';
  $('expected').addEventListener('input', () => { store.set('expected', $('expected').value); render(); });
  $('fDept').addEventListener('change', render);
  $('fQ').addEventListener('input', render);
  $('reload').addEventListener('click', load);
  $('csv').addEventListener('click', csv);
  async function review(btn) {
    const box = btn.closest('[data-ev]'), [user, key] = box.dataset.ev.split('|'), [route, step] = key.split(':');
    const decision = btn.dataset.evd, note = box.querySelector('input').value.trim();
    if (decision === 'rejected' && !note) { box.querySelector('input').focus(); box.querySelector('input').placeholder = 'Indica el motivo'; return; }
    const u = state.users.find(x => x.user === user), ev = u && u.evidence[key];
    if (!state.demo) {
      btn.disabled = true;
      const r = await fetch('/api/evidence-review', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user, route, step, decision, note }) });
      if (!r.ok) { btn.disabled = false; const j = await r.json().catch(() => ({})); return alert(j.error || 'No se pudo guardar la revisión'); }
    }
    if (ev) { ev.status = decision; ev.note = note; ev.reviewer = state.demo ? 'tú (demo)' : 'tú'; if (decision === 'rejected') delete u.done[key]; }
    render();
  }

  document.addEventListener('click', e => {
    const f = e.target.closest('[data-evf]'); if (f) { state.evFilter = f.dataset.evf; return render(); }
    const d = e.target.closest('[data-evd]'); if (d) return review(d);
    const h = e.target.closest('[data-sort]');
    if (h) { const key = h.dataset.sort; state.sort = [key, state.sort[0] === key ? -state.sort[1] : (key === 'name' || key === 'dept' ? 1 : -1)]; return render(); }
    const tr = e.target.closest('tr[data-user]');
    if (tr && !e.target.closest('a')) { state.sel = state.sel === tr.dataset.user ? null : tr.dataset.user; render(); }
  });
  load();
})();
