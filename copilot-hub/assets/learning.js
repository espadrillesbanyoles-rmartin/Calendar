/* =========================================================================
   Copilot Hub · Itinerario formativo (niveles y mini-rutas)
   -------------------------------------------------------------------------
   Tipos de paso:
     learn    → recurso de Microsoft Learn (enlace externo)
     hub      → artículo de este blog (post: id)
     practice → ejercicio práctico en Copilot (el usuario confirma que lo ha hecho)
     quiz     → pregunta de comprobación (se completa al acertar)
     action   → tarea (compartir expediente, proponer un prompt…)
     doc      → documentación de Microsoft Learn (no emite insignia: se marca como leída)
   Itinerarios ("track"): 'copilot' (por defecto, define el nivel) y 'bc'
   (Business Central: onboarding en el ERP y Copilot en Business Central).
   audience: { roles, depts, bc: true } → bc: solo para quien usa Business Central.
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
    id: 'fundamentos', level: 1, minutes: 50, title: 'Fundamentos de Copilot',
    summary: 'Qué es Copilot, dónde está en cada aplicación y cómo dejarlo bien configurado.',
    tip: 'Ancla la app Microsoft 365 Copilot en la barra de tareas: es el atajo que más se usa.',
    steps: [
      { id: 'f1', type: 'learn', title: 'Módulo: Prepárese para trabajar con Microsoft Copilot', url: L + 'modules/get-ready-work-microsoft-365-copilot/', minutes: 22 },
      { id: 'f2', type: 'hub', title: 'Primeros pasos: deja Copilot listo en 15 minutos', post: 'primeros-pasos', minutes: 6 },
      { id: 'f3', type: 'practice', title: 'Pide a Copilot el resumen de tu semana', prompt: 'primeros-pasos-1', task: 'Abre Copilot Chat en modo Trabajo y ejecuta el prompt "Mi semana en 2 minutos".' },
      { id: 'f4', type: 'quiz', title: 'Comprobación', question: 'Copilot no encuentra tu Excel para analizarlo. ¿Cuál es la causa más probable?',
        options: ['El archivo está guardado solo en tu ordenador', 'El archivo tiene más de una hoja', 'Estás en modo Trabajo'], answer: 0,
        hint: 'Copilot en Excel y Word necesita el archivo en OneDrive o SharePoint con Autoguardado.' }
    ]
  },
  {
    id: 'prompts', level: 1, minutes: 55, title: 'Escribir buenos prompts',
    summary: 'La fórmula Objetivo · Contexto · Fuentes · Formato y cómo iterar hasta un resultado útil.',
    tip: 'Cuando un prompt te funcione, guárdalo en la Galería de prompts para reutilizarlo.',
    steps: [
      { id: 'p1', type: 'learn', title: 'Módulo: Escriba indicaciones eficaces para lograr resultados óptimos', url: L + 'modules/write-effective-prompts-do-more-prompting/', minutes: 29 },
      { id: 'p2', type: 'hub', title: 'La fórmula del buen prompt', post: 'formula-prompt', minutes: 7 },
      { id: 'p3', type: 'practice', title: 'Haz que Copilot te entreviste', prompt: 'formula-prompt-2', task: 'Usa el prompt comodín con un entregable real de esta semana.' },
      { id: 'p4', type: 'quiz', title: 'Comprobación', question: '¿Qué cuatro elementos debe tener un buen prompt?',
        options: ['Saludo, petición, urgencia y firma', 'Objetivo, contexto, fuentes y formato', 'Aplicación, archivo, fecha y destinatario'], answer: 1,
        hint: 'Objetivo (qué), contexto (para quién y por qué), fuentes (con / citas archivos) y formato (cómo lo quieres).' }
    ]
  },
  {
    id: 'seguridad', level: 1, minutes: 50, title: 'Usar Copilot con seguridad',
    summary: 'Protección de datos, permisos, modo Web frente a Trabajo y revisión de resultados.',
    tip: 'Busca siempre el escudo verde: indica que estás con la protección de datos empresariales.',
    steps: [
      { id: 's1', type: 'learn', title: 'Módulo: Prepararse para usar la IA generativa en el trabajo', url: L + 'modules/what-generative-ai/', minutes: 26 },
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
    id: 'correo', level: 2, minutes: 60, title: 'Correo: bandeja bajo control',
    summary: 'Resumir hilos, redactar con tu criterio y priorizar pendientes en Outlook.',
    tip: 'Usa "Coaching de Copilot" antes de enviar un correo delicado.',
    steps: [
      { id: 'c1', type: 'learn', title: 'Módulo: De la bandeja de entrada al impacto: mejora tus flujos de correo con IA', url: L + 'modules/from-inbox-impact-improve-your-email-workflows-ai/', minutes: 32 },
      { id: 'c2', type: 'hub', title: 'Outlook: controla la bandeja de entrada', post: 'outlook-bandeja', minutes: 6 },
      { id: 'c3', type: 'practice', title: 'Prioriza tus correos de los últimos 3 días', prompt: 'outlook-bandeja-3', task: 'Ejecuta el prompt y responde al menos a uno de los correos "Urgente hoy" con un borrador de Copilot.' },
      { id: 'c4', type: 'quiz', title: 'Comprobación', question: '¿Dónde está la forma más rápida de resumir un hilo largo en Outlook?',
        options: ['En el botón "Resumir" encima del hilo', 'Reenviando el hilo a Copilot', 'Exportándolo a Word'], answer: 0, hint: 'Encima de cada conversación aparece "Resumir".' }
    ]
  },
  {
    id: 'reuniones', level: 2, minutes: 70, title: 'Reuniones que se resumen solas',
    summary: 'Transcripción, preguntas durante la reunión, actas y seguimiento en Teams.',
    tip: 'Pon un orden del día en la convocatoria: Copilot lo usa para estructurar el resumen.',
    steps: [
      { id: 'm1', type: 'learn', title: 'Módulo: Haga que sus reuniones sean más productivas con IA', url: L + 'modules/make-your-meetings-more-productive-ai/', minutes: 43 },
      { id: 'm2', type: 'hub', title: 'Teams: reuniones que se resumen solas', post: 'teams-reuniones', minutes: 6 },
      { id: 'm3', type: 'practice', title: 'Genera el acta de tu próxima reunión', prompt: 'teams-reuniones-3', task: 'Activa la transcripción en una reunión real y genera el acta con el prompt.' },
      { id: 'm4', type: 'quiz', title: 'Comprobación', question: 'Al terminar una reunión, Copilot no puede darte el resumen. ¿Por qué?',
        options: ['La reunión duró menos de una hora', 'No se activó la transcripción', 'Había invitados externos'], answer: 1, hint: 'Sin transcripción, Copilot solo funciona durante la reunión.' }
    ]
  },
  {
    id: 'documentos', level: 2, minutes: 65, title: 'Documentos y presentaciones',
    summary: 'Redactar, reescribir y transformar contenido en Word y PowerPoint.',
    tip: 'En PowerPoint, cita un Word con "/" para crear la presentación a partir de él.',
    steps: [
      { id: 'd1', type: 'learn', title: 'Módulo: Redacta documentos impactantes con IA', url: L + 'modules/draft-impactful-documents-using-ai/', minutes: 35 },
      { id: 'd2', type: 'practice', title: 'Convierte un documento en presentación', task: 'Abre PowerPoint, pide a Copilot "Crea una presentación de 6 diapositivas a partir de /[documento]" y ajusta el resultado.' },
      { id: 'd3', type: 'practice', title: 'Reescribe un texto para otro público', task: 'En Word, selecciona un párrafo técnico y pide: "Reescríbelo para un público no experto, máximo 80 palabras".' },
      { id: 'd4', type: 'quiz', title: 'Comprobación', question: '¿Cómo indicas a Copilot qué documento debe usar como fuente?',
        options: ['Escribiendo "/" y eligiendo el archivo', 'Copiando la ruta de la carpeta', 'Adjuntándolo por correo'], answer: 0, hint: 'La "/" permite citar archivos, correos, reuniones y personas.' }
    ]
  },
  {
    id: 'excel', level: 2, minutes: 65, title: 'Excel sin miedo',
    summary: 'Preparar los datos, pedir análisis, fórmulas, tablas dinámicas y gráficos.',
    tip: 'Ctrl + T convierte tu rango en tabla: Copilot la entiende mucho mejor.',
    steps: [
      { id: 'x1', type: 'learn', title: 'Módulo: Descubra nuevos conocimientos de datos con IA', url: L + 'modules/uncover-new-data-insights-ai/', minutes: 38 },
      { id: 'x2', type: 'hub', title: 'Finanzas: Excel con Copilot (válido para cualquier área)', post: 'finanzas-excel', minutes: 8 },
      { id: 'x3', type: 'practice', title: 'Crea una tabla dinámica con Copilot', prompt: 'finanzas-excel-3', task: 'Con un Excel de tu área, pide una tabla dinámica y un gráfico.' },
      { id: 'x4', type: 'quiz', title: 'Comprobación', question: '¿Qué preparación necesita un archivo para Copilot en Excel?',
        options: ['Celdas combinadas y colores', 'Guardado en OneDrive/SharePoint y datos en formato tabla', 'Contraseña de apertura'], answer: 1, hint: 'OneDrive + Autoguardado + tabla con encabezados.' }
    ]
  },

  {
    id: 'agentes-microsoft', level: 2, minutes: 95, title: 'Los agentes de Copilot que ya tienes',
    summary: 'Researcher, Analyst, los coaches y los agentes de Teams: cuándo usar cada uno en tu día a día.',
    tip: 'Ancla Researcher y Analyst en Copilot Chat: son los dos agentes que más tiempo ahorran.',
    steps: [
      { id: 'am1', type: 'learn', title: 'Módulo: Explorar agentes de Microsoft Copilot precompilados', url: L + 'modules/explore-prebuilt-microsoft-365-copilot-agents/', minutes: 57 },
      { id: 'am2', type: 'hub', title: 'Los agentes de Copilot que ya tienes', post: 'agentes-microsoft', minutes: 9 },
      { id: 'am3', type: 'practice', title: 'Encarga una investigación a Researcher', prompt: 'agentes-microsoft-1', task: 'Usa Researcher con un cliente, proveedor o proyecto real y revisa las fuentes que cita.' },
      { id: 'am4', type: 'practice', title: 'Analiza un Excel con Analyst', prompt: 'agentes-microsoft-2', task: 'Sube un Excel de tu trabajo (sin datos personales sensibles) y compara el resultado con tu propio análisis.' },
      { id: 'am5', type: 'quiz', title: 'Comprobación', question: 'Necesitas un informe con fuentes sobre un proveedor combinando tus correos y noticias de la web. ¿Qué agente usas?',
        options: ['Writing Coach', 'Researcher', 'Facilitator'], answer: 1,
        hint: 'Researcher investiga en varios pasos con tus datos de trabajo y la web, y cita las fuentes. Writing Coach mejora textos y Facilitator ayuda en reuniones de Teams.' }
    ]
  },

  /* ---------------- NIVEL 3 · AVANZADO ---------------- */
  {
    id: 'cowork', level: 3, minutes: 95, title: 'Delega con Cowork',
    summary: 'Pasa de pedir respuestas a delegar trabajos completos de varios pasos, con control en cada paso.',
    tip: 'Pide siempre el plan antes de empezar y que los correos queden como borrador.',
    steps: [
      { id: 'w1', type: 'learn', title: 'Módulo: Haz más cosas con Copilot Cowork', url: L + 'modules/delegate-work-copilot-cowork/', minutes: 67 },
      { id: 'w2', type: 'hub', title: 'El nuevo Copilot: Home, Cowork, Workspaces y Office', post: 'nuevo-copilot', minutes: 8 },
      { id: 'w3', type: 'practice', title: 'Delega la preparación de una reunión', prompt: 'nuevo-copilot-2', task: 'Usa Cowork con una reunión real de las próximas dos semanas. Revisa el plan antes de aprobarlo.' },
      { id: 'w4', type: 'quiz', title: 'Comprobación', question: '¿Cuándo es mejor usar Cowork en lugar de Chat?',
        options: ['Para una pregunta rápida', 'Para un trabajo de varios pasos con un entregable final', 'Para traducir una frase'], answer: 1,
        hint: 'Chat responde; Cowork planifica y ejecuta trabajos de varios pasos con tu supervisión.' }
    ]
  },
  {
    id: 'mi-area', level: 3, minutes: 45, title: 'Copilot en tu área',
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
    id: 'automatizar', level: 3, minutes: 245, title: 'Automatiza lo recurrente',
    summary: 'Prompts programados, Workspaces por proyecto y flujos con IA.',
    tip: 'Si lo haces cada lunes, prográmalo: Copilot te lo dejará preparado.',
    steps: [
      { id: 'u1', type: 'learn', title: 'Ruta: Mejora de los flujos de trabajo empresariales con IA', url: L + 'paths/transform-business-workflows-with-ai/', minutes: 219 },
      { id: 'u2', type: 'hub', title: 'Agentes, Workspaces y prompts programados', post: 'agentes-automatizacion', minutes: 8 },
      { id: 'u3', type: 'practice', title: 'Programa tu briefing semanal', prompt: 'agentes-automatizacion-1', task: 'Programa el "briefing del lunes" adaptado a tu área.' },
      { id: 'u4', type: 'practice', title: 'Crea un Workspace de proyecto', task: 'Crea un Workspace (antes Notebook) con los documentos de un proyecto en curso, compártelo con tu equipo y hazle tres preguntas.' }
    ]
  },
  {
    id: 'ms4018', level: 3, minutes: 265, title: 'Ruta oficial: Redactar, analizar y presentar (MS-4018)',
    summary: 'La ruta completa de Microsoft para usuarios de negocio: Copilot Chat, Word, PowerPoint, Excel, Teams y Outlook.',
    tip: 'Hazla por módulos, uno al día: cada uno dura entre 30 y 60 minutos.',
    steps: [
      { id: 'o1', type: 'learn', title: 'Ruta de Learn: Redactar, analizar y presentar con Microsoft Copilot (MS-4018)', url: L + 'paths/draft-analyze-present-microsoft-365-copilot/', minutes: 254 },
      { id: 'o2', type: 'action', title: 'Comparte tu expediente de Microsoft Learn', task: 'En tu perfil de Learn: Expediente › Compartir vínculo. Pega el enlace en "Mi perfil" de esta página para que Formación lo vea.', profile: true }
    ]
  },

  {
    id: 'direccion', level: 3, minutes: 40, audience: { roles: ['director'] }, title: 'Copilot para dirección',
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
    id: 'agentes', level: 4, minutes: 220, title: 'Crea un agente para tu equipo',
    summary: 'Diseña, prueba y comparte un agente con conocimiento de tu área.',
    tip: 'Empieza por las preguntas que tu equipo responde cada semana: son el mejor caso de uso.',
    steps: [
      { id: 'g1', type: 'learn', title: 'Ruta: Optimizar los procesos empresariales con Microsoft Copilot', url: L + 'paths/optimize-business-processes-with-ai/', minutes: 193 },
      { id: 'g2', type: 'hub', title: 'Crea tu propio agente (sin código)', post: 'agentes-automatizacion', minutes: 8 },
      { id: 'g3', type: 'practice', title: 'Crea y prueba tu agente', prompt: 'agentes-automatizacion-2', task: 'Crea un agente con documentos de SharePoint de tu área usando las instrucciones tipo.' },
      { id: 'g4', type: 'action', title: 'Compártelo con tu equipo', task: 'Comparte el agente con al menos 3 compañeros y recoge su opinión.' }
    ]
  },
  {
    id: 'champion', level: 4, minutes: 95, title: 'Sé referente de Copilot',
    summary: 'Acreditación de productividad, mentoría y aportación a la comunidad interna.',
    tip: 'Los mejores champions enseñan con casos reales de su día a día, no con teoría.',
    steps: [
      { id: 'h1', type: 'learn', title: 'Ruta: Acreditación de productividad de Microsoft 2026', url: L + 'paths/microsoft-productivity-accreditation-2026/', minutes: 63 },
      { id: 'h2', type: 'action', title: 'Propón un prompt para la newsletter', task: 'Envía a Formación o a Digital un prompt que te ahorre tiempo, con un ejemplo de uso.' },
      { id: 'h3', type: 'action', title: 'Acompaña a dos compañeros', task: 'Ayuda a dos compañeros a completar la ruta "Fundamentos de Copilot".' },
      { id: 'h4', type: 'action', title: 'Mantén tu expediente de Learn actualizado', task: 'Comprueba que tu enlace de expediente de Learn está en "Mi perfil".', profile: true }
    ]
  },

  /* ================= ITINERARIO BUSINESS CENTRAL (track: 'bc') =================
     No cuenta para el nivel de Copilot: tiene su propio progreso.
     level aquí = etapa (1 Onboarding · 2 Copilot en BC · 3 Por área). */
  {
    id: 'bc-esencial', track: 'bc', level: 1, minutes: 230, audience: { bc: true }, title: 'Business Central esencial',
    summary: 'Tu onboarding en el ERP: Área de trabajo, búsquedas, listas, filtros, vistas y documentos sin perderte.',
    tip: 'Alt+Q abre "Dime qué desea hacer": escribe "pedidos venta" o "movimientos cliente" y llegas en un segundo.',
    steps: [
      { id: 'be1', type: 'learn', title: 'Ruta: Trabajar con la interfaz de usuario de Business Central', url: L + 'paths/work-with-user-interface-dynamics-365-business-central/', minutes: 203 },
      { id: 'be2', type: 'hub', title: 'Business Central sin perderte: tus primeros días', post: 'bc-primeros-pasos', minutes: 7 },
      { id: 'be3', type: 'practice', title: 'Personaliza tu espacio de trabajo', task: 'Comprueba que tu Área de trabajo es la de tu puesto, guarda una vista filtrada de la lista que más usas (p. ej. "Mis pedidos pendientes") y añádela a favoritos.' },
      { id: 'be4', type: 'quiz', title: 'Comprobación', question: 'Necesitas abrir una página de Business Central que no está en tu menú. ¿Qué haces?',
        options: ['Pido a IT que la añada a mi menú', 'Pulso Alt+Q (Dime qué desea hacer) y escribo su nombre', 'Exporto los datos a Excel'], answer: 1,
        hint: 'La búsqueda "Dime qué desea hacer" (Alt+Q o la lupa) encuentra páginas, informes y acciones a las que tienes permiso.' }
    ]
  },
  {
    id: 'bc-copilot', track: 'bc', level: 2, minutes: 90, audience: { bc: true }, title: 'Copilot en Business Central',
    summary: 'Chat con tus datos del ERP, resúmenes de registros, modo análisis en lenguaje natural y buenas prácticas.',
    tip: 'Copilot en Business Central solo ve los datos que tú puedes ver con tus permisos: pregunta con confianza, revisa siempre.',
    steps: [
      { id: 'bp1', type: 'doc', title: 'Microsoft Learn: Preguntas frecuentes de Copilot en Business Central', url: 'https://learn.microsoft.com/dynamics365/business-central/copilot-overview', minutes: 15 },
      { id: 'bp6', type: 'learn', title: 'Módulo: Analizar datos de listas con el modo de análisis en Business Central', url: L + 'modules/analyze-list-data/', minutes: 36 },
      { id: 'bp2', type: 'hub', title: 'Copilot en Business Central: funciones y prompts por área', post: 'copilot-business-central', minutes: 8 },
      { id: 'bp3', type: 'practice', title: 'Pregunta al chat de Copilot por tus datos', prompt: 'copilot-business-central-1', task: 'Abre Copilot (icono de la barra superior de Business Central) y adapta la pregunta a un cliente, proveedor o artículo real.' },
      { id: 'bp4', type: 'practice', title: 'Crea un análisis con lenguaje natural', prompt: 'copilot-business-central-3', task: 'En una lista (ventas, movimientos, stock), activa el modo análisis y pide a Copilot el diseño que necesitas.' },
      { id: 'bp5', type: 'quiz', title: 'Comprobación', question: 'Preguntas a Copilot en Business Central por las ventas de un cliente. ¿Con qué datos responde?',
        options: ['Con todos los datos de la empresa, aunque no tengas permiso', 'Solo con los datos de Business Central a los que tú tienes acceso', 'Con información pública de internet sobre ese cliente'], answer: 1,
        hint: 'Copilot respeta tus permisos de Business Central. Si una función no aparece, pide a IT que revise la página "Funciones de Copilot y agentes".' }
    ]
  },
  {
    id: 'bc-finanzas', track: 'bc', level: 3, minutes: 75, audience: { bc: true, depts: ['finanzas'] }, title: 'Business Central para Finanzas',
    summary: 'Diarios, pagos, conciliación bancaria con Copilot, saldos vencidos y facturas de proveedor.',
    tip: 'En la conciliación bancaria, deja que Copilot proponga casaciones y revisa solo las dudosas.',
    steps: [
      { id: 'bf1', type: 'learn', title: 'Módulo: Realizar una conciliación de banco en Business Central', url: L + 'modules/bank-reconciliation-dynamics-365-business-central/', minutes: 47 },
      { id: 'bf2', type: 'practice', title: 'Concilia el banco con ayuda de Copilot', task: 'En una conciliación bancaria real, usa "Conciliar con Copilot" y revisa las propuestas antes de registrar.' },
      { id: 'bf3', type: 'practice', title: 'Resumen de saldos vencidos por cliente', prompt: 'copilot-business-central-4', task: 'Pregunta al chat de Copilot por los clientes con importes vencidos y compáralo con tu informe de antigüedad.' },
      { id: 'bf4', type: 'action', title: 'Valora con IT el agente de facturas de proveedor', task: 'Revisa con IT si el agente de cuentas a pagar (Payables Agent) o la lectura de facturas en PDF con documentos electrónicos están disponibles para vuestro país e idioma, y si os encajan.' }
    ]
  },
  {
    id: 'bc-comercial', track: 'bc', level: 3, minutes: 145, audience: { bc: true, depts: ['comercial'] }, title: 'Business Central para Comercial',
    summary: 'Ofertas y pedidos de venta, precios y descuentos, fichas de cliente resumidas y textos de producto con Copilot.',
    tip: 'Antes de una visita, pide a Copilot el resumen de la ficha del cliente: pedidos abiertos, saldo y últimas ventas.',
    steps: [
      { id: 'bk1', type: 'learn', title: 'Módulo: Crear documentos de ventas en Business Central', url: L + 'modules/create-sales-documents-dynamics-365-business-central/', minutes: 113 },
      { id: 'bk2', type: 'practice', title: 'Resumen del cliente antes de la visita', prompt: 'copilot-business-central-5', task: 'Abre la ficha de un cliente que visites esta semana y usa "Resumir con Copilot" o la pregunta del chat.' },
      { id: 'bk3', type: 'practice', title: 'Textos de producto para la tienda online', task: 'En la ficha de un artículo, usa "Sugerir texto de marketing con Copilot", ajusta tono y longitud y revisa materiales, tallas y colores antes de guardar.' },
      { id: 'bk4', type: 'action', title: 'Conoce el agente de pedidos de venta', task: 'Pregunta a IT si el agente de pedidos de venta (Sales Order Agent) está disponible para vuestro país e idioma, y qué solicitudes de clientes por correo podría preparar como borrador para tu revisión.' }
    ]
  },
  {
    id: 'bc-operaciones', track: 'bc', level: 3, minutes: 140, audience: { bc: true, depts: ['operaciones'] }, title: 'Business Central para Operaciones',
    summary: 'Artículos y variantes (talla/color), inventario, compras y análisis de stock con Copilot.',
    tip: 'Para ver el stock por talla y color, usa el modo análisis agrupando por variante y almacén.',
    steps: [
      { id: 'bo1', type: 'learn', title: 'Ruta: Introducción a la gestión de inventario en Business Central', url: L + 'paths/get-started-inventory-management/', minutes: 112 },
      { id: 'bo2', type: 'practice', title: 'Stock por variante con el modo análisis', prompt: 'copilot-business-central-6', task: 'En "Movimientos de producto" o en la lista de artículos, pide el análisis a Copilot y guárdalo como pestaña.' },
      { id: 'bo3', type: 'practice', title: 'Compras que llegan esta semana', prompt: 'copilot-business-central-2', task: 'Pregunta al chat de Copilot por los pedidos de compra pendientes de recibir y contrástalo con la planificación del almacén.' },
      { id: 'bo4', type: 'practice', title: 'Sustitutos cuando falta stock', task: 'En un artículo sin existencias, prueba "Sugerir sustitutos con Copilot" (si está activo) y valida la propuesta con Comercial.' }
    ]
  },
  {
    id: 'bc-m365', track: 'bc', level: 3, minutes: 30, audience: { bc: true }, title: 'Business Central con Excel, Teams y Copilot',
    summary: 'Lleva los datos del ERP a Excel con Copilot y comparte registros en Teams sin copiar y pegar.',
    tip: 'Guarda en OneDrive lo que abras en Excel desde Business Central: así Copilot en Excel puede analizarlo.',
    steps: [
      { id: 'bm1', type: 'practice', title: 'Analiza una lista de BC con Copilot en Excel', prompt: 'copilot-business-central-7', task: 'Usa "Abrir en Excel" en una lista, guarda el archivo en OneDrive y lanza el prompt.' },
      { id: 'bm2', type: 'practice', title: 'Comparte un registro en Teams', task: 'Copia el enlace de un pedido o cliente de Business Central y pégalo en un chat de Teams: se mostrará como tarjeta con los datos clave para quien tenga permiso.' },
      { id: 'bm3', type: 'quiz', title: 'Comprobación', question: 'Abres en Excel una lista de Business Central y Copilot no puede analizarla. ¿Qué falta?',
        options: ['Guardar el archivo en OneDrive o SharePoint', 'Volver a registrar los documentos en BC', 'Pedir una licencia de Business Central adicional'], answer: 0,
        hint: 'Copilot en Excel trabaja con archivos guardados en la nube (OneDrive o SharePoint) con Autoguardado.' }
    ]
  }
  ];

  const MORE = [
    { title: 'Microsoft Adoption: guías de Copilot por rol (usuario, champion, líder, IT)', url: 'https://adoption.microsoft.com/copilot/', note: 'Materiales oficiales de adopción y formación.' },
    { title: 'Curso: Introducción a Microsoft 365 Copilot (3 horas)', url: L + 'courses/get-started-microsoft-365-copilot-3hr', note: 'Curso guiado de iniciación.' },
    { title: 'Curso MS-4018: Redactar, analizar y presentar con Microsoft Copilot', url: L + 'courses/ms-4018', note: 'Versión de curso (1 día) de la ruta oficial.' },
    { title: 'Business Central: toda la formación en Microsoft Learn', url: L + 'dynamics365/business-central', note: 'Rutas por proceso: ventas, compras, inventario y finanzas.' },
    { title: 'Ruta completa: Procesar operaciones financieras en Business Central (7 h 40 min)', url: L + 'paths/process-financial-operations-business-central/', note: 'Para profundizar en Finanzas: diarios, pagos, conciliación y activos.' },
    { title: 'Ruta completa: Vender artículos y servicios en Business Central (6 h)', url: L + 'paths/sell-items-services-dynamics-365-business-central/', note: 'Para profundizar en Comercial: documentos, precios, descuentos y compromiso de entrega.' },
    { title: 'Business Central: configurar Copilot y agentes', url: 'https://learn.microsoft.com/dynamics365/business-central/enable-ai', note: 'Para IT: qué funciones activar y quién puede usarlas.' },
    { title: 'Cómo compartir tu expediente de Microsoft Learn', url: 'https://learn.microsoft.com/credentials/certifications/view-share-transcript', note: 'Necesario para que Formación vea tus logros en Learn.' }
  ];

  /* Una ruta aplica a un perfil si su "audience" (roles/depts) lo incluye; sin audience, aplica a todos */
  /* ¿Usa Business Central? Lo indica el perfil (bc: 'si'|'no'); si no lo ha indicado, se deduce del área */
  const BC_DEPTS = ['finanzas', 'operaciones', 'comercial'];
  const usesBC = p => !!p && (p.bc === 'si' || (!p.bc && BC_DEPTS.includes(p.dept)));
  function applies(item, profile) {
    const a = item.audience; if (!a) return true;
    const p = profile || {};
    if (a.bc && !usesBC(p)) return false;
    if (a.roles && !a.roles.includes(p.role)) return false;
    if (a.depts && !a.depts.includes(p.dept)) return false;
    return true;
  }
  /* track: 'copilot' (por defecto), 'bc' o 'all' */
  const routesFor = (profile, track) => ROUTES.filter(r => (track === 'all' || (r.track || 'copilot') === (track || 'copilot')) && applies(r, profile));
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
  function totalPct(done, profile, track) {
    const rs = routesFor(profile, track);
    const all = rs.reduce((t, r) => t + r.steps.length, 0);
    const ok = rs.reduce((t, r) => t + r.steps.filter(s => done[r.id + ':' + s.id]).length, 0);
    return all ? ok / all : 0;
  }

  const BC_STAGES = { 1: 'Onboarding', 2: 'Copilot en BC', 3: 'Tu área' };
  return { LEVELS, ROUTES, MORE, BC_STAGES, usesBC, applies, routesFor, routeDone, routePct, levelOf, totalPct };
})();
