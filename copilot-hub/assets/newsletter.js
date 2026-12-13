/* Generador de newsletter: HTML compatible con Outlook (tablas + estilos en línea) */
(function () {
  const { D, esc, fmtDate, ALL_PROMPTS, toast, copyText } = window.HUB;
  const $ = id => document.getElementById(id);
  const AREAS = ['rrhh', 'legal', 'finanzas', 'comercial', 'operaciones', 'marketing', 'digital', 'bc', 'general'];
  const DEFAULT_ON = AREAS.filter(a => a !== 'general');
  const store = {
    get: k => { try { return localStorage.getItem('copilothub.' + k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem('copilothub.' + k, v); } catch (e) {} }
  };
  const today = new Date().toISOString().slice(0, 10);
  const nextEd = D.EDITIONS.find(e => e.date >= today) || D.EDITIONS[D.EDITIONS.length - 1];
  const intros = {}; // intros editadas por edición

  // ---------- Controles ----------
  $('ed').innerHTML = D.EDITIONS.map(e =>
    `<option value="${e.n}">Nº ${e.n} · ${fmtDate(e.date)} — ${esc(e.theme)}</option>`).join('');
  $('ed').value = nextEd.n;
  $('depts').innerHTML = AREAS.map(a =>
    `<label><input type="checkbox" value="${a}" ${DEFAULT_ON.includes(a) ? 'checked' : ''}> ${D.DEPTS[a].icon} ${esc(D.DEPTS[a].name)}</label>`).join('');
  $('base').value = store.get('base') || (location.origin.startsWith('http') ? location.origin : '');
  $('sender').value = store.get('sender') || 'Equipo Digital';

  const edition = () => D.EDITIONS.find(e => e.n === +$('ed').value);
  const selectedAreas = () => [...$('depts').querySelectorAll('input:checked')].map(i => i.value);
  const baseUrl = () => ($('base').value.trim() || '').replace(/\/+$/, '');
  const postUrl = id => `${baseUrl()}/#/post/${id}`;

  // Un prompt distinto por área en cada edición (rotación determinista)
  function areaPrompt(area, n) {
    const list = ALL_PROMPTS.filter(p => p.post.dept === area);
    return list.length ? list[(n - 1) % list.length] : null;
  }

  // Novedad de la edición: la más reciente publicada antes de la fecha de envío, sin repetir entre ediciones
  function newsFor(e) {
    const N = window.COPILOT_NEWS; if (!N || !$('incNews').checked) return null;
    const items = N.items.slice().sort((a, b) => a.date < b.date ? 1 : -1);
    const idx = D.EDITIONS.indexOf(e);
    return items[idx % items.length] || null;
  }

  // ---------- Plantilla de email ----------
  const F = "font-family:'Segoe UI',Arial,Helvetica,sans-serif;";
  const nl2br = s => esc(s).replace(/\n/g, '<br>');
  const phs = s => nl2br(s).replace(/\[([^\]]*)\]/g, '<span style="background:#FFF3C4;color:#6B5300;">[$1]</span>');

  function promptBox(p) {
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #E4E6E0;border-radius:8px;background:#FBFBFA;">
      <tr><td style="padding:12px 14px;${F}font-size:13px;line-height:1.55;color:#2A3040;font-family:Consolas,'Courier New',monospace;">${phs(p.text)}</td></tr>
    </table>`;
  }

  function buildEmail() {
    const e = edition();
    const featured = D.POSTS.find(p => p.id === e.featured);
    const fd = D.DEPTS[featured.dept];
    const weekPrompt = ALL_PROMPTS.find(p => p.post.id === featured.id);
    const intro = intros[e.n] != null ? intros[e.n] : e.intro;
    const areas = selectedAreas();
    const news = newsFor(e);

    const areaRows = areas.map(a => {
      const p = areaPrompt(a, e.n); if (!p) return '';
      const d = D.DEPTS[a];
      return `<tr><td style="padding:0 32px 22px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr><td style="border-left:4px solid ${d.color};padding:2px 0 2px 14px;">
            <div style="${F}font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${d.color};">${d.icon} ${esc(d.name)}</div>
            <div style="${F}font-size:16px;font-weight:700;color:#1C2230;margin:3px 0 4px;">${esc(p.t)}</div>
            <div style="${F}font-size:12.5px;color:#5B6272;margin-bottom:10px;">${esc(p.app)}${p.save ? ' · ⏱ ahorro estimado: ' + esc(p.save) : ''}</div>
            ${promptBox(p)}
            <div style="${F}font-size:13px;margin-top:8px;"><a href="${esc(postUrl(p.post.id))}" style="color:#2F6F8F;font-weight:600;text-decoration:none;">Más prompts de ${esc(d.name)} →</a></div>
          </td></tr>
        </table>
      </td></tr>`;
    }).join('');

    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject())}</title></head>
<body style="margin:0;padding:0;background:#E9EAE6;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#E9EAE6;"><tr><td align="center" style="padding:0;">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:640px;max-width:100%;background:#FFFFFF;border-radius:10px;overflow:hidden;">
  <tr><td style="background:#1E2A78;padding:22px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="${F}font-size:20px;font-weight:700;color:#FFFFFF;">Campus Tecnológico <span style="color:#FFB81C">●</span></td>
      <td align="right" style="${F}font-size:12px;color:#C9CDD6;">Newsletter nº ${e.n}<br>${fmtDate(e.date)}</td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:30px 32px 8px;">
    <div style="${F}font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5B6272;">Tema de la semana</div>
    <div style="${F}font-size:26px;line-height:1.2;font-weight:700;color:#1C2230;margin:6px 0 12px;">${esc(e.theme)}</div>
    <div style="${F}font-size:15px;line-height:1.6;color:#2A3040;">${nl2br(intro)}</div>
  </td></tr>
  <tr><td style="padding:18px 32px 8px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F4F5F2;border-radius:10px;border-top:4px solid ${fd.color};">
      <tr><td style="padding:20px 22px;">
        <div style="${F}font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${fd.color};">📌 Artículo destacado · ${esc(fd.name)} · ${featured.minutes} min</div>
        <div style="${F}font-size:19px;font-weight:700;color:#1C2230;margin:6px 0 8px;">${esc(featured.title)}</div>
        <div style="${F}font-size:14px;line-height:1.55;color:#5B6272;margin-bottom:16px;">${esc(featured.summary)}</div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#1E2A78;border-radius:999px;">
          <a href="${esc(postUrl(featured.id))}" style="display:inline-block;padding:11px 20px;${F}font-size:14px;font-weight:600;color:#FFFFFF;text-decoration:none;">Leer el artículo →</a>
        </td></tr></table>
      </td></tr>
    </table>
  </td></tr>
  ${news ? `<tr><td style="padding:22px 32px 6px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #E4E6E0;border-left:4px solid #6B4FA0;border-radius:8px;">
      <tr><td style="padding:14px 16px;">
        <div style="${F}font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#6B4FA0;">🆕 Novedad · ${esc(news.product)}</div>
        <div style="${F}font-size:16px;font-weight:700;color:#1C2230;margin:4px 0 6px;">${esc(news.title)}</div>
        <div style="${F}font-size:14px;line-height:1.55;color:#2A3040;">${esc(news.summary)}</div>
        <div style="${F}font-size:13.5px;line-height:1.55;color:#2A3040;margin-top:8px;"><b>Qué hacer:</b> ${esc(news.action)}</div>
        <div style="${F}font-size:13px;margin-top:8px;"><a href="${esc(baseUrl())}/#/novedades" style="color:#2F6F8F;font-weight:600;text-decoration:none;">Todas las novedades →</a></div>
      </td></tr>
    </table>
  </td></tr>` : ''}
  ${weekPrompt ? `<tr><td style="padding:22px 32px 6px;">
    <div style="${F}font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5B6272;margin-bottom:6px;">💬 Prompt de la semana</div>
    <div style="${F}font-size:16px;font-weight:700;color:#1C2230;margin-bottom:10px;">${esc(weekPrompt.t)} <span style="font-weight:400;font-size:13px;color:#5B6272;">· ${esc(weekPrompt.app)}</span></div>
    ${promptBox(weekPrompt)}
    <div style="${F}font-size:12.5px;color:#5B6272;margin-top:8px;">Copia el texto, pégalo en Copilot y sustituye lo que va entre <span style="background:#FFF3C4;color:#6B5300;">[corchetes]</span>.</div>
  </td></tr>` : ''}
  ${areaRows ? `<tr><td style="padding:26px 32px 14px;">
    <div style="${F}font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5B6272;">🎯 Un prompt para cada área</div>
  </td></tr>${areaRows}` : ''}
  <tr><td style="padding:10px 32px 28px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E4E6E0;"><tr><td style="padding-top:18px;${F}font-size:13.5px;line-height:1.6;color:#5B6272;">
      ¿Te ha ahorrado tiempo algún prompt? ¿Tienes uno mejor? Responde a este correo y lo compartimos en la próxima edición.<br>
      <a href="${esc(baseUrl())}/#/prompts" style="color:#2F6F8F;font-weight:600;text-decoration:none;">Ver todos los prompts</a> ·
      <a href="${esc(baseUrl())}/#/" style="color:#2F6F8F;font-weight:600;text-decoration:none;">Ir al blog</a><br><br>
      ${esc($('sender').value || '')}
    </td></tr></table>
  </td></tr>
</table>
</td></tr></table>
</body></html>`;
    return html;
  }

  function subject() {
    const e = edition();
    return `✨ Copilot Hub nº ${e.n}: ${e.theme}`;
  }

  function plainText() {
    const e = edition();
    const featured = D.POSTS.find(p => p.id === e.featured);
    const lines = [subject(), '', intros[e.n] != null ? intros[e.n] : e.intro, '',
      'Artículo destacado: ' + featured.title, postUrl(featured.id), ''];
    selectedAreas().forEach(a => {
      const p = areaPrompt(a, e.n); if (!p) return;
      lines.push(`[${D.DEPTS[a].name}] ${p.t}`, p.text, '');
    });
    return lines.join('\n');
  }

  // ---------- Render ----------
  function render() {
    const e = edition();
    $('intro').value = intros[e.n] != null ? intros[e.n] : e.intro;
    update();
  }
  function update() {
    const html = buildEmail();
    $('subj').textContent = subject();
    // Vista previa: solo el contenido del body
    $('preview').innerHTML = html.replace(/^[\s\S]*<body[^>]*>/, '').replace(/<\/body>[\s\S]*$/, '');
    renderCalendar();
  }

  function renderCalendar() {
    const cur = +$('ed').value;
    $('cal').innerHTML = `<tr><th>Nº</th><th>Fecha</th><th>Tema</th><th>Artículo destacado</th><th>Área</th></tr>` +
      D.EDITIONS.map(e => {
        const p = D.POSTS.find(x => x.id === e.featured), d = D.DEPTS[p.dept];
        const cls = e.n === nextEd.n ? 'next' : (e.date < today ? 'past' : '');
        return `<tr class="${cls}" data-n="${e.n}" style="${e.n === cur ? 'outline:2px solid #2F6F8F;outline-offset:-2px' : ''}">
          <td><b>${e.n}</b></td><td>${fmtDate(e.date)}</td><td>${esc(e.theme)}</td>
          <td><a href="index.html#/post/${p.id}">${esc(p.title)}</a></td>
          <td><span class="tag" style="--c:${d.color}">${d.icon} ${esc(d.name)}</span></td></tr>`;
      }).join('');
  }

  // ---------- Eventos ----------
  $('ed').addEventListener('change', render);
  $('intro').addEventListener('input', () => { intros[edition().n] = $('intro').value; update(); });
  $('depts').addEventListener('change', update);
  $('incNews').addEventListener('change', update);
  $('base').addEventListener('input', () => { store.set('base', $('base').value); update(); });
  $('sender').addEventListener('input', () => { store.set('sender', $('sender').value); update(); });
  $('cal').addEventListener('click', ev => {
    const tr = ev.target.closest('tr[data-n]');
    if (!tr || ev.target.closest('a')) return;
    $('ed').value = tr.dataset.n; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('copyHtml').addEventListener('click', async () => {
    const ok = await copyText(plainText(), buildEmail());
    toast(ok ? 'Copiado. Abre un correo nuevo en Outlook y pega (Ctrl+V).' : 'No se pudo copiar');
  });
  $('copySubject').addEventListener('click', async () => {
    const ok = await copyText(subject());
    toast(ok ? 'Asunto copiado' : 'No se pudo copiar');
  });
  $('download').addEventListener('click', () => {
    const blob = new Blob([buildEmail()], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `copilot-hub-newsletter-${String(edition().n).padStart(2, '0')}.html`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  render();
})();
