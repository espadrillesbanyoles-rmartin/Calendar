/* Novedades (#/novedades): cambios de Copilot y Microsoft 365 explicados por rol y área */
(function () {
  const { D, esc, fmtDate } = window.HUB;
  const N = window.COPILOT_NEWS;
  const PR = window.HUB_PROGRESS;
  const KEY = 'copilothub.news.seen';
  const STATUS = {
    ga:      { label: 'Disponible',       color: '#2E8B57' },
    rollout: { label: 'En despliegue',    color: '#2F6F8F' },
    preview: { label: 'Vista previa / Frontier', color: '#6B4FA0' },
    change:  { label: 'Cambio de licencias o límites', color: '#E0703F' }
  };
  const WHO = { all: 'Todos', director: '⭐ Directores', staff: '👤 Staff', it: '🛠️ IT' };
  let view, active = false, filter = 'mine', seenAtOpen = null;

  const lastSeen = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const markSeen = () => { try { localStorage.setItem(KEY, N.items.reduce((m, i) => i.date > m ? i.date : m, '')); } catch (e) {} };
  const sorted = () => N.items.slice().sort((a, b) => a.date < b.date ? 1 : -1);
  function forMe(item) {
    const p = (PR && PR.profile) || {};
    return item.who.includes('all') || item.who.includes(p.role) || item.who.includes(p.dept) || (p.dept === 'digital' && item.who.includes('it'));
  }
  const unseenCount = () => { const s = lastSeen(); return N.items.filter(i => i.date > s).length; };
  const whoLabel = w => WHO[w] || (D.DEPTS[w] ? D.DEPTS[w].icon + ' ' + D.DEPTS[w].name : w);

  function render() {
    active = true;
    if (seenAtOpen === null) seenAtOpen = lastSeen();
    const items = sorted().filter(i => filter === 'all' || (filter === 'mine' ? forMe(i) : i.status === filter));
    const chip = (k, l, c) => `<a class="chip ${filter === k ? 'on' : ''}" style="${filter === k ? 'background:' + (c || '#1C2230') : ''}" href="#" data-nf="${k}">${l}</a>`;
    view.innerHTML = `
      <div class="cal-head">
        <div><h1 style="margin:0;letter-spacing:-.02em">Novedades de Copilot y Microsoft 365</h1>
          <p class="muted" style="margin:4px 0 0">Qué ha cambiado, a quién afecta y qué tienes que hacer. Revisado el <b>${fmtDate(N.reviewed)}</b> por el equipo de Formación y Digital.</p></div>
      </div>
      <div class="chips" style="margin:14px 0">${chip('mine', 'Para mí')}${chip('all', 'Todas')}${Object.entries(STATUS).map(([k, s]) => chip(k, s.label, s.color)).join('')}</div>
      ${filter === 'mine' && !(PR && PR.profile.role) ? '<div class="callout warn small">Indica tu área y rol en <a href="#/aprende" data-goprofile>Mi perfil</a> para ver solo lo que te afecta.</div>' : ''}
      <div class="news">${items.map(i => {
        const st = STATUS[i.status], isNew = i.date > seenAtOpen;
        return `<article class="news-item" style="--c:${st.color}">
          <div class="meta"><span class="tag" style="--c:${st.color}">${st.label}</span><span class="pill">${esc(i.product)}</span><span>${fmtDate(i.date)}</span>${isNew ? '<span class="st prog">Nuevo</span>' : ''}</div>
          <h3>${esc(i.title)}</h3>
          <p>${esc(i.summary)}</p>
          <div class="ni-grid">
            <div><b>Qué significa para ti</b><p>${esc(i.impact)}</p></div>
            <div><b>Qué hacer</b><p>${esc(i.action)}</p></div>
          </div>
          <div class="meta">Afecta a: ${i.who.map(w => `<span class="pill">${esc(whoLabel(w))}</span>`).join('')}
            <span style="margin-left:auto;display:flex;gap:10px">
              ${i.post ? `<a href="#/post/${i.post}">Leer artículo →</a>` : ''}${i.route ? `<a href="#/ruta/${i.route}">Hacer la ruta →</a>` : ''}
              <a href="${esc(i.source)}" target="_blank" rel="noopener">Fuente ↗</a></span></div>
        </article>`;
      }).join('') || '<div class="empty">No hay novedades con este filtro.</div>'}</div>
      <p class="small muted" style="margin-top:18px">La disponibilidad real depende de tu licencia, del canal de actualización de la empresa y de lo que active IT. Si algo no te aparece, consulta a IT antes de abrir una incidencia.</p>`;
    markSeen();
  }

  document.addEventListener('click', e => {
    if (!active) return;
    const f = e.target.closest('[data-nf]');
    if (f) { e.preventDefault(); filter = f.dataset.nf; render(); }
  });
  if (PR) PR.onChange(() => { if (active) render(); });
  window.NEWS_UI = { render: v => { view = v; render(); }, clear: () => { active = false; seenAtOpen = null; }, unseenCount };
})();
