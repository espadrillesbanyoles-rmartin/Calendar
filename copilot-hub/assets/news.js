/* =========================================================================
   Campus Tecnológico · Novedades de Copilot y Microsoft 365
   -------------------------------------------------------------------------
   Revisión editorial mensual (ver MANTENIMIENTO.md). Cada novedad:
     status: 'ga' (disponible) | 'rollout' (en despliegue) | 'preview' (vista previa / Frontier) | 'change' (cambio de licencias o límites)
     who:    a quién afecta: 'all' | 'director' | 'staff' | área (rrhh, finanzas…) | 'it'
     action: qué debe hacer el usuario
     source: fuente oficial o, si no la hay, la más fiable encontrada
   La disponibilidad real depende de la licencia y de lo que active IT en vuestro tenant.
   ========================================================================= */
window.COPILOT_NEWS = {
  reviewed: '2026-12-08',
  items: [
    {
      id: 'nuevo-copilot-home', date: '2026-11-17', status: 'ga', product: 'Copilot',
      title: 'El nuevo Copilot: Home reúne Chat y Cowork',
      summary: 'La app de Copilot se reorganiza en torno a "Home": un punto de partida con tu actividad reciente y sugerencias, desde el que haces preguntas rápidas (Chat) o delegas trabajos de varios pasos (Cowork).',
      impact: 'Cambia la navegación de la app: si buscas algo que antes estaba en otro sitio, empieza por Home.',
      action: 'Abre la app Microsoft 365 Copilot y localiza Home y el selector Cowork en la parte superior izquierda.',
      who: ['all'], post: 'nuevo-copilot',
      source: 'https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/'
    },
    {
      id: 'cowork', date: '2026-11-17', status: 'ga', product: 'Copilot Cowork',
      title: 'Cowork: delega tareas de varios pasos',
      summary: 'Describes el resultado que quieres; Cowork lo convierte en un plan, te lo enseña y lo ejecuta usando tus correos, reuniones y archivos, pidiéndote confirmación en los pasos clave. Respeta permisos y etiquetas.',
      impact: 'Ideal para trabajos como "prepara el informe mensual a partir de estos tres archivos y redacta el correo al comité". Requiere licencia de Microsoft 365 Copilot; las tareas más complejas consumen créditos.',
      action: 'Prueba la ruta "Delega con Cowork" en Aprende. Si no ves Cowork, pídelo a IT.',
      who: ['director', 'all'], route: 'cowork',
      source: 'https://adoption.microsoft.com/copilot/cowork/'
    },
    {
      id: 'office-en-copilot', date: '2026-11-17', status: 'ga', product: 'Word · Excel · PowerPoint',
      title: 'Office dentro de Copilot',
      summary: 'Puedes crear y editar documentos de Word, Excel y PowerPoint directamente en la app de Copilot, con coautoría. Los archivos mantienen permisos y etiquetas de confidencialidad, y se sincronizan con las aplicaciones de Office.',
      impact: 'Menos saltos entre aplicaciones: pides el borrador y lo terminas en el mismo sitio. En organizaciones con "canal diferido" puede llegar más tarde.',
      action: 'Pide en Copilot "Crea un Word con…" y edítalo sin salir de la app.',
      who: ['all'],
      source: 'https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/'
    },
    {
      id: 'workspaces', date: '2026-11-17', status: 'rollout', product: 'Copilot Workspaces',
      title: 'Notebooks pasa a llamarse Workspaces (y se comparte con el equipo)',
      summary: 'Los Copilot Notebooks se convierten en Workspaces: espacios compartidos donde personas y agentes trabajan sobre un mismo objetivo con documentos, chats y tareas. Tus cuadernos se convierten automáticamente.',
      impact: 'Todo lo que hacías en Notebooks sigue funcionando. Llega primero al programa Frontier; despliegue general previsto entre diciembre de 2026 y enero de 2027.',
      action: 'Si usabas Notebooks, búscalos ahora como Workspaces. Crea uno por proyecto y compártelo con tu equipo.',
      who: ['all'],
      source: 'https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces'
    },
    {
      id: 'limites-chat', date: '2026-11-09', status: 'change', product: 'Copilot Chat',
      title: 'Límites de uso en Copilot Chat sin licencia de pago',
      summary: 'Desde noviembre de 2026, quien usa Copilot Chat sin licencia de Microsoft 365 Copilot tiene límites de uso en más funciones (web, escritorio y móvil). Microsoft no publica las cifras y avisa dentro de la aplicación.',
      impact: 'El personal sin licencia puede encontrarse con avisos de límite en momentos de uso intenso. Quien tiene licencia puede seguir con el modelo "Auto" sin coste adicional al llegar a sus límites.',
      action: 'Si te aparece un aviso de límite y Copilot es clave en tu puesto, coméntalo con tu responsable para valorar una licencia.',
      who: ['staff', 'it'],
      source: 'https://mc.merill.net/message/MC1536163'
    },
    {
      id: 'teams-copilot', date: '2026-12-01', status: 'rollout', product: 'Teams',
      title: 'Copilot en Teams se rediseña en torno al chat',
      summary: 'Nueva experiencia de Copilot en Teams más centrada en el chat, con mejor navegación y organización del trabajo, en Windows, web, Mac y móvil. Se anuncian también las conversaciones paralelas privadas dentro de una reunión.',
      impact: 'Los prompts de reuniones siguen funcionando; cambia dónde están los botones.',
      action: 'Repasa el artículo "Teams: reuniones que se resumen solas" con la nueva interfaz.',
      who: ['all'], post: 'teams-reuniones',
      source: 'https://www.ramsac.com/blog/you-can-now-decembers-best-new-microsoft-365-features/'
    },
    {
      id: 'excel-clean-data', date: '2026-12-01', status: 'rollout', product: 'Excel',
      title: 'Excel: limpieza de datos con Copilot y cambios visibles',
      summary: 'Con licencia de Copilot, escribe @clean-data en el panel de Copilot para detectar duplicados, espacios sobrantes, formatos incoherentes y números guardados como texto, y revisa cada corrección antes de aplicarla. Además, se ve qué ha cambiado Copilot y por qué.',
      impact: 'Ahorra mucho tiempo preparando exportaciones del ERP o de analítica antes de analizarlas.',
      action: 'Prueba @clean-data con la próxima exportación que tengas que limpiar.',
      who: ['finanzas', 'operaciones', 'comercial', 'marketing', 'digital'], post: 'finanzas-excel',
      source: 'https://www.ramsac.com/blog/you-can-now-decembers-best-new-microsoft-365-features/'
    },
    {
      id: 'powerpoint-fuentes', date: '2026-11-15', status: 'rollout', product: 'PowerPoint · OneNote',
      title: 'PowerPoint usa correos, reuniones y chats como fuente',
      summary: 'Copilot en PowerPoint ya puede crear presentaciones a partir de correos, reuniones, chats de Teams y personas, no solo de archivos. En OneNote, Copilot convierte notas en borradores de Word, Excel o PowerPoint.',
      impact: 'Preparar la presentación de un comité a partir de las reuniones del mes pasa a ser un solo prompt.',
      action: 'Prueba: "Crea una presentación con las decisiones de /[reunión] y /[correo]".',
      who: ['director', 'all'],
      source: 'https://windowsreport.com/microsoft-added-these-new-features-to-copilot-in-november-2026/'
    },
    {
      id: 'skills-areas', date: '2026-11-17', status: 'rollout', product: 'Copilot',
      title: 'Habilidades listas para Ventas, Finanzas, Legal y Servicio',
      summary: 'Microsoft añade "skills" y plugins preconfigurados para tareas como preparar el pipeline comercial, el cierre mensual o redactar contratos, incluidos plugins para Dynamics 365.',
      impact: 'Pueden complementar los prompts de este portal. Su disponibilidad depende de lo que active IT.',
      action: 'Directores de Comercial, Finanzas y Legal: pedid a Digital/IT una demo de las skills de vuestra área.',
      who: ['comercial', 'finanzas', 'legal', 'director'],
      source: 'https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/'
    },
    {
      id: 'autopilot', date: '2026-11-17', status: 'preview', product: 'Copilot Autopilot',
      title: 'Autopilot: un agente siempre activo (Frontier)',
      summary: 'Agente autónomo que trabaja en Teams, Outlook y documentos, ejecuta trabajos recurrentes y gestiona proyectos, consultándote antes de las acciones importantes. De momento solo para clientes del programa Frontier.',
      impact: 'Todavía no es para uso general. Conviene conocerlo para planificar su adopción en 2027.',
      action: 'Nada por ahora. Digital/IT valorará si participar en el programa Frontier.',
      who: ['it', 'digital', 'director'],
      source: 'https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/'
    },
    {
      id: 'onboarding-admin', date: '2026-12-01', status: 'preview', product: 'Administración',
      title: 'Onboarding de Copilot guiado desde el centro de administración',
      summary: 'IT dispondrá de un onboarding de Copilot dirigido desde el centro de administración de Microsoft 365: en Frontier desde diciembre y para todos desde enero de 2027. También llega el agente "Insights" para medir la adopción de agentes.',
      impact: 'Complementa la app de onboarding IT y este portal: IT podrá guiar la activación técnica y Formación la práctica.',
      action: 'IT: revisar en enero y alinear con el plan de la app de onboarding.',
      who: ['it', 'digital'],
      source: 'https://www.aguidetocloud.com/blog/microsoft-365-copilot-november-2026-updates/'
    }
  ]
};
