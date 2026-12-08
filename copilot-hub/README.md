# Campus Digital · Portal de formación interna (onboarding IT + Copilot)

Sitio estático (HTML + JS, sin dependencias ni build) con API de Azure Functions, desplegado como **Azure Static Web App**.

- **Onboarding IT** (`#/onboarding`): plan por fases (Día 1, Semana 1, Primer mes) adaptado al **área** y al **rol** (staff / director de área). 12 tareas comunes + específicas: directores 19 en Finanzas, por ejemplo. Cada persona marca su avance.
- **Aprende** (`#/aprende`): itinerario de Copilot en 4 niveles (Explorador, Práctico, Avanzado, Champion) con 13 mini-rutas que combinan **Microsoft Learn**, artículos del blog, prácticas con prompts y mini-tests. El nivel se calcula solo; hay una ruta exclusiva para directores.
- **Novedades** (`#/novedades`): cambios de Copilot y Microsoft 365 con estado, a quién afectan, qué significan y qué hacer, con fuente. Filtro "Para mí" por rol y área, aviso de nuevas y bloque en la newsletter. Se actualiza cada mes según [MANTENIMIENTO.md](MANTENIMIENTO.md).
- **Valoración de rutas**: al completar una ruta, la persona la puntúa (1-5), estima el ahorro semanal y deja un comentario. Alimenta el panel de Formación (modelo Kirkpatrick).
- **Panel de Formación** (`formacion.html`, roles `formacion` y `admin`): avance de cada persona en onboarding e itinerario, nivel, distribución por niveles y áreas, rutas, personas que necesitan seguimiento, expedientes de Learn y CSV.

- **Blog** (`index.html`): 21 artículos — ruta de configuración, productividad transversal (Outlook, Teams) y 2 artículos por área: RRHH, Legal, Finanzas, Comercial, Operaciones, Marketing y Digital.
- **Biblioteca de prompts** (`#/prompts`): ~95 prompts listos para copiar, filtrables por área. Lo que va entre `[corchetes]` lo rellena cada usuario.
- **Calendario** (`#/calendario`): vista mensual con los artículos y las ediciones de la newsletter (publicados / programados) y botón "Añadir a Outlook" (.ics). Cada edición de la newsletter enlaza a su artículo destacado.
- **Panel de uso** (`admin.html`, solo rol `admin`): quién entra, tiempo de lectura por usuario y por contenido, prompts más copiados, actividad diaria, directores que aún no han entrado y exportación CSV.
- **Newsletter** (`newsletter.html`, solo rol `admin`): generador de la newsletter semanal con calendario editorial de 16 ediciones (martes, del 15/12/2026 al 30/03/2027). "Copiar para Outlook" copia el correo con formato; también se puede descargar el `.html`.

## Estructura

```
copilot-hub/
├── index.html                  Blog (rutas: #/, #/dept/<área>, #/post/<id>, #/prompts)
├── newsletter.html             Generador de newsletter + calendario editorial
├── admin.html                  Panel de uso (rol admin)
├── formacion.html              Panel de Formación (roles formacion y admin)
├── 404.html  403.html
├── staticwebapp.config.json    Autenticación Entra ID, rol admin, cabeceras de seguridad
├── api/                        Azure Functions (Node 20): /api/track, /api/stats, /api/progress, /api/progress-report
└── assets/
    ├── data.js                 ← TODO el contenido: artículos, prompts y ediciones
    ├── news.js                 ← Novedades de Copilot y Microsoft 365 (revisión mensual)
    ├── onboarding.js           ← Onboarding IT: CONFIG (enlaces internos) y tareas por área/rol
    ├── learning.js             ← Itinerario: niveles, rutas y recursos de Microsoft Learn
    ├── progress.js  learn-ui.js  onboarding-ui.js  formacion.js
    ├── track.js                Registro de visitas, tiempo activo y copias
    ├── admin.js  admin.css     Panel de uso
    ├── common.js  app.js  newsletter.js  styles.css
```

## Añadir contenido

Todo está en `assets/data.js`:

