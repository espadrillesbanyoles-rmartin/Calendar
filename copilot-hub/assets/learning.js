/* =========================================================================
   Copilot Hub · Itinerario formativo (niveles y mini-rutas)
   -------------------------------------------------------------------------
   Tipos de paso:
     learn    → recurso de Microsoft Learn (enlace externo)
     hub      → artículo de este blog (post: id)
     practice → ejercicio práctico en Copilot (el usuario confirma que lo ha hecho)
     quiz     → pregunta de comprobación (se completa al acertar)
     action   → tarea (compartir expediente, proponer un prompt…)
   Los "id" de pasos y rutas NO deben cambiarse una vez publicados:
   son la clave con la que se guarda el progreso de cada usuario.
   Enlaces de Learn sin idioma: Microsoft redirige al idioma del usuario.
   ========================================================================= */
window.COPILOT_LEARNING = (function () {
  const L = 'https://learn.microsoft.com/training/';

  const LEVELS = [
    { n: 0, name: 'Sin empezar',   color: '#9AA0AA', icon: '○',  desc: 'Todavía no ha completado ninguna ruta.' },
    { n: 1, name: 'Explorador',    color: '#2F6F8F', icon: '🧭', desc: 'Conoce Copilot, escribe buenos prompts y lo usa con seguridad.' },
    { n: 2, name: 'Práctico',      color: '#2E8B57', icon: '🛠️', desc: 'Usa Copilot a diario en correo, reuniones, documentos y Excel.' },
    { n: 3, name: 'Avanzado',      color: '#E0703F', icon: '🚀', desc: 'Lo aplica a los procesos de su área y automatiza tareas recurrentes.' },
    { n: 4, name: 'Champion',      color: '#C2497A', icon: '🏆', desc: 'Crea agentes, comparte buenas prácticas y ayuda a su equipo.' }
  ];

  const ROUTES = [
  /* ---------------- NIVEL 1 · EXPLORADOR ---------------- */
  {
    id: 'fundamentos', level: 1, minutes: 45, title: 'Fundamentos de Copilot',
    summary: 'Qué es Copilot, dónde está en cada aplicación y cómo dejarlo bien configurado.',
    tip: 'Ancla la app Microsoft 365 Copilot en la barra de tareas: es el atajo que más se usa.',
    steps: [
      { id: 'f1', type: 'learn', title: 'Módulo: Prepárate para trabajar con Microsoft Copilot', url: L + 'modules/get-ready-work-microsoft-365-copilot/', minutes: 20 },
      { id: 'f2', type: 'hub', title: 'Primeros pasos: deja Copilot listo en 15 minutos', post: 'primeros-pasos', minutes: 6 },
      { id: 'f3', type: 'practice', title: 'Pide a Copilot el resumen de tu semana', prompt: 'primeros-pasos-1', task: 'Abre Copilot Chat en modo Trabajo y ejecuta el prompt "Mi semana en 2 minutos".' },
      { id: 'f4', type: 'quiz', title: 'Comprobación', question: 'Copilot no encuentra tu Excel para analizarlo. ¿Cuál es la causa más probable?',
        options: ['El archivo está guardado solo en tu ordenador', 'El archivo tiene más de una hoja', 'Estás en modo Trabajo'], answer: 0,
        hint: 'Copilot en Excel y Word necesita el archivo en OneDrive o SharePoint con Autoguardado.' }
    ]
  },
  {
    id: 'prompts', level: 1, minutes: 50, title: 'Escribir buenos prompts',
    summary: 'La fórmula Objetivo · Contexto · Fuentes · Formato y cómo iterar hasta un resultado útil.',
    tip: 'Cuando un prompt te funcione, guárdalo en la Galería de prompts para reutilizarlo.',
    steps: [
      { id: 'p1', type: 'learn', title: 'Ruta: Crear prompts eficaces para Microsoft 365 Copilot', url: L + 'paths/craft-effective-prompts-copilot-microsoft-365/', minutes: 30 },
      { id: 'p2', type: 'hub', title: 'La fórmula del buen prompt', post: 'formula-prompt', minutes: 7 },
      { id: 'p3', type: 'practice', title: 'Haz que Copilot te entreviste', prompt: 'formula-prompt-2', task: 'Usa el prompt comodín con un entregable real de esta semana.' },
      { id: 'p4', type: 'quiz', title: 'Comprobación', question: '¿Qué cuatro elementos debe tener un buen prompt?',
        options: ['Saludo, petición, urgencia y firma', 'Objetivo, contexto, fuentes y formato', 'Aplicación, archivo, fecha y destinatario'], answer: 1,
        hint: 'Objetivo (qué), contexto (para quién y por qué), fuentes (con / citas archivos) y formato (cómo lo quieres).' }
    ]
  },
  {
    id: 'seguridad', level: 1, minutes: 40, title: 'Usar Copilot con seguridad',
    summary: 'Protección de datos, permisos, modo Web frente a Trabajo y revisión de resultados.',
    tip: 'Busca siempre el escudo verde: indica que estás con la protección de datos empresariales.',
    steps: [
      { id: 's1', type: 'learn', title: 'Ruta: Desarrollar habilidades básicas de IA generativa', url: L + 'paths/explore-microsoft-365-copilot-business-chat/', minutes: 25 },
      { id: 's2', type: 'hub', title: 'Seguridad y confidencialidad', post: 'seguridad-confidencialidad', minutes: 5 },
      { id: 's3', type: 'quiz', title: 'Comprobación', question: 'Tienes que resumir un contrato confidencial. ¿Qué haces?',
        options: ['Lo pego en Copilot en modo Web', 'Lo abro en Word y uso Copilot en modo Trabajo, y reviso el resultado', 'Uso una herramienta de IA gratuita de Internet'], answer: 1,
        hint: 'Con documentos confidenciales: cuenta corporativa, modo Trabajo y revisión humana.' },
      { id: 's4', type: 'quiz', title: 'Comprobación', question: '¿Puede Copilot decidir qué candidatos pasan a entrevista?',
        options: ['Sí, si el prompt es bueno', 'No: puede ayudar a organizar y redactar, pero la decisión es humana', 'Solo para puestos junior'], answer: 1,
        hint: 'Las decisiones sobre personas son de alto riesgo según el Reglamento Europeo de IA.' }
    ]
  },

  /* ---------------- NIVEL 2 · PRÁCTICO ---------------- */
  {
    id: 'correo', level: 2, minutes: 40, title: 'Correo: bandeja bajo control',
    summary: 'Resumir hilos, redactar con tu criterio y priorizar pendientes en Outlook.',
    tip: 'Usa "Coaching de Copilot" antes de enviar un correo delicado.',
    steps: [
      { id: 'c1', type: 'learn', title: 'Módulo: Trabaja mejor con Copilot en tus aplicaciones de Microsoft 365 (unidad de Outlook)', url: L + 'modules/copilot-office-applications/', minutes: 25 },
      { id: 'c2', type: 'hub', title: 'Outlook: controla la bandeja de entrada', post: 'outlook-bandeja', minutes: 6 },
      { id: 'c3', type: 'practice', title: 'Prioriza tus correos de los últimos 3 días', prompt: 'outlook-bandeja-3', task: 'Ejecuta el prompt y responde al menos a uno de los correos "Urgente hoy" con un borrador de Copilot.' },
      { id: 'c4', type: 'quiz', title: 'Comprobación', question: '¿Dónde está la forma más rápida de resumir un hilo largo en Outlook?',
        options: ['En el botón "Resumir" encima del hilo', 'Reenviando el hilo a Copilot', 'Exportándolo a Word'], answer: 0, hint: 'Encima de cada conversación aparece "Resumir".' }
    ]
  },
  {
    id: 'reuniones', level: 2, minutes: 40, title: 'Reuniones que se resumen solas',
    summary: 'Transcripción, preguntas durante la reunión, actas y seguimiento en Teams.',
    tip: 'Pon un orden del día en la convocatoria: Copilot lo usa para estructurar el resumen.',
    steps: [
      { id: 'm1', type: 'learn', title: 'Módulo: Copilot para todas tus formas de trabajar', url: L + 'modules/copilot-productivity-workflows/', minutes: 25 },
      { id: 'm2', type: 'hub', title: 'Teams: reuniones que se resumen solas', post: 'teams-reuniones', minutes: 6 },
      { id: 'm3', type: 'practice', title: 'Genera el acta de tu próxima reunión', prompt: 'teams-reuniones-3', task: 'Activa la transcripción en una reunión real y genera el acta con el prompt.' },
      { id: 'm4', type: 'quiz', title: 'Comprobación', question: 'Al terminar una reunión, Copilot no puede darte el resumen. ¿Por qué?',
        options: ['La reunión duró menos de una hora', 'No se activó la transcripción', 'Había invitados externos'], answer: 1, hint: 'Sin transcripción, Copilot solo funciona durante la reunión.' }
    ]
  },
  {
    id: 'documentos', level: 2, minutes: 45, title: 'Documentos y presentaciones',
    summary: 'Redactar, reescribir y transformar contenido en Word y PowerPoint.',
    tip: 'En PowerPoint, cita un Word con "/" para crear la presentación a partir de él.',
    steps: [
      { id: 'd1', type: 'learn', title: 'Módulo: Editar y transformar contenido con Microsoft 365 Copilot', url: L + 'modules/edit-transform-content-with-microsoft-copilot-microsoft-365/', minutes: 30 },
      { id: 'd2', type: 'practice', title: 'Convierte un documento en presentación', task: 'Abre PowerPoint, pide a Copilot "Crea una presentación de 6 diapositivas a partir de /[documento]" y ajusta el resultado.' },
      { id: 'd3', type: 'practice', title: 'Reescribe un texto para otro público', task: 'En Word, selecciona un párrafo técnico y pide: "Reescríbelo para un público no experto, máximo 80 palabras".' },
      { id: 'd4', type: 'quiz', title: 'Comprobación', question: '¿Cómo indicas a Copilot qué documento debe usar como fuente?',
        options: ['Escribiendo "/" y eligiendo el archivo', 'Copiando la ruta de la carpeta', 'Adjuntándolo por correo'], answer: 0, hint: 'La "/" permite citar archivos, correos, reuniones y personas.' }
    ]
  },
  {
    id: 'excel', level: 2, minutes: 45, title: 'Excel sin miedo',
    summary: 'Preparar los datos, pedir análisis, fórmulas, tablas dinámicas y gráficos.',
    tip: 'Ctrl + T convierte tu rango en tabla: Copilot la entiende mucho mejor.',
    steps: [
      { id: 'x1', type: 'learn', title: 'Módulo: Trabaja mejor con Copilot en tus aplicaciones de Microsoft 365 (unidad de Excel)', url: L + 'modules/copilot-office-applications/', minutes: 10 },
      { id: 'x2', type: 'hub', title: 'Finanzas: Excel con Copilot (válido para cualquier área)', post: 'finanzas-excel', minutes: 8 },
      { id: 'x3', type: 'practice', title: 'Crea una tabla dinámica con Copilot', prompt: 'finanzas-excel-3', task: 'Con un Excel de tu área, pide una tabla dinámica y un gráfico.' },
      { id: 'x4', type: 'quiz', title: 'Comprobación', question: '¿Qué preparación necesita un archivo para Copilot en Excel?',
        options: ['Celdas combinadas y colores', 'Guardado en OneDrive/SharePoint y datos en formato tabla', 'Contraseña de apertura'], answer: 1, hint: 'OneDrive + Autoguardado + tabla con encabezados.' }
    ]
  },

  /* ---------------- NIVEL 3 · AVANZADO ---------------- */
  {
    id: 'cowork', level: 3, minutes: 50, title: 'Delega con Cowork',
    summary: 'Pasa de pedir respuestas a delegar trabajos completos de varios pasos, con control en cada paso.',
    tip: 'Pide siempre el plan antes de empezar y que los correos queden como borrador.',
    steps: [
      { id: 'w1', type: 'learn', title: 'Guía oficial de adopción de Copilot Cowork (Microsoft)', url: 'https://adoption.microsoft.com/copilot/cowork/', minutes: 15 },
      { id: 'w2', type: 'hub', title: 'El nuevo Copilot: Home, Cowork, Workspaces y Office', post: 'nuevo-copilot', minutes: 8 },
      { id: 'w3', type: 'practice', title: 'Delega la preparación de una reunión', prompt: 'nuevo-copilot-2', task: 'Usa Cowork con una reunión real de las próximas dos semanas. Revisa el plan antes de aprobarlo.' },
      { id: 'w4', type: 'quiz', title: 'Comprobación', question: '¿Cuándo es mejor usar Cowork en lugar de Chat?',
        options: ['Para una pregunta rápida', 'Para un trabajo de varios pasos con un entregable final', 'Para traducir una frase'], answer: 1,
        hint: 'Chat responde; Cowork planifica y ejecuta trabajos de varios pasos con tu supervisión.' }
    ]
  },
  {
    id: 'mi-area', level: 3, minutes: 60, title: 'Copilot en tu área',
    summary: 'Aplica los prompts de tu departamento a tareas reales y guárdalos en tu galería.',
    tip: 'Comparte con tu equipo los prompts que mejor te funcionen desde la Galería de prompts.',
    steps: [
      { id: 'a1', type: 'hub', title: 'Lee los dos artículos de tu área en el blog', post: null, minutes: 15 },
      { id: 'a2', type: 'practice', title: 'Usa 3 prompts de tu área en tareas reales', task: 'Elige tres prompts de tu área en la Biblioteca, adáptalos y úsalos esta semana.' },
      { id: 'a3', type: 'practice', title: 'Guarda tus prompts en la Galería', task: 'Guarda en tu Galería de prompts de Copilot los tres que hayas adaptado.' },
      { id: 'a4', type: 'action', title: 'Estima el tiempo ahorrado', task: 'Anota cuánto tiempo te han ahorrado esta semana y compártelo con tu responsable o con Formación.' }
    ]
  },
  {
    id: 'automatizar', level: 3, minutes: 60, title: 'Automatiza lo recurrente',
    summary: 'Prompts programados, Workspaces por proyecto y flujos con IA.',
    tip: 'Si lo haces cada lunes, prográmalo: Copilot te lo dejará preparado.',
    steps: [
      { id: 'u1', type: 'learn', title: 'Ruta: Mejorar los flujos de trabajo empresariales con IA', url: L + 'paths/transform-business-workflows-with-ai/', minutes: 35 },
      { id: 'u2', type: 'hub', title: 'Agentes, Workspaces y prompts programados', post: 'agentes-automatizacion', minutes: 8 },
      { id: 'u3', type: 'practice', title: 'Programa tu briefing semanal', prompt: 'agentes-automatizacion-1', task: 'Programa el "briefing del lunes" adaptado a tu área.' },
      { id: 'u4', type: 'practice', title: 'Crea un Workspace de proyecto', task: 'Crea un Workspace (antes Notebook) con los documentos de un proyecto en curso, compártelo con tu equipo y hazle tres preguntas.' }
    ]
  },
  {
    id: 'ms4018', level: 3, minutes: 360, title: 'Ruta oficial: Redactar, analizar y presentar (MS-4018)',
    summary: 'La ruta completa de Microsoft para usuarios de negocio: Copilot Chat, Word, PowerPoint, Excel, Teams y Outlook.',
    tip: 'Hazla por módulos, uno al día: cada uno dura entre 30 y 60 minutos.',
    steps: [
      { id: 'o1', type: 'learn', title: 'Ruta de Learn: Redactar, analizar y presentar con Microsoft Copilot', url: L + 'paths/draft-analyze-present-microsoft-365-copilot/', minutes: 360 },
      { id: 'o2', type: 'action', title: 'Comparte tu expediente de Microsoft Learn', task: 'En tu perfil de Learn: Expediente › Compartir vínculo. Pega el enlace en "Mi perfil" de esta página para que Formación lo vea.', profile: true }
    ]
  },

  {
    id: 'direccion', level: 3, minutes: 60, audience: { roles: ['director'] }, title: 'Copilot para dirección',
    summary: 'Prepara comités, sigue a tu equipo y delega lo repetitivo. Solo para directores de área.',
    tip: 'Pide a Copilot "¿Qué decisiones están pendientes de mí?" antes de cada comité.',
    steps: [
      { id: 'dr1', type: 'practice', title: 'Programa tu briefing del lunes', prompt: 'agentes-automatizacion-1', task: 'Adapta el briefing a tus clientes, proveedores y comité, y prográmalo.' },
      { id: 'dr2', type: 'practice', title: 'Prepara la presentación del comité', prompt: 'finanzas-reporting-2', task: 'Usa un informe real de tu área como fuente.' },
      { id: 'dr3', type: 'practice', title: 'Ponte al día tras una ausencia', prompt: 'outlook-bandeja-6', task: 'Pruébalo tras tu próximo viaje o día fuera.' },
      { id: 'dr4', type: 'action', title: 'Define 3 casos de uso y un champion en tu equipo', task: 'Elige con tu equipo tres tareas repetitivas para resolver con Copilot y nombra a una persona referente. Comunícalo a Formación.' }
    ]
  },

  /* ---------------- NIVEL 4 · CHAMPION ---------------- */
  {
    id: 'agentes', level: 4, minutes: 90, title: 'Crea un agente para tu equipo',
    summary: 'Diseña, prueba y comparte un agente con conocimiento de tu área.',
    tip: 'Empieza por las preguntas que tu equipo responde cada semana: son el mejor caso de uso.',
    steps: [
      { id: 'g1', type: 'learn', title: 'Ruta: Optimizar procesos empresariales con Microsoft Copilot', url: L + 'paths/optimize-business-processes-with-ai/', minutes: 45 },
      { id: 'g2', type: 'hub', title: 'Crea tu propio agente (sin código)', post: 'agentes-automatizacion', minutes: 8 },
      { id: 'g3', type: 'practice', title: 'Crea y prueba tu agente', prompt: 'agentes-automatizacion-2', task: 'Crea un agente con documentos de SharePoint de tu área usando las instrucciones tipo.' },
      { id: 'g4', type: 'action', title: 'Compártelo con tu equipo', task: 'Comparte el agente con al menos 3 compañeros y recoge su opinión.' }
    ]
  },
  {
    id: 'champion', level: 4, minutes: 120, title: 'Sé referente de Copilot',
    summary: 'Acreditación de productividad, mentoría y aportación a la comunidad interna.',
    tip: 'Los mejores champions enseñan con casos reales de su día a día, no con teoría.',
    steps: [
      { id: 'h1', type: 'learn', title: 'Ruta: Microsoft Productivity Accreditation 2026', url: L + 'paths/microsoft-productivity-accreditation-2026/', minutes: 60 },
      { id: 'h2', type: 'action', title: 'Propón un prompt para la newsletter', task: 'Envía a Formación o a Digital un prompt que te ahorre tiempo, con un ejemplo de uso.' },
      { id: 'h3', type: 'action', title: 'Acompaña a dos compañeros', task: 'Ayuda a dos compañeros a completar la ruta "Fundamentos de Copilot".' },
      { id: 'h4', type: 'action', title: 'Mantén tu expediente de Learn actualizado', task: 'Comprueba que tu enlace de expediente de Learn está en "Mi perfil".', profile: true }
    ]
  }
  ];

  const MORE = [
    { title: 'Microsoft Adoption: guías de Copilot por rol (usuario, champion, líder, IT)', url: 'https://adoption.microsoft.com/copilot/', note: 'Materiales oficiales de adopción y formación.' },
    { title: 'Curso: Introducción a Microsoft 365 Copilot (3 horas)', url: L + 'courses/get-started-microsoft-365-copilot-3hr', note: 'Curso guiado de iniciación.' },
    { title: 'Curso MS-4018: Redactar, analizar y presentar con Microsoft Copilot', url: L + 'courses/ms-4018', note: 'Versión de curso (1 día) de la ruta oficial.' },
    { title: 'Cómo compartir tu expediente de Microsoft Learn', url: 'https://learn.microsoft.com/credentials/certifications/view-share-transcript', note: 'Necesario para que Formación vea tus logros en Learn.' }
  ];

  /* Una ruta aplica a un perfil si su "audience" (roles/depts) lo incluye; sin audience, aplica a todos */
  function applies(item, profile) {
    const a = item.audience; if (!a) return true;
    const p = profile || {};
    if (a.roles && !a.roles.includes(p.role)) return false;
    if (a.depts && !a.depts.includes(p.dept)) return false;
    return true;
  }
  const routesFor = profile => ROUTES.filter(r => applies(r, profile));
  function routeDone(route, done) { return route.steps.every(s => done[route.id + ':' + s.id]); }
  function routePct(route, done) { return route.steps.filter(s => done[route.id + ':' + s.id]).length / route.steps.length; }
  /* Nivel alcanzado = el mayor N tal que todas las rutas (de su perfil) de los niveles 1..N están completas */
  function levelOf(done, profile) {
    let lvl = 0;
    for (let n = 1; n <= 4; n++) {
      if (routesFor(profile).filter(r => r.level === n).every(r => routeDone(r, done))) lvl = n; else break;
    }
    return lvl;
  }
  function totalPct(done, profile) {
    const rs = routesFor(profile);
    const all = rs.reduce((t, r) => t + r.steps.length, 0);
    const ok = rs.reduce((t, r) => t + r.steps.filter(s => done[r.id + ':' + s.id]).length, 0);
    return all ? ok / all : 0;
  }

  return { LEVELS, ROUTES, MORE, applies, routesFor, routeDone, routePct, levelOf, totalPct };
})();
