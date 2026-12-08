/* GET /api/progress-report — progreso de todos los usuarios (roles formacion y admin). */
const { app } = require('@azure/functions');
const { table, principal, json, hasRole } = require('../shared');

app.http('progressReport', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'progress-report',
  handler: async (request, context) => {
    const user = principal(request);
    if (!hasRole(user, ['formacion', 'admin'])) return json(403, { error: 'Solo Formación o administradores' });
    try {
      const t = await table('copilothubprogress');
      const users = {};
      for await (const e of t.listEntities()) {
        const u = users[e.partitionKey] = users[e.partitionKey] || { user: e.partitionKey, dept: '', role: '', transcript: '', done: {}, feedback: {}, evidence: {} };
        if (e.rowKey === 'profile') { u.dept = e.dept || ''; u.role = e.role || ''; u.bc = e.bc || ''; u.transcript = e.transcript || ''; }
        else if (e.rowKey.startsWith('step|')) u.done[e.rowKey.slice(5)] = e.ts || 0;
        else if (e.rowKey.startsWith('ev|')) u.evidence[e.rowKey.slice(3)] = { status: e.status, filename: e.filename, size: e.size, ts: e.ts, note: e.note || '', reviewer: e.reviewer || '' };
        else if (e.rowKey.startsWith('fb|')) u.feedback[e.rowKey.slice(3)] = { rating: e.rating, minutes: e.minutes, comment: e.comment || '', ts: e.ts };
      }
      return json(200, { generated: new Date().toISOString(), users: Object.values(users) });
    } catch (err) {
      context.error('progress-report error', err.message);
      return json(500, { error: 'No se pudo leer el progreso' });
    }
  }
});
