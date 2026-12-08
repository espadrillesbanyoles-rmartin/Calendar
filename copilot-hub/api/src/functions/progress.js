/* /api/progress — progreso formativo del usuario autenticado.
   GET  → { profile: { dept, transcript }, done: { "ruta:paso": timestampMs } }
   POST → { action: 'step', route, step, done: true|false }
        | { action: 'profile', dept, role, bc ('si'|'no'|''), transcript }
        | { action: 'feedback', route, rating (1-5), minutes (ahorro semanal), comment } */
const { app } = require('@azure/functions');
const { table, principal, json, LEARN_STEPS } = require('../shared');

const TABLE = 'copilothubprogress';
const ID = /^[a-z0-9\-]{1,40}$/;
const ROLES = new Set(['', 'staff', 'director']);
const DEPTS = new Set(['', 'rrhh', 'legal', 'finanzas', 'comercial', 'operaciones', 'marketing', 'digital', 'otro']);
const TRANSCRIPT = /^https:\/\/learn\.microsoft\.com\/[^\s"'<>]{1,300}$/;

app.http('progress', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  route: 'progress',
  handler: async (request, context) => {
    const user = principal(request);
    if (!user) return json(401, { error: 'No autenticado' });
    const email = String(user.userDetails).toLowerCase().slice(0, 200);

    try {
      const t = await table(TABLE);
      if (request.method === 'GET') {
        const done = {}, feedback = {}, evidence = {}; let profile = { dept: '', role: '', bc: '', transcript: '' };
        for await (const e of t.listEntities({ queryOptions: { filter: `PartitionKey eq '${email.replace(/'/g, "''")}'` } })) {
          if (e.rowKey === 'profile') profile = { dept: e.dept || '', role: e.role || '', bc: e.bc || '', transcript: e.transcript || '' };
          else if (e.rowKey.startsWith('step|')) done[e.rowKey.slice(5)] = e.ts || 0;
          else if (e.rowKey.startsWith('ev|')) evidence[e.rowKey.slice(3)] = { status: e.status, filename: e.filename, size: e.size, ts: e.ts, note: e.note || '' };
          else if (e.rowKey.startsWith('fb|')) feedback[e.rowKey.slice(3)] = { rating: e.rating, minutes: e.minutes, comment: e.comment || '', ts: e.ts };
        }
        return json(200, { user: email, profile, done, feedback, evidence });
      }

      let body;
      try { body = JSON.parse(await request.text()); } catch { return json(400, { error: 'JSON no válido' }); }

      if (body.action === 'step') {
        if (!ID.test(String(body.route)) || !ID.test(String(body.step))) return json(400, { error: 'Paso no válido' });
        if (LEARN_STEPS.has(`${body.route}:${body.step}`)) return json(400, { error: 'Este recurso de Microsoft Learn se completa subiendo la evidencia (certificado, insignia o trofeo).' });
        const rowKey = `step|${body.route}:${body.step}`;
        if (body.done) await t.upsertEntity({ partitionKey: email, rowKey, ts: Date.now() }, 'Replace');
        else { try { await t.deleteEntity(email, rowKey); } catch (e) { if (e.statusCode !== 404) throw e; } }
        return json(200, { ok: true });
      }

      if (body.action === 'profile') {
        const dept = String(body.dept || '');
        const role = String(body.role || '');
        const transcript = String(body.transcript || '').trim();
        const bc = ['si', 'no'].includes(body.bc) ? body.bc : '';
        if (!DEPTS.has(dept)) return json(400, { error: 'Departamento no válido' });
        if (!ROLES.has(role)) return json(400, { error: 'Rol no válido' });
        if (transcript && !TRANSCRIPT.test(transcript)) return json(400, { error: 'El enlace debe ser de learn.microsoft.com' });
        await t.upsertEntity({ partitionKey: email, rowKey: 'profile', dept, role, bc, transcript, updated: Date.now() }, 'Replace');
        return json(200, { ok: true });
      }

      if (body.action === 'feedback') {
        const rating = Math.round(+body.rating), minutes = Math.round(+body.minutes || 0);
        if (!ID.test(String(body.route)) || !(rating >= 1 && rating <= 5) || !(minutes >= 0 && minutes <= 600)) return json(400, { error: 'Valoración no válida' });
        const comment = String(body.comment || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 300);
        await t.upsertEntity({ partitionKey: email, rowKey: `fb|${body.route}`, rating, minutes, comment, ts: Date.now() }, 'Replace');
        return json(200, { ok: true });
      }

      return json(400, { error: 'Acción no válida' });
    } catch (err) {
      context.error('progress error', err.message);
      return json(500, { error: 'No se pudo procesar el progreso' });
    }
  }
});
