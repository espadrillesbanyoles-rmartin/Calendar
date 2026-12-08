# Copilot Hub · Blog y newsletter de Microsoft 365 Copilot para dirección

Sitio estático (HTML + JS, sin dependencias ni build) desplegado como **Azure Static Web App**.

- **Blog** (`index.html`): 21 artículos — ruta de configuración, productividad transversal (Outlook, Teams) y 2 artículos por área: RRHH, Legal, Finanzas, Comercial, Operaciones, Marketing y Digital.
- **Biblioteca de prompts** (`#/prompts`): ~95 prompts listos para copiar, filtrables por área. Lo que va entre `[corchetes]` lo rellena cada usuario.
- **Newsletter** (`newsletter.html`): generador de la newsletter semanal con calendario editorial de 16 ediciones (martes, del 15/12/2026 al 30/03/2027). "Copiar para Outlook" copia el correo con formato; también se puede descargar el `.html`.

## Estructura

```
copilot-hub/
├── index.html                  Blog (rutas: #/, #/dept/<área>, #/post/<id>, #/prompts)
├── newsletter.html             Generador de newsletter + calendario editorial
├── 404.html
├── staticwebapp.config.json    Autenticación Entra ID, cabeceras de seguridad
└── assets/
    ├── data.js                 ← TODO el contenido: artículos, prompts y ediciones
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
