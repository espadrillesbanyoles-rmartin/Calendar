/* =========================================================================
   Portal de formación · Onboarding IT por área y rol
   -------------------------------------------------------------------------
   CONFIG: enlaces internos que IT debe rellenar una sola vez.
   Cada tarea puede tener "audience": { roles: ['staff'|'director'], depts: [...], bc: true }.
   bc: true → solo para quien usa Business Central (perfil "Uso Business Central";
   si no lo ha indicado, por defecto Finanzas, Operaciones y Comercial).
   Sin audience, la tarea aplica a todo el mundo.
   Los "id" no deben cambiarse una vez publicados (clave del progreso).
   ========================================================================= */
window.COPILOT_ONBOARDING = (function () {
  const CONFIG = {
    itPortal: '',            // p. ej. 'https://empresa.atlassian.net/servicedesk/customer/portal/1'
    itEmail: '',             // p. ej. 'soporte.it@empresa.com'
    itPhone: '',             // p. ej. 'Ext. 1234'
    intranet: '',            // sitio principal de SharePoint
    sites: {                 // sitio de SharePoint / equipo de Teams de cada área
      rrhh: '', legal: '', finanzas: '', comercial: '', operaciones: '', marketing: '', digital: ''
    },
    erpName: 'Business Central'
  };

  const ROLES = {
    staff:    { name: 'Staff',            icon: '👤', desc: 'Personal de los equipos de cada área.' },
    director: { name: 'Director/a de área', icon: '⭐', desc: 'Responsables de área con equipo a su cargo.' }
  };

  const PHASES = [
    { id: 'dia1',    name: 'Día 1',     desc: 'Lo imprescindible para empezar a trabajar con seguridad.' },
    { id: 'semana1', name: 'Semana 1',  desc: 'Herramientas de tu puesto y buenas prácticas.' },
    { id: 'mes1',    name: 'Primer mes', desc: 'Consolidar hábitos y empezar el itinerario de Copilot.' }
  ];

  const TASKS = [
    /* ---------------- DÍA 1 ---------------- */
    { id: 'mfa', phase: 'dia1', minutes: 10, title: 'Activa la verificación en dos pasos (Microsoft Authenticator)',
      why: 'Protege tu cuenta aunque alguien conozca tu contraseña. Es obligatorio para acceder desde fuera de la oficina.',
      steps: ['Instala Microsoft Authenticator en tu móvil.', 'Entra en aka.ms/mfasetup con tu cuenta corporativa.', 'Añade el método "Aplicación de autenticación" y escanea el código QR.', 'Haz una prueba de inicio de sesión.'],
      link: { label: 'Abrir aka.ms/mfasetup', url: 'https://aka.ms/mfasetup' } },
    { id: 'sspr', phase: 'dia1', minutes: 5, title: 'Registra cómo recuperar tu contraseña',
      why: 'Si olvidas la contraseña podrás restablecerla tú mismo sin esperar a IT.',
      steps: ['Entra en aka.ms/ssprsetup.', 'Confirma tu móvil y un correo alternativo.'],
      link: { label: 'Abrir aka.ms/ssprsetup', url: 'https://aka.ms/ssprsetup' } },
    { id: 'outlook', phase: 'dia1', minutes: 15, title: 'Configura Outlook: firma, zona horaria y respuestas automáticas',
      why: 'Una firma corporativa homogénea y un calendario correcto evitan errores con clientes y proveedores.',
      steps: ['Configuración › Cuentas › Firmas: crea la firma con el formato corporativo.', 'Configuración › Calendario: comprueba zona horaria y horario laboral.', 'Aprende a activar las respuestas automáticas para ausencias.'] },
    { id: 'teams', phase: 'dia1', minutes: 15, title: 'Configura Teams: foto, estado, notificaciones y equipos de tu área',
      why: 'Teams es el canal principal de comunicación interna y de reuniones.',
      steps: ['Sube una foto de perfil profesional.', 'Revisa las notificaciones (Configuración › Notificaciones).', 'Únete a los equipos y canales de tu área y de la empresa.', 'Haz una llamada de prueba para comprobar micrófono y cámara.'] },
    { id: 'onedrive', phase: 'dia1', minutes: 10, title: 'OneDrive: sincroniza y protege tus documentos',
      why: 'Tus archivos quedan protegidos y accesibles desde cualquier dispositivo. Además, Copilot solo trabaja con archivos en la nube.',
      steps: ['Inicia OneDrive con tu cuenta corporativa.', 'Activa la copia de seguridad de Escritorio, Documentos e Imágenes.', 'No guardes documentos de trabajo solo en el disco local ni en memorias USB.'] },
    { id: 'soporte', phase: 'dia1', minutes: 5, title: 'Cómo pedir ayuda a IT',
      why: 'Saber dónde abrir una incidencia o petición acelera la respuesta.',
      steps: ['Guarda en favoritos el portal de soporte de IT.', 'Para incidencias, indica qué ha pasado, desde cuándo, a quién afecta y una captura de pantalla.', 'Urgencias que te impiden trabajar: llama además al teléfono de soporte.'], config: 'support' },
    { id: 'movil', phase: 'dia1', minutes: 15, audience: { roles: ['director'] }, title: 'Móvil corporativo: Outlook, Teams y Authenticator',
      why: 'Como director/a necesitas estar disponible para aprobaciones y comunicaciones urgentes de forma segura.',
      steps: ['Instala Outlook, Teams y Microsoft Authenticator desde la tienda (o el Portal de empresa si IT gestiona tu móvil).', 'Inicia sesión con tu cuenta corporativa.', 'Configura las horas de silencio para respetar tu desconexión digital.'] },
    { id: 'movil-com', phase: 'dia1', minutes: 15, audience: { roles: ['staff'], depts: ['comercial'] }, title: 'Trabajo en movilidad: Outlook y Teams en el móvil',
      why: 'En visitas y ferias necesitas correo, agenda y catálogo en el móvil con seguridad.',
      steps: ['Instala Outlook, Teams y Microsoft Authenticator.', 'Descarga para uso sin conexión el catálogo y la tarifa vigentes desde SharePoint.', 'Nunca envíes tarifas o condiciones desde cuentas personales.'] },

    /* ---------------- SEMANA 1 ---------------- */
    { id: 'sharepoint', phase: 'semana1', minutes: 15, title: 'Encuentra los documentos de tu área en SharePoint',
      why: 'Los documentos oficiales (procedimientos, plantillas, políticas) viven en el sitio de tu área, no en el correo.',
      steps: ['Abre el sitio de tu área y márcalo como "Seguir".', 'Localiza plantillas y procedimientos que usarás a menudo.', 'Sincroniza en OneDrive solo las bibliotecas que uses a diario.'], config: 'site' },
    { id: 'phishing', phase: 'semana1', minutes: 15, title: 'Seguridad: detecta y notifica el phishing',
      why: 'La mayoría de ataques empiezan con un correo. Detectarlo a tiempo protege a toda la empresa.',
      steps: ['Desconfía de urgencias, cambios de cuenta bancaria y enlaces inesperados.', 'Pasa el ratón por encima de los enlaces antes de hacer clic.', 'Usa el botón "Notificar" de Outlook para reportar correos sospechosos.', 'Si has hecho clic o introducido tu contraseña, avisa a IT de inmediato.'] },
    { id: 'compartir', phase: 'semana1', minutes: 10, title: 'Comparte archivos con enlaces, no con adjuntos',
      why: 'Evitas versiones duplicadas y controlas quién puede ver cada documento.',
      steps: ['Usa "Compartir" en lugar de adjuntar.', 'Elige "Personas específicas" para documentos sensibles; evita "Cualquier persona de la organización".', 'Revisa de vez en cuando con quién compartes tus carpetas.'] },
    { id: 'etiquetas', phase: 'semana1', minutes: 10, title: 'Etiquetas de confidencialidad',
      why: 'Las etiquetas protegen la información sensible aunque salga de la empresa y Copilot las respeta.',
      steps: ['Al crear un documento, revisa la etiqueta (General, Confidencial…).', 'Usa "Confidencial" para datos personales, económicos o contractuales.', 'No quites una etiqueta sin motivo: queda registrado.'] },
    { id: 'copilot', phase: 'semana1', minutes: 45, title: 'Primeros pasos con Copilot', route: 'fundamentos',
      why: 'Copilot te ahorrará tiempo en correo, reuniones y documentos desde la primera semana.',
      steps: ['Completa la ruta "Fundamentos de Copilot" en Aprende.'] },
    { id: 'planner', phase: 'semana1', minutes: 15, audience: { roles: ['staff'] }, title: 'Organiza tus tareas con Planner y To Do',
      why: 'Las tareas asignadas en reuniones y en Teams se centralizan en un solo sitio.',
      steps: ['Abre "Planner" en Teams y revisa los planes de tu equipo.', 'Marca correos como tarea con la bandera: aparecerán en To Do.', 'Revisa tus tareas cada mañana.'] },
    { id: 'erp', phase: 'semana1', minutes: 30, audience: { bc: true }, title: 'Acceso al ERP',
      why: 'El ERP es el sistema de referencia para pedidos, stock, facturación y contabilidad.',
      steps: ['Comprueba con IT que tienes el usuario y los permisos de tu puesto.', 'Configura tu Área de trabajo y tus listas favoritas.', 'Pide a tu responsable los procedimientos de tu área.', 'Pregunta qué funciones de Copilot están activas en el ERP.'], erp: true },
    { id: 'bc-esencial', phase: 'semana1', minutes: 230, audience: { bc: true }, title: 'Business Central esencial: muévete con soltura', route: 'bc-esencial',
      why: 'Saber buscar, filtrar y guardar vistas evita errores y te ahorra muchos clics cada día.',
      steps: ['Haz la ruta "Business Central esencial" en Aprende (incluye la ruta oficial de Microsoft Learn).', 'Guarda tus vistas y favoritos de las listas que más usas.', 'Apunta las dudas para la revisión con tu responsable.'] },
    { id: 'bc-permisos', phase: 'semana1', minutes: 10, audience: { bc: true }, title: 'Business Central: revisa tu perfil y permisos',
      why: 'Con el perfil correcto verás tu Área de trabajo y solo los datos y acciones de tu puesto.',
      steps: ['Comprueba en Mi configuración que tu Rol, empresa y región (España) son correctos.', 'Si te falta una página o acción, pídela a IT por el portal de soporte indicando para qué la necesitas.', 'Configura las notificaciones y, si trabajas en movilidad, instala la app de Business Central en el móvil.'] },
    { id: 'powerbi', phase: 'semana1', minutes: 20, audience: { roles: ['director'] }, title: 'Cuadros de mando de tu área (Power BI)',
      why: 'Tendrás los indicadores de tu área actualizados sin pedir informes manuales.',
      steps: ['Pide a Digital/IT acceso a los informes de tu área.', 'Añade los informes clave a Favoritos y suscríbete por correo a los semanales.', 'Ancla el informe principal como pestaña en el canal de Teams de tu equipo.'] },
    { id: 'delegacion', phase: 'semana1', minutes: 10, audience: { roles: ['director'] }, title: 'Delega tu calendario y buzón',
      why: 'Tu asistente o persona de confianza podrá gestionar convocatorias sin compartir tu contraseña.',
      steps: ['En Outlook: Calendario › Compartir › añade a la persona con permiso de Editor o Delegado.', 'Decide si recibe copia de las convocatorias.', 'Nunca compartas tu contraseña.'] },
    { id: 'aprobaciones', phase: 'semana1', minutes: 10, audience: { roles: ['director'] }, title: 'Aprobaciones en Teams',
      why: 'Gastos, compras, vacaciones o documentos se aprueban desde un solo sitio y quedan registrados.',
      steps: ['Abre la app "Aprobaciones" en Teams y ánclala.', 'Revisa las solicitudes pendientes de tu equipo.', 'Configura un sustituto para tus ausencias.'] },
    { id: 'rrhh-datos', phase: 'semana1', minutes: 15, audience: { depts: ['rrhh'] }, title: 'Datos personales de empleados',
      why: 'RRHH trata datos especialmente protegidos (salud, nóminas, expedientes).',
      steps: ['Trabaja solo en las bibliotecas restringidas de RRHH.', 'Aplica siempre la etiqueta "Confidencial".', 'No envíes datos personales por chat ni a cuentas externas.', 'Ante una posible fuga de datos, avisa a IT y a Legal en menos de 24 h.'] },
    { id: 'legal-docs', phase: 'semana1', minutes: 15, audience: { depts: ['legal'] }, title: 'Gestión documental de contratos',
      why: 'Una única biblioteca con versiones evita firmar borradores incorrectos.',
      steps: ['Guarda los contratos en la biblioteca de Legal, con versiones activadas.', 'Usa nombres con fecha, contraparte y estado (borrador / firmado).', 'Revisa los permisos de cada expediente.'] },
    { id: 'mkt-marca', phase: 'semana1', minutes: 15, audience: { depts: ['marketing'] }, title: 'Recursos de marca y herramientas creativas',
      why: 'Logotipos, plantillas y guía de marca centralizados garantizan coherencia.',
      steps: ['Localiza la biblioteca de recursos de marca.', 'Usa las plantillas oficiales de PowerPoint y Word.', 'Antes de publicar contenido generado con IA, revisa la política interna.'] },
    { id: 'ops-procesos', phase: 'semana1', minutes: 15, audience: { depts: ['operaciones'] }, title: 'Procedimientos e incidencias de operaciones',
      why: 'Saber dónde están los procedimientos y cómo registrar incidencias evita errores en almacén y producción.',
      steps: ['Localiza los procedimientos operativos en SharePoint.', 'Aprende a registrar incidencias de calidad y logística.', 'Únete al canal de Teams de operaciones.'] },
    { id: 'dig-admin', phase: 'semana1', minutes: 20, audience: { depts: ['digital'] }, title: 'Cuentas de administración y mínimo privilegio',
      why: 'Separar la cuenta de trabajo diario de la de administración reduce el riesgo de incidentes.',
      steps: ['Usa una cuenta de administración separada solo para tareas de administración.', 'Activa la verificación en dos pasos también en esa cuenta.', 'Documenta los accesos que solicites y por qué.'] },

    /* ---------------- PRIMER MES ---------------- */
    { id: 'nivel1', phase: 'mes1', minutes: 120, title: 'Completa el Nivel 1 del itinerario de Copilot', level: 1,
      why: 'Con los fundamentos, los prompts y la seguridad cubiertos, empezarás a ahorrar tiempo de verdad.',
      steps: ['Completa las tres rutas del Nivel 1 en Aprende.'] },
    { id: 'bc-copilot', phase: 'mes1', minutes: 60, audience: { bc: true }, title: 'Usa Copilot en Business Central', route: 'bc-copilot',
      why: 'El chat, los resúmenes y el modo análisis con Copilot te dan respuestas del ERP en segundos.',
      steps: ['Completa la ruta "Copilot en Business Central".', 'Prueba al menos un prompt con datos reales de tu trabajo.', 'Si no ves Copilot, avisa a IT.'] },
    { id: 'revision', phase: 'mes1', minutes: 30, audience: { roles: ['staff'] }, title: 'Revisión del primer mes con tu responsable',
      why: 'Es el momento de resolver accesos pendientes y dudas de herramientas.',
      steps: ['Repasa con tu responsable esta lista de tareas.', 'Abre una petición a IT para cualquier acceso que falte.'] },
    { id: 'equipo', phase: 'mes1', minutes: 30, audience: { roles: ['director'] }, title: 'Lidera la adopción en tu equipo',
      why: 'El ejemplo de dirección es lo que más acelera la adopción.',
      steps: ['Comprueba con Formación el avance de tu equipo en el onboarding.', 'Nombra a una persona referente (champion) de Copilot en tu área.', 'Reserva 15 minutos al mes en la reunión de equipo para compartir un truco.'] },
    { id: 'accesos', phase: 'mes1', minutes: 20, audience: { roles: ['director'] }, title: 'Revisa los accesos de tu equipo',
      why: 'Los permisos de cada persona deben corresponder a su puesto (y retirarse al cambiar de puesto).',
      steps: ['Revisa con IT quién tiene acceso a las carpetas y aplicaciones sensibles de tu área.', 'Comunica a IT las altas, bajas y cambios de puesto con antelación.'] }
  ];

  const applies = (t, p) => {
    const a = t.audience; if (!a) return true;
    p = p || {};
    if (a.bc && !(p.bc === 'si' || (!p.bc && ['finanzas', 'operaciones', 'comercial'].includes(p.dept)))) return false;
    if (a.roles && !a.roles.includes(p.role)) return false;
    if (a.depts && !a.depts.includes(p.dept)) return false;
    return true;
  };
  const planFor = profile => TASKS.filter(t => applies(t, profile));
  const key = t => 'onb:' + t.id;
  /* Una tarea está hecha si se marcó, o si su ruta/nivel del itinerario ya está completado */
  function isDone(t, done, profile) {
    if (done[key(t)]) return true;
    const LRN = window.COPILOT_LEARNING; if (!LRN) return false;
    if (t.route) { const r = LRN.ROUTES.find(x => x.id === t.route); if (r && LRN.routeDone(r, done)) return true; }
    if (t.level && LRN.levelOf(done, profile) >= t.level) return true;
    return false;
  }
  function pct(done, profile) {
    const plan = planFor(profile);
    return plan.length ? plan.filter(t => isDone(t, done, profile)).length / plan.length : 0;
  }

  return { CONFIG, ROLES, PHASES, TASKS, applies, planFor, key, isDone, pct };
})();