- **Artículo nuevo**: añade un objeto a `POSTS` (`id`, `dept`, `date`, `title`, `summary`, `body`). Bloques de `body`: `['h', ...]`, `['p', ...]`, `['list', [...]]`, `['steps', [...]]`, `['tip', ...]`, `['warn', ...]` y `P(título, app, ahorro, texto)` para prompts.
- **Edición nueva de newsletter**: añade un objeto a `EDITIONS` (`n`, `date`, `theme`, `featured` = id del artículo, `intro`). El prompt de cada área rota automáticamente en cada edición.

Haz push a `main` y el workflow lo publica en 1-2 minutos.

## Despliegue en Azure

1. Portal de Azure → **Crear recurso → Static Web App**.
   - Plan: *Free* (o *Standard* si quieres restringir el acceso a vuestro tenant, ver abajo).
   - Origen: **GitHub** → este repositorio, rama `main`.
   - Build presets: **Custom** · App location: `copilot-hub` · Output location: *(vacío)*.
2. Azure crea su propio workflow en el repo. Como ya existe `.github/workflows/azure-static-web-apps-copilot-hub.yml`, puedes borrar el que genere Azure o, si prefieres, elegir *Other* como origen y añadir el token manualmente:
   - Static Web App → **Administrar token de implementación** → copiar.
   - GitHub → Settings → Secrets and variables → Actions → nuevo secreto `AZURE_STATIC_WEB_APPS_API_TOKEN`.
3. (Opcional) **Dominios personalizados** → p. ej. `copilot.tuempresa.com`.
4. En el generador de newsletter, pon esa URL en "URL del blog" para que los enlaces del correo apunten bien.

## Onboarding IT: configuración

Edita `assets/onboarding.js`:
- `CONFIG`: portal de soporte IT, correo y teléfono, intranet, **sitio de SharePoint de cada área** y nombre del ERP. Si un enlace queda vacío, la tarea indica "pide el enlace a IT".
- `TASKS`: tareas por fase. `audience: { roles: ['director'], depts: ['finanzas'] }` limita una tarea a un rol y/o área. Las tareas con `route` o `level` se marcan solas al completar la ruta o el nivel en Aprende.

## Itinerario y Microsoft Learn

Edita `assets/learning.js` (niveles, rutas y pasos). Los enlaces de Learn no llevan idioma: Microsoft redirige al del usuario.

**Seguimiento de Microsoft Learn**: Microsoft Learn no ofrece una API para leer el progreso individual de los empleados. Por eso:
1. **Evidencia obligatoria**: un recurso de Microsoft Learn solo queda completado cuando la persona **sube su certificado** o una captura/PDF de la insignia o el trofeo (Learn › Perfil › Logros) donde se vea su nombre. PDF, PNG, JPG o WEBP de hasta 3 MB. La API rechaza marcar esos pasos de otra forma.
   - El archivo se guarda en el contenedor **privado** de Blob Storage `copilothub-evidencias` (misma cuenta de almacenamiento), en una carpeta por persona seudonimizada. Solo lo ven su autor y los roles `formacion`/`admin`.
   - Formación valida o rechaza (con motivo) desde *Evidencias de Microsoft Learn por validar* en su panel. Si la rechaza, el paso vuelve a pendiente y la persona ve el motivo y puede subir otra.
   - La lista de pasos de Learn que exigen evidencia (`api/src/learn-steps.json`) se genera desde `assets/learning.js` con `npm run sync` dentro de `api/`. Si añades un recurso de Learn, ejecútalo y sube el JSON.
2. Puede pegar en *Mi perfil* el **enlace de su expediente de Learn** (Learn › Perfil › Expediente › Compartir vínculo), que Formación ve en su panel para verificar.
3. Si necesitáis asignaciones y registros oficiales de cursos, valorad **Viva Learning** (con Microsoft Learn y vuestro LMS como proveedores); este portal puede convivir con él.

**Itinerario de Business Central** (`track: 'bc'` en `assets/learning.js`): onboarding en el ERP, Copilot en Business Central y rutas por área (Finanzas, Comercial, Operaciones) más Excel/Teams. Tiene su propio progreso y no afecta al nivel de Copilot. Lo ve quien marca "¿Usas Business Central? Sí" en su perfil; si no lo indica, por defecto Finanzas, Operaciones y Comercial. Incluye tareas de onboarding IT específicas, el área "Business Central" del blog y una columna en el panel de Formación. Pide a IT que revise en Business Central la página *Funciones de Copilot y agentes* y la disponibilidad por país e idioma antes de lanzar la ruta.

