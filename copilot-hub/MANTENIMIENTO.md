# Mantenimiento editorial del Campus Tecnológico

Objetivo: que el portal sea siempre una herramienta **fiable y al día** sobre Copilot y Microsoft 365. Responsables: **Digital/IT** (exactitud técnica) y **Formación-RRHH** (pedagogía, itinerario y medición).

## Cada mes (primera semana) · 2-3 horas

1. **Recoger novedades** en las fuentes oficiales, por este orden:
   - Centro de mensajes del Centro de administración de Microsoft 365 (lo que llega a *vuestro* tenant y cuándo).
   - Notas de la versión de Microsoft 365 Copilot (learn.microsoft.com › Microsoft 365 Copilot › Release notes).
   - Hoja de ruta de Microsoft 365 (microsoft.com/microsoft-365/roadmap).
   - Blog de Microsoft Copilot y blog de Microsoft 365.
   - adoption.microsoft.com (materiales de adopción y formación por rol).
2. **Filtrar**: solo lo que afecta a usuarios de oficina o a directores, o lo que cambia licencias y límites. Lo puramente técnico va a IT, no al portal.
3. **Añadir a `assets/news.js`** cada novedad con: estado (disponible / en despliegue / vista previa / cambio), a quién afecta (rol o área), *qué significa para ti*, *qué hacer* y la fuente. Actualiza `reviewed`.
4. **Revisar el contenido afectado**: busca en `data.js` y `learning.js` nombres de funciones o menús que hayan cambiado (p. ej. *Notebooks → Workspaces* en noviembre de 2026). Corrige y actualiza `REVIEWED` en `data.js`.
5. **Enlaces**: revisa el resultado del workflow mensual *Comprobar enlaces* en GitHub Actions y corrige los rotos (sobre todo los de Microsoft Learn, que cambian de URL).
6. **Newsletter**: planifica las ediciones del mes siguiente en `EDITIONS` y asegúrate de que la novedad más relevante sale en la próxima edición.

## Cada trimestre · medición y mejora (modelo Kirkpatrick)

| Nivel | Qué medir | Dónde |
|---|---|---|
| 1. Reacción | Valoración media de cada ruta y comentarios | Panel de Formación › Rutas y Comentarios |
| 2. Aprendizaje | Tests superados y rutas completadas | Panel de Formación › Personas / Rutas |
| 3. Comportamiento | Uso real: visitas, tiempo, prompts copiados; uso de Copilot en las apps | Panel de uso (admin) + informe de uso de Copilot del Centro de administración |
| 4. Resultados | Horas ahorradas declaradas por semana × personas | Panel de Formación › KPI "Ahorro estimado" |

Acciones: rehacer las rutas con valoración < 3,5; crear rutas para lo que más se pide en los comentarios; reforzar las áreas con nivel medio más bajo; reconocer a los champions.

## Reglas editoriales

- **Exactitud**: no publiques una función sin fuente oficial. Si solo hay fuentes secundarias, márcalo como *vista previa* y dilo.
- **Disponibilidad**: recuerda siempre que depende de licencia, canal de actualización y activación por IT.
- **Lenguaje**: español claro, orientado a la acción ("qué hacer"), sin jerga.
- **IDs estables**: nunca cambies el `id` de un artículo, ruta, paso o tarea publicada: es la clave del progreso de las personas. Para retirar contenido, déjalo de enlazar en lugar de borrarlo.
- **Seguridad y RGPD**: ningún ejemplo con datos reales de personas, clientes o proveedores.

## Evidencias de Microsoft Learn (semanal)

- Revisa en el panel de Formación las evidencias **pendientes** (objetivo: menos de 5 días hábiles).
- Valida si el documento es del recurso correcto y se ve el nombre de la persona; si no, recházala indicando el motivo.
- Al añadir o cambiar un recurso de Learn en `assets/learning.js`, regenera `api/src/learn-steps.json` (`cd api && npm run sync`).

## Business Central (cada release wave: abril y octubre)

- Revisa las novedades de Copilot y agentes de Business Central (notas de la versión en Microsoft Learn y Copilot Roadmap) y actualiza el artículo `copilot-business-central` y las rutas `bc-*`.
- Confirma con IT qué funciones están activas en vuestro entorno (página *Funciones de Copilot y agentes*) y su disponibilidad para España y español.

## Fuentes de prompts

- Revisa cada mes los recursos nuevos de [CopilotTips](https://www.copilottips.com/blog) y de Microsoft (Galería de prompts de Copilot).
- No copies los prompts tal cual: adáptalos al español y a nuestros procesos, y guarda la URL de la fuente en `origin` (solo la ven los administradores).
