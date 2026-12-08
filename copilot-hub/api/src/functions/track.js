/* POST /api/track — registra visitas, tiempo activo y prompts copiados del usuario autenticado. */
const { app } = require('@azure/functions');
const { table, principal, json } = require('../shared');

const TYPES = new Set(['view', 'time', 'copy']);
const RESOURCE = /^[a-z0-9][a-z0-9\-\/]{0,79}$/;
const PROMPT = /^[a-z0-9\-]{1,100}$/;

app.http('track', {
  methods: ['POST'],
  authLevel: 'anonymous', // la autorización la aplica staticwebapp.config.json
  route: 'track',
  handler: async (request, context) => {
    const user = principal(request);
    if (!user) return json(401, { error: 'No autenticado' });

    let body;
    try { body = JSON.parse(await request.text()); } catch { return json(400, { error: 'JSON no válido' }); }
    const events = Array.isArray(body && body.events) ? body.events.slice(0, 50) : [];

    const now = Date.now();
    const day = new Date(now).toISOString().slice(0, 10);
    const email = String(user.userDetails).toLowerCase().slice(0, 200);
    const rows = [];
    events.forEach((e, i) => {
      if (!e || !TYPES.has(e.type) || !RESOURCE.test(String(e.resource || ''))) return;
      const seconds = e.type === 'time' ? Math.max(0, Math.min(600, Math.round(+e.seconds || 0))) : 0;
      if (e.type === 'time' && seconds === 0) return;
      rows.push({
        partitionKey: day,
        rowKey: `${now}-${String(i).padStart(2, '0')}-${Math.random().toString(36).slice(2, 8)}`,
        user: email,
        type: e.type,
        resource: e.resource,
        seconds,
        prompt: e.type === 'copy' && PROMPT.test(String(e.prompt || '')) ? e.prompt : ''
      });
    });
    if (!rows.length) return json(200, { saved: 0 });

    try {
      const t = await table();
      await t.submitTransaction(rows.map(r => ['create', r]));
      return json(200, { saved: rows.length });
    } catch (err) {
      context.error('track error', err.message);
      return json(500, { error: 'No se pudo guardar' });
    }
  }
});
