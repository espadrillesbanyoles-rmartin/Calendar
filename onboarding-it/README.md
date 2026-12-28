# Onboarding IT

App independiente de incorporación tecnológica (separada del Campus Tecnológico), con el mismo diseño.

- **Mi plan** (`#/`): tareas por fases (Día 1, Semana 1, Primer mes) adaptadas al área, al rol (staff / director) y a si la persona usa Business Central.
- **Planes por perfil** (`#/perfiles`): consulta de solo lectura del plan de cualquier área y rol, para responsables, IT y RRHH.
- **Ayuda IT** (`#/ayuda`): contactos de soporte, cómo abrir una incidencia y enlaces de seguridad.

## Configuración

Edita `assets/onboarding.js`:
- `staticwebapp.config.json` exige iniciar sesión con Microsoft; se despliega con `.github/workflows/azure-static-web-apps-onboarding-it.yml` (secreto `AZURE_STATIC_WEB_APPS_API_TOKEN_ONBOARDING`).
- `CONFIG`: portal, correo y teléfono de soporte, intranet, sitio de SharePoint de cada área, nombre del ERP y URL del Campus Tecnológico (`campus`).
- `TASKS`: tareas. `audience: { roles, depts, bc: true }` limita una tarea a un rol, un área o a quienes usan Business Central. `campus: '#/ruta/x'` enlaza a una ruta del Campus.

El progreso se guarda en el navegador. Para seguimiento por persona en Azure, se puede reutilizar la API `/api/progress` del Campus (claves `onb:<id>`).
