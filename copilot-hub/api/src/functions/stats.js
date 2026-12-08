/* GET /api/stats?from=YYYY-MM-DD&to=YYYY-MM-DD — eventos en bruto para el panel de administración (rol admin). */
const { app } = require('@azure/functions');
const { odata } = require('@azure/data-tables');
const { table, principal, json } = require('../shared');

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_DAYS = 366;

app.http('stats', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'stats',
  handler: async (request, context) => {
    const user = principal(request);
    // Doble control: staticwebapp.config.json ya exige el rol "admin" para /api/stats
    if (!user || !(user.userRoles || []).includes('admin')) return json(403, { error: 'Solo administradores' });

    const today = new Date().toISOString().slice(0, 10);
    let to = request.query.get('to') || today;
    let from = request.query.get('from') || new Date(Date.now() - 29 * 864e5).toISOString().slice(0, 10);
    if (!DATE.test(from) || !DATE.test(to) || from > to) return json(400, { error: 'Fechas no válidas' });
    if ((Date.parse(to) - Date.parse(from)) / 864e5 > MAX_DAYS) return json(400, { error: `Máximo ${MAX_DAYS} días` });

    try {
      const t = await table();
      const events = [];
      const iter = t.listEntities({
        queryOptions: {
          filter: odata`PartitionKey ge ${from} and PartitionKey le ${to}`,
          select: ['rowKey', 'user', 'type', 'resource', 'seconds', 'prompt']
        }
      });
      for await (const e of iter) {
        // Formato compacto: [timestamp ms, usuario, tipo, recurso, segundos, prompt]
        events.push([+String(e.rowKey).split('-')[0], e.user, e.type, e.resource, e.seconds || 0, e.prompt || '']);
      }
      events.sort((a, b) => a[0] - b[0]);
      return json(200, { from, to, generated: new Date().toISOString(), events });
    } catch (err) {
      context.error('stats error', err.message);
      return json(500, { error: 'No se pudieron leer los datos' });
    }
  }
});
