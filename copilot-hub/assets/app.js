/* Blog: enrutado por hash (#/, #/dept/x, #/post/id, #/prompts) */
(function () {
  const { D, esc, fmtDate, ALL_PROMPTS, promptHTML } = window.HUB;
  const view = document.getElementById('view');
  const state = { q: '' };

  const deptTag = k => {
    const d = D.DEPTS[k];
    return `<span class="tag" style="--c:${d.color}">${d.icon} ${esc(d.name)}</span>`;
  };
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const sortedPosts = () => D.POSTS.slice().sort((a, b) => a.date < b.date ? 1 : -1);

  function chips(base, active) {
    const all = `<a class="chip ${!active ? 'on' : ''}" style="${!active ? 'background:#1C2230' : ''}" href="#/${base}">Todos</a>`;
    return all + Object.entries(D.DEPTS).map(([k, d]) =>
      `<a class="chip ${active === k ? 'on' : ''}" style="${active === k ? 'background:' + d.color : ''}" href="#/${base}${base ? '/' : 'dept/'}${k}">
        <span class="dot" style="background:${active === k ? '#fff' : d.color}"></span>${esc(d.name)}</a>`).join('');
  }

  function card(p) {
    const d = D.DEPTS[p.dept];
    const n = p.body.filter(b => b[0] === 'prompt').length;
    return `<a class="card" style="--c:${d.color}" href="#/post/${p.id}">
      <div class="meta">${deptTag(p.dept)}<span class="pill">${esc(p.level)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="meta"><span>${fmtDate(p.date)}</span>·<span>${p.minutes} min</span>·<span>💬 ${n} prompt${n === 1 ? "" : "s"}</span></div>
    </a>`;
  }

  function matches(text) { return !state.q || norm(text).includes(norm(state.q)); }

  function renderHome(dept) {
    const posts = sortedPosts().filter(p => (!dept || p.dept === dept) &&
      matches(p.title + ' ' + p.summary + ' ' + p.apps.join(' ') + ' ' + JSON.stringify(p.body)));
    const setup = !dept && !state.q ? D.POSTS.filter(p => p.dept === 'config') : [];
    const totalPrompts = ALL_PROMPTS.length;
    view.innerHTML = `
      ${!dept ? portalHTML() : ''}
      <h2 class="sec-h">Blog: tips y prompts de Copilot</h2>
      <div class="toolbar">
        <div class="chips">${chips('', dept)}</div>
        <input class="search" id="q" placeholder="Buscar: Excel, contratos, actas…" value="${esc(state.q)}">
      </div>
      ${setup.length ? `<h3 class="sec-h3">Empieza por la configuración</h3>
        <div class="grid">${setup.sort((a, b) => a.date < b.date ? -1 : 1).map(card).join('')}</div>
        <h3 class="sec-h3">Todos los artículos</h3>` : ''}
      ${posts.length ? `<div class="grid">${posts.filter(p => !setup.includes(p)).map(card).join('')}</div>`
        : '<div class="empty">No hay artículos que coincidan con la búsqueda.</div>'}`;
    bindSearch(() => renderHome(dept));
  }

  function portalHTML() {
    const PR = window.HUB_PROGRESS, LRN = window.COPILOT_LEARNING;
    const prof = PR ? PR.profile : {}, done = PR ? PR.done : {};
    const lvl = LRN ? LRN.levelOf(done, prof) : 0, L = LRN ? LRN.LEVELS[lvl] : { name: '', icon: '' };
    const learnPct = LRN ? LRN.totalPct(done, prof) : 0;
    const today = new Date(); const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const nextPost = D.POSTS.filter(p => p.date >= iso).sort((a, b) => a.date < b.date ? -1 : 1)[0];
    const pb = (p, c) => `<div class="pbar"><div style="width:${Math.round(p * 100)}%;background:${c}"></div></div>`;
    let nextStep;
    if (!prof.dept || !prof.role) nextStep = { t: 'Indica tu área y tu rol', h: '#/aprende', d: 'En "Mi perfil" de Aprende: así adaptamos tu itinerario.' };
    else if (lvl < 4) { const r = LRN.routesFor(prof).find(x => !LRN.routeDone(x, done)); nextStep = { t: 'Siguiente ruta: ' + r.title, h: '#/ruta/' + r.id, d: r.summary }; }
    else nextStep = { t: 'Comparte un prompt en la newsletter', h: '#/prompts', d: 'Ya eres Champion: ayuda a tu equipo.' };
    const shapes = ['c-navy q-tl', 'c-sun circle', 'c-mint half-b', 'c-coral circle', 'c-sky sq', 'c-navy ring', 'c-lilac half-r', 'c-mint q-br', 'c-sun sq'];
    return `<section class="hero campus-hero">
        <div class="hero-text">
          <span class="kicker">Formación interna · Campus Tecnológico</span>
          <img class="brand-logo" src="assets/castaner-logo.png" alt="Castañer">
          <h1>Aprende a trabajar mejor con la tecnología, <span>paso a paso</span>.</h1>
          <p>Un itinerario de Microsoft 365 Copilot adaptado a tu área y rol, con recursos de Microsoft Learn, formación en Business Central, y tips y prompts para ahorrar tiempo cada semana.</p>
          <div class="hero-cta"><a class="btn" href="${nextStep.h}">${esc(nextStep.t)} →</a><span class="small muted">${esc(nextStep.d)}</span></div>
          <div class="stats">
            <div class="stat"><b>${Math.round(learnPct * 100)}%</b><span>tu itinerario</span></div>
            <div class="stat"><b>${lvl}<small>/4</small></b><span>nivel · ${esc(L.name)}</span></div>
            <div class="stat"><b>${ALL_PROMPTS.length}</b><span>prompts listos</span></div>
          </div>
        </div>
        <div class="blocks" aria-hidden="true">${shapes.map(c => `<i class="${c}"></i>`).join('')}</div>
      </section>
      <div class="portal">
        ${HUB.LINKS.onboarding ? `<a class="tile" href="${HUB.LINKS.onboarding}" target="_blank" rel="noopener"><span class="ico c-sky"><i class="circle"></i></span><b>Onboarding IT ↗</b><span>Cuentas, seguridad y herramientas de tu puesto, en la app de onboarding.</span></a>` : ''}
        <a class="tile" href="#/aprende"><span class="ico c-mint"><i class="q-tl"></i></span><b>Aprende Copilot</b><span>${LRN ? LRN.routesFor(prof).length : ''} mini-rutas en 4 niveles con Microsoft Learn, prácticas y tests.</span>${pb(learnPct, 'var(--mint)')}</a>
        ${LRN && LRN.usesBC(prof) ? (() => { const bp = LRN.totalPct(done, prof, 'bc'); return `<a class="tile" href="#/aprende" data-scroll="bc"><span class="ico c-sky"><i class="sq"></i></span><b>Business Central</b><span>${LRN.routesFor(prof, 'bc').length} rutas: onboarding en el ERP y Copilot en Business Central.</span>${pb(bp, '#0E7C86')}</a>`; })() : ''}
        <a class="tile" href="#/novedades"><span class="ico c-lilac"><i class="half-r"></i></span><b>Novedades${window.NEWS_UI && window.NEWS_UI.unseenCount() ? ` <span class="st prog">${window.NEWS_UI.unseenCount()} nuevas</span>` : ''}</b><span>Cambios de Copilot y Microsoft 365 explicados para tu rol.</span></a>
        <a class="tile" href="#/prompts"><span class="ico c-coral"><i class="sq"></i></span><b>Biblioteca de prompts</b><span>${ALL_PROMPTS.length} prompts por área para tareas repetitivas.</span></a>
        <a class="tile" href="#/calendario"><span class="ico c-sun"><i class="ring"></i></span><b>Calendario</b><span>${nextPost ? 'Próximo: ' + esc(nextPost.title) : 'Publicaciones y ediciones de la newsletter.'}</span></a>
      </div>`;
  }

  function renderPrompts(dept) {
    const list = ALL_PROMPTS.filter(p => (!dept || p.post.dept === dept) && matches(p.t + ' ' + p.text + ' ' + p.app));
    view.innerHTML = `
      <h1 style="margin:0 0 6px;letter-spacing:-.02em">Biblioteca de prompts</h1>
      <p style="color:var(--ink-soft);margin:0 0 18px">${ALL_PROMPTS.length} prompts listos para copiar. Rellena lo que va entre <span style="background:#FFF3C4;padding:0 3px;border-radius:3px">[corchetes]</span> y guárdalos en tu Galería de prompts de Copilot.</p>
      <div class="toolbar">
        <div class="chips">${chips('prompts', dept)}</div>
        <input class="search" id="q" placeholder="Buscar prompt…" value="${esc(state.q)}">
      </div>
      ${list.length ? list.map(p => promptHTML(p, true)).join('') : '<div class="empty">Sin resultados.</div>'}`;
    bindSearch(() => renderPrompts(dept));
  }

  function bindSearch(rerender) {
    const q = document.getElementById('q');
    q.addEventListener('input', () => {
      state.q = q.value;
      const pos = q.selectionStart;
      rerender();
      const n = document.getElementById('q'); n.focus(); n.setSelectionRange(pos, pos);
    });
  }

  /* Iconos de los agentes (SVG propios, trazo blanco sobre color) */
  const AG_ICON = {
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    spark: '<path d="M4 5h11a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H9l-4 3v-3H4z"/><path d="M19 2v4M17 4h4"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    meeting: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 19c.3-2.6 2-4.5 4.5-4.5 2 0 3.5 1.5 3.5 4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
    check: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 9l2 2 4-4M8 16h8"/>',
    board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M5 8h2M11 8h2M17 8h2M11 12h2"/>'
  };
  const agIcon = (a, size) => `<span class="ag-ico" style="--c:${a.color};--s:${size || 44}px"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AG_ICON[a.icon]}</svg></span>`;
  const agCard = (k, compact) => { const a = D.AGENTS[k]; return compact
    ? `<a class="ag-chip" href="#/post/agentes-microsoft" data-ag="${k}">${agIcon(a, 34)}<span><b>${esc(a.name)}</b><small>${esc(a.where)}</small></span></a>`
    : `<div class="ag-card" id="ag-${k}">${agIcon(a)}<div><b>${esc(a.name)}</b> <span class="pill">${esc(a.where)}</span><p>${esc(a.short)}</p></div></div>`; };

  function block(b) {
    const [type, v] = b;
    switch (type) {
      case 'h': return `<h2>${v}</h2>`;
      case 'p': return `<p>${v}</p>`;
      case 'list': return `<ul>${v.map(i => `<li>${i}</li>`).join('')}</ul>`;
      case 'steps': return `<ol class="steps">${v.map(i => `<li>${i}</li>`).join('')}</ol>`;
      case 'tip': return `<div class="callout tip">💡 ${v}</div>`;
      case 'warn': return `<div class="callout warn">⚠️ ${v}</div>`;
      case 'agents': return `<div class="ag-grid">${(v === 'all' ? Object.keys(D.AGENTS) : v).map(k => agCard(k, true)).join('')}</div>`;
      case 'agentcards': return `<div class="ag-cards">${v.map(k => agCard(k)).join('')}</div>`;
      case 'agent': { const a = D.AGENTS[v]; return `<h2 class="ag-h" id="ag-${v}">${agIcon(a, 40)}<span>${esc(a.name)}<small>${esc(a.where)}</small></span></h2>`; }
      case 'prompt': {
        const ref = ALL_PROMPTS.find(p => p.text === v.text && p.t === v.t);
        return promptHTML(ref || v, false);
      }
    }
    return '';
  }

  function renderPost(id) {
    const p = D.POSTS.find(x => x.id === id);
    if (!p) { view.innerHTML = '<div class="empty">Artículo no encontrado. <a href="#/">Volver al blog</a></div>'; return; }
    const d = D.DEPTS[p.dept];
    const related = D.POSTS.filter(x => x.id !== p.id && x.dept === p.dept)
      .concat(D.POSTS.filter(x => x.dept === 'config' && x.id !== p.id)).slice(0, 5);
    const prompts = p.body.filter(b => b[0] === 'prompt').map(b => b[1].t);
    document.title = p.title + ' · Campus Tecnológico';
    view.innerHTML = `
      <a class="back" href="#/${p.dept === 'config' ? '' : 'dept/' + p.dept}">← ${p.dept === 'config' ? 'Blog' : esc(d.name)}</a>
      <div class="article-layout">
        <article class="article" style="--c:${d.color}">
          <div class="meta">${deptTag(p.dept)}<span class="pill">${esc(p.level)}</span><span>${fmtDate(p.date)} · ${p.minutes} min de lectura</span><span class="pill" title="Fecha de la última revisión del contenido">✔ Revisado ${fmtDate(p.reviewed || D.REVIEWED)}</span></div>
          <h1>${esc(p.title)}</h1>
          <p class="lead">${esc(p.summary)}</p>
          ${p.body.map(block).join('')}
        </article>
        <aside class="aside">
          <div class="box"><h4>Aplicaciones</h4>${p.apps.map(a => `<span class="pill" style="display:inline-block;margin:2px">${esc(a)}</span>`).join('')}</div>
          ${prompts.length ? `<div class="box"><h4>${prompts.length} prompts en este artículo</h4>${prompts.map(t => `<div style="padding:3px 0">💬 ${esc(t)}</div>`).join('')}</div>` : ''}
          <div class="box"><h4>Sigue leyendo</h4>${related.map(r => `<a href="#/post/${r.id}">${D.DEPTS[r.dept].icon} ${esc(r.title)}</a>`).join('')}</div>
          <button class="btn ghost" data-print>🖨️ Imprimir / PDF</button>
        </aside>
      </div>`;
    window.scrollTo(0, 0);
  }


  /* ---------- Calendario de publicaciones ---------- */
  const calState = { ym: null };
  const pad = n => String(n).padStart(2, '0');
  const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

  function calItems() {
    const items = D.POSTS.map(p => ({ date: p.date, kind: 'post', id: p.id, title: p.title, dept: p.dept }));
    D.EDITIONS.forEach(e => items.push({ date: e.date, kind: 'nl', n: e.n, title: e.theme, featured: e.featured }));
    return items.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.kind === 'nl' ? -1 : 1));
  }

  function evChip(it, today) {
    const past = it.date <= today;
    if (it.kind === 'nl') return `<a class="ev nl ${past ? 'past' : ''}" href="#/post/${it.featured}" title="Newsletter nº ${it.n}: ${esc(it.title)}">✉️ Nº ${it.n} · ${esc(it.title)}</a>`;
    const d = D.DEPTS[it.dept];
    return `<a class="ev ${past ? 'past' : ''}" style="--c:${d.color}" href="#/post/${it.id}" title="${esc(it.title)}">${d.icon} ${esc(it.title)}</a>`;
  }

  function renderCalendar() {
    const today = localISO(new Date());
    const items = calItems();
    if (!calState.ym) {
      const next = items.find(i => i.date >= today) || items[items.length - 1];
      calState.ym = next.date.slice(0, 7);
    }
    const [Y, M] = calState.ym.split('-').map(Number);
    const first = new Date(Y, M - 1, 1);
    const start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7)); // lunes
    const byDate = {};
    items.forEach(i => (byDate[i.date] = byDate[i.date] || []).push(i));
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const iso = localISO(d), out = d.getMonth() !== M - 1;
      if (i >= 35 && out) break;
      cells += `<div class="day ${out ? 'out' : ''} ${iso === today ? 'today' : ''} ${(d.getDay() % 6 === 0) ? 'we' : ''}">
        <span class="dn">${d.getDate()}</span>${(byDate[iso] || []).map(it => evChip(it, today)).join('')}</div>`;
    }
    const upcoming = items.filter(i => i.date >= today);
    const published = items.filter(i => i.date < today);
    const row = it => {
      const status = it.date <= today ? '<span class="st ok">Publicado</span>' : '<span class="st prog">Programado</span>';
      const what = it.kind === 'nl'
        ? `<span class="tag" style="--c:#1C2230">✉️ Newsletter nº ${it.n}</span>`
        : `<span class="tag" style="--c:${D.DEPTS[it.dept].color}">${D.DEPTS[it.dept].icon} ${esc(D.DEPTS[it.dept].name)}</span>`;
      const link = '#/post/' + (it.kind === 'nl' ? it.featured : it.id);
      return `<tr><td class="nw">${fmtDate(it.date)}</td><td>${what}</td><td><a href="${link}">${esc(it.title)}</a></td><td>${status}</td></tr>`;
    };
    view.innerHTML = `
      <div class="cal-head">
        <div><h1 style="margin:0;letter-spacing:-.02em">Calendario de publicaciones</h1>
          <p style="color:var(--ink-soft);margin:4px 0 0">${upcoming.length} publicaciones programadas · ${published.length} ya publicadas. Artículos del blog y ediciones de la newsletter.</p></div>
        <div class="cal-nav">
          <button class="btn ghost sm" data-cal="-1" aria-label="Mes anterior">←</button>
          <b>${MONTHS[M - 1]} ${Y}</b>
          <button class="btn ghost sm" data-cal="1" aria-label="Mes siguiente">→</button>
          <button class="btn ghost sm" data-cal="0">Hoy</button>
          <button class="btn sm" id="ics">📅 Añadir a Outlook</button>
        </div>
      </div>
      <div class="legend-row"><span class="ev nl">✉️ Newsletter</span>${Object.entries(D.DEPTS).map(([k, d]) => `<span class="ev" style="--c:${d.color}">${d.icon} ${esc(d.name)}</span>`).join('')}<span class="ev past">Publicado</span></div>
      <div class="month">
        ${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(n => `<div class="dow">${n}</div>`).join('')}
        ${cells}
      </div>
      <div class="section-title">Próximas publicaciones</div>
      <div class="scroll"><table class="cal">${upcoming.map(row).join('') || '<tr><td>No hay publicaciones programadas.</td></tr>'}</table></div>
      ${published.length ? `<details style="margin-top:16px"><summary style="cursor:pointer;font-weight:600">Ya publicadas (${published.length})</summary>
        <div class="scroll" style="margin-top:10px"><table class="cal">${published.slice().reverse().map(row).join('')}</table></div></details>` : ''}`;
  }

  function icsFile() {
    const base = location.origin.startsWith('http') ? location.origin : '';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const escI = s => s.replace(/[\;,]/g, m => '\\' + m);
    const ev = calItems().map(it => {
      const d = it.date.replace(/-/g, '');
      const title = it.kind === 'nl' ? `Newsletter Copilot Hub nº ${it.n}: ${it.title}` : `Copilot Hub · ${D.DEPTS[it.dept].name}: ${it.title}`;
      const url = base + '/#/post/' + (it.kind === 'nl' ? it.featured : it.id);
      return ['BEGIN:VEVENT', `UID:${it.kind}-${it.id || it.n}@copilot-hub`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`,
        `SUMMARY:${escI(title)}`, `URL:${url}`, `DESCRIPTION:${escI(url)}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'].join('\r\n');
    });
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Copilot Hub//ES', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Copilot Hub', ...ev, 'END:VCALENDAR'].join('\r\n');
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cal]');
    if (b) {
      const step = +b.dataset.cal;
      if (step === 0) calState.ym = localISO(new Date()).slice(0, 7);
      else { const [y, m] = calState.ym.split('-').map(Number); const d = new Date(y, m - 1 + step, 1); calState.ym = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; }
      renderCalendar();
    }
    if (e.target.closest('#ics')) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([icsFile()], { type: 'text/calendar' }));
      a.download = 'copilot-hub-calendario.ics'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
  });

  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [a, b] = h.split('/');
    document.querySelectorAll('.nav a').forEach(n => n.classList.toggle('on',
      (n.dataset.r === 'blog' && (a === '' || a === 'dept' || a === 'post')) || (n.dataset.r === 'aprende' && a === 'ruta') || n.dataset.r === a));
    if (a !== 'post') document.title = 'Campus Tecnológico · Formación interna';
    if (window.LEARN_UI && a !== 'aprende' && a !== 'ruta') window.LEARN_UI.clear();
    if (window.NEWS_UI && a !== 'novedades') window.NEWS_UI.clear();
    if (a === 'novedades') return window.NEWS_UI.render(view);
    if (a === 'onboarding' && HUB.LINKS.onboarding) { location.href = HUB.LINKS.onboarding; return; }
    if (a === 'aprende') return window.LEARN_UI.renderLearn(view);
    if (a === 'ruta') return window.LEARN_UI.renderRoute(view, b);
    if (a === 'calendario') return renderCalendar();
    if (a === 'post') return renderPost(b);
    if (a === 'prompts') return renderPrompts(b && D.DEPTS[b] ? b : null);
    if (a === 'dept' && D.DEPTS[b]) return renderHome(b);
    renderHome(null);
  }

  document.addEventListener('click', e => {
    if (e.target.closest('[data-print]')) window.print();
    const ag = e.target.closest('[data-ag]');
    if (ag && location.hash === '#/post/agentes-microsoft') { e.preventDefault(); const t = document.getElementById('ag-' + ag.dataset.ag); t && t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });
  if (window.HUB_PROGRESS) window.HUB_PROGRESS.onChange(() => { if (/^#?\/?$/.test(location.hash)) renderHome(null); });
  window.addEventListener('hashchange', () => { state.q = ''; route(); });
  route();
})();
