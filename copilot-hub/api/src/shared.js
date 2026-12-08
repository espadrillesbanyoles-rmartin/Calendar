const { TableClient } = require('@azure/data-tables');
const { BlobServiceClient } = require('@azure/storage-blob');
const crypto = require('crypto');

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

let container;
/** Contenedor privado de Blob Storage para las evidencias (se crea sin acceso público). */
async function evidenceContainer() {
  if (container) return container;
  const cs = process.env.STORAGE_CONNECTION_STRING;
  if (!cs) throw new Error('Falta la variable STORAGE_CONNECTION_STRING');
  const c = BlobServiceClient.fromConnectionString(cs).getContainerClient('copilothub-evidencias');
  await c.createIfNotExists(); // sin "access": privado
  container = c;
  return c;
}

/** Identificador no reversible del usuario para las rutas de los blobs (sin correo en la URL interna). */
const userHash = email => crypto.createHash('sha256').update(String(email).toLowerCase()).digest('hex').slice(0, 20);

/** Claves "ruta:paso" de recursos de Microsoft Learn que exigen evidencia (generado por scripts/sync-learn-steps.js). */
const LEARN_STEPS = new Set(require('./learn-steps.json'));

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

module.exports = { table, principal, json, hasRole, evidenceContainer, userHash, LEARN_STEPS };
