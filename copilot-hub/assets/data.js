/* =========================================================================
   Copilot Hub · Contenido del blog y de la newsletter
   -------------------------------------------------------------------------
   Para añadir un artículo: copia un objeto de POSTS y cambia id, dept, etc.
   Bloques de "body":
     ['h', 'Subtítulo']            ['p', 'Párrafo']
     ['list', ['a','b']]           ['steps', ['Paso 1','Paso 2']]
     ['tip', 'Consejo']            ['warn', 'Advertencia']
     ['prompt', { t, app, save, text }]   ← prompt copiable
   En los prompts, lo que va entre [corchetes] es lo que cada uno rellena.
   ========================================================================= */

window.COPILOT_DATA = (function () {
  /* origin (opcional): URL de la fuente en la que se inspira el prompt. Solo la ven los administradores. */
  const P = (t, app, save, text, origin) => ['prompt', { t, app, save, text: text.trim(), origin }];

  const DEPTS = {
    config:      { name: 'Configuración',        color: '#4A4F58', icon: '⚙️' },
    general:     { name: 'Productividad',        color: '#2F6F8F', icon: '⚡' },
    rrhh:        { name: 'RRHH',                 color: '#C2497A', icon: '👥' },
    legal:       { name: 'Legal',                color: '#6B4FA0', icon: '⚖️' },
    finanzas:    { name: 'Finanzas',             color: '#2E8B57', icon: '📊' },
    comercial:   { name: 'Comercial',            color: '#E0703F', icon: '🤝' },
    operaciones: { name: 'Operaciones',          color: '#B23A3A', icon: '🏭' },
    marketing:   { name: 'Marketing',            color: '#D9A441', icon: '📣' },
    digital:     { name: 'Digital',              color: '#3A6FD8', icon: '💻' },
    bc:          { name: 'Business Central',     color: '#0E7C86', icon: '🧾' }
  };

  /* Agentes de Microsoft incluidos en Copilot (artículo 'agentes-microsoft').
     Iconos propios del portal (no son los logotipos oficiales de Microsoft). */
  const AGENTS = {
    researcher:  { name: 'Researcher',      where: 'Copilot Chat', color: 'var(--navy)',  icon: 'search',   short: 'Investiga con tus datos y la web y entrega un informe con fuentes.' },
    analyst:     { name: 'Analyst',         where: 'Copilot Chat', color: 'var(--mint)',  icon: 'chart',    short: 'Analiza Excel y CSV como un analista: cálculos, tendencias y gráficos.' },
    prompt:      { name: 'Prompt Coach',    where: 'Copilot Chat', color: 'var(--sky)',   icon: 'spark',    short: 'Convierte una petición vaga en un buen prompt y te explica por qué. También en Copilot Chat sin licencia de Microsoft 365 Copilot.' },
    writing:     { name: 'Writing Coach',   where: 'Copilot Chat', color: 'var(--coral)', icon: 'pen',      short: 'Revisa tono, claridad, gramática y estilo de correos, informes y presentaciones.' },
    idea:        { name: 'Idea Coach',      where: 'Copilot Chat', color: 'var(--sun)',   icon: 'bulb',     short: 'Genera, cuestiona y mejora ideas. No verifica datos.' },
    learning:    { name: 'Learning Coach',  where: 'Copilot Chat', color: 'var(--lilac)', icon: 'cap',      short: 'Te ayuda a entender un tema y a preparar un plan de estudio.' },
    facilitator: { name: 'Facilitator',     where: 'Teams',        color: 'var(--navy)',  icon: 'meeting',  short: 'Propone la agenda, toma notas en directo, controla el tiempo y recoge decisiones y tareas de la reunión.' },
    interpreter: { name: 'Interpreter',     where: 'Teams',        color: 'var(--sky)',   icon: 'globe',    short: 'Interpretación simultánea de voz en reuniones: cada persona habla y escucha en su idioma (hasta nueve).' },
    surveys:     { name: 'Surveys',         where: 'Forms',        color: 'var(--mint)',  icon: 'check',    short: 'Crea encuestas a partir de una descripción o un documento, las distribuye y resume los resultados.' },
    project:     { name: 'Project Manager', where: 'Planner',      color: 'var(--coral)', icon: 'board',    short: 'Convierte objetivos en planes con tareas, asigna y sigue el avance. En vista previa, en inglés y con Planner Premium o Project.' }
  };

  const POSTS = [
  /* ===================================================================
     CONFIGURACIÓN
     =================================================================== */
  {
    id: 'nuevo-copilot',
    dept: 'config', level: 'Básico', minutes: 8, date: '2026-12-08', reviewed: '2026-12-08',
    apps: ['Microsoft 365 Copilot', 'Cowork', 'Workspaces'],
    title: 'El nuevo Copilot: Home, Cowork, Workspaces y Office dentro de Copilot',
    summary: 'Qué ha cambiado tras Microsoft Ignite (noviembre 2026), cuándo usar Chat o Cowork, y prompts para delegar trabajos completos.',
    body: [
      ['p', 'En noviembre de 2026 Microsoft reorganizó la app de Copilot. Los prompts de este portal siguen funcionando, pero conviene saber dónde está cada cosa y aprovechar la gran novedad: <b>Cowork</b>, que no solo responde, sino que ejecuta trabajos de varios pasos.'],
      ['h', 'Lo que cambia, en una tabla mental'],
      ['list', [
        '<b>Home</b>: el punto de partida. Muestra tu actividad reciente y sugerencias. Desde aquí eliges Chat o Cowork.',
        '<b>Chat</b>: preguntas rápidas y borradores (lo que ya conocías).',
        '<b>Cowork</b>: le describes el resultado, te propone un plan, lo ejecuta con tus correos, reuniones y archivos, y te pide confirmación en los pasos clave. Requiere licencia de Microsoft 365 Copilot.',
        '<b>Office en Copilot</b>: crea y edita Word, Excel y PowerPoint sin salir de la app, con coautoría y manteniendo permisos y etiquetas.',
        '<b>Workspaces</b>: los antiguos Notebooks, ahora compartibles con el equipo. Tus cuadernos se convierten solos.',
        '<b>Auto</b>: Copilot elige el modelo más adecuado. Si tu organización lo permite, puedes elegir modelo manualmente.'
      ]],
      ['h', '¿Chat o Cowork?'],
      ['list', [
        'Usa <b>Chat</b> cuando quieras una respuesta o un borrador: "Resume este hilo", "Redacta una respuesta".',
        'Usa <b>Cowork</b> cuando el trabajo tenga varios pasos y un entregable: buscar información en varias fuentes, analizar, crear un documento y preparar el correo de envío.',
        'Regla práctica: si le explicarías la tarea a un compañero en un correo de cinco líneas, es para Cowork.'
      ]],
      ['h', 'Prompts para Cowork'],
      P('Cowork · Informe mensual completo', 'Cowork', '2-3 h/mes', `
Prepara el informe mensual de [área] de [mes]:
1) Usa /[archivo de datos.xlsx] y los correos de [personas clave] de este mes.
2) Calcula las desviaciones frente a presupuesto y el mes anterior.
3) Crea un Word con resumen ejecutivo, análisis y riesgos, siguiendo el formato de /[informe del mes pasado].
4) Prepara una presentación de 5 diapositivas para el comité.
5) Redacta el correo de envío al comité, pero no lo envíes: déjalo como borrador para que lo revise.
Muéstrame el plan antes de empezar.`),
      P('Cowork · Preparar una reunión importante', 'Cowork', '1 h/reunión', `
El [fecha] tengo reunión con [cliente/proveedor/comité]. 
Revisa los correos, chats, reuniones y documentos de los últimos 3 meses relacionados, prepara un briefing de una página con antecedentes, temas abiertos y compromisos, propón un orden del día y redacta la convocatoria con el orden del día como borrador. Pregúntame antes de enviar nada.`),
      P('Cowork · Seguimiento de tareas de mi equipo', 'Cowork', '1 h/semana', `
Revisa las actas y resúmenes de las reuniones de mi equipo de las últimas dos semanas, lista las tareas asignadas con responsable y fecha, señala las vencidas y redacta un mensaje de recordatorio para el canal de Teams del equipo. No lo publiques sin mi confirmación.`),
      ['tip', 'Pide siempre a Cowork que te <b>enseñe el plan antes de empezar</b> y que <b>deje como borrador</b> cualquier correo o mensaje. Tú decides qué se envía.'],
      ['h', 'Límites y créditos'],
      ['list', [
        'Sin licencia de pago, Copilot Chat tiene límites de uso no publicados; la app avisa al alcanzarlos.',
        'Con licencia, al llegar a los límites incluidos puedes seguir con el modelo <b>Auto</b> sin coste extra. Las tareas más exigentes pueden consumir <b>créditos de Copilot</b> si IT los ha habilitado.',
        'Si un aviso de límite te frena a menudo, coméntalo con tu responsable.'
      ]],
      ['warn', 'La disponibilidad de cada función depende de tu licencia, del canal de actualización de la empresa y de lo que active IT. Algunas (Autopilot, Workspaces) llegan primero al programa Frontier. Consulta <a href="#/novedades">Novedades</a> para ver el estado de cada una.']
    ]
  },
  {
    id: 'primeros-pasos',
    dept: 'config', level: 'Básico', minutes: 6, date: '2026-12-15',
    apps: ['Microsoft 365 Copilot', 'Outlook', 'Teams'],
    title: 'Primeros pasos: deja Copilot listo en 15 minutos',
    summary: 'Comprueba tu licencia, dónde está Copilot en cada aplicación y los cuatro ajustes que hacen que funcione bien desde el primer día.',
    body: [
      ['p', 'Antes de pedirle nada a Copilot conviene dedicar un cuarto de hora a dejarlo bien configurado. La mayoría de las frustraciones iniciales ("no encuentra mi archivo", "en Excel no me deja", "no me resume la reunión") vienen de uno de estos puntos.'],
      ['h', '1. ¿Qué Copilot tengo?'],
      ['list', [
        '<b>Microsoft 365 Copilot Chat</b> (incluido con la cuenta de trabajo): chat seguro con IA basado en la web y en los archivos que tú subas.',
        '<b>Microsoft 365 Copilot</b> (licencia de pago): además trabaja con <i>tus</i> correos, reuniones, chats y documentos, y aparece dentro de Word, Excel, PowerPoint, Outlook y Teams.',
        'Para saber cuál tienes: abre <b>m365copilot.com</b> o la app <b>Microsoft 365 Copilot</b>. Si puedes preguntar por tus correos y ves <b>Cowork</b> junto a <b>Home</b>, tienes la licencia completa.',
        '<b>Novedad (noviembre 2026):</b> sin licencia de pago, Copilot Chat tiene límites de uso que Microsoft no publica; la app te avisa cuando los alcanzas. Ver <a href="#/novedades">Novedades</a>.'
      ]],
      ['h', '2. Checklist de configuración'],
      ['steps', [
        'Inicia sesión siempre con tu <b>cuenta corporativa</b> (no con una cuenta personal de Microsoft). Comprueba que aparece el <b>escudo verde</b> de protección de datos empresariales.',
        'Actualiza Office: <b>Archivo › Cuenta › Opciones de actualización › Actualizar ahora</b>. Copilot necesita las versiones recientes de las aplicaciones.',
        'Guarda tus documentos en <b>OneDrive o SharePoint</b> con el <b>Autoguardado</b> activado. Copilot en Excel y Word no funciona con archivos solo en local.',
        'En Excel, convierte los datos en <b>tabla</b> (Ctrl + T) o en un rango bien estructurado con una fila de encabezados.',
        'En Teams, pide que tus reuniones se <b>transcriban</b> (o elige "Copilot solo durante la reunión"). Sin transcripción, no hay resumen posterior.',
        'Ancla la app <b>Microsoft 365 Copilot</b> en la barra de tareas y en el móvil: es el punto de entrada más rápido.'
      ]],
      ['h', '3. Dónde está Copilot en cada aplicación'],
      ['list', [
        '<b>Outlook</b>: botón Copilot en la cinta y "Resumir" encima de cada hilo; al redactar, icono de Copilot para borradores y "Coaching".',
        '<b>Teams</b>: botón Copilot en chats, canales y reuniones (durante y después).',
        '<b>Word / PowerPoint / Excel</b>: botón Copilot en la pestaña Inicio, que abre el panel lateral.',
        '<b>App Microsoft 365 Copilot</b>: <b>Home</b> reúne Chat (preguntas rápidas) y <b>Cowork</b> (tareas de varios pasos). Desde ahí también puedes crear y editar Word, Excel y PowerPoint (Office en Copilot).',
        '<b>Copilot Chat</b>: escribe <b>/</b> para citar un archivo, correo, persona o reunión concreta.'
      ]],
      ['tip', 'Primer ejercicio recomendado: abre Copilot Chat en modo Trabajo y pega el siguiente prompt. Te dará una foto de tu semana y te servirá para comprobar que todo está conectado.'],
      P('Mi semana en 2 minutos', 'Copilot Chat', '20 min/semana', `
Resume mi semana laboral:
1) las 5 reuniones más importantes de los próximos 5 días y qué debo preparar para cada una;
2) los correos de los últimos 7 días que esperan respuesta mía, ordenados por urgencia;
3) los documentos en los que he trabajado y que puedo necesitar.
Preséntalo en una tabla con columnas: Prioridad, Tema, Acción, Fecha límite.`),
      ['warn', 'Si Copilot responde que no tiene acceso a tus correos o reuniones, comprueba que estás en la pestaña <b>Trabajo</b> y no en <b>Web</b>, y consulta con IT si tu licencia está asignada.']
    ]
  },
  {
    id: 'personalizar-copilot',
    dept: 'config', level: 'Básico', minutes: 5, date: '2026-12-15',
    apps: ['Microsoft 365 Copilot'],
    title: 'Personaliza Copilot: instrucciones, memoria y prompts guardados',
    summary: 'Haz que Copilot sepa quién eres, cómo escribes y qué necesitas, para no repetir el mismo contexto en cada conversación.',
    body: [
      ['p', 'Copilot rinde mucho más cuando conoce tu rol. En lugar de empezar cada prompt con "Soy la directora financiera y...", déjalo escrito una vez en las instrucciones personalizadas.'],
      ['h', 'Instrucciones personalizadas'],
      ['steps', [
        'En la app Microsoft 365 Copilot, abre el menú <b>⋯ › Configuración › Personalización</b>.',
        'Activa <b>Instrucciones personalizadas</b> y <b>Memoria</b> (si tu organización lo permite).',
        'Pega un texto como el de abajo, adaptado a tu caso, y guarda.'
      ]],
      P('Instrucciones personalizadas para un director/a', 'Configuración', 'Contexto en cada chat', `
Soy [cargo] en una empresa de calzado y moda con venta a distribuidores, tiendas propias y eCommerce.
Mi equipo: [nº personas y funciones].
Cuando me respondas:
- Escribe en español de España, tono profesional y directo.
- Empieza siempre por la conclusión y después el detalle.
- Usa tablas cuando compares opciones o datos.
- Indica las fuentes (correo, documento, reunión) de donde sacas la información.
- Si te falta información, pregúntame antes de inventar.
Temas habituales: [p. ej. cierre mensual, contratos con distribuidores, campañas de temporada].`),
      ['h', 'Guarda y comparte tus mejores prompts'],
      ['list', [
        'Cuando un prompt te funcione bien, pasa el ratón sobre él y pulsa <b>Guardar prompt</b>. Lo tendrás en la <b>Galería de prompts</b> (icono de libro) desde cualquier aplicación.',
        'Desde la galería puedes <b>compartirlo</b> con tu equipo para que todos trabajen igual.',
        'En este blog cada prompt tiene un botón <b>Copiar</b>: pégalo, ajusta los [corchetes] y guárdalo en tu galería.'
      ]],
      ['tip', 'Revisa la memoria de vez en cuando (Configuración › Personalización › Memoria) y borra lo que ya no sea útil. Puedes decirle directamente: "Recuerda que mi cierre mensual es el día 5".']
    ]
  },
  {
    id: 'formula-prompt',
    dept: 'config', level: 'Básico', minutes: 7, date: '2026-12-22',
    apps: ['Todas'],
    title: 'La fórmula del buen prompt: Objetivo, Contexto, Fuentes y Formato',
    summary: 'Cuatro piezas convierten una respuesta genérica en un entregable que puedes enviar. Con ejemplos de antes y después.',
    body: [
      ['p', 'La diferencia entre "Copilot no sirve" y "me ha ahorrado una hora" casi siempre está en el prompt. Usa estas cuatro piezas:'],
      ['list', [
        '<b>Objetivo</b>: qué quieres conseguir. "Redacta", "Compara", "Resume", "Detecta".',
        '<b>Contexto</b>: para quién es, por qué, qué nivel de detalle.',
        '<b>Fuentes</b>: qué debe usar. Escribe <b>/</b> para citar un archivo, correo, reunión o persona.',
        '<b>Formato</b>: tabla, viñetas, nº de palabras, tono, idioma.'
      ]],
      ['h', 'Antes y después'],
      ['p', '<b>Antes:</b> <i>"Hazme un resumen de ventas."</i>'],
      P('Después: resumen de ventas con la fórmula completa', 'Excel / Copilot Chat', '45 min', `
OBJETIVO: Prepara un resumen de las ventas del mes de [mes] para el comité de dirección.
CONTEXTO: El comité tiene 10 minutos para este punto; le interesan desviaciones frente a presupuesto y frente al año anterior.
FUENTES: Usa /[archivo de ventas.xlsx] y el correo /[asunto del correo con el presupuesto].
FORMATO: 5 viñetas máximo con las conclusiones, después una tabla por canal (Distribución, Tiendas, eCommerce) con Real, Presupuesto, % desviación y Año anterior. Cierra con 2 riesgos y 2 oportunidades.`),
      ['h', 'Trucos que marcan la diferencia'],
      ['list', [
        '<b>Itera</b>: no busques el prompt perfecto. Pide "más corto", "en tono más formal", "añade una columna con el responsable".',
        '<b>Pídele que te pregunte</b>: "Antes de empezar, hazme las preguntas que necesites para hacerlo bien".',
        '<b>Dale un ejemplo</b>: "Usa el mismo formato que /[informe del mes pasado]".',
        '<b>Pide que verifique</b>: "Señala qué datos no has podido confirmar en las fuentes".'
      ]],
      P('Prompt comodín: que Copilot te entreviste', 'Copilot Chat', 'Mejor resultado a la primera', `
Quiero preparar [entregable: informe, presentación, correo, procedimiento...] sobre [tema] para [destinatario].
Antes de redactar nada, hazme entre 3 y 6 preguntas para entender el objetivo, el contexto y el formato que necesito.
Cuando te responda, prepara un primer borrador y dime qué partes debería revisar yo.`)
    ]
  },
  {
    id: 'seguridad-confidencialidad',
    dept: 'config', level: 'Básico', minutes: 5, date: '2026-12-22',
    apps: ['Todas'],
    title: 'Seguridad y confidencialidad: qué puedes (y qué no) pedirle a Copilot',
    summary: 'Copilot respeta los permisos de tu cuenta, pero tú sigues siendo responsable del resultado. Reglas claras para directores.',
    body: [
      ['h', 'Lo que tienes que saber'],
      ['list', [
        'Con la cuenta corporativa, tus prompts y respuestas <b>no se usan para entrenar</b> los modelos y quedan dentro del entorno de Microsoft 365 de la empresa.',
        'Copilot <b>solo ve lo que tú ya puedes ver</b>. Si un documento está compartido con "toda la organización" por error, Copilot también lo podrá encontrar para cualquiera: revisa los permisos de las carpetas sensibles.',
        'Las <b>etiquetas de confidencialidad</b> (Confidencial, Restringido…) se heredan: si Copilot crea un documento a partir de uno confidencial, el nuevo también lo será.',
        'En modo <b>Web</b>, Copilot busca en Internet: no pegues ahí información confidencial.'
      ]],
      ['h', 'Reglas de oro'],
      ['steps', [
        '<b>Revisa siempre</b> antes de enviar: cifras, nombres, fechas y citas legales. Copilot puede equivocarse con seguridad aparente.',
        'Pide las <b>fuentes</b> y ábrelas en los datos críticos.',
        'Las decisiones sobre <b>personas</b> (selección, evaluación, despidos) las toma siempre una persona. La IA ayuda a preparar, no a decidir.',
        'Datos personales sensibles (salud, nóminas individuales, expedientes disciplinarios): trabaja solo en documentos con la etiqueta adecuada y nunca en modo Web.',
        'Si encuentras un documento que no deberías ver, avisa a IT.'
      ]],
      P('Revisión de permisos de una carpeta', 'Copilot Chat', 'Prevención', `
Enumera los documentos de mi OneDrive y de los sitios de SharePoint a los que tengo acceso que contienen las palabras [nómina / salario / contrato / confidencial] y que están compartidos con muchas personas o con toda la organización.
Preséntalos en una tabla con: nombre, ubicación, última modificación y con quién parece estar compartido, para que pueda revisar los permisos.`),
      ['warn', 'El Reglamento Europeo de IA considera de <b>alto riesgo</b> los sistemas que deciden sobre contratación o evaluación de trabajadores. Usa Copilot para redactar, resumir y organizar, nunca para puntuar o descartar candidatos de forma automática.']
    ]
  },
  {
    id: 'agentes-automatizacion',
    dept: 'config', level: 'Avanzado', minutes: 8, date: '2026-12-29',
    apps: ['Microsoft 365 Copilot', 'Copilot Studio'],
    title: 'Agentes, Workspaces y prompts programados: automatiza lo recurrente',
    summary: 'Deja de repetir tareas cada lunes: programa prompts, crea un cuaderno por proyecto y monta tu propio agente sin programar.',
    body: [
      ['h', 'Prompts programados'],
      ['p', 'Un prompt programado se ejecuta solo, con la frecuencia que elijas, y te deja el resultado en Copilot (y opcionalmente te avisa por correo). Ideal para resúmenes semanales.'],
      ['steps', [
        'Escribe el prompt en Copilot Chat y ejecútalo una vez para validar el resultado.',
        'Pasa el ratón sobre tu prompt y elige <b>Programar este prompt</b>.',
        'Elige frecuencia (diaria, semanal) y hora. Por ejemplo: lunes a las 8:00.'
      ]],
      P('Prompt programado: briefing del lunes', 'Copilot Chat (programado)', '30 min/semana', `
Cada lunes a las 8:00 prepárame un briefing con:
1) Reuniones de esta semana con clientes, proveedores o el comité, y qué documentación debo revisar para cada una.
2) Correos de la semana pasada de [personas clave o dominios] que siguen sin respuesta.
3) Tareas que me asignaron en reuniones de la semana pasada.
Máximo una página, en viñetas, con enlaces a las fuentes.`),
      ['h', 'Workspaces (antes Notebooks): un espacio por proyecto'],
      ['p', 'En la app de Copilot, <b>Workspaces</b> (los antiguos Notebooks, renombrados en noviembre de 2026) reúne documentos, correos, notas y conversaciones de un mismo tema, y se puede compartir con el equipo. Todas las preguntas que hagas dentro del workspace usan solo esas fuentes. Útil para un expediente legal, el cierre anual, el lanzamiento de una colección o un proyecto digital.'],
      ['h', 'Agentes listos para usar'],
      ['list', [
        '<b>Researcher</b>: investigaciones profundas combinando tus documentos y la web (informes de mercado, normativa, competencia).',
        '<b>Analyst</b>: análisis de datos avanzado sobre Excel/CSV; razona paso a paso y puede generar gráficos.',
        'Los encontrarás en el apartado <b>Agentes</b> de la app Microsoft 365 Copilot (según lo que IT haya habilitado).'
      ]],
      ['h', 'Crea tu propio agente (sin código)'],
      ['steps', [
        'En la app Microsoft 365 Copilot ve a <b>Agentes › Crear agente</b>.',
        'Descríbelo en lenguaje natural: "Un asistente que responde dudas de la plantilla sobre vacaciones, permisos y teletrabajo usando nuestras políticas".',
        'En <b>Conocimiento</b>, añade la carpeta de SharePoint con los documentos oficiales.',
        'Escribe instrucciones claras (tono, qué no debe responder, a quién derivar).',
        'Pruébalo en el panel de la derecha y compártelo con quien lo necesite.'
      ]],
      P('Instrucciones tipo para un agente departamental', 'Agente', 'Reutilizable', `
Eres el asistente de [departamento]. Respondes a dudas de [destinatarios] usando EXCLUSIVAMENTE los documentos de la carpeta de conocimiento.
- Responde en español, en menos de 150 palabras, y cita el documento y el apartado.
- Si la respuesta no está en los documentos, di "No lo encuentro en la documentación oficial" y recomienda escribir a [buzón del departamento].
- No des opiniones ni interpretes casos individuales; para eso deriva al equipo.
- Termina siempre preguntando si necesita algo más.`),
      ['tip', 'Para automatizaciones con varios pasos (por ejemplo: llega un correo con una factura → se guarda en SharePoint → se avisa en Teams) habla con el equipo Digital/IT: se construyen con Copilot Studio y Power Automate.']
    ]
  },

  /* ===================================================================
     PRODUCTIVIDAD TRANSVERSAL
     =================================================================== */
  {
    id: 'outlook-bandeja',
    dept: 'general', level: 'Básico', minutes: 6, date: '2026-12-29',
    apps: ['Outlook'],
    title: 'Outlook: controla la bandeja de entrada con Copilot',
    summary: 'Resúmenes de hilos, borradores con tu tono y priorización de correos. Los seis prompts que más tiempo ahorran a un director.',
    body: [
      ['p', 'Un director dedica de media más de dos horas al día al correo. Estos prompts atacan las tareas más repetitivas.'],
      P('Resumir un hilo largo', 'Outlook', '10 min/hilo', `
Resume este hilo en 5 viñetas: qué se pide, quién lo pide, qué se ha decidido, qué queda pendiente y qué se espera de mí, con fecha si la hay.`),
      P('Responder con mi criterio', 'Outlook', '5 min/correo', `
Redacta una respuesta a este correo. Mi posición es: [acepto / no acepto / necesito más información sobre X].
Tono cordial pero firme, máximo 120 palabras, propón un siguiente paso concreto con fecha.`),
      P('Priorizar lo que tengo pendiente', 'Copilot Chat', '20 min/día', `
Revisa mis correos de los últimos 3 días y dime cuáles requieren una acción mía.
Clasifícalos en: Urgente hoy, Esta semana, Delegable (indica a quién de mi equipo) y Solo lectura.
Para cada uno: remitente, asunto, acción concreta.`),
      P('Preparar una reunión a partir del correo', 'Copilot Chat', '15 min/reunión', `
Tengo una reunión con [persona/empresa] el [fecha]. Busca todos los correos, chats y documentos relacionados de los últimos [3] meses y prepárame un briefing: antecedentes, temas abiertos, compromisos que adquirimos y 3 preguntas que debería plantear.`),
      P('Correo difícil sin tensión', 'Outlook', '15 min', `
Necesito comunicar a [destinatario] que [mensaje difícil: retraso, negativa, cambio de condiciones].
Redacta el correo reconociendo su punto de vista, explicando el motivo en 2 frases y proponiendo una alternativa. Evita sonar defensivo. Dame dos versiones: una más formal y una más cercana.`),
      P('Ponerme al día tras vacaciones', 'Copilot Chat', '1-2 h', `
He estado fuera del [fecha] al [fecha]. Resume lo más importante que ha pasado en mis correos, chats de Teams y reuniones a las que estaba invitado: decisiones tomadas, temas que me mencionan directamente y lo que necesita respuesta mía. Ordena por importancia.`),
      ['tip', 'Usa "Coaching de Copilot" antes de enviar correos delicados: revisa tono, claridad y sentimiento del lector.']
    ]
  },
  {
    id: 'teams-reuniones',
    dept: 'general', level: 'Básico', minutes: 6, date: '2027-01-05',
    apps: ['Teams'],
    title: 'Teams: reuniones que se resumen solas',
    summary: 'Cómo preparar la reunión para que Copilot capture decisiones, tareas y responsables, y qué preguntarle durante y después.',
    body: [
      ['h', 'Antes de la reunión'],
      ['steps', [
        'Al convocar, en <b>Opciones de reunión</b>, activa la <b>grabación y transcripción automáticas</b>, o elige que Copilot esté disponible "durante y después de la reunión".',
        'Pon un orden del día en la convocatoria: Copilot lo usa para estructurar el resumen.',
        'Avisa a los asistentes de que la reunión se transcribe.'
      ]],
      ['h', 'Durante la reunión'],
      P('Me he incorporado tarde', 'Teams (reunión)', '5 min', `
Resume lo que se ha hablado hasta ahora, qué se ha decidido y en qué punto del orden del día estamos.`),
      P('¿Dónde no estamos de acuerdo?', 'Teams (reunión)', 'Mejores decisiones', `
¿En qué temas hay posiciones diferentes entre los participantes? Resume cada postura y los argumentos, sin tomar partido.`),
      ['h', 'Después de la reunión'],
      P('Acta lista para enviar', 'Teams (resumen)', '30 min/reunión', `
Redacta el acta de esta reunión con este formato:
- Asistentes
- Decisiones tomadas (numeradas)
- Tareas: tabla con Tarea, Responsable, Fecha límite
- Temas abiertos para la próxima reunión
Tono neutro, máximo una página.`),
      P('Correo de seguimiento', 'Teams (resumen)', '15 min', `
Prepara un correo de seguimiento para los asistentes con las decisiones y las tareas asignadas a cada persona. Cierra proponiendo fecha para la siguiente reunión.`),
      ['tip', 'En las reuniones recurrentes de comité, pregunta a Copilot: "Compara las tareas de esta reunión con las de la reunión anterior: ¿cuáles siguen abiertas?".']
    ]
  },

  /* ===================================================================
     RRHH
     =================================================================== */
  {
    id: 'rrhh-seleccion-onboarding',
    dept: 'rrhh', level: 'Intermedio', minutes: 8, date: '2027-01-05',
    apps: ['Word', 'Outlook', 'Teams', 'Excel'],
    title: 'RRHH: prompts para selección, onboarding y comunicación interna',
    summary: 'Ofertas de empleo, guiones de entrevista, planes de incorporación 30-60-90 y comunicados a la plantilla en minutos.',
    body: [
      ['p', 'RRHH es uno de los departamentos con más tareas de redacción repetitiva. Estos prompts cubren el ciclo del empleado desde la vacante hasta la incorporación.'],
      ['warn', 'Copilot ayuda a <b>redactar y organizar</b>. No lo uses para puntuar, ordenar o descartar candidatos: la decisión y la valoración siempre son humanas (RGPD y Reglamento Europeo de IA).'],
      P('Oferta de empleo atractiva e inclusiva', 'Word', '45 min/vacante', `
Redacta una oferta de empleo para el puesto de [puesto] en [departamento/ubicación].
Usa como base la descripción del puesto /[documento de descripción de puesto].
Incluye: propósito del puesto, 5 responsabilidades clave, requisitos imprescindibles separados de los deseables, qué ofrecemos y proceso de selección.
Lenguaje inclusivo y neutro en género, tono cercano y profesional, máximo 350 palabras. Dame también una versión corta de 60 palabras para LinkedIn.`),
      P('Guion de entrevista por competencias', 'Word', '30 min/proceso', `
Prepara un guion de entrevista para [puesto] centrado en estas competencias: [p. ej. orientación a cliente, trabajo en equipo, planificación].
Para cada competencia: 2 preguntas conductuales (método STAR), qué indicadores positivos y de alerta escuchar, y una pregunta de profundización.
Añade al final 3 preguntas sobre motivación y encaje con la cultura.`),
      P('Plan de incorporación 30-60-90', 'Word', '1 h/incorporación', `
Crea un plan de onboarding de 90 días para [nombre/puesto] que se incorpora a [equipo] el [fecha].
Estructura: Semana 1 (logística, accesos, presentaciones), Días 1-30, 31-60 y 61-90, con objetivos, actividades, personas de referencia y un hito medible por etapa.
Incluye un checklist para el responsable directo y otro para IT.`),
      P('Comunicado interno a la plantilla', 'Outlook / Word', '30 min', `
Redacta un comunicado interno para toda la plantilla sobre [tema: nuevo horario de verano, cambio de política, nueva incorporación directiva...].
Datos clave: [datos].
Estructura: titular, qué cambia, desde cuándo, a quién afecta, qué tiene que hacer cada persona y dónde consultar dudas.
Tono claro y positivo, máximo 200 palabras. Prepara también una versión para el canal de Teams de la empresa.`),
      P('FAQ a partir de una política', 'Word', '1 h', `
A partir de /[política de vacaciones / teletrabajo / desconexión digital], genera 12 preguntas frecuentes que haría la plantilla con respuestas cortas (máximo 60 palabras), citando el apartado de la política. Marca las preguntas cuya respuesta no esté clara en el documento.`),
      P('Feedback de evaluación bien escrito', 'Word', '20 min/persona', `
Ayúdame a redactar el feedback de evaluación anual de una persona de mi equipo. Mis notas: [notas en bruto sobre logros, áreas de mejora y objetivos].
Redáctalo en tono constructivo, con ejemplos concretos, separando: logros, áreas de desarrollo y 3 objetivos SMART para el próximo año. No inventes datos que no estén en mis notas.`),
      P('Analizar encuesta de clima', 'Excel', '3 h', `
Analiza los resultados de la encuesta de clima en esta tabla.
1) Puntuación media por pregunta y por departamento, destacando los 3 valores más altos y más bajos.
2) Agrupa los comentarios abiertos en temas y cuenta cuántas veces aparece cada uno.
3) Propón 5 acciones de mejora priorizadas.
Los resultados son anónimos: no intentes identificar a personas.`)
    ]
  },
  {
    id: 'rrhh-automatizar',
    dept: 'rrhh', level: 'Avanzado', minutes: 6, date: '2027-01-12',
    apps: ['Copilot Chat', 'Agentes', 'Excel'],
    title: 'RRHH: un agente de políticas internas y el informe mensual en automático',
    summary: 'Libera al equipo de responder siempre las mismas dudas y deja que Copilot prepare el borrador del cuadro de mando de personas.',
    body: [
      ['h', 'Agente "Pregunta a RRHH"'],
      ['p', 'Si tu equipo responde cada semana las mismas preguntas (días de vacaciones, permisos retribuidos, calendario laboral, teletrabajo), crea un agente con las políticas oficiales como conocimiento. Sigue los pasos de <a href="#/post/agentes-automatizacion">Agentes y automatización</a>.'],
      P('Instrucciones del agente "Pregunta a RRHH"', 'Agente', '5-10 h/mes', `
Eres "Pregunta a RRHH", el asistente de Recursos Humanos. Responde dudas de la plantilla sobre vacaciones, permisos, calendario laboral, teletrabajo, formación y beneficios, usando únicamente los documentos de conocimiento (convenio, políticas internas y calendario).
- Cita siempre el documento y el artículo.
- Nunca respondas sobre casos individuales, salarios, sanciones o datos personales: deriva a [buzón RRHH].
- Si el convenio y una política interna dicen cosas diferentes, indícalo y recomienda consultar a RRHH.
- Tono amable y cercano, en español, respuestas de menos de 120 palabras.`),
      ['h', 'Cuadro de mando de personas'],
      P('Análisis de absentismo y rotación', 'Excel / Analyst', '2 h/mes', `
Con los datos de esta tabla (altas, bajas, ausencias por mes y centro):
1) Calcula la tasa de absentismo y de rotación por centro y mes.
2) Compara con el mismo mes del año anterior y señala variaciones de más de 2 puntos.
3) Crea un gráfico de evolución de los últimos 12 meses.
4) Redacta 4 conclusiones para el comité de dirección.`),
      P('Prompt programado: lunes de RRHH', 'Copilot Chat (programado)', '30 min/semana', `
Cada lunes a las 8:30, resume: incorporaciones y salidas previstas para esta semana según mis correos y calendario; procesos de selección con entrevistas programadas; correos de responsables de equipo pendientes de respuesta sobre temas de personas; y vencimientos de contratos o periodos de prueba mencionados en mis correos en los próximos 30 días.`),
      P('Plan anual de formación', 'Excel / Word', '4 h', `
A partir de las necesidades de formación recogidas en /[archivo de detección de necesidades], propón un plan anual de formación: tabla con acción formativa, colectivo, nº de personas, modalidad, trimestre, horas y coste estimado. Prioriza por impacto en el negocio y agrupa acciones similares para optimizar costes.`)
    ]
  },

  /* ===================================================================
     LEGAL
     =================================================================== */
  {
    id: 'legal-contratos',
    dept: 'legal', level: 'Intermedio', minutes: 8, date: '2027-01-12',
    apps: ['Word', 'Copilot Chat'],
    title: 'Legal: revisión de contratos y cláusulas con Copilot en Word',
    summary: 'Resúmenes ejecutivos, cuadro de obligaciones y plazos, cláusulas de riesgo y comparación con la plantilla estándar.',
    body: [
      ['p', 'Copilot en Word lee el contrato completo que tienes abierto (o el que cites con /) y es muy bueno extrayendo estructura. Úsalo para la primera lectura y para el trabajo mecánico; el criterio jurídico sigue siendo tuyo.'],
      ['warn', 'Copilot no sustituye la revisión jurídica. Verifica cada cita y artículo, y trabaja con contratos etiquetados como <b>Confidencial</b>. No uses el modo Web con documentos de clientes o proveedores.'],
      P('Resumen ejecutivo para dirección', 'Word', '30 min/contrato', `
Resume este contrato para un director no jurista en máximo una página: partes, objeto, duración y renovación, precio y condiciones de pago, exclusividades, principales obligaciones de cada parte, penalizaciones, causas de resolución, ley aplicable y jurisdicción. Termina con los 3 puntos que más nos deberían preocupar.`),
      P('Cuadro de obligaciones y plazos', 'Word', '45 min/contrato', `
Extrae en una tabla todas las obligaciones, plazos y fechas del contrato: Cláusula, Obligación, Parte obligada, Plazo o fecha, Consecuencia del incumplimiento. Incluye preavisos de renovación o resolución. Ordénalo por fecha.`),
      P('Detección de cláusulas de riesgo', 'Word', '1 h/contrato', `
Revisa el contrato desde la posición de [nuestra empresa como proveedor/distribuidor/licenciante/cliente] y señala cláusulas potencialmente desfavorables o inusuales, en especial: limitación de responsabilidad, indemnidades, renovación automática, exclusividad territorial, cambios de precio unilaterales, propiedad intelectual y marcas, confidencialidad, protección de datos, ley y jurisdicción.
Para cada una: cita literal, por qué es un riesgo (alto/medio/bajo) y una redacción alternativa propuesta.`),
      P('Comparar con nuestra plantilla estándar', 'Word', '1 h', `
Compara este contrato con nuestra plantilla /[plantilla estándar de distribución]. Indica en una tabla las cláusulas que faltan, las que se han añadido y las que difieren sustancialmente, con el impacto de cada diferencia y una recomendación (aceptar / negociar / rechazar).`),
      P('Primer borrador desde plantilla', 'Word', '1-2 h', `
Redacta un borrador de [acuerdo de confidencialidad / contrato de distribución / contrato de agencia] basado en /[plantilla], con estos datos: partes [ ], territorio [ ], duración [ ], condiciones económicas [ ], particularidades [ ].
Mantén la estructura y las cláusulas estándar de la plantilla y marca en amarillo (o entre corchetes) todo lo que hayas añadido o adaptado.`),
      P('Explicar el contrato en lenguaje llano', 'Word', '20 min', `
Explica en lenguaje sencillo, para el equipo comercial, qué pueden y qué no pueden hacer según este contrato: 8 puntos en formato "Sí puedes / No puedes / Antes de hacerlo consulta a Legal".`),
      P('Traducción con glosario', 'Word', '2 h', `
Traduce este contrato al [inglés/francés/italiano] manteniendo el registro jurídico. Usa este glosario de forma consistente: [término ES = término EN; ...]. Al final, lista los términos cuya traducción tenga matices legales relevantes en la otra jurisdicción.`)
    ]
  },
  {
    id: 'legal-normativa-expedientes',
    dept: 'legal', level: 'Avanzado', minutes: 6, date: '2027-01-19',
    apps: ['Researcher', 'Workspaces', 'Excel', 'Outlook'],
    title: 'Legal: vigilancia normativa, vencimientos y expedientes',
    summary: 'Researcher para novedades legislativas, un cuaderno por expediente y un cuadro de vencimientos contractuales siempre al día.',
    body: [
      ['h', 'Vigilancia normativa con Researcher'],
      P('Novedades normativas del mes', 'Researcher', '3 h/mes', `
Investiga las novedades normativas de los últimos 30 días en España y la UE que afecten a una empresa de calzado y moda con venta a distribuidores, tiendas propias y eCommerce en [países]. Áreas: consumo y comercio electrónico, protección de datos, laboral, medio ambiente y sostenibilidad (etiquetado, responsabilidad ampliada del productor, diligencia debida), propiedad industrial y fiscal.
Para cada novedad: norma, fecha de entrada en vigor, a quién afecta, qué debemos hacer y fuente oficial (BOE, DOUE). Señala lo que es urgente.`),
      ['tip', 'Comprueba siempre la norma en la fuente oficial. Researcher te ahorra la búsqueda, no la verificación.'],
      ['h', 'Un Workspace por expediente'],
      ['p', 'Crea un <b>Workspace</b> (antes Notebook) por litigio, negociación o due diligence y añade contratos, correos y notas. Compártelo solo con quien lleve el asunto. Después pregunta dentro del workspace:'],
      P('Cronología de un expediente', 'Workspace', '2 h/expediente', `
Con las fuentes de este workspace, construye una cronología del asunto: fecha, hecho, documento o correo que lo acredita y relevancia. Señala contradicciones entre documentos y huecos de información.`),
      ['h', 'Cuadro de vencimientos'],
      P('Inventario de vencimientos contractuales', 'Copilot Chat / Excel', '4 h', `
Revisa los contratos de la carpeta /[carpeta de contratos vigentes] y crea una tabla con: contraparte, tipo de contrato, fecha de firma, fecha de vencimiento, renovación automática (sí/no), plazo de preaviso, fecha límite para denunciar y responsable interno. Ordena por fecha límite y marca los que vencen en los próximos 90 días.`),
      P('Respuesta tipo a requerimientos', 'Outlook', '30 min', `
Redacta una respuesta a este requerimiento de [cliente / consumidor / administración] sobre [tema]. Nuestra posición: [posición]. Acusa recibo, resume el requerimiento, expón nuestra posición con base en [contrato/norma], y propón siguiente paso. Tono formal, sin reconocer responsabilidad.`),
      P('Check de protección de datos de un nuevo proceso', 'Copilot Chat', '1 h', `
Vamos a poner en marcha [nuevo proceso: programa de fidelización, cámaras en tienda, nueva herramienta de selección...]. Elabora un checklist RGPD: base legitimadora, información a interesados, minimización, plazos de conservación, encargados del tratamiento, transferencias internacionales, necesidad de evaluación de impacto y actualización del registro de actividades. Indica qué preguntas debo hacer al área de negocio.`)
    ]
  },

  /* ===================================================================
     FINANZAS
     =================================================================== */
  {
    id: 'finanzas-excel',
    dept: 'finanzas', level: 'Intermedio', minutes: 8, date: '2027-01-19',
    apps: ['Excel', 'Analyst'],
    title: 'Finanzas: Excel con Copilot para cierres y análisis',
    summary: 'Desviaciones real vs. presupuesto, fórmulas complejas, tablas dinámicas, anomalías y comentarios de gestión.',
    body: [
      ['h', 'Prepara el archivo'],
      ['list', [
        'Guárdalo en OneDrive o SharePoint con Autoguardado.',
        'Datos en formato <b>tabla</b> (Ctrl + T), una fila de encabezados, sin celdas combinadas ni filas de totales en medio.',
        'Para análisis grandes o con varias hojas, usa el agente <b>Analyst</b>: razona paso a paso y te enseña los cálculos.'
      ]],
      P('Desviaciones real vs. presupuesto', 'Excel', '1 h/mes', `
Añade columnas con la desviación absoluta y en % entre Real y Presupuesto para cada partida y mes. Resalta en rojo las desviaciones desfavorables superiores al [5]% y en verde las favorables. Después, lista las 5 partidas con mayor impacto y una posible explicación basada en los datos.`),
      P('Fórmula que no sé escribir', 'Excel', '15 min/fórmula', `
Crea una columna que calcule [p. ej. los días de cobro de cada factura desde la fecha de emisión hasta la de cobro, y si no está cobrada, hasta hoy]. Explícame la fórmula paso a paso.`),
      P('Tabla dinámica y gráfico', 'Excel', '30 min', `
Crea una tabla dinámica con las ventas netas por canal y mes, con el margen bruto en %, y un gráfico de columnas que compare este año con el anterior. Ponlo en una hoja nueva llamada "Resumen".`),
      P('Detectar anomalías antes del cierre', 'Excel / Analyst', '2 h/cierre', `
Revisa los asientos de esta tabla y detecta posibles anomalías: importes duplicados, asientos en fin de semana, importes redondos atípicos, cuentas con variaciones de más del [20]% frente a la media de los últimos 6 meses y proveedores nuevos con importes altos. Lista cada caso con el motivo.`),
      P('Comentario de gestión mensual', 'Excel / Word', '1 h/mes', `
Con los datos de la cuenta de resultados de [mes], redacta el comentario de gestión para el consejo: evolución de ventas por canal, margen bruto, gastos de estructura, EBITDA y tesorería, comparado con presupuesto y año anterior. Máximo 300 palabras, cifras en miles de euros, tono objetivo.`),
      P('Escenarios de tesorería', 'Excel / Analyst', '3 h', `
A partir de la previsión de cobros y pagos de las próximas 13 semanas, crea tres escenarios: base, pesimista (cobros con [15] días de retraso y ventas -[10]%) y optimista. Muestra el saldo semanal mínimo de cada escenario, la semana de mayor tensión y las palancas para cubrirla.`),
      ['tip', '<b>Novedad (diciembre 2026):</b> escribe <b>@clean-data</b> en el panel de Copilot para detectar duplicados, espacios sobrantes, formatos incoherentes y números guardados como texto. Revisa cada corrección antes de aplicarla. Perfecto para exportaciones del ERP.'],
      ['tip', 'Con la función <b>=COPILOT()</b> puedes aplicar IA fila a fila dentro de una celda, por ejemplo para clasificar conceptos de gasto: <code>=COPILOT("Clasifica este concepto en: Logística, Marketing, Personal, Suministros u Otros"; B2)</code>. Revisa siempre el resultado: no uses su salida para cálculos que deban ser exactos.']
    ]
  },
  {
    id: 'finanzas-reporting',
    dept: 'finanzas', level: 'Avanzado', minutes: 6, date: '2027-01-26',
    apps: ['Word', 'PowerPoint', 'Outlook', 'Business Central'],
    title: 'Finanzas: reporting mensual y gestión de cobros en piloto automático',
    summary: 'Del Excel del cierre al informe en Word, la presentación al comité y los correos de reclamación, encadenando prompts.',
    body: [
      ['p', 'Flujo recomendado: exporta los datos del ERP a Excel → análisis con Copilot en Excel → informe en Word citando el Excel → presentación en PowerPoint citando el Word.'],
      P('Informe de cierre en Word', 'Word', '2 h/mes', `
Redacta el informe de cierre de [mes] usando /[archivo de cierre.xlsx]. Estructura: resumen ejecutivo (5 viñetas), cuenta de resultados comparada, análisis por canal, balance y circulante, tesorería y deuda, riesgos y próximos pasos. Incluye las tablas clave. Cifras en miles de euros.`),
      P('Presentación al comité', 'PowerPoint', '2 h/mes', `
Crea una presentación de 8 diapositivas a partir de /[informe de cierre.docx]: portada, resumen ejecutivo, ventas por canal, margen, gastos, tesorería, riesgos y decisiones a tomar. Un mensaje principal por diapositiva como título, poco texto y notas del orador con el detalle.`),
      P('Reclamación de cobros por antigüedad', 'Outlook / Excel', '3 h/mes', `
Con la tabla de antigüedad de saldos, prepara un correo de reclamación para cada cliente con deuda vencida, con tono según los días vencidos: hasta 30 días recordatorio amable, 31-60 días firme, más de 60 días formal con mención a posibles medidas. Incluye nº de factura, importe y fecha de vencimiento. Prepara una tabla con cliente, tramo e importe total para mi revisión.`),
      P('Correo a bancos o auditores', 'Outlook', '30 min', `
Redacta un correo para [banco/auditor] enviando [documentación] y solicitando [renovación de póliza / confirmación de saldos / reunión]. Contexto: [datos clave]. Tono formal, máximo 150 palabras, con listado de documentos adjuntos.`),
      P('Prompt programado: viernes de tesorería', 'Copilot Chat (programado)', '30 min/semana', `
Cada viernes a las 12:00, resume los correos de la semana de bancos, clientes con incidencias de cobro y proveedores reclamando pagos; lista los compromisos de pago o cobro mencionados para la próxima semana con importe y fecha si aparecen.`),
      ['tip', 'Si usáis Business Central, revisa con IT las funciones de Copilot integradas en el ERP (por ejemplo, ayuda en la conciliación bancaria o análisis de listas). Se activan desde la página de capacidades de Copilot de Business Central.']
    ]
  },

  /* ===================================================================
     COMERCIAL
     =================================================================== */
  {
    id: 'comercial-visitas-ofertas',
    dept: 'comercial', level: 'Básico', minutes: 7, date: '2027-01-26',
    apps: ['Copilot Chat', 'Word', 'PowerPoint', 'Outlook'],
    title: 'Comercial: prepara visitas, ofertas y seguimientos en minutos',
    summary: 'Briefing del cliente antes de la visita, propuesta comercial, correo de seguimiento y respuestas a objeciones.',
    body: [
      P('Briefing de cliente antes de la visita', 'Copilot Chat', '30 min/visita', `
Mañana visito a [cliente/distribuidor]. Busca en mis correos, reuniones, chats y documentos de los últimos 6 meses y prepárame un briefing: situación de la relación, pedidos y volumen mencionados, incidencias abiertas, compromisos pendientes por nuestra parte, personas de contacto y 3 objetivos que debería plantear en la reunión.`),
      P('Propuesta comercial desde plantilla', 'Word', '1-2 h/propuesta', `
Redacta una propuesta comercial para [cliente] usando /[plantilla de propuesta] y /[catálogo o tarifa]. Necesidad del cliente: [necesidad]. Incluye: resumen de la propuesta, productos/colección recomendados, condiciones comerciales [ ], plazos de entrega, servicios de apoyo (material PLV, formación, marketing) y próximos pasos. Tono profesional, orientado a beneficios.`),
      P('Seguimiento tras la reunión', 'Outlook / Teams', '15 min/reunión', `
A partir de la reunión con [cliente] (/[reunión]), redacta un correo de seguimiento: agradecimiento, resumen de lo acordado, documentación que nos comprometemos a enviar, fechas y siguiente paso. Máximo 150 palabras.`),
      P('Preparar respuestas a objeciones', 'Copilot Chat', '1 h', `
Soy [cargo] y vendo [producto/colección] a [tipo de cliente: tiendas multimarca, grandes almacenes, distribuidores internacionales]. Lista las 8 objeciones más probables (precio, mínimos de pedido, plazos, rotación, competencia...) y para cada una una respuesta breve con argumento y pregunta de vuelta.`),
      P('Análisis de ventas por cliente y zona', 'Excel', '2 h', `
Analiza esta tabla de ventas: ranking de los 20 primeros clientes, variación frente al año anterior, clientes que han caído más de un [20]%, clientes nuevos y concentración (qué % de la venta suponen los 10 primeros). Resume por zona/agente y dame 5 conclusiones accionables.`),
      P('Presentación de colección para distribuidores', 'PowerPoint', '3 h', `
Crea una presentación de la colección [temporada] para distribuidores usando /[documento de colección o fichas de producto]: concepto de la colección, líneas y modelos clave, argumentario por línea, precios recomendados y márgenes, apoyo de marketing y calendario de entregas. Estilo visual limpio, 10-12 diapositivas.`)
    ]
  },
  {
    id: 'comercial-pipeline-ferias',
    dept: 'comercial', level: 'Intermedio', minutes: 6, date: '2027-02-02',
    apps: ['Copilot Chat', 'Excel', 'Agentes'],
    title: 'Comercial: seguimiento semanal, forecast y ferias',
    summary: 'Briefing automático cada lunes, informe semanal de ventas, preparación de ferias y un agente-argumentario para todo el equipo.',
    body: [
      P('Prompt programado: lunes comercial', 'Copilot Chat (programado)', '45 min/semana', `
Cada lunes a las 8:00: lista los correos de clientes y agentes de la semana pasada que siguen sin respuesta, las visitas y reuniones comerciales de esta semana con lo que debo preparar, y los pedidos, reclamaciones o incidencias mencionados en mis correos que requieren seguimiento.`),
      P('Informe semanal de ventas para dirección', 'Excel / Word', '1 h/semana', `
Con /[ventas semanales.xlsx], redacta el informe semanal de ventas: venta de la semana y acumulada vs. presupuesto y año anterior por canal y mercado, top 5 modelos, pedidos relevantes, riesgos (clientes con caída, roturas de stock que afectan a venta) y acciones de la semana. Máximo una página.`),
      P('Plan de feria', 'Word / Excel', '4 h/feria', `
Vamos a la feria [nombre, ciudad, fechas]. Prepara: objetivos medibles, lista de clientes y prospectos a citar (a partir de mis correos con [mercado]), plantilla de agenda de citas, checklist logístico (stand, muestrario, catálogos, tarifas) y plan de seguimiento de leads a 7 y 30 días.`),
      P('Seguimiento de leads de feria', 'Outlook / Excel', '3 h/feria', `
Con la tabla de contactos de la feria (nombre, empresa, país, interés, notas), redacta un correo de seguimiento personalizado para cada contacto en su idioma, mencionando lo que hablamos según las notas y proponiendo un siguiente paso. Prepara una columna con la prioridad (A/B/C) según el potencial indicado.`),
      ['h', 'Agente "Argumentario de producto"'],
      P('Instrucciones del agente argumentario', 'Agente', '2-3 h/semana del equipo', `
Eres el asistente comercial de producto. Con el catálogo, las fichas técnicas y las tarifas de la carpeta de conocimiento, ayudas al equipo comercial a: encontrar el modelo adecuado para cada cliente, explicar materiales y construcción, comparar modelos, y preparar argumentos de venta.
- Cita la ficha de producto de la que sacas la información.
- Si un dato (precio, stock, plazo) no está en los documentos, dilo y deriva a [responsable].
- Responde en el idioma en que te pregunten.`)
    ]
  },

  /* ===================================================================
     OPERACIONES
     =================================================================== */
  {
    id: 'operaciones-procesos-proveedores',
    dept: 'operaciones', level: 'Intermedio', minutes: 7, date: '2027-02-02',
    apps: ['Word', 'Excel', 'Outlook', 'Teams'],
    title: 'Operaciones: procedimientos, incidencias y proveedores',
    summary: 'Convierte notas o una reunión en un procedimiento, analiza incidencias con Pareto y gestiona proveedores con correos y comparativas.',
    body: [
      P('Procedimiento a partir de notas o una reunión', 'Word / Teams', '2-3 h/procedimiento', `
A partir de /[transcripción de reunión o notas], redacta un procedimiento operativo estándar (SOP) para [proceso: recepción de mercancía, control de calidad, preparación de pedidos eCommerce...]. Estructura: objetivo, alcance, responsables, materiales, pasos numerados, puntos de control de calidad, qué hacer si algo falla y registros. Lenguaje sencillo para personal de almacén/producción.`),
      P('Análisis de incidencias (Pareto)', 'Excel', '2 h/mes', `
Analiza la tabla de incidencias del mes: agrúpalas por tipo, proveedor y línea; haz un análisis de Pareto (qué 20% de causas genera el 80% de incidencias) con gráfico; compara con el mes anterior y propón 3 acciones correctivas priorizadas.`),
      P('Correo a proveedor por retraso o calidad', 'Outlook', '20 min', `
Redacta un correo a [proveedor] sobre [retraso del pedido nº X / defecto de calidad en lote Y]. Impacto para nosotros: [impacto]. Solicita: causa, plan de acción con fechas y compensación según [condiciones]. Tono firme y profesional, máximo 180 palabras. Versión en [inglés/portugués/italiano] si procede.`),
      P('Comparativa de ofertas de proveedores', 'Excel / Word', '2 h', `
Compara las ofertas /[oferta A], /[oferta B] y /[oferta C] para [material/servicio]: precio unitario, mínimos, plazo de entrega, condiciones de pago, calidad/certificaciones, sostenibilidad y riesgos. Presenta una tabla de puntuación ponderada (precio 40%, plazo 25%, calidad 25%, sostenibilidad 10%) y una recomendación razonada.`),
      P('Checklist de control de calidad', 'Word', '1 h', `
Crea un checklist de inspección de calidad para [producto: alpargata, zapato, bolso...] en recepción: aspectos visuales, medidas y tallaje, materiales, costuras y pegado, etiquetado y embalaje. Para cada punto: criterio de aceptación, defecto menor/mayor/crítico y tamaño de muestra sugerido.`),
      P('KPI de servicio (OTIF)', 'Excel', '1 h/mes', `
Con la tabla de pedidos (fecha pedido, fecha comprometida, fecha de entrega, unidades pedidas y servidas), calcula el % de pedidos entregados a tiempo y completos (OTIF) por cliente, canal y mes. Señala los clientes con OTIF inferior al [90]% y las causas más frecuentes de incumplimiento.`)
    ]
  },
  {
    id: 'operaciones-planificacion',
    dept: 'operaciones', level: 'Avanzado', minutes: 6, date: '2027-02-09',
    apps: ['Excel', 'Analyst', 'Teams', 'Copilot Chat'],
    title: 'Operaciones: planificación de temporada y control semanal',
    summary: 'Previsión de demanda con estacionalidad, informe semanal de stock y roturas, y reuniones de producción que acaban en tareas.',
    body: [
      P('Previsión de demanda con estacionalidad', 'Analyst', '4 h/temporada', `
Con el histórico de ventas por referencia y semana de los últimos 3 años en /[ventas históricas.xlsx], estima la demanda de la próxima temporada por familia de producto teniendo en cuenta la estacionalidad. Muestra el método que usas, un gráfico de histórico vs. previsión, y señala las familias con mayor incertidumbre.`),
      P('Informe semanal de stock y roturas', 'Excel', '1 h/semana', `
Con la tabla de stock por referencia y almacén y las ventas de las últimas 4 semanas, calcula la cobertura en semanas, lista las referencias con riesgo de rotura (cobertura menor a [3] semanas) y las de sobrestock (más de [20] semanas). Propón transferencias entre almacenes o tiendas y referencias a reponer.`),
      P('Reunión de producción → tareas', 'Teams', '30 min/reunión', `
De esta reunión de producción, extrae todas las tareas en una tabla: tarea, responsable, fecha límite, dependencia y prioridad. Señala los riesgos de plazo mencionados. Formatea la tabla para copiarla a Planner.`),
      P('Plan de contingencia', 'Word', '3 h', `
Elabora un plan de contingencia para [riesgo: retraso de un proveedor clave de yute/suela, caída del sistema de almacén, huelga de transporte en temporada alta]. Incluye: señales de alerta, impacto estimado, acciones inmediatas (primeras 48 h), alternativas, responsables y comunicación a clientes.`),
      P('Prompt programado: control de proveedores', 'Copilot Chat (programado)', '30 min/semana', `
Cada lunes a las 8:00, revisa mis correos de la semana pasada con proveedores y transportistas y lista: confirmaciones de fecha de entrega, retrasos comunicados, incidencias de calidad y preguntas pendientes de respuesta. Tabla con proveedor, tema, fecha y acción.`)
    ]
  },

  /* ===================================================================
     MARKETING
     =================================================================== */
  {
    id: 'marketing-contenido',
    dept: 'marketing', level: 'Intermedio', minutes: 7, date: '2027-02-09',
    apps: ['Word', 'Copilot Chat', 'Designer', 'Excel'],
    title: 'Marketing: contenido de campaña coherente con la marca',
    summary: 'Briefs creativos, copies multicanal, adaptación a mercados, calendario editorial e imágenes de inspiración.',
    body: [
      ['tip', 'Empieza creando un <b>Workspace "Marca"</b> (antes Notebook) con la guía de estilo, el tono de voz, campañas anteriores y fichas de colección. Haz todas las peticiones de contenido dentro del workspace para mantener la coherencia.'],
      P('Brief creativo de campaña', 'Word', '2 h/campaña', `
Redacta un brief creativo para la campaña [nombre/temporada] usando /[guía de marca] y /[documento de colección]. Incluye: contexto y objetivo, público objetivo, insight, mensaje principal, tono, mandatorios (logo, claims, legales), canales y piezas, KPI, presupuesto [ ] y calendario. Máximo 2 páginas.`),
      P('Copies multicanal para un lanzamiento', 'Copilot Chat', '2 h/lanzamiento', `
Crea los textos para el lanzamiento de [producto/colección] siguiendo nuestro tono de /[guía de marca]:
- 3 opciones de post para Instagram (máx. 150 caracteres + hashtags)
- asunto y preheader para la newsletter (3 opciones)
- texto de la newsletter (120 palabras)
- banner web: titular (6 palabras) y subtítulo
- copy para anuncio de Meta (texto principal, titular, descripción)`),
      P('Adaptar a otros mercados', 'Copilot Chat', '1 h/mercado', `
Adapta (no traduzcas literalmente) estos textos de campaña al [inglés de EE. UU. / francés / italiano / alemán] para el mercado de [país]. Mantén el tono de marca, ajusta referencias culturales y expresiones, y señala cualquier claim que pueda tener implicaciones legales o culturales en ese mercado.`),
      P('Calendario editorial trimestral', 'Excel', '3 h/trimestre', `
Crea un calendario editorial para [trimestre] en una tabla: fecha, canal, formato, tema, objetivo, producto destacado y responsable. Ten en cuenta: lanzamiento de [colección], fechas clave del sector (rebajas, Black Friday, Día de la Madre/Padre, verano), y una frecuencia de [3] publicaciones por semana en Instagram y [1] newsletter semanal.`),
      P('Descripciones de producto SEO', 'Word / Excel', '10 min/producto', `
Escribe la descripción de producto para [modelo] a partir de su ficha técnica /[ficha]: titular, párrafo emocional (40 palabras), características en viñetas (materiales, suela, altura, hecho en...), guía de tallas y cuidados. Incluye de forma natural las palabras clave [palabras clave]. Meta title (60 caracteres) y meta description (155 caracteres).`),
      P('Imágenes de inspiración para moodboard', 'Copilot / Designer', '1 h', `
Crea una imagen de inspiración para un moodboard de campaña: [escena: alpargatas de yute sobre arena mediterránea al atardecer, luz cálida, estilo editorial minimalista], paleta de colores [colores], sin texto ni logotipos.`),
      ['warn', 'Las imágenes generadas con IA son para inspiración y bocetos. Para piezas finales de campaña, confirma con Legal el uso y etiquetado de contenido generado por IA.']
    ]
  },
  {
    id: 'marketing-analisis',
    dept: 'marketing', level: 'Avanzado', minutes: 6, date: '2027-02-16',
    apps: ['Excel', 'Analyst', 'Researcher', 'PowerPoint'],
    title: 'Marketing: análisis de campañas, competencia y voz del cliente',
    summary: 'Del export de la plataforma a las conclusiones, informes mensuales en PowerPoint y estudios de competencia con Researcher.',
    body: [
      P('Análisis de resultados de campaña', 'Excel / Analyst', '2 h/campaña', `
Analiza los resultados de la campaña en esta tabla (impresiones, clics, CTR, conversiones, inversión, ingresos por canal y pieza). Calcula CPC, CPA y ROAS por canal y pieza, identifica las piezas que mejor y peor funcionan y propón cómo redistribuir el presupuesto para la próxima campaña.`),
      P('Informe mensual de marketing', 'PowerPoint', '3 h/mes', `
Crea una presentación de 6 diapositivas con los resultados de marketing de [mes] a partir de /[informe de datos]: resumen ejecutivo, tráfico y conversión web, redes sociales, email marketing, campañas de pago y próximos pasos. Un mensaje clave por diapositiva y un gráfico donde aporte valor.`),
      P('Estudio de competencia', 'Researcher', '1 día', `
Investiga a [3-5 marcas competidoras] en [mercados]: posicionamiento, rango de precios, colecciones recientes, canales de venta, colaboraciones, estrategia en redes sociales y mensajes de sostenibilidad. Presenta una tabla comparativa y 5 oportunidades de diferenciación para nosotros. Cita las fuentes.`),
      P('Voz del cliente: reseñas y comentarios', 'Excel / Copilot Chat', '3 h/mes', `
Analiza estas [reseñas / comentarios de redes / consultas de atención al cliente]: agrupa por temas (talla, comodidad, calidad, entrega, precio, diseño), indica el sentimiento de cada tema, cita 2 comentarios representativos de cada uno y propón acciones para producto, eCommerce y comunicación.`),
      P('Ideas de test A/B', 'Copilot Chat', '1 h', `
Para mejorar [la tasa de apertura de la newsletter / la conversión de la página de producto], propón 6 tests A/B: hipótesis, variante A y B, métrica principal, tamaño de muestra orientativo y duración. Ordénalos por impacto esperado y facilidad.`)
    ]
  },

  /* ===================================================================
     DIGITAL
     =================================================================== */
  {
    id: 'digital-ecommerce',
    dept: 'digital', level: 'Intermedio', minutes: 7, date: '2027-02-16',
    apps: ['Excel', 'Word', 'Copilot Chat'],
    title: 'Digital: fichas de producto en lote, SEO, analítica y requisitos',
    summary: 'Genera contenido de catálogo a escala con =COPILOT(), analiza el embudo de conversión y redacta historias de usuario y especificaciones.',
    body: [
      ['h', 'Contenido de catálogo a escala'],
      ['p', 'Con la función <b>=COPILOT()</b> de Excel puedes generar o revisar textos para cientos de referencias a la vez. Columna A: referencia, B: nombre, C: materiales, D: características.'],
      P('Fórmula para descripciones en lote', 'Excel (=COPILOT)', '5 min/referencia', `
=COPILOT("Escribe una descripción de producto de 50 palabras, tono cálido y mediterráneo, para eCommerce, sin inventar datos que no estén en la información"; B2; C2; D2)`),
      P('Meta titles y descriptions', 'Excel', '3 min/URL', `
Para cada fila de esta tabla (URL, nombre de producto o categoría, palabra clave principal), crea un meta title de máximo 60 caracteres y una meta description de máximo 155 caracteres, con la palabra clave al principio y una llamada a la acción. Añade una columna con el nº de caracteres para validarlo.`),
      ['h', 'Analítica'],
      P('Análisis del embudo de conversión', 'Excel / Analyst', '3 h/mes', `
Con el export de analítica (sesiones, vistas de producto, añadidos al carrito, inicios de checkout y compras por dispositivo, canal y país), calcula la tasa de conversión de cada paso del embudo, identifica dónde se pierde más usuario por dispositivo y canal, compáralo con el mes anterior y propón 5 acciones de mejora priorizadas.`),
      ['h', 'Requisitos y proyectos'],
      P('Historias de usuario desde una reunión', 'Teams / Word', '2 h/proyecto', `
A partir de /[reunión o documento de requisitos], escribe las historias de usuario para [funcionalidad] con el formato "Como [rol], quiero [acción] para [beneficio]", con criterios de aceptación (Dado/Cuando/Entonces), prioridad MoSCoW y dudas abiertas para negocio.`),
      P('Especificación funcional', 'Word', '4 h', `
Redacta una especificación funcional para [integración/funcionalidad: p. ej. sincronización de stock entre ERP y tienda online] con: objetivo, alcance y fuera de alcance, actores, flujo principal y alternativos, reglas de negocio, datos e integraciones, requisitos no funcionales, riesgos y criterios de aceptación.`),
      P('FAQs de atención al cliente', 'Word', '2 h', `
A partir de /[políticas de envío, devoluciones y cambios] y /[consultas frecuentes de atención al cliente], crea una página de FAQ para la web con 15 preguntas agrupadas por tema, respuestas de menos de 60 palabras, en tono cercano. Señala contradicciones entre políticas.`)
    ]
  },
  {
    id: 'digital-gobierno-adopcion',
    dept: 'digital', level: 'Avanzado', minutes: 7, date: '2027-02-23',
    apps: ['Word', 'Excel', 'PowerPoint', 'Copilot Studio'],
    title: 'Digital: gobierno de proyectos y plan de adopción de Copilot',
    summary: 'Status reports, RFPs para proveedores y el plan para que Copilot se use de verdad en toda la empresa.',
    body: [
      P('Status report semanal de proyectos', 'Copilot Chat', '1 h/semana', `
Prepara el status report semanal de [proyecto] a partir de los correos, chats de Teams y reuniones de esta semana con [equipo/proveedor]: estado general (verde/ámbar/rojo) y por qué, avances, próximos hitos, riesgos e incidencias, decisiones necesarias de dirección. Máximo una página.`),
      P('RFP para proveedores tecnológicos', 'Word', '1 día', `
Redacta una solicitud de propuesta (RFP) para [proyecto: nueva plataforma eCommerce, PIM, herramienta de BI...]: contexto de la empresa, objetivos, alcance funcional, requisitos técnicos y de integración (ERP, ...), seguridad y RGPD, criterios de evaluación ponderados, formato de respuesta, calendario y condiciones. Incluye un anexo con la tabla de requisitos para que el proveedor responda (cumple / parcial / no cumple).`),
      P('Matriz de evaluación de propuestas', 'Excel', '3 h', `
Con las propuestas /[proveedor 1], /[proveedor 2] y /[proveedor 3], rellena la matriz de evaluación con los criterios del RFP, puntúa cada proveedor del 1 al 5 justificando cada nota con la página de la propuesta, y calcula la puntuación ponderada. Lista los puntos a aclarar con cada uno.`),
      ['h', 'Plan de adopción de Copilot'],
      ['p', 'La tecnología no basta: la adopción se consigue con casos de uso por área, referentes ("champions") en cada departamento y medición. Este blog y su newsletter son parte de ese plan.'],
      P('Plan de adopción por departamentos', 'Word / PowerPoint', '1 día', `
Diseña un plan de adopción de Microsoft 365 Copilot de 6 meses para una empresa de [nº] empleados con los departamentos RRHH, Legal, Finanzas, Comercial, Operaciones, Marketing y Digital. Incluye: objetivos y KPI (usuarios activos, horas ahorradas estimadas, satisfacción), red de champions, formación por niveles, 3 casos de uso prioritarios por departamento, comunicación (blog y newsletter semanal), gobierno y seguridad de datos, y calendario mes a mes.`),
      P('Medir el impacto', 'Excel', '2 h/mes', `
Con los datos de uso de Copilot del informe de uso de Microsoft 365 / panel de Copilot Analytics (usuarios activos por aplicación y departamento) y la encuesta interna de horas ahorradas, calcula la adopción por departamento, la evolución mensual, las horas ahorradas estimadas y el retorno aproximado de las licencias. Señala los departamentos que necesitan refuerzo de formación.`),
      ['tip', 'Pide a IT el acceso al panel de <b>Copilot Analytics</b> (Viva Insights) o al informe de uso de Copilot del Centro de administración para medir la adopción real.']
    ]
  },
  {
    id: 'semana-copilot-extra',
    dept: 'general', level: 'Intermedio', minutes: 9, date: '2026-12-08',
    apps: ['Outlook', 'Teams', 'Copilot Chat', 'Copilot Cowork'],
    title: '16 prompts para tu semana: bandeja, reuniones, escritura y crecimiento',
    summary: 'Ordena la bandeja, prepara y resume reuniones, responde más rápido, escribe con estructura, verifica respuestas y prepara tu evaluación anual.',
    body: [
      ['p', 'Una selección de prompts para las tareas que se repiten cada semana. Cópialos, rellena lo que va entre [corchetes] y guarda en la Galería de prompts los que más uses.'],
      ['h', 'Bandeja de entrada y tareas'],
      P('Bandeja a cero cada mañana', 'Copilot Cowork · Outlook', '30 min/día', `
Cada día laborable a las 8:30, revisa mi bandeja de entrada de las últimas 24 horas y clasifica cada correo en una de estas carpetas: 1-Responder hoy, 2-Esperando a otros, 3-Para leer, 4-Información, 5-Archivar. No borres nada. Al terminar, envíame un resumen con los 5 correos que necesitan mi atención hoy y por qué.`, 'https://www.copilottips.com/blog/inbox-zero-your-daily-outlook-assistant'),
      P('Clasificar correos con mis criterios', 'Copilot Chat · Outlook', '20 min', `
Revisa los correos que he recibido desde [fecha] y agrúpalos en: urgente (requiere acción mía antes de 24 h), seguimiento (espero respuesta de otros), decisión pendiente, informativo. Para cada uno indica remitente, asunto y la acción concreta que debo hacer. Prioriza los que vienen de [clientes clave / dirección].`, 'https://www.copilottips.com/blog/outlook-email-categorization'),
      P('De correos y chats a lista de tareas', 'Copilot Chat', '20 min', `
Revisa mis correos y mensajes de Teams de los últimos [3] días y extrae todas las tareas que me han pedido o que me he comprometido a hacer. Devuélvelas en una tabla: tarea, quién la pidió, fecha límite (si se menciona), enlace al mensaje y prioridad sugerida. Señala las que llevan más de 2 días sin respuesta.`, 'https://www.copilottips.com/blog/inbox-to-to-do-turn-emails-and-teams-messages-into-tasks'),
      P('Borradores para correos sin respuesta', 'Copilot Cowork · Outlook', '30 min/semana', `
Busca los correos que envié en los últimos [7] días y que no han recibido respuesta. Para cada uno prepara un borrador de seguimiento breve y cordial (máximo 60 palabras) que recuerde lo pendiente y proponga una fecha. Déjalos como borradores en Outlook; no envíes nada.`, 'https://www.copilottips.com/blog/unanswered-email-follow-up-drafts'),
      ['h', 'Reuniones y agenda'],
      P('Prepara mi próxima reunión', 'Copilot Chat', '15 min', `
Prepárame un briefing para la reunión "[asunto]" de [fecha]: quién asiste y su rol, qué hemos hablado con ellos en correos, chats y reuniones anteriores, documentos relevantes, temas abiertos y 3 preguntas que debería llevar preparadas. Máximo una página.`, 'https://www.copilottips.com/blog/meeting-prep-brief'),
      P('Actas perfectas de una reunión de Teams', 'Teams', '20 min', `
Resume esta reunión con esta estructura: objetivo, 5 ideas clave, decisiones tomadas, tareas (responsable, fecha), dudas sin resolver y próximos pasos. Indica qué se dijo sobre [tema concreto] y quién lo planteó. Redacta al final un correo de seguimiento para los asistentes.`, 'https://www.copilottips.com/blog/perfect-meeting-notes'),
      P('Ordena mi calendario de la semana', 'Copilot Chat · Outlook', '20 min/semana', `
Analiza mi calendario de la semana que viene: horas en reuniones frente a tiempo libre, conflictos y solapamientos, reuniones sin agenda o sin un papel claro para mí, y huecos de al menos 90 minutos para trabajo concentrado. Propón qué reuniones podría delegar, acortar o declinar, y bloquea en tu propuesta 2 franjas de foco.`, 'https://www.copilottips.com/blog/outlook-calendar-assistant'),
      P('Reset del viernes', 'Copilot Chat', '15 min/semana', `
Haz el cierre de mi semana: qué he conseguido (según correos, reuniones y documentos), qué quedó pendiente, compromisos con otras personas que vencen la semana próxima y las 3 prioridades que me recomiendas para el lunes. Termina con una frase de reconocimiento a alguien de mi equipo que me haya ayudado.`, 'https://www.copilottips.com/blog/friday-reset-prompt'),
      ['h', 'Escribir y responder mejor'],
      P('Responder en Teams sin perder tiempo', 'Teams', '10 min', `
Lee este chat/hilo y propón 3 respuestas: una breve (1 frase), una con detalle y una que pida aclaración. Tono [cercano / formal]. Si hay una pregunta directa a mí, respóndela primero. No inventes datos: si falta información, dilo.`, 'https://www.copilottips.com/blog/teams-reply-assistant'),
      P('Escribe con la pirámide de Minto', 'Word / Outlook', '30 min', `
Reescribe este texto con la estructura de pirámide de Minto: empieza por la conclusión o recomendación principal, después 3 argumentos que la sostienen y, para cada uno, los datos o ejemplos que lo prueban. Mantén el contenido, elimina repeticiones y deja un resumen ejecutivo de 3 líneas al principio. Texto: [pega o cita el documento con /].`, 'https://www.copilottips.com/blog/minto-writing-framework'),
      P('Ponme a prueba antes de presentar', 'Copilot Chat', '20 min', `
Actúa como un comité exigente. Voy a presentar [propuesta/proyecto] a [audiencia]. Hazme preguntas difíciles de una en una, como lo haría un escéptico (costes, riesgos, alternativas, plazos). Espera mi respuesta antes de pasar a la siguiente y, al final, dime qué puntos débiles debo reforzar.`, 'https://www.copilottips.com/blog/grill-me'),
      P('Comprueba la respuesta de Copilot', 'Copilot Chat', '10 min', `
Revisa tu respuesta anterior: señala qué afirmaciones se basan en mis archivos o correos (con la fuente), cuáles son suposiciones y cuáles podrían estar desactualizadas o ser incorrectas. Califica tu confianza (alta, media o baja) en cada punto e indica qué debería comprobar yo antes de usarla.`, 'https://www.copilottips.com/blog/copilot-truth-checker'),
      ['h', 'Pensar en grande y crecer'],
      P('Consultor estratégico', 'Copilot Chat', '1 h', `
Actúa como consultor estratégico senior. Mi reto: [describe el problema y el contexto de la empresa]. 1) Hazme 5 preguntas para entender bien la situación. 2) Después, analiza la situación con un marco adecuado (DAFO, 5 fuerzas o árbol de problemas), plantea 3 opciones con pros, contras, coste aproximado y riesgos, y recomienda una con un plan de 90 días.`, 'https://www.copilottips.com/blog/the-1-000-hour-strategy-consultant-prompt'),
      P('Logros que se te olvidan', 'Copilot Chat', '30 min', `
Revisa mis correos, reuniones, chats y documentos de [periodo] y encuentra logros que podría estar olvidando: problemas resueltos, mejoras de proceso, ayuda a otros equipos, agradecimientos recibidos, ahorros o ventas conseguidos. Para cada uno, la evidencia (enlace) y una frase de impacto con cifras si las hay.`, 'https://www.copilottips.com/blog/the-hidden-achievements-finder'),
      P('Prepara tu evaluación de desempeño', 'Copilot Chat', '1 h', `
Ayúdame a preparar mi evaluación anual. Con mis logros de este año (usa también los que encuentres en mis correos y documentos), redacta: resumen de mi aportación en 5 viñetas con impacto medible, objetivos cumplidos y no cumplidos con explicación, lo que he aprendido, en qué quiero crecer y 3 objetivos para el próximo año. Tono profesional, en primera persona.`, 'https://www.copilottips.com/blog/the-ultimate-performance-review-prompt'),
      P('Objetivos del año en formato SMART', 'Copilot Chat', '30 min', `
Con mi puesto ([puesto]), los objetivos de mi área ([objetivos]) y mis prioridades personales de desarrollo, propón 4 objetivos SMART para el próximo año. Para cada uno: indicador, meta, hitos trimestrales, recursos necesarios y posibles obstáculos. Formato de tabla.`, 'https://www.copilottips.com/blog/annual-goals-builder'),
      ['tip', 'Los prompts que revisan tu correo, calendario o chats funcionan en Copilot Chat en modo Trabajo. Los de "Copilot Cowork" se pueden programar para que se ejecuten solos.'],
      ['warn', 'Revisa siempre las tareas que Copilot extrae y los borradores que prepara antes de enviarlos.']
    ]
  },

  {
    id: 'agentes-microsoft',
    dept: 'general', level: 'Básico', minutes: 9, date: '2026-12-10',
    apps: ['Copilot Chat', 'Teams', 'Forms', 'Planner'],
    title: 'Los agentes de Copilot que ya tienes: qué hace cada uno y cuándo usarlo',
    summary: 'Researcher, Analyst, los coaches, Facilitator, Interpreter, Surveys y Project Manager: para qué sirve cada agente de Microsoft y un prompt para estrenarlo.',
    body: [
      ['p', 'Además del chat normal, Copilot incluye agentes creados por Microsoft y especializados en una tarea: investigar, analizar datos, mejorar un texto, llevar una reunión… Se abren desde Copilot Chat › Agentes (o "Todos los agentes") y puedes anclar los que más uses. Qué agentes ves depende de tu licencia y de lo que IT haya habilitado.'],
      ['agents', 'all'],
      ['agent', 'researcher'],
      ['p', 'Hace una investigación en varios pasos combinando tus correos, reuniones, chats y archivos con información de la web, y entrega un informe con citas. Tarda unos minutos: úsalo para preguntas que antes te llevaban horas. Viene preinstalado con la licencia de Microsoft 365 Copilot.'],
      ['list', ['Informe de un cliente, proveedor o competidor antes de una negociación.', 'Estado de un proyecto a partir de todo lo hablado en correos y reuniones.', 'Comparativa de tendencias de mercado o normativa con fuentes.']],
      P('Informe de cliente antes de una reunión', 'Agente Researcher', '2 h', `
Prepara un informe sobre [cliente] para mi reunión del [fecha]: relación con nosotros según mis correos, reuniones y documentos (pedidos, incidencias, acuerdos), noticias públicas recientes de la empresa y de su sector, riesgos y oportunidades, y 5 preguntas que debería hacer. Cita las fuentes.`),
      ['agent', 'analyst'],
      ['p', 'Razona paso a paso y ejecuta código (Python) para analizar Excel o CSV: limpia datos, calcula, detecta tendencias y crea gráficos, mostrando lo que ha hecho. Ideal cuando Copilot en Excel se queda corto. Viene preinstalado con la licencia de Microsoft 365 Copilot.'],
      P('Análisis de ventas con Analyst', 'Agente Analyst', '2 h', `
Analiza /[ventas.xlsx]: evolución mensual por [canal / familia / cliente], comparación con el año anterior, los 10 artículos que más crecen y los que más caen, y cualquier anomalía. Crea 3 gráficos y resume las conclusiones en 5 viñetas para dirección. Explica los supuestos que has hecho.`),
      ['h', 'Los coaches · para pensar y escribir mejor'],
      ['agentcards', ['prompt', 'writing', 'idea', 'learning']],
      P('Mejora mi prompt', 'Agente Prompt Coach', '10 min', `
Quiero pedirle a Copilot [lo que necesitas, aunque esté mal explicado]. Hazme las preguntas necesarias y después propón el prompt ideal siguiendo objetivo, contexto, fuentes y formato.`),
      P('Revisión de un texto importante', 'Agente Writing Coach', '20 min', `
Revisa este texto para [destinatario]: claridad, tono [formal / cercano], frases demasiado largas, errores y estructura. Dame primero los 3 cambios más importantes y después la versión corregida. Texto: [pega el texto].`),
      P('Lluvia de ideas con criterio', 'Agente Idea Coach', '20 min', `
Necesito ideas para [reto, p. ej. reducir devoluciones en la tienda online]. Propón 10 ideas variadas, agrupa las 3 más prometedoras, dime qué supuestos debería validar en cada una y cuál probarías primero con poco presupuesto.`),
      ['h', 'En Teams: Facilitator e Interpreter'],
      ['agentcards', ['facilitator', 'interpreter']],
      P('Reunión con Facilitator', 'Teams · Facilitator', '30 min', `
Facilitator, organiza esta reunión de [duración] sobre [tema]: propón una agenda con tiempos, avísanos si nos desviamos, toma notas y al final resume decisiones, tareas con responsable y fecha, y temas pendientes para la próxima reunión.`),
      ['h', 'Surveys y Project Manager'],
      ['agentcards', ['surveys', 'project']],
      P('Encuesta con Surveys', 'Forms · Surveys', '1 h', `
Crea una encuesta breve (máximo 8 preguntas, 3 minutos) para [colectivo] sobre [tema, p. ej. satisfacción con la formación de Copilot]. Mezcla preguntas de escala y 1 abierta, evita preguntas dirigidas y propón cómo presentar los resultados.`),
      ['tip', 'Para tareas largas que se repiten (ordenar la bandeja, preparar informes semanales), mira también Copilot Cowork. Y si ningún agente encaja, puedes crear el tuyo: ruta "Crea un agente para tu equipo" en Aprende.'],
      ['warn', 'Los agentes respetan tus permisos: solo usan la información a la que ya tienes acceso. Revisa siempre informes, cifras y conclusiones antes de compartirlos.']
    ]
  },

  /* ===================================================================
     BUSINESS CENTRAL (onboarding en el ERP y Copilot en Business Central)
     =================================================================== */
  {
    id: 'bc-primeros-pasos',
    dept: 'bc', level: 'Básico', minutes: 7, date: '2027-01-14',
    apps: ['Business Central'],
    title: 'Business Central sin perderte: tus primeros días',
    summary: 'Área de trabajo, búsqueda Alt+Q, listas, filtros, vistas guardadas y los atajos que ahorran más clics.',
    body: [
      ['p', 'Business Central es nuestro ERP: pedidos, artículos y stock, compras, facturación y contabilidad viven aquí. Estos son los básicos para moverte con soltura desde el primer día.'],
      ['h', '1. Tu Área de trabajo (Role Center)'],
      ['p', 'Es la página de inicio y depende de tu perfil (ventas, compras, contabilidad, almacén…). Si no ves lo que necesitas, pide a IT que revise tu perfil y tus permisos antes de buscar caminos alternativos.'],
      ['list', ['Las pilas muestran contadores clave: pedidos por enviar, facturas vencidas, documentos por aprobar.', 'Haz clic en una pila para abrir la lista ya filtrada.', 'Personaliza (Configuración ⚙ › Personalizar) para ocultar lo que no usas.']],
      ['h', '2. Encuéntralo todo con Alt+Q'],
      ['p', 'La lupa "Dime qué desea hacer" (Alt+Q) busca páginas, informes y acciones, y también datos. Escribe "pedidos venta", "movimientos proveedor" o el nombre de un cliente.'],
      ['h', '3. Listas, filtros y vistas'],
      ['steps', ['Abre una lista (p. ej. Pedidos de venta).', 'Pulsa el embudo y filtra (cliente, fecha, estado…).', 'Guarda el filtro como vista con un nombre claro: "Mis pedidos pendientes".', 'Usa el modo análisis para agrupar y totalizar sin salir de Business Central.']],
      ['h', '4. Atajos que ahorran tiempo'],
      ['list', ['Alt+Q: buscar · Alt+N: nuevo registro · Alt+F3: filtrar por el valor del campo seleccionado', '"Abrir en Excel" para análisis puntuales (guárdalo en OneDrive para usar Copilot)', 'Copia el enlace de un registro y pégalo en Teams: se muestra como tarjeta']],
      ['h', '5. Artículos con tallas y colores'],
      ['p', 'Las variantes de artículo recogen las combinaciones de talla y color. En stock, pedidos y análisis, filtra o agrupa por "Cód. variante" para ver el detalle por talla.'],
      ['tip', 'Antes de pedir un informe a IT, prueba el modo análisis de la lista: muchas veces basta con agrupar y guardar la pestaña.'],
      ['warn', 'Nunca compartas tu usuario ni uses el de un compañero: todo lo que se registra en Business Central queda a tu nombre y es auditable.']
    ]
  },
  {
    id: 'copilot-business-central',
    dept: 'bc', level: 'Intermedio', minutes: 8, date: '2027-02-11',
    apps: ['Business Central', 'Excel', 'Teams'],
    title: 'Copilot en Business Central: funciones y prompts por área',
    summary: 'Chat con tus datos, resúmenes de registros, modo análisis en lenguaje natural, conciliación bancaria, textos de producto y agentes.',
    body: [
      ['p', 'Copilot está integrado en Business Central. Responde con los datos a los que tú tienes permiso y propone borradores que siempre revisas antes de registrar. Las funciones activas dependen de vuestra versión, país e idioma, y de lo que IT haya habilitado en "Funciones de Copilot y agentes".'],
      ['h', 'Funciones que más tiempo ahorran'],
      ['list', ['Chat con Copilot: preguntas en lenguaje natural sobre clientes, pedidos, artículos o proveedores, y navegación a la página correcta.', 'Resumir con Copilot: dos o tres viñetas de una ficha de cliente, artículo o pedido.', 'Asistente del modo análisis: describes la tabla que quieres y Copilot propone agrupaciones y totales.', 'Conciliación bancaria con Copilot: propone casaciones de movimientos que no coinciden exactamente.', 'Texto de marketing de artículos: descripciones para la tienda online a partir de sus atributos.', 'Sugerencias de artículos sustitutos y de líneas de venta (según el idioma disponible).', 'Agentes: el de pedidos de venta prepara borradores a partir de correos de clientes y el de cuentas a pagar, borradores de facturas de proveedor. Siempre con revisión humana.']],
      ['h', 'Prompts para Copilot en Business Central'],
      P('Todo sobre un cliente en una pregunta', 'Copilot en Business Central', '10 min', `
¿Qué pedidos de venta tiene abiertos el cliente [nombre], con fecha de envío, importe y estado? Indica también su saldo pendiente y si tiene facturas vencidas.`),
      P('Compras que llegan esta semana', 'Copilot en Business Central', '15 min', `
Muéstrame los pedidos de compra pendientes de recibir con fecha prevista de recepción entre [fecha inicio] y [fecha fin], agrupados por proveedor, con artículos y cantidades pendientes.`),
      P('Modo análisis en lenguaje natural', 'Business Central · modo análisis', '20 min', `
Agrupa por [cliente / artículo / vendedor] y por mes, muestra la suma de importe y de cantidad, y ordena de mayor a menor importe. Filtra solo [año en curso / temporada].`),
      P('Clientes con importes vencidos', 'Copilot en Business Central', '20 min', `
¿Qué clientes tienen importes vencidos hace más de [30] días? Dame cliente, importe vencido, factura más antigua y días de retraso, ordenado por importe.`),
      P('Preparar una visita comercial', 'Copilot en Business Central', '15 min', `
Resume la situación del cliente [nombre]: ventas de los últimos [12] meses frente al año anterior, artículos más comprados, pedidos abiertos, saldo pendiente y cualquier incidencia que deba saber antes de visitarlo.`),
      P('Stock por talla y color', 'Business Central · modo análisis', '20 min', `
Muestra el inventario disponible del artículo [código o familia] agrupado por variante (talla y color) y por almacén, con la cantidad disponible y la cantidad en pedidos de venta pendientes.`),
      P('Analiza en Excel lo que exportas de Business Central', 'Copilot en Excel', '30 min', `
Analiza esta tabla exportada de Business Central: identifica los 10 [clientes/artículos] con más [ventas/stock], la variación frente al periodo anterior y los valores atípicos, y crea un gráfico de barras con el resumen. Explica las conclusiones en 5 viñetas.`),
      ['h', 'Por área'],
      ['list', ['Finanzas: conciliación bancaria con Copilot, saldos vencidos por chat y facturas de proveedor con el agente de cuentas a pagar o los documentos electrónicos (si están disponibles).', 'Comercial: resumen del cliente antes de cada visita, pedidos abiertos, textos de producto para la web y agente de pedidos de venta.', 'Operaciones: stock por variante y almacén, compras pendientes de recibir y sustitutos cuando falta stock.']],
      ['tip', 'Si no ves el icono de Copilot o una función concreta, no es un fallo tuyo: pide a IT que revise "Funciones de Copilot y agentes" y la disponibilidad para nuestro país e idioma.'],
      ['warn', 'Copilot propone, tú decides: revisa importes, cantidades y cuentas antes de registrar cualquier documento.']
    ]
  }
  ];

  /* ===================================================================
     CALENDARIO EDITORIAL DE LA NEWSLETTER (semanal, martes)
     =================================================================== */
  const EDITIONS = [
    { n: 1,  date: '2026-12-15', theme: 'Arrancamos: Copilot listo en 15 minutos',            featured: 'primeros-pasos',
      intro: 'Empezamos esta newsletter semanal con un objetivo sencillo: que cada semana recuperéis al menos una hora de trabajo repetitivo. Esta primera edición va de dejar Copilot bien configurado.' },
    { n: 2,  date: '2026-12-22', theme: 'El prompt perfecto (casi) a la primera',             featured: 'formula-prompt',
      intro: 'La calidad de la respuesta depende de la calidad de la pregunta. Esta semana, la fórmula Objetivo-Contexto-Fuentes-Formato con ejemplos para cada área.' },
    { n: 3,  date: '2026-12-29', theme: 'Bandeja de entrada bajo control',                   featured: 'outlook-bandeja',
      intro: 'Antes de cerrar el año, recuperemos tiempo del correo: resúmenes de hilos, borradores con vuestro criterio y priorización automática.' },
    { n: 4,  date: '2027-01-05', theme: 'Reuniones que se resumen solas',                     featured: 'teams-reuniones',
      intro: 'Volvemos de vacaciones con un clásico: actas, tareas y seguimiento de reuniones sin tomar notas.' },
    { n: 5,  date: '2027-01-12', theme: 'Personaliza Copilot para tu rol',                    featured: 'personalizar-copilot',
      intro: 'Esta semana: instrucciones personalizadas, memoria y galería de prompts. Que Copilot sepa quiénes sois y cómo trabajáis.' },
    { n: 6,  date: '2027-01-19', theme: 'Seguridad: lo que sí y lo que no',                   featured: 'seguridad-confidencialidad',
      intro: 'Copilot respeta los permisos, pero la responsabilidad sigue siendo nuestra. Repasamos las reglas de oro de confidencialidad.' },
    { n: 7,  date: '2027-01-26', theme: 'Excel sin miedo: análisis y cierres',                featured: 'finanzas-excel',
      intro: 'Excel es la aplicación donde más tiempo ahorra Copilot. Ideas para finanzas y para cualquier director que viva entre tablas.' },
    { n: 8,  date: '2027-02-02', theme: 'Contratos: primera lectura en minutos',              featured: 'legal-contratos',
      intro: 'Resúmenes, plazos y cláusulas de riesgo. Útil para Legal y para cualquier área que firme contratos con clientes o proveedores.' },
    { n: 9,  date: '2027-02-09', theme: 'Automatiza lo recurrente: prompts programados',      featured: 'agentes-automatizacion',
      intro: 'Si lo haces cada lunes, que lo haga Copilot. Prompts programados, Workspaces y agentes sin programar.' },
    { n: 10, date: '2027-02-16', theme: 'Visitas y ofertas comerciales',                      featured: 'comercial-visitas-ofertas',
      intro: 'Briefings de cliente, propuestas y seguimientos. Una edición pensada para todo el que se reúne con clientes y proveedores.' },
    { n: 11, date: '2027-02-23', theme: 'Procedimientos e incidencias',                       featured: 'operaciones-procesos-proveedores',
      intro: 'De una reunión a un procedimiento, y de una tabla de incidencias a un Pareto con acciones correctivas.' },
    { n: 12, date: '2027-03-02', theme: 'Contenido de marca coherente',                       featured: 'marketing-contenido',
      intro: 'Briefs, copies multicanal y adaptación a mercados manteniendo nuestro tono de marca.' },
    { n: 13, date: '2027-03-09', theme: 'Personas: selección y onboarding',                    featured: 'rrhh-seleccion-onboarding',
      intro: 'Ofertas de empleo, entrevistas por competencias y planes de incorporación. Con un recordatorio importante sobre IA y decisiones sobre personas.' },
    { n: 14, date: '2027-03-16', theme: 'eCommerce a escala',                                 featured: 'digital-ecommerce',
      intro: 'Fichas de producto en lote, SEO y analítica del embudo: Copilot como multiplicador del equipo digital.' },
    { n: 15, date: '2027-03-23', theme: 'Reporting mensual en piloto automático',            featured: 'finanzas-reporting',
      intro: 'Encadenar Excel, Word y PowerPoint para que el informe mensual se prepare (casi) solo.' },
    { n: 16, date: '2027-03-30', theme: 'Mide y comparte: plan de adopción',                  featured: 'digital-gobierno-adopcion',
      intro: 'Cerramos el primer trimestre midiendo cuánto tiempo estamos ahorrando y compartiendo los prompts que mejor funcionan.' }
  ];

  // Fecha de la última revisión editorial completa (ver MANTENIMIENTO.md). Un artículo puede tener su propio 'reviewed'.
  const REVIEWED = '2026-12-08';

  return { DEPTS, POSTS, EDITIONS, REVIEWED, AGENTS };
})();
