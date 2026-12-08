const { TableClient } = require('@azure/data-tables');

const clients = {};

/** Cliente de Azure Table Storage (crea la tabla la primera vez). Por defecto, la de eventos. */
async function table(name = 'copilothubevents') {
  if (clients[name]) return clients[name];
  const cs = process.env.STORAGE_CONNECTION_STRING;
  if (!cs) throw new Error('Falta la variable STORAGE_CONNECTION_STRING en la configuración de la Static Web App');
  const c = TableClient.fromConnectionString(cs, name);
  try { await c.createTable(); } catch (e) { if (e.statusCode !== 409) throw e; }
  clients[name] = c;
  return c;
}

/** Usuario autenticado según la cabecera que inyecta Azure Static Web Apps. */
function principal(request) {
  const h = request.headers.get('x-ms-client-principal');
  if (!h) return null;
  try {
    const p = JSON.parse(Buffer.from(h, 'base64').toString('utf8'));
    return p && p.userDetails ? p : null;
  } catch { return null; }
}

const json = (status, body) => ({ status, jsonBody: body, headers: { 'Cache-Control': 'no-store' } });

const hasRole = (user, roles) => !!user && (user.userRoles || []).some(r => roles.includes(r));

module.exports = { table, principal, json, hasRole };
