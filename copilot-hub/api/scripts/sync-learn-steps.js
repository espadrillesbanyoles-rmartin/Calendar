/* Genera src/learn-steps.json con las claves "ruta:paso" de los recursos de Microsoft Learn
   definidos en ../assets/learning.js. El servidor exige evidencia para completar esos pasos.
   Ejecútalo con npm run sync tras cambiar los recursos de Learn. Si no encuentra learning.js, conserva el JSON existente. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = path.join(__dirname, '..', '..', 'assets', 'learning.js');
const out = path.join(__dirname, '..', 'src', 'learn-steps.json');
if (!fs.existsSync(src)) { console.log('learning.js no encontrado; se mantiene', out); process.exit(0); }
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(src, 'utf8'), ctx);
const keys = ctx.window.COPILOT_LEARNING.ROUTES.flatMap(r => r.steps.filter(s => s.type === 'learn').map(s => `${r.id}:${s.id}`));
fs.writeFileSync(out, JSON.stringify(keys, null, 2) + '\n');
console.log(`learn-steps.json: ${keys.length} recursos de Microsoft Learn con evidencia obligatoria`);
