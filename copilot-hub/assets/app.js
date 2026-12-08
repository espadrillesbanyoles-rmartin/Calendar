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
      ${!dept ? `<section class="hero">
        <div>
          <h1>Copilot para dirección: tips, configuración y prompts que ahorran tiempo</h1>
          <p>Un artículo práctico cada semana para RRHH, Legal, Finanzas, Comercial, Operaciones, Marketing y Digital. Desde dejar Copilot bien configurado hasta automatizar las tareas repetitivas de cada área.</p>
          <a class="btn" href="#/post/primeros-pasos">🚀 Empieza por aquí</a>
          <a class="btn ghost" href="#/prompts">Biblioteca de prompts</a>
        </div>
        <div class="stats">
          <div class="stat"><b>${D.POSTS.length}</b><span>artículos</span></div>
          <div class="stat"><b>${totalPrompts}</b><span>prompts listos</span></div>
          <div class="stat"><b>${Object.keys(D.DEPTS).length - 2}</b><span>áreas</span></div>
        </div>
      </section>` : ''}
      <div class="toolbar">
        <div class="chips">${chips('', dept)}</div>
        <input class="search" id="q" placeholder="Buscar: Excel, contratos, actas…" value="${esc(state.q)}">
      </div>
      ${setup.length ? `<div class="section-title">⚙️ Ruta de configuración — empieza por estos</div>
        <div class="grid">${setup.sort((a, b) => a.date < b.date ? -1 : 1).map(card).join('')}</div>
        <div class="section-title">Todos los artículos</div>` : ''}
      ${posts.length ? `<div class="grid">${posts.filter(p => !setup.includes(p)).map(card).join('')}</div>`
        : '<div class="empty">No hay artículos que coincidan con la búsqueda.</div>'}`;
    bindSearch(() => renderHome(dept));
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

  function block(b) {
    const [type, v] = b;
    switch (type) {
      case 'h': return `<h2>${v}</h2>`;
      case 'p': return `<p>${v}</p>`;
      case 'list': return `<ul>${v.map(i => `<li>${i}</li>`).join('')}</ul>`;
      case 'steps': return `<ol class="steps">${v.map(i => `<li>${i}</li>`).join('')}</ol>`;
      case 'tip': return `<div class="callout tip">💡 ${v}</div>`;
      case 'warn': return `<div class="callout warn">⚠️ ${v}</div>`;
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
    document.title = p.title + ' · Copilot Hub';
    view.innerHTML = `
      <a class="back" href="#/${p.dept === 'config' ? '' : 'dept/' + p.dept}">← ${p.dept === 'config' ? 'Blog' : esc(d.name)}</a>
      <div class="article-layout">
        <article class="article" style="--c:${d.color}">
          <div class="meta">${deptTag(p.dept)}<span class="pill">${esc(p.level)}</span><span>${fmtDate(p.date)} · ${p.minutes} min de lectura</span></div>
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

  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [a, b] = h.split('/');
    document.querySelectorAll('.nav a').forEach(n => n.classList.toggle('on',
      (n.dataset.r === 'blog' && (a === '' || a === 'dept' || a === 'post')) || n.dataset.r === a));
    if (a !== 'post') document.title = 'Copilot Hub · Tips para dirección';
    if (a === 'post') return renderPost(b);
    if (a === 'prompts') return renderPrompts(b && D.DEPTS[b] ? b : null);
    if (a === 'dept' && D.DEPTS[b]) return renderHome(b);
    renderHome(null);
  }

  document.addEventListener('click', e => { if (e.target.closest('[data-print]')) window.print(); });
  window.addEventListener('hashchange', () => { state.q = ''; route(); });
  route();
})();
