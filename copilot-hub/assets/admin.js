/* Panel de administración: lee /api/stats (rol admin) y agrega en el navegador.
   Evento = [timestamp ms, usuario, tipo (view|time|copy), recurso, segundos, prompt] */
(function () {
  const { D, esc, ALL_PROMPTS } = window.HUB;
  const $ = id => document.getElementById(id);
  const pad = n => String(n).padStart(2, '0');
  const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return localISO(d); };
  const store = {
    get: k => { try { return localStorage.getItem('copilothub.admin.' + k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem('copilothub.admin.' + k, v); } catch (e) {} }
  };
  const state = { events: [], demo: false, sel: null, sort: { users: ['secs', -1], res: ['secs', -1] } };

  /* ---------- Formato ---------- */
  function dur(s) {
    s = Math.round(s || 0);
    if (s < 60) return s + ' s';
    if (s < 3600) return Math.round(s / 60) + ' min';
    const tm = Math.round(s / 60), h = Math.floor(tm / 60), m = tm % 60;
    return h + ' h' + (m ? ' ' + m + ' min' : '');
  }
  const when = ts => new Date(ts).toLocaleString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  const POST = Object.fromEntries(D.POSTS.map(p => [p.id, p]));
  const PROMPT = Object.fromEntries(ALL_PROMPTS.map(p => [p.id, p]));

  function resInfo(r) {
    const [a, b] = r.split('/');
    if (a === 'post' && POST[b]) return { label: POST[b].title, dept: POST[b].dept, href: 'index.html#/post/' + b };
    if (a === 'post') return { label: 'Artículo eliminado: ' + b, dept: null };
    if (a === 'prompts') return { label: 'Biblioteca de prompts' + (b && D.DEPTS[b] ? ' · ' + D.DEPTS[b].name : ''), dept: D.DEPTS[b] ? b : null, href: 'index.html#/prompts' };
    if (a === 'dept') return { label: 'Blog · ' + (D.DEPTS[b] ? D.DEPTS[b].name : b), dept: D.DEPTS[b] ? b : null, href: 'index.html#/dept/' + b };
    if (a === 'calendario') return { label: 'Calendario de publicaciones', dept: null, href: 'index.html#/calendario' };
    if (a === 'novedades') return { label: 'Novedades de Copilot y Microsoft 365', dept: null, href: 'index.html#/novedades' };
    if (a === 'onboarding') return { label: 'Onboarding IT', dept: null, href: 'index.html#/onboarding' };
    if (a === 'aprende') return { label: 'Aprende · itinerario formativo', dept: null, href: 'index.html#/aprende' };
    if (a === 'ruta') { const R = (window.COPILOT_LEARNING ? window.COPILOT_LEARNING.ROUTES : []).find(x => x.id === b); return { label: 'Ruta · ' + (R ? R.title : b), dept: null, href: 'index.html#/ruta/' + b }; }
    if (a === 'newsletter') return { label: 'Generador de newsletter', dept: null, href: 'newsletter.html' };
    return { label: 'Portada del blog', dept: null, href: 'index.html#/' };
  }
  const deptTag = k => k ? `<span class="tag" style="--c:${D.DEPTS[k].color}">${D.DEPTS[k].icon} ${esc(D.DEPTS[k].name)}</span>` : '<span class="muted small">General</span>';
  const resLink = r => { const i = resInfo(r); return i.href ? `<a href="${i.href}">${esc(i.label)}</a>` : esc(i.label); };

  /* ---------- Carga ---------- */
  function range() { return { from: $('from').value, to: $('to').value }; }
  function setPreset(days) {
    const to = localISO(new Date());
    $('to').value = to; $('from').value = addDays(to, -(days - 1));
    document.querySelectorAll('#seg button').forEach(b => b.classList.toggle('on', +b.dataset.d === days));
  }

  async function load() {
    const { from, to } = range();
    $('notice').innerHTML = '';
    try {
      const r = await fetch(`/api/stats?from=${from}&to=${to}`, { cache: 'no-store', credentials: 'same-origin' });
      if (r.status === 403 || r.status === 401) {
        $('notice').innerHTML = '<div class="banner err">No tienes el rol <b>admin</b>. Pide que te lo asignen en la Static Web App (Administración de roles).</div>';
        state.events = []; state.demo = false; return render();
      }
      if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw new Error('HTTP ' + r.status);
      const data = await r.json();
      state.events = data.events || []; state.demo = false;
    } catch (e) {
      state.events = demoEvents(from, to); state.demo = true;
      $('notice').innerHTML = '<div class="banner demo">⚠️ <b>Datos de ejemplo.</b> La API de analítica no está disponible aquí (vista previa o entorno local). En Azure verás los datos reales.</div>';
    }
    render();
  }

  /* ---------- Agregación ---------- */
  function aggregate(evs) {
    const users = {}, res = {}, days = {}, prompts = {}, areas = {};
    evs.forEach(([ts, u, type, r, s, p]) => {
      const day = localISO(new Date(ts));
      const U = users[u] = users[u] || { user: u, views: 0, secs: 0, copies: 0, last: 0, first: ts, res: {}, days: new Set() };
      const R = res[r] = res[r] || { r, views: 0, secs: 0, copies: 0, users: new Set() };
      const Dd = days[day] = days[day] || { secs: 0, users: new Set() };
      U.last = Math.max(U.last, ts); U.first = Math.min(U.first, ts); U.days.add(day);
      R.users.add(u); Dd.users.add(u);
      const UR = U.res[r] = U.res[r] || { views: 0, secs: 0, copies: 0 };
      if (type === 'view') { U.views++; R.views++; UR.views++; }
      if (type === 'time') {
        U.secs += s; R.secs += s; UR.secs += s; Dd.secs += s;
        const dept = resInfo(r).dept || 'general'; areas[dept] = (areas[dept] || 0) + s;
      }
      if (type === 'copy') { U.copies++; R.copies++; UR.copies++; if (p) prompts[p] = (prompts[p] || 0) + 1; }
    });
    return { users, res, days, prompts, areas };
  }

  function sortRows(rows, [k, dir]) {
    return rows.sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * dir);
  }
  function th(table, key, label, num) {
    const [k, dir] = state.sort[table];
    return `<th class="${num ? 'num' : ''}" data-sort="${table}:${key}">${label}${k === key ? (dir < 0 ? ' ↓' : ' ↑') : ''}</th>`;
  }

  /* ---------- Render ---------- */
  function render() {
    const A = aggregate(state.events);
    const users = Object.values(A.users);
    const totalSecs = users.reduce((t, u) => t + u.secs, 0);
    const views = users.reduce((t, u) => t + u.views, 0);
    const copies = users.reduce((t, u) => t + u.copies, 0);
    const expected = parseExpected();
    const entered = expected.filter(x => A.users[x.email]).length;
    const { from, to } = range();
    $('sub').textContent = `Del ${new Date(from + 'T12:00').toLocaleDateString('es-ES')} al ${new Date(to + 'T12:00').toLocaleDateString('es-ES')}${state.demo ? ' · datos de ejemplo' : ''}`;

    $('kpis').innerHTML = [
      ['Usuarios activos', users.length, expected.length ? `${entered} de ${expected.length} directores` : 'personas distintas'],
      ['Visitas', views.toLocaleString('es-ES'), users.length ? (views / users.length).toFixed(1).replace('.', ',') + ' por usuario' : '—'],
      ['Tiempo total de lectura', dur(totalSecs), 'solo tiempo activo'],
      ['Tiempo medio por usuario', dur(users.length ? totalSecs / users.length : 0), 'en el periodo'],
      ['Prompts copiados', copies.toLocaleString('es-ES'), 'señal de uso real']
    ].map(([l, v, s]) => `<div class="kpi"><span>${l}</span><b>${v}</b><small>${s}</small></div>`).join('');

    // Actividad diaria
    const dayList = [];
    for (let d = from; d <= to; d = addDays(d, 1)) dayList.push(d);
    const maxS = Math.max(60, ...dayList.map(d => (A.days[d] || {}).secs || 0));
    const every = Math.ceil(dayList.length / 15);
    $('daily').innerHTML = dayList.map((d, i) => {
      const x = A.days[d] || { secs: 0, users: new Set() };
      const dt = new Date(d + 'T12:00'); const we = dt.getDay() % 6 === 0;
      return `<div class="col ${we ? 'we' : ''}" title="${dt.toLocaleDateString('es-ES')}: ${dur(x.secs)} · ${x.users.size} usuarios">
        ${x.users.size && dayList.length <= 31 ? `<span class="u">${x.users.size}</span>` : ''}
        <div class="bar" style="height:${(x.secs / maxS) * 100}%"></div>
        <span class="d">${i % every === 0 ? dt.getDate() + '/' + (dt.getMonth() + 1) : '&nbsp;'}</span></div>`;
    }).join('');

    // Usuarios
    const uRows = sortRows(users.map(u => ({ ...u, nres: Object.keys(u.res).length, ndays: u.days.size })), state.sort.users);
    $('users').innerHTML = `<thead><tr>${th('users', 'user', 'Usuario')}${th('users', 'ndays', 'Días', 1)}${th('users', 'views', 'Visitas', 1)}${th('users', 'secs', 'Tiempo', 1)}${th('users', 'nres', 'Recursos', 1)}${th('users', 'copies', 'Copias', 1)}${th('users', 'last', 'Última visita', 1)}</tr></thead>
      <tbody>${uRows.map(u => `<tr class="click ${state.sel === u.user ? 'sel' : ''}" data-user="${esc(u.user)}">
        <td>${esc(nameOf(u.user, expected))}</td><td class="num">${u.ndays}</td><td class="num">${u.views}</td><td class="num">${dur(u.secs)}</td>
        <td class="num">${u.nres}</td><td class="num">${u.copies}</td><td class="num">${when(u.last)}</td></tr>`).join('') || '<tr><td colspan="7" class="muted">Sin actividad en el periodo.</td></tr>'}</tbody>`;

    renderDetail(A, expected);

    // Contenidos
    const rRows = sortRows(Object.values(A.res).map(r => ({ ...r, label: resInfo(r.r).label, nusers: r.users.size, avg: r.views ? r.secs / r.views : 0 })), state.sort.res);
    $('res').innerHTML = `<thead><tr>${th('res', 'label', 'Contenido')}<th>Área</th>${th('res', 'views', 'Visitas', 1)}${th('res', 'nusers', 'Usuarios', 1)}${th('res', 'secs', 'Tiempo total', 1)}${th('res', 'avg', 'Medio/visita', 1)}${th('res', 'copies', 'Copias', 1)}</tr></thead>
      <tbody>${rRows.map(r => `<tr><td>${resLink(r.r)}</td><td>${deptTag(resInfo(r.r).dept)}</td><td class="num">${r.views}</td><td class="num">${r.nusers}</td><td class="num">${dur(r.secs)}</td><td class="num">${dur(r.avg)}</td><td class="num">${r.copies}</td></tr>`).join('') || '<tr><td colspan="7" class="muted">Sin datos.</td></tr>'}</tbody>`;

    // Áreas
    const areaRows = Object.entries(A.areas).sort((a, b) => b[1] - a[1]);
    const maxA = Math.max(1, ...areaRows.map(a => a[1]));
    $('areas').innerHTML = areaRows.map(([k, s]) => {
      const d = D.DEPTS[k] || { name: 'General', color: '#9AA0AA', icon: '🏠' };
      return `<div class="hbar"><span>${d.icon} ${esc(k === 'general' ? 'General / portada' : d.name)}</span><div class="track"><div class="fill" style="width:${(s / maxA) * 100}%;background:${d.color}"></div></div><span class="v">${dur(s)}</span></div>`;
    }).join('') || '<p class="muted">Sin datos.</p>';

    // Prompts más copiados
    const pRows = Object.entries(A.prompts).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const maxP = Math.max(1, ...pRows.map(p => p[1]));
    $('topPrompts').innerHTML = pRows.map(([id, n]) => {
      const p = PROMPT[id]; const d = p ? D.DEPTS[p.post.dept] : { color: '#1C2230' };
      const label = p ? p.t : (id === 'newsletter-outlook' ? 'Newsletter copiada para Outlook' : id);
      return `<div class="hbar"><span title="${esc(label)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(label)}</span><div class="track"><div class="fill" style="width:${(n / maxP) * 100}%;background:${d.color}"></div></div><span class="v">${n}</span></div>`;
    }).join('') || '<p class="muted">Todavía no se ha copiado ningún prompt.</p>';

    // Directores esperados
    $('exp').innerHTML = expected.length ? `<thead><tr><th>Director/a</th><th>Área</th><th>Estado</th><th class="num">Tiempo</th><th class="num">Última visita</th></tr></thead><tbody>` +
      expected.map(x => {
        const u = A.users[x.email];
        return `<tr><td>${esc(x.name || x.email)}${x.name ? `<br><span class="muted small">${esc(x.email)}</span>` : ''}</td><td>${esc(x.area || '')}</td>
          <td>${u ? '<span class="st ok">Ha entrado</span>' : '<span class="st prog">Sin entrar</span>'}</td>
          <td class="num">${u ? dur(u.secs) : '—'}</td><td class="num">${u ? when(u.last) : '—'}</td></tr>`;
      }).join('') + '</tbody>' : '';

    // Actividad reciente
    const label = { view: 'ha abierto', time: 'ha leído', copy: 'ha copiado un prompt en' };
    $('recent').innerHTML = state.events.slice(-60).reverse().map(([ts, u, type, r, s]) =>
      `<div><time>${when(ts)}</time><span><b>${esc(nameOf(u, expected))}</b> ${label[type]} ${resLink(r)}${type === 'time' ? ' · ' + dur(s) : ''}</span></div>`).join('') || '<p class="muted">Sin actividad.</p>';
  }

  function renderDetail(A, expected) {
    const u = state.sel && A.users[state.sel];
    if (!u) { $('detail').innerHTML = '<h2>Detalle de usuario</h2><p class="muted">Selecciona un usuario en la tabla.</p>'; return; }
    const rows = Object.entries(u.res).sort((a, b) => b[1].secs - a[1].secs);
    const max = Math.max(1, ...rows.map(r => r[1].secs));
    $('detail').innerHTML = `<h2>${esc(nameOf(u.user, expected))}</h2>
      <p class="muted small" style="margin:-6px 0 12px">${esc(u.user)} · primera visita ${when(u.first)} · última ${when(u.last)}</p>
      <div class="kpis" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px">
        <div class="kpi"><span>Tiempo</span><b style="font-size:22px">${dur(u.secs)}</b></div>
        <div class="kpi"><span>Visitas</span><b style="font-size:22px">${u.views}</b></div>
        <div class="kpi"><span>Copias</span><b style="font-size:22px">${u.copies}</b></div>
      </div>
      ${rows.map(([r, x]) => {
        const i = resInfo(r); const c = i.dept ? D.DEPTS[i.dept].color : '#9AA0AA';
        return `<div class="hbar" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) 70px"><span title="${esc(i.label)}" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${resLink(r)}</span><div class="track"><div class="fill" style="width:${(x.secs / max) * 100}%;background:${c}"></div></div><span class="v">${dur(x.secs)}</span></div>`;
      }).join('')}`;
  }

  /* ---------- Directores esperados ---------- */
  function parseExpected() {
    return ($('expected').value || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const [email, name, area] = l.split(/[,;\t]/).map(x => (x || '').trim());
      return { email: email.toLowerCase(), name, area };
    }).filter(x => x.email.includes('@'));
  }
  function nameOf(email, expected) {
    const x = expected.find(e => e.email === email);
    return x && x.name ? x.name : email;
  }

  /* ---------- CSV ---------- */
  function csv() {
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [['fecha_hora', 'usuario', 'tipo', 'recurso', 'titulo', 'segundos', 'prompt'].join(';')];
    state.events.forEach(([ts, u, type, r, s, p]) =>
      lines.push([new Date(ts).toISOString(), u, type, r, resInfo(r).label, s, p].map(q).join(';')));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv' }));
    a.download = `copilot-hub-uso-${range().from}_${range().to}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------- Datos de ejemplo (solo sin API) ---------- */
  function demoEvents(from, to) {
    let seed = 42; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const people = [['rrhh', 0.8], ['legal', 0.5], ['finanzas', 0.9], ['comercial', 0.6], ['operaciones', 0.35], ['marketing', 0.75], ['digital', 0.95]];
    const ev = [];
    for (let d = from; d <= to; d = addDays(d, 1)) {
      const dt = new Date(d + 'T09:00:00'); if (dt.getDay() % 6 === 0) continue;
      people.forEach(([dept, p]) => {
        if (rnd() > p * 0.55) return;
        const user = `dir.${dept}@ejemplo.com`;
        let ts = dt.getTime() + Math.floor(rnd() * 8 * 3600e3);
        const pool = D.POSTS.filter(x => x.dept === dept || x.dept === 'config' || x.dept === 'general');
        const n = 1 + Math.floor(rnd() * 3);
        ev.push([ts, user, 'view', 'home', 0, '']); ev.push([ts + 1, user, 'time', 'home', 20 + Math.floor(rnd() * 40), '']);
        for (let i = 0; i < n; i++) {
          const post = pool[Math.floor(rnd() * pool.length)]; const r = 'post/' + post.id;
          ts += 60e3 + Math.floor(rnd() * 300e3);
          ev.push([ts, user, 'view', r, 0, '']);
          ev.push([ts + 30e3, user, 'time', r, 60 + Math.floor(rnd() * 420), '']);
          const ps = ALL_PROMPTS.filter(x => x.post.id === post.id);
          if (ps.length && rnd() < 0.5) ev.push([ts + 60e3, user, 'copy', r, 0, ps[Math.floor(rnd() * ps.length)].id]);
        }
        if (rnd() < 0.25) { ts += 120e3; ev.push([ts, user, 'view', 'prompts', 0, '']); ev.push([ts + 1, user, 'time', 'prompts', 90 + Math.floor(rnd() * 200), '']); }
      });
    }
    return ev.sort((a, b) => a[0] - b[0]);
  }

  /* ---------- Eventos ---------- */
  $('seg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setPreset(+b.dataset.d); load(); } });
  ['from', 'to'].forEach(id => $(id).addEventListener('change', () => { document.querySelectorAll('#seg button').forEach(b => b.classList.remove('on')); load(); }));
  $('reload').addEventListener('click', load);
  $('csv').addEventListener('click', csv);
  $('expected').value = store.get('expected') || '';
  $('expected').addEventListener('input', () => { store.set('expected', $('expected').value); render(); });
  document.addEventListener('click', e => {
    const h = e.target.closest('[data-sort]');
    if (h) {
      const [t, k] = h.dataset.sort.split(':'); const cur = state.sort[t];
      state.sort[t] = [k, cur[0] === k ? -cur[1] : (k === 'user' || k === 'label' ? 1 : -1)];
      return render();
    }
    const tr = e.target.closest('tr[data-user]');
    if (tr && !e.target.closest('a')) { state.sel = state.sel === tr.dataset.user ? null : tr.dataset.user; render(); }
  });

  setPreset(30);
  load();
})();
