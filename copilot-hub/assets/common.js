/* Utilidades compartidas por el blog y el generador de newsletter */
(function () {
  const D = window.COPILOT_DATA;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const highlight = s => esc(s).replace(/\[([^\]]*)\]/g, '<span class="ph">[$1]</span>');
  const fmtDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

  // Todos los prompts de todos los artículos, con referencia a su artículo
  const ALL_PROMPTS = [];
  // id estable = <id del artículo>-<nº de prompt dentro del artículo> (no cambia al añadir otros artículos)
  D.POSTS.forEach(post => { let k = 0; post.body.forEach(b => {
    if (b[0] === 'prompt') ALL_PROMPTS.push(Object.assign({ post, id: post.id + '-' + (++k) }, b[1]));
  }); });
  const PROMPT_TEXT = {};
  ALL_PROMPTS.forEach(p => { PROMPT_TEXT[p.id] = p.text; });

  function toast(msg) {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
  }

  async function copyText(text, html) {
    try {
      if (html && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([text], { type: 'text/plain' })
        })]);
      } else {
        await navigator.clipboard.writeText(text);
      }
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove();
      return ok;
    }
  }

  function promptHTML(p, withSource) {
    const id = p.id || ('p' + Math.random().toString(36).slice(2));
    PROMPT_TEXT[id] = p.text;
    return `<div class="prompt">
      <div class="prompt-head">
        <span class="t">💬 ${esc(p.t)}</span>
        <span class="app">${esc(p.app)}</span>
        ${p.save ? `<span class="save" title="Ahorro estimado">⏱ ${esc(p.save)}</span>` : ''}
        <button class="copy" data-copy="${esc(id)}">Copiar</button>
      </div>
      <pre>${highlight(p.text)}</pre>
      ${p.origin ? `<div class="src admin-only">🔒 Origen (solo admin): <a href="${esc(p.origin)}" target="_blank" rel="noopener">${esc(p.origin.replace(/^https?:\/\/(www\.)?/, ''))}</a></div>` : ''}
      ${withSource && p.post ? `<div class="src">De: <a href="#/post/${p.post.id}">${esc(p.post.title)}</a></div>` : ''}
    </div>`;
  }

  // Delegación global para los botones "Copiar"
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const ok = await copyText(PROMPT_TEXT[b.dataset.copy] || '');
    b.classList.add('ok'); b.textContent = ok ? '✓ Copiado' : 'Error';
    toast(ok ? 'Prompt copiado. Pégalo en Copilot y rellena los [corchetes].' : 'No se pudo copiar');
    setTimeout(() => { b.classList.remove('ok'); b.textContent = 'Copiar'; }, 1600);
  });

  // Usuario autenticado (Azure Static Web Apps expone /.auth/me)
  /* Enlaces a otras apps internas. El Onboarding IT es ahora una app aparte:
     pon aquí su URL y aparecerá en el menú y en el inicio (vacío = oculto). */
  const LINKS = {
    onboarding: ''   // p. ej. 'https://onboarding.empresa.com'
  };
  function applyLinks() {
    document.querySelectorAll('[data-ext]').forEach(a => {
      const u = LINKS[a.dataset.ext];
      if (u) { a.href = u; a.hidden = false; } else a.remove();
    });
  }
  document.addEventListener('DOMContentLoaded', applyLinks);

  async function loadUser() {
    const el = document.getElementById('user');
    if (!el) return;
    try {
      const r = await fetch('/.auth/me', { cache: 'no-store' });
      if (!r.ok) throw 0;
      const { clientPrincipal } = await r.json();
      if (clientPrincipal) {
        const roles = clientPrincipal.userRoles || [];
        const isAdmin = roles.includes('admin'), isTraining = isAdmin || roles.includes('formacion');
        document.body.classList.toggle('is-admin', isAdmin);
        el.innerHTML = `${isTraining ? '<a href="/formacion.html">🎓 Formación</a>' : ''}${isAdmin ? '<a href="/newsletter.html">✉️ Newsletter</a><a href="/admin.html">📈 Admin</a>' : ''}<span>👤 ${esc(clientPrincipal.userDetails)}</span><a href="/.auth/logout?post_logout_redirect_uri=/">Salir</a>`;
      }
    } catch (e) {
      // Fuera de Azure (local / vista previa): enlace al panel con datos de ejemplo
      document.body.classList.add('is-admin');
      el.innerHTML = '<a href="formacion.html">🎓 Formación (demo)</a><a href="newsletter.html">✉️ Newsletter (demo)</a><a href="admin.html">📈 Admin (demo)</a>';
    }
  }
  document.addEventListener('DOMContentLoaded', loadUser);

  window.HUB = { D, esc, highlight, fmtDate, ALL_PROMPTS, toast, copyText, promptHTML, LINKS, applyLinks };
})();
