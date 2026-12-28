# Tarea · Poner en marcha el Campus Tecnológico y el Onboarding IT

**Responsable:** Marc Pinto · **Proyecto:** IA y automatizaciones · **Pide:** Ricard (IT)

## Objetivo

Que cualquier empleado de Castañer entre desde un **punto de menú en intranet.castaner.com** a:

| App | Dirección | Carpeta del repo | Qué es |
|---|---|---|---|
| Campus Tecnológico | https://campus.castaner.com | `copilot-hub/` | Formación interna: blog y prompts de Copilot, rutas de Microsoft Learn, Business Central, agentes, progreso y evidencias |
| Onboarding IT | https://onboarding.castaner.com | `onboarding-it/` | Plan de incorporación tecnológica por departamento y rol |

Las dos apps ya están programadas y se enlazan entre sí. Falta desplegarlas en Azure, ponerles los dominios y añadir el menú en la intranet.

Repositorio: `espadrillesbanyoles-rmartin/calendar`. Rama de trabajo: `claude/sweet-feynman-vd5clm`. Hay que pasarla a `main` porque el despliegue se lanza desde `main`.

## Pasos

### 1. Accesos (Ricard)
- [ ] Añadir a Marc como colaborador del repositorio de GitHub.
- [ ] Darle permisos de Colaborador en el grupo de recursos de Azure donde irán las apps.

### 2. Campus Tecnológico en Azure
- [ ] Crear la **Static Web App** `campus-tecnologico` (plan Standard si se quieren roles por grupo de Entra ID; si no, Free) con origen GitHub, repositorio `calendar` y rama `main`. Si Azure genera un workflow propio, borrarlo: ya existe `.github/workflows/azure-static-web-apps-copilot-hub.yml`.
- [ ] Copiar el token de implementación al secreto de GitHub `AZURE_STATIC_WEB_APPS_API_TOKEN`.
- [ ] Crear una cuenta de **Storage**. En la Static Web App → Variables de entorno, añadir `STORAGE_CONNECTION_STRING`. Las tablas `copilothubprogress` y `copilothubevents` y el contenedor privado `copilothub-evidencias` se crean solos.
- [ ] Opcional: registro propio en Entra ID (`AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`) para limitar el acceso a cuentas de Castañer. Ver `copilot-hub/README.md`.

### 3. Onboarding IT en Azure
- [ ] Crear la **Static Web App** `onboarding-it` (plan Free) con origen GitHub, repositorio `calendar` y rama `main`. Borrar el workflow que genere Azure: ya existe `.github/workflows/azure-static-web-apps-onboarding-it.yml`.
- [ ] Copiar su token al secreto de GitHub `AZURE_STATIC_WEB_APPS_API_TOKEN_ONBOARDING`.
- [ ] Rellenar `CONFIG` en `onboarding-it/assets/onboarding.js`: correo y teléfono del soporte, portal de tickets, intranet y SharePoint de cada área. Los enlaces al Campus ya están puestos.
- [ ] Revisar las tareas con el **Documento de onboarding.docx** del sitio EntornoIT de SharePoint y añadir lo que falte.

### 4. Publicar
- [ ] Abrir una pull request de `claude/sweet-feynman-vd5clm` a `main`, revisarla y fusionarla. Al fusionar se despliegan las dos apps.
- [ ] Comprobar en GitHub → Actions que los dos workflows acaban bien.

### 5. Dominios
- [ ] En cada Static Web App: *Dominios personalizados → Agregar → Dominio personalizado en otro DNS*.
- [ ] En el DNS de castaner.com:
  - CNAME `campus` → `<campus>.azurestaticapps.net`
  - CNAME `onboarding` → `<onboarding>.azurestaticapps.net`
- [ ] Esperar a que Azure valide los dominios y emita el certificado HTTPS.

### 6. Roles
- [ ] En la Static Web App del Campus → *Administración de roles → Invitar* (proveedor Microsoft Entra ID):
  - `admin`: Ricard y Marc. Ven Admin, Newsletter y Formación.
  - `formacion`: personas de RRHH/Formación. Ven el progreso y revisan las evidencias.

### 7. Menú de la intranet
- [ ] En intranet.castaner.com: *Editar navegación → Agregar vínculo*:
  - "Campus Tecnológico" → https://campus.castaner.com
  - "Onboarding IT" → https://onboarding.castaner.com

### 8. Prueba final
- [ ] Desde la intranet, con un usuario normal: entra con su cuenta de Microsoft, ve las rutas de su departamento, marca un paso y sube una evidencia de Learn.
- [ ] Con el rol `formacion`: ve el progreso de ese usuario y aprueba o rechaza la evidencia.
- [ ] Con el rol `admin`: el panel Admin muestra visitas y tiempo, la Newsletter funciona y se ve el origen de los prompts.
- [ ] El botón "Onboarding IT ↗" del Campus y el botón "Campus Tecnológico ↗" del Onboarding abren la otra app.

## Hecho cuando
Un empleado entra desde el menú de la intranet a las dos apps con su cuenta de Castañer, su progreso se guarda, y RRHH/Formación lo ve en su panel.

## Documentación
- `copilot-hub/README.md`: despliegue, autenticación, roles y almacenamiento.
- `copilot-hub/MANTENIMIENTO.md`: cómo mantener el contenido al día (prompts, rutas de Learn con `npm run sync`, revisión mensual).
- `onboarding-it/README.md`: configuración del Onboarding IT.
