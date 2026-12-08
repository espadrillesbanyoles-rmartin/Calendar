/* Evidencias de Microsoft Learn (certificado, insignia o trofeo).
   POST /api/evidence          { route, step, filename, contentType, data (base64) } → sube y marca el paso como completado (pendiente de validar)
   GET  /api/evidence?route=&step=[&user=]  → descarga la evidencia (propia; ?user= solo para formacion/admin)
   POST /api/evidence-review   { user, route, step, decision: 'approved'|'rejected', note }  (formacion/admin) */
const { app } = require('@azure/functions');
const { table, principal, json, hasRole, evidenceContainer, userHash, LEARN_STEPS } = require('../shared');

const TABLE = 'copilothubprogress';
const MAX = 3 * 1024 * 1024;
const TYPES = { 'application/pdf': 'pdf', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
const ID = /^[a-z0-9\-]{1,40}$/;
const EMAIL = /^[^\s@'"<>]{1,100}@[^\s@'"<>]{1,100}$/;

function sniff(buf) { // comprueba el tipo real del archivo por su firma
  if (buf.slice(0, 4).toString('latin1') === '%PDF') return 'application/pdf';
  if (buf[0] === 0x89 && buf.slice(1, 4).toString('latin1') === 'PNG') return 'image/png';
  if (buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF) return 'image/jpeg';
  if (buf.slice(0, 4).toString('latin1') === 'RIFF' && buf.slice(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
  return null;
}
const safeName = n => String(n || 'evidencia').replace(/[^\w.\- ()áéíóúñÁÉÍÓÚÑ]/g, '_').slice(0, 120);

app.http('evidence', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'evidence',
  handler: async (request, context) => {
    const user = principal(request);
    if (!user) return json(401, { error: 'No autenticado' });
    const me = String(user.userDetails).toLowerCase().slice(0, 200);

    try {
      if (request.method === 'GET') {
        const route = request.query.get('route'), step = request.query.get('step');
        let owner = (request.query.get('user') || me).toLowerCase();
        if (!ID.test(String(route)) || !ID.test(String(step)) || !EMAIL.test(owner)) return json(400, { error: 'Parámetros no válidos' });
        if (owner !== me && !hasRole(user, ['formacion', 'admin'])) return json(403, { error: 'Sin permiso' });
        const t = await table(TABLE);
        let ev; try { ev = await t.getEntity(owner, `ev|${route}:${step}`); } catch (e) { if (e.statusCode === 404) return json(404, { error: 'Sin evidencia' }); throw e; }
        const blob = (await evidenceContainer()).getBlockBlobClient(ev.blob);
        const buf = await blob.downloadToBuffer();
        return {
          status: 200, body: buf,
          headers: {
            'Content-Type': ev.contentType, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff',
            'Content-Disposition': `inline; filename="${safeName(ev.filename).replace(/"/g, '')}"`,
            'Content-Security-Policy': "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox"
          }
        };
      }

      let body;
      try { body = JSON.parse(await request.text()); } catch { return json(400, { error: 'JSON no válido' }); }
      const key = `${body.route}:${body.step}`;
      if (!ID.test(String(body.route)) || !ID.test(String(body.step)) || !LEARN_STEPS.has(key)) return json(400, { error: 'Este paso no admite evidencias' });
      const buf = Buffer.from(String(body.data || ''), 'base64');
      if (!buf.length) return json(400, { error: 'Archivo vacío' });
      if (buf.length > MAX) return json(413, { error: 'El archivo supera los 3 MB' });
      const type = sniff(buf);
      if (!type) return json(415, { error: 'Formato no admitido: sube un PDF o una imagen (PNG, JPG, WEBP)' });

      const ts = Date.now();
      const blobName = `${userHash(me)}/${body.route}-${body.step}-${ts}.${TYPES[type]}`;
      await (await evidenceContainer()).getBlockBlobClient(blobName).uploadData(buf, { blobHTTPHeaders: { blobContentType: type } });

      const t = await table(TABLE);
      await t.upsertEntity({ partitionKey: me, rowKey: `ev|${key}`, blob: blobName, filename: safeName(body.filename), contentType: type, size: buf.length, status: 'pending', note: '', reviewer: '', ts }, 'Replace');
      await t.upsertEntity({ partitionKey: me, rowKey: `step|${key}`, ts }, 'Replace');
      return json(200, { ok: true, status: 'pending', ts });
    } catch (err) {
      context.error('evidence error', err.message);
      return json(500, { error: 'No se pudo procesar la evidencia' });
    }
  }
});

app.http('evidenceReview', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'evidence-review',
  handler: async (request, context) => {
    const user = principal(request);
    if (!hasRole(user, ['formacion', 'admin'])) return json(403, { error: 'Solo Formación o administradores' });
    let body;
    try { body = JSON.parse(await request.text()); } catch { return json(400, { error: 'JSON no válido' }); }
    const owner = String(body.user || '').toLowerCase(), key = `${body.route}:${body.step}`;
    if (!EMAIL.test(owner) || !ID.test(String(body.route)) || !ID.test(String(body.step)) || !['approved', 'rejected'].includes(body.decision)) return json(400, { error: 'Datos no válidos' });
    const note = String(body.note || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 300);
    if (body.decision === 'rejected' && !note) return json(400, { error: 'Indica el motivo del rechazo' });
    try {
      const t = await table(TABLE);
      let ev; try { ev = await t.getEntity(owner, `ev|${key}`); } catch (e) { if (e.statusCode === 404) return json(404, { error: 'Sin evidencia' }); throw e; }
      await t.updateEntity({ partitionKey: owner, rowKey: `ev|${key}`, status: body.decision, note, reviewer: String(user.userDetails).toLowerCase(), reviewed: Date.now() }, 'Merge');
      if (body.decision === 'rejected') { try { await t.deleteEntity(owner, `step|${key}`); } catch (e) { if (e.statusCode !== 404) throw e; } }
      else await t.upsertEntity({ partitionKey: owner, rowKey: `step|${key}`, ts: ev.ts }, 'Replace');
      return json(200, { ok: true });
    } catch (err) {
      context.error('evidence-review error', err.message);
      return json(500, { error: 'No se pudo guardar la revisión' });
    }
  }
});