**Roles**: asigna `formacion` a las personas de Formación/RRHH (Static Web App → Administración de roles → Invitar). `admin` también ve el panel de Formación.

**Datos guardados** (tabla `copilothubprogress`): por persona, área, rol, enlace al expediente de Learn, fecha de cada paso completado y estado de cada evidencia (los archivos van a Blob Storage). Borra las evidencias de quien deje la empresa según vuestra política de conservación.

## Analítica de uso y panel de administración

**Qué se registra** (`assets/track.js`): visitas a cada página, **tiempo activo** (solo con la pestaña visible y actividad en el último minuto) y prompts copiados. El usuario lo identifica el servidor a partir de la sesión de Entra ID; el navegador no envía el correo.

**Dónde se guarda**: Azure Table Storage, tabla `copilothubevents` (una fila por evento, partición por día). Coste prácticamente nulo para este volumen.

### Configuración (una vez)
1. Crea una **cuenta de almacenamiento** (Storage account, StorageV2, LRS) en el mismo grupo de recursos.
2. Copia su **cadena de conexión** (Claves de acceso) y, en la Static Web App → **Configuración → Variables de entorno**, añade `STORAGE_CONNECTION_STRING` con ese valor.
3. Asígnate el rol **admin**: Static Web App → **Administración de roles → Invitar** → proveedor *Microsoft Entra ID*, tu correo, rol `admin`. Abre el enlace de invitación con tu cuenta. (Con el plan Standard y registro propio también puedes asignar roles por grupo de Entra ID.)
4. Entra en `https://<tu-app>/admin.html` (también aparece el enlace **📈 Admin** en la barra superior cuando tienes el rol).

`/admin.html`, `/assets/admin.js` y `/api/stats` exigen el rol `admin` en `staticwebapp.config.json`, y la API lo vuelve a comprobar. Sin la API (local o vista previa) el panel muestra **datos de ejemplo** claramente marcados.

### Protección de datos
Se trata de datos personales de empleados (RGPD). Antes de activarlo:
- Informa a los usuarios (la web ya muestra un aviso en el pie; enlázalo a vuestra política interna) y valida la base legitimadora con Legal/DPO.
- Define un plazo de conservación (p. ej. 12 meses) y borra particiones antiguas de la tabla periódicamente.
- Limita el rol `admin` a las personas estrictamente necesarias.

## Acceso solo para la empresa (Entra ID)

`staticwebapp.config.json` exige estar autenticado con Microsoft Entra ID (`/.auth/login/aad`) en todas las rutas y desactiva GitHub/Twitter.

> ⚠️ Con el proveedor integrado (plan Free) puede entrar **cualquier** cuenta Microsoft. Para limitarlo a vuestro tenant:

**Opción A (recomendada, plan Standard)** — registro de aplicación propio:
1. Entra ID → Registros de aplicaciones → Nuevo. URI de redirección: `https://<tu-app>.azurestaticapps.net/.auth/login/aad/callback`. Crea un secreto.
2. En la Static Web App → Configuración → Variables: `AZURE_CLIENT_ID` y `AZURE_CLIENT_SECRET`.
3. Añade a `staticwebapp.config.json`:
```json
"auth": {
  "identityProviders": {
    "azureActiveDirectory": {
      "registration": {
        "openIdIssuer": "https://login.microsoftonline.com/<TENANT_ID>/v2.0",
        "clientIdSettingName": "AZURE_CLIENT_ID",
        "clientSecretSettingName": "AZURE_CLIENT_SECRET"
      }
    }
  }
}
```
4. (Opcional) En la aplicación empresarial, activa "Asignación requerida" y asigna solo al grupo de directores.

**Opción B (plan Free)** — roles por invitación: cambia `"allowedRoles": ["authenticated"]` por `["directivos"]` e invita a cada usuario desde *Static Web App → Administración de roles*.

## Probar en local

```bash
cd copilot-hub && python3 -m http.server 8080   # http://localhost:8080
# o con autenticación simulada:  npx @azure/static-web-apps-cli start copilot-hub
```
