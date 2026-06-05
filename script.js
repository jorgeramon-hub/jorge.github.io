const stateLabels = {
  urgente: "Urgente",
  alta: "Urgencia alta",
  media: "Urgencia media",
  documentacion: "Pendiente de documentación",
  borrador: "Borrador generado",
  finalizado: "Finalizado"
};

const categoryLabels = {
  convivencia: "Convivencia",
  familias: "Familias",
  recursos: "Recursos",
  documentacion: "Documentación",
  coordinacion: "Coordinación",
  tic: "TIC",
  diversidad: "Atención a la diversidad",
  organizacion: "Organización interna"
};

const documentMap = {
  convivencia: ["Plan de Convivencia", "Reglamento de Régimen Interior"],
  familias: ["Protocolo de comunicación con familias", "Proyecto Educativo de Centro"],
  recursos: ["Programación General Anual", "Plan Digital de Centro"],
  documentacion: ["Programación General Anual", "Proyecto Educativo de Centro"],
  coordinacion: ["Programación General Anual", "Proyecto Educativo de Centro"],
  tic: ["Plan Digital de Centro", "Programación General Anual"],
  diversidad: ["Plan de Atención a la Diversidad", "Proyecto Educativo de Centro"],
  organizacion: ["Programación General Anual", "Proyecto Educativo de Centro"]
};

const priorityCriteria = [
  { label: "Repetición de la situación", active: true, detail: "Aparece cuando el texto indica reiteración, continuidad o varios episodios." },
  { label: "Impacto en convivencia", active: true, detail: "Se activa si hay conflicto, clima de grupo o espacios comunes implicados." },
  { label: "Riesgo para el alumnado", active: false, detail: "Requiere revisión profesional cuando aparecen señales de protección o seguridad." },
  { label: "Coordinación docente necesaria", active: true, detail: "Señal de actuación compartida entre tutoría, jefatura u otros equipos." },
  { label: "Comunicación con familias", active: false, detail: "Se activa cuando puede requerir mensaje o reunión por cauces oficiales." },
  { label: "Existencia de plazo próximo", active: false, detail: "Indica urgencia por actividad, reunión, salida o fecha cercana." },
  { label: "Documento institucional vinculado", active: true, detail: "El sistema propone planes o protocolos del centro para revisión." },
  { label: "Posible presencia de datos sensibles", active: false, detail: "Si aparece, bloquea cualquier comunicación automática." },
  { label: "Intervención del equipo directivo", active: true, detail: "Señala que dirección debe validar urgencia, responsable y próximos pasos." }
];

const weeklyImpactMetrics = [
  { label: "Entradas pendientes de revisión", value: "11", note: "Datos ficticios" },
  { label: "Casos de alta urgencia directiva", value: "4", note: "Sugeridos por análisis" },
  { label: "Documentos más vinculados", value: "3", note: "Convivencia, RRI, PGA" },
  { label: "Borradores pendientes de validación", value: "5", note: "No enviados" },
  { label: "Actuaciones derivadas a responsables", value: "8", note: "Seguimiento interno" },
  { label: "Casos con posible dato sensible", value: "2", note: "Revisión reforzada" },
  { label: "Comunicaciones bloqueadas", value: "6", note: "Hasta revisión humana" }
];

const responsibleControlItems = [
  { label: "Nivel de riesgo", value: "Medio", tone: "medium" },
  { label: "Datos sensibles detectados", value: "No", tone: "low" },
  { label: "Revisión humana obligatoria", value: "Sí", tone: "high" },
  { label: "Comunicación automática", value: "Desactivada", tone: "low" },
  { label: "Decisión automatizada", value: "Prohibida", tone: "high" },
  { label: "Uso de datos ficticios", value: "Activo", tone: "low" }
];

const agents = [
  {
    code: "AD",
    title: "Agente documental",
    status: "Activo",
    function: "Relaciona incidencias con documentos del centro.",
    example: "Detecta coincidencia con Plan de Convivencia y Reglamento de Régimen Interior."
  },
  {
    code: "AC",
    title: "Agente clasificador",
    status: "Activo",
    function: "Ordena las entradas por ámbito de gestión.",
    example: "Clasifica la entrada como convivencia con derivación a jefatura de estudios."
  },
  {
    code: "AP",
    title: "Agente de urgencia directiva",
    status: "En revisión",
    function: "Propone niveles de urgencia según criterios configurados.",
    example: "Sugiere urgencia alta por repetición, impacto organizativo y necesidad de coordinación."
  },
  {
    code: "AR",
    title: "Agente redactor",
    status: "Activo",
    function: "Genera borradores revisables.",
    example: "Prepara una respuesta institucional breve para el docente solicitante."
  },
  {
    code: "AS",
    title: "Agente de seguimiento",
    status: "Activo",
    function: "Convierte necesidades en tareas y plazos.",
    example: "Crea tarea para coordinación con plazo de 48 horas y responsable sugerido."
  },
  {
    code: "AE",
    title: "Agente ético/legal",
    status: "Activo",
    function: "Detecta riesgos de datos sensibles y recuerda la revisión humana.",
    example: "Advierte que la comunicación no debe enviarse sin validación directiva."
  }
];

const documents = [
  {
    title: "Proyecto Educativo de Centro",
    scope: "Identidad institucional",
    summary: "Define principios, líneas pedagógicas y criterios generales de organización.",
    keywords: ["identidad", "criterios", "mejora"],
    usage: 82,
    fragment: "Las actuaciones de mejora organizativa deberán vincularse a criterios compartidos y revisables por los órganos responsables.",
    application: "Permite justificar que la intervención no depende de una decisión automática, sino de criterios institucionales revisados."
  },
  {
    title: "Programación General Anual",
    scope: "Planificación",
    summary: "Recoge objetivos anuales, calendario, coordinaciones y actuaciones prioritarias.",
    keywords: ["objetivos", "calendario", "seguimiento"],
    usage: 76,
    fragment: "Las actuaciones previstas deberán coordinar responsables, calendario y evidencias de seguimiento antes de su incorporación a la organización semanal.",
    application: "Las necesidades con plazo o coordinación de equipos se vinculan a planificación, asignación de responsables y revisión de calendario."
  },
  {
    title: "Plan de Convivencia",
    scope: "Convivencia",
    summary: "Establece medidas preventivas, protocolos de actuación y criterios de seguimiento.",
    keywords: ["recreos", "mediación", "clima"],
    usage: 91,
    fragment: "Ante conflictos reiterados en espacios comunes, se recomienda registro de observación, coordinación tutorial y comunicación gradual con familias.",
    application: "La incidencia de recreo se vincula a seguimiento preventivo y coordinación con jefatura de estudios."
  },
  {
    title: "Reglamento de Régimen Interior",
    scope: "Normativa interna",
    summary: "Ordena derechos, deberes, funcionamiento interno y procedimientos del centro.",
    keywords: ["normas", "procedimiento", "responsables"],
    usage: 68,
    fragment: "Las actuaciones internas deberán respetar los procedimientos establecidos, delimitar responsables y dejar constancia de las decisiones adoptadas por el órgano competente.",
    application: "La revisión directiva comprueba que cualquier medida propuesta encaja en el procedimiento interno y no supone una decisión automática."
  },
  {
    title: "Plan Digital de Centro",
    scope: "TIC",
    summary: "Planifica recursos digitales, seguridad, competencia digital y necesidades técnicas.",
    keywords: ["TIC", "equipos", "competencia digital"],
    usage: 63,
    fragment: "Las actividades con recursos digitales deberán prever disponibilidad, seguridad de uso y soporte técnico antes de su ejecución.",
    application: "La falta de recursos TIC se deriva a coordinación digital para ajustar calendario y disponibilidad."
  },
  {
    title: "Protocolo de comunicación con familias",
    scope: "Familias",
    summary: "Define canales, tono, tiempos de respuesta y escalado de comunicaciones sensibles.",
    keywords: ["familias", "canales", "mensajería"],
    usage: 74,
    fragment: "Las comunicaciones con familias deberán emplear canales oficiales, tono institucional y validación previa cuando afecten a la convivencia.",
    application: "La reunión sobre mensajería requiere borrador revisado y envío solo por cauces autorizados."
  },
  {
    title: "Plan de Atención a la Diversidad",
    scope: "Inclusividad",
    summary: "Describe medidas organizativas, apoyos y criterios de coordinación docente.",
    keywords: ["apoyos", "adaptación", "coordinación"],
    usage: 79,
    fragment: "Las medidas organizativas se registrarán con información necesaria, evitando datos personales o valoraciones no pertinentes.",
    application: "La consulta sobre adaptación se vincula a registro prudente y derivación a orientación."
  }
];

let incidents = [
  createIncident({
    title: "Conflictos repetidos en el recreo de 5.º B",
    teacher: "Equipo docente de 5.º",
    course: "5.º Primaria",
    type: "convivencia",
    urgency: "alta",
    description: "Se observan conflictos reiterados durante el recreo y se solicita coordinar medidas comunes de seguimiento.",
    relatedDocument: "Plan de Convivencia",
    date: "05 jun 2026",
    state: "alta"
  }),
  createIncident({
    title: "Necesidad de organizar una reunión con familias por uso inadecuado del grupo de mensajería",
    teacher: "Tutoría de 1.º ESO",
    course: "1.º ESO",
    type: "familias",
    urgency: "alta",
    description: "Se necesita organizar una reunión con familias para revisar el uso del grupo de mensajería y acordar criterios comunes.",
    relatedDocument: "Protocolo de comunicación con familias",
    date: "04 jun 2026",
    state: "alta"
  }),
  createIncident({
    title: "Falta de recursos TIC para una actividad interdisciplinar",
    teacher: "Departamento de proyectos",
    course: "4.º ESO",
    type: "tic",
    urgency: "media",
    description: "La actividad prevista requiere dispositivos compartidos y una planificación técnica previa.",
    relatedDocument: "Plan Digital de Centro",
    date: "03 jun 2026",
    state: "media"
  }),
  createIncident({
    title: "Duda sobre cómo registrar una adaptación organizativa",
    teacher: "Coordinación pedagógica",
    course: "2.º Primaria",
    type: "diversidad",
    urgency: "media",
    description: "Se solicita aclarar cómo registrar una adaptación organizativa sin incluir datos personales sensibles.",
    relatedDocument: "Plan de Atención a la Diversidad",
    date: "02 jun 2026",
    state: "documentacion"
  }),
  createIncident({
    title: "Solicitud de apoyo para coordinar una salida escolar",
    teacher: "Tutoría de Infantil",
    course: "Infantil 5 años",
    type: "coordinacion",
    urgency: "baja",
    description: "Se requiere apoyo para ordenar autorizaciones, calendario y responsables de una salida escolar.",
    relatedDocument: "Programación General Anual",
    date: "01 jun 2026",
    state: "borrador"
  })
];

let activeIncidentId = null;

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initReveal();
  initHeaderState();
  initForm();
  initDraftOptions();
  document.querySelector("#kanbanBoard").addEventListener("click", handleBoardAction);
  renderPriorityMatrix();
  renderWeeklyImpact();
  renderResponsibleControl();
  renderAgents();
  renderDocuments();
  renderTeacherFeed();
  renderDashboard();
  initThreeBackground();
});

function createIncident(input) {
  const detected = detectNeedFromText(input);
  const type = input.type || detected.type;
  const urgency = input.urgency || detected.urgency;
  const priority = input.priority || inferPriority(urgency, type, input);
  const state = input.state || priorityToState(priority);
  const title = input.title || buildTitle({ ...input, type });
  const analysis = buildAnalysis({ ...input, title, type, urgency, priority, detectedCriteria: detected.criteria });

  return {
    id: input.id || `inc-${Date.now()}-${Math.round(Math.random() * 10000)}`,
    title,
    teacher: input.teacher,
    course: input.course,
    type,
    category: categoryLabels[type] || type,
    urgency,
    priority,
    date: input.date || formatToday(),
    owner: inferOwner(type),
    action: inferAction(type, priority),
    relatedDocument: input.relatedDocument || "",
    additionalInfo: input.additionalInfo || "",
    providedFile: input.providedFile || "",
    state,
    description: input.description,
    analysis,
    isNew: Boolean(input.isNew)
  };
}

function buildTitle(input) {
  const category = categoryLabels[input.type] || "Necesidad";
  return `Nueva necesidad de ${category.toLowerCase()} en ${input.course}`;
}

function detectNeedFromText(input) {
  const text = normalizeText(`${input.description || ""} ${input.additionalInfo || ""} ${input.providedFile || ""}`);
  const has = (...terms) => terms.some((term) => text.includes(term));

  let type = "organizacion";
  if (has("conflicto", "convivencia", "recreo", "patio", "clima")) type = "convivencia";
  else if (has("familia", "mensajeria", "comunicacion", "reunion")) type = "familias";
  else if (has("tic", "digital", "dispositivo", "ordenador", "tableta", "equipo")) type = "tic";
  else if (has("adaptacion", "diversidad", "orientacion", "apoyo")) type = "diversidad";
  else if (has("documento", "registro", "procedimiento", "acta", "normativa")) type = "documentacion";
  else if (has("salida", "coordinar", "coordinacion", "autorizacion", "calendario")) type = "coordinacion";
  else if (has("recurso", "material", "espacio", "reserva")) type = "recursos";

  const criteria = [
    { label: "Repetición de la situación", active: has("repite", "repetido", "reiterado", "varios", "frecuente") },
    { label: "Impacto en convivencia", active: type === "convivencia" || has("clima", "conflicto", "grupo") },
    { label: "Riesgo para el alumnado", active: has("riesgo", "seguridad", "grave", "urgente") },
    { label: "Coordinación docente necesaria", active: has("coordinar", "criterios", "tutoria", "equipo docente", "jefatura") },
    { label: "Comunicación con familias", active: type === "familias" || has("familias", "familia", "comunicacion", "mensajeria") },
    { label: "Existencia de plazo próximo", active: has("plazo", "mañana", "esta semana", "fecha", "salida") },
    { label: "Documento institucional vinculado", active: true },
    { label: "Posible presencia de datos sensibles", active: has("diagnostico", "salud", "informe", "datos personales") },
    { label: "Intervención del equipo directivo", active: ["convivencia", "familias", "diversidad", "organizacion"].includes(type) }
  ];

  const score = criteria.filter((criterion) => criterion.active).length;
  const urgency = criteria[2].active ? "urgente" : score >= 5 ? "alta" : score >= 3 ? "media" : "baja";
  return { type, urgency, criteria };
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function inferPriority(urgency, type, input = {}) {
  const normalized = normalizeText(urgency);
  const text = normalizeText(`${input.description || ""} ${input.additionalInfo || ""}`);
  if (normalized === "urgente" || text.includes("grave") || text.includes("riesgo inmediato")) return "Urgente";
  if (normalized === "alta") return "Alta";
  if (normalized === "media" || type === "diversidad") return "Media";
  return "Baja";
}

function priorityToState(priority) {
  if (priority === "Urgente") return "urgente";
  if (priority === "Alta") return "alta";
  if (priority === "Media") return "media";
  return "documentacion";
}

function inferOwner(type) {
  const owners = {
    convivencia: "Jefatura de estudios",
    familias: "Dirección y tutoría",
    recursos: "Secretaría",
    documentacion: "Coordinación pedagógica",
    coordinacion: "Jefatura de estudios",
    tic: "Coordinación digital",
    diversidad: "Orientación",
    organizacion: "Dirección"
  };
  return owners[type] || "Equipo directivo";
}

function inferAction(type, priority) {
  const actions = {
    convivencia: "Revisar medidas preventivas y coordinar seguimiento de patio.",
    familias: "Preparar reunión con tutoría y validar mensaje institucional.",
    recursos: "Contrastar disponibilidad y priorizar reserva de materiales.",
    documentacion: "Aclarar procedimiento y documentar criterio común.",
    coordinacion: "Definir responsables, plazos y comunicación interna.",
    tic: "Revisar recursos disponibles y ajustar calendario técnico.",
    diversidad: "Validar registro con orientación y evitar datos sensibles.",
    organizacion: "Ordenar la información, asignar responsable y fijar seguimiento directivo."
  };
  const prefix = priority === "Urgente" ? "Atención inmediata. " : "";
  return `${prefix}${actions[type] || "Revisar contexto y asignar responsable."}`;
}

function buildAnalysis(input) {
  const docs = [...(documentMap[input.type] || [])];
  if (input.relatedDocument && !docs.includes(input.relatedDocument)) docs.unshift(input.relatedDocument);
  const category = categoryLabels[input.type] || input.type;
  const priority = input.priority || inferPriority(input.urgency, input.type);
  const documentDetails = docs.map((title) => {
    const documentItem = documents.find((doc) => doc.title === title);
    return {
      title,
      fragment: documentItem?.fragment || "El documento aporta criterios generales de revisión, coordinación y trazabilidad antes de validar una actuación interna.",
      application: documentItem?.application || "El equipo directivo puede contrastar el caso con este documento antes de validar una actuación."
    };
  });

  return {
    category,
    priority,
    reason: buildReason(input.type, priority, input),
    documents: docs,
    documentDetails,
    directiveReading: buildDirectiveReading(input.type, priority, input),
    steps: buildSteps(input.type, priority),
    status: "Pendiente de validación directiva",
    humanReview: [
      "Pendiente de validación directiva",
      "Requiere revisión de datos sensibles",
      "No enviar comunicaciones automáticamente",
      "No tomar decisiones automáticas"
    ],
    criteria: input.detectedCriteria || []
  };
}

function buildReason(type, priority, input) {
  const base = {
    convivencia: "Se propone urgencia alta porque la situación afecta a la convivencia del grupo, se repite en espacios comunes y requiere coordinación entre tutoría y jefatura de estudios.",
    familias: "Se propone urgencia alta cuando la situación exige tono institucional, revisión directiva y posible comunicación con familias por canales oficiales.",
    recursos: "Se propone urgencia media si la situación afecta a la planificación de recursos y requiere coordinación antes de una actividad.",
    documentacion: "Se propone urgencia media porque la consulta puede afectar a registros internos y requiere confirmar el procedimiento institucional.",
    coordinacion: "Se propone urgencia media cuando la actuación depende de varios responsables, plazos o coordinación de equipos.",
    tic: "Se propone urgencia media si el uso de recursos digitales requiere disponibilidad técnica, seguridad y ajuste de calendario.",
    diversidad: "Se propone urgencia media porque la revisión debe evitar datos personales sensibles y contrastarse con orientación.",
    organizacion: "Se propone urgencia baja o media según el alcance organizativo y la necesidad de intervención directiva."
  };
  return `${base[type] || "La entrada requiere revisión contextual."} Urgencia directiva sugerida por el análisis asistido: ${priority}.`;
}

function buildDirectiveReading(type, priority, input) {
  const what = {
    convivencia: "Se comunica una situación repetida que puede afectar al clima de convivencia y a la coordinación del equipo docente.",
    familias: "Se comunica una situación que puede requerir respuesta institucional y coordinación con tutoría antes de contactar con familias.",
    recursos: "Se comunica una necesidad de recursos que puede afectar a la planificación de una actividad o a la organización interna.",
    documentacion: "Se comunica una duda sobre registro o procedimiento que requiere revisar criterios institucionales.",
    coordinacion: "Se comunica una necesidad que exige ordenar responsables, plazos y coordinación entre áreas del centro.",
    tic: "Se comunica una necesidad relacionada con recursos digitales, disponibilidad técnica o planificación TIC.",
    diversidad: "Se comunica una situación organizativa que requiere especial prudencia para no incorporar datos personales sensibles.",
    organizacion: "Se comunica una situación interna que necesita ordenarse antes de decidir una actuación."
  };
  const risk = priority === "Urgente" || priority === "Alta"
    ? "Puede generar descoordinación, escalada comunicativa o pérdida de trazabilidad si se actúa sin revisión."
    : "Puede generar pequeñas ineficiencias organizativas si no se asigna responsable o seguimiento.";
  return `${what[type] || what.organizacion} No requiere una decisión automática, pero sí una revisión directiva. Riesgo organizativo: ${risk} Dirección debe revisar el contexto, la presencia de datos sensibles, los documentos vinculados y la conveniencia de comunicar a familias antes de actuar.`;
}

function buildSteps(type, priority) {
  const common = ["Revisar la descripción y comprobar que no contiene datos sensibles.", "Contrastar la información con tutoría.", "Asignar responsable de seguimiento.", "Generar borrador revisable."];
  const specific = {
    convivencia: ["Consultar el Plan de Convivencia.", "Decidir si procede comunicación con familias."],
    familias: ["Validar mensaje con dirección.", "Decidir si procede comunicación con familias."],
    recursos: ["Consultar inventario disponible.", "Ajustar reserva de espacios, dispositivos o apoyo técnico."],
    documentacion: ["Localizar procedimiento vigente.", "Registrar criterio común para futuras consultas."],
    coordinacion: ["Crear tarea de coordinación.", "Confirmar calendario, autorizaciones y responsables."],
    tic: ["Revisar Plan Digital de Centro.", "Coordinar soporte técnico antes de la fecha prevista."],
    diversidad: ["Derivar a orientación.", "Registrar solo información organizativa y necesaria."]
  };
  const escalation = priority === "Urgente" ? ["Incluir la incidencia en la revisión directiva diaria."] : [];
  return [...common, ...(specific[type] || []), ...escalation];
}

function buildReviewHistory(incident) {
  const flow = [
    { label: "Análisis generado", detail: "Clasificación y documentos relacionados disponibles.", status: "done" },
    { label: "Revisión pendiente", detail: incident.analysis.status, status: "current" },
    { label: "Responsable sugerido", detail: incident.owner, status: "done" },
    { label: "Dirección valida urgencia", detail: `Urgencia directiva sugerida: ${incident.priority}`, status: ["borrador", "finalizado"].includes(incident.state) ? "done" : "current" },
    { label: "Borrador revisado", detail: "Pendiente de validación directiva.", status: incident.state === "borrador" ? "current" : incident.state === "finalizado" ? "done" : "pending" },
    { label: "Actuación cerrada", detail: "Cierre documentado por dirección.", status: incident.state === "finalizado" ? "done" : "pending" }
  ];

  return flow;
}

function formatToday() {
  const formatter = new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short", year: "numeric" });
  return formatter.format(new Date()).replace(".", "");
}

function initNavigation() {
  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(button.dataset.scrollTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const navLinks = [...document.querySelectorAll(".site-nav a")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.08 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function initHeaderState() {
  const header = document.querySelector(".site-header");
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initForm() {
  const form = document.querySelector("#intakeForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const providedFile = form.querySelector('input[name="providedFile"]')?.files?.[0]?.name || "";
    const payload = {
      teacher: formData.get("teacherName").trim(),
      course: formData.get("course"),
      description: formData.get("description").trim(),
      additionalInfo: String(formData.get("additionalInfo") || "").trim(),
      providedFile,
      isNew: true
    };

    showAnalysisLoading(payload);

    window.setTimeout(() => {
      const incident = createIncident(payload);
      incidents = [incident, ...incidents];
      activeIncidentId = null;
      renderTeacherFeed();
      renderDashboard();
      renderAnalysis(incident);
      showToast("Incidencia registrada y enviada a revisión humana.");
      document.querySelector("#analisis").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1050);
  });
}

function showAnalysisLoading(payload) {
  const analysisResult = document.querySelector("#analysisResult");
  analysisResult.innerHTML = `
    <article class="panel analysis-loading">
      <div>
        <p class="panel-kicker">Analizando...</p>
        <h3>Análisis directivo asistido / ${escapeHTML(payload.course)}</h3>
      </div>
      <div class="analysis-loading__line" aria-hidden="true"><span></span></div>
      <p>Analizando texto, señales organizativas y posibles documentos institucionales vinculados.</p>
    </article>
  `;
}

function renderAnalysis(incident) {
  const analysis = incident.analysis;
  const analysisResult = document.querySelector("#analysisResult");
  analysisResult.innerHTML = `
    <article class="panel analysis-card">
      <div class="analysis-card__top">
        <div>
          <p class="panel-kicker">${escapeHTML(analysis.status)}</p>
          <h3>Análisis directivo asistido</h3>
          <p>${escapeHTML(incident.title)}</p>
        </div>
        ${priorityTag(analysis.priority)}
      </div>

      <div class="analysis-grid">
        <div class="analysis-field">
          <span>Tipo de necesidad detectada</span>
          <strong>${escapeHTML(analysis.category)}</strong>
        </div>
        <div class="analysis-field">
          <span>Urgencia directiva sugerida</span>
          <strong>${escapeHTML(analysis.priority)}</strong>
        </div>
        <div class="analysis-field">
          <span>Motivo de la urgencia sugerida</span>
          <p>${escapeHTML(analysis.reason)}</p>
        </div>
        <div class="analysis-field">
          <span>Documentos vinculados por el sistema</span>
          <ul>${analysis.documents.map((doc) => `<li>${escapeHTML(doc)}</li>`).join("")}</ul>
        </div>
        <div class="analysis-field analysis-field--wide">
          <span>Fragmento institucional simulado</span>
          <div class="analysis-doc-fragments">
            ${analysis.documentDetails
              .map(
                (doc) => `
                <article>
                  <strong>${escapeHTML(doc.title)}</strong>
                  <p>${escapeHTML(doc.fragment)}</p>
                </article>
              `
              )
              .join("")}
          </div>
        </div>
        <div class="analysis-field analysis-field--wide">
          <span>Lectura para el equipo directivo</span>
          <p>${escapeHTML(analysis.directiveReading)}</p>
        </div>
        <div class="analysis-field">
          <span>Siguientes pasos recomendados</span>
          <ul>${analysis.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ul>
        </div>
        <div class="analysis-field">
          <span>Responsable sugerido</span>
          <strong>${escapeHTML(incident.owner)}</strong>
          <p>${escapeHTML(incident.action)}</p>
        </div>
        <div class="analysis-field analysis-field--wide">
          <span>Revisión humana obligatoria</span>
          <ul>${analysis.humanReview.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="warning-box">
        La IA no decide. Solo propone una clasificación orientativa revisable por el equipo directivo.
      </div>
    </article>
  `;
}

function renderTeacherFeed() {
  const feed = document.querySelector("#teacherFeed");
  feed.innerHTML = incidents
    .slice(0, 5)
    .map(
      (incident) => `
      <article class="feed-item">
        <div class="feed-item__meta">
          ${priorityTag(incident.priority)}
          <span class="tag">${escapeHTML(incident.category)}</span>
        </div>
        <strong>${escapeHTML(incident.title)}</strong>
        <p>${escapeHTML(incident.teacher)} · ${escapeHTML(incident.date)}</p>
      </article>
    `
    )
    .join("");
}

function renderDashboard() {
  renderSummary();
  renderKanban();
}

function renderPriorityMatrix() {
  document.querySelector("#priorityMatrix").innerHTML = `
    <div class="criteria-panel__summary">
      <div>
        <span>Ejemplo activo</span>
        <strong>Incidencia de convivencia en recreo</strong>
      </div>
      <p>Las señales activadas orientan la urgencia directiva sugerida. Dirección puede modificar cualquier criterio antes de actuar.</p>
    </div>
    <div class="criteria-panel__grid">
      ${priorityCriteria
        .map(
          (criterion) => `
          <article class="criterion-card ${criterion.active ? "is-active" : ""}">
            <span>${criterion.active ? "Activo" : "No activado"}</span>
            <strong>${escapeHTML(criterion.label)}</strong>
            <p>${escapeHTML(criterion.detail)}</p>
          </article>
        `
        )
        .join("")}
    </div>
    <p class="priority-matrix__note">
      Panel simulado. En una implantación real, estos criterios deberían aprobarse por el centro,
      auditarse y revisarse periódicamente.
    </p>
  `;
}

function renderWeeklyImpact() {
  document.querySelector("#weeklyImpactGrid").innerHTML = weeklyImpactMetrics
    .map(
      (metric) => `
      <article class="impact-metric">
        <strong>${escapeHTML(metric.value)}</strong>
        <span>${escapeHTML(metric.label)}</span>
        <small>${escapeHTML(metric.note)}</small>
      </article>
    `
    )
    .join("");
}

function renderResponsibleControl() {
  document.querySelector("#responsibleControl").innerHTML = `
    <div class="responsible-control__copy">
      <p class="panel-kicker">Centro de control responsable</p>
      <h3>La IA asiste, no sustituye</h3>
      <p>La IA no decide ni ejecuta actuaciones. Este panel simula controles mínimos de uso responsable antes de revisar o cerrar una actuación.</p>
    </div>
    <div class="responsible-control__grid">
      ${responsibleControlItems
        .map(
          (item) => `
          <article class="control-item control-item--${escapeHTML(item.tone)}">
            <span>${escapeHTML(item.label)}</span>
            <strong>${escapeHTML(item.value)}</strong>
          </article>
        `
        )
        .join("")}
    </div>
  `;
}

function renderSummary() {
  const openIncidents = incidents.filter((incident) => incident.state !== "finalizado").length;
  const highPriority = incidents.filter((incident) => ["Urgente", "Alta"].includes(incident.priority)).length;
  const drafts = incidents.filter((incident) => incident.state === "borrador").length;
  const overdue = incidents.filter((incident) => incident.state === "urgente").length;

  const metrics = [
    { label: "Entradas abiertas", value: openIncidents, note: "Pendientes de revisión", tone: "open" },
    { label: "Alta urgencia directiva", value: highPriority, note: "Sugeridas por análisis", tone: "urgent" },
    { label: "Borradores pendientes", value: drafts, note: "Listos para revisión", tone: "draft" },
    { label: "Tareas vencidas", value: overdue, note: "Seguimiento inmediato", tone: "risk" }
  ];

  document.querySelector("#summaryGrid").innerHTML = metrics
    .map(
      (metric) => `
      <article class="summary-card summary-card--${escapeHTML(metric.tone)}">
        <span>${escapeHTML(metric.label)}</span>
        <strong>${metric.value}</strong>
        <small>${escapeHTML(metric.note)}</small>
      </article>
    `
    )
    .join("");
}

function renderKanban() {
  const board = document.querySelector("#kanbanBoard");
  board.innerHTML = Object.entries(stateLabels)
    .map(([state, label]) => {
      const columnItems = incidents.filter((incident) => incident.state === state);
      return `
        <section class="kanban-column kanban-column--${escapeHTML(state)}" aria-label="${escapeHTML(label)}">
          <div class="kanban-column__header">
            <div>
              <span class="kanban-state-mark" aria-hidden="true"></span>
              <h3>${escapeHTML(label)}</h3>
            </div>
            <span class="kanban-count">${columnItems.length}</span>
          </div>
          <div class="kanban-list">
            ${columnItems.map(renderIncidentCard).join("")}
          </div>
        </section>
      `;
    })
    .join("");

  window.setTimeout(() => {
    incidents = incidents.map((incident) => ({ ...incident, isNew: false }));
  }, 2200);
}

function renderIncidentCard(incident) {
  const isExpanded = activeIncidentId === incident.id;
  const priorityClass = incident.priority.toLowerCase();
  return `
    <article class="incident-card incident-card--${escapeHTML(priorityClass)} ${incident.isNew ? "is-new" : ""}" data-incident-id="${escapeHTML(incident.id)}">
      <span class="incident-card__rail" aria-hidden="true"></span>
      <div class="incident-meta">
        ${priorityTag(incident.priority)}
        <span class="tag">Tipo detectado: ${escapeHTML(incident.category)}</span>
      </div>
      <h4>${escapeHTML(incident.title)}</h4>
      <div class="incident-card__facts">
        <span>Urgencia directiva sugerida: <strong>${escapeHTML(incident.priority)}</strong></span>
        <span>Documentos vinculados: <strong>${incident.analysis.documents.slice(0, 2).map(escapeHTML).join(" + ")}</strong></span>
        <span>Responsable sugerido: <strong>${escapeHTML(incident.owner)}</strong></span>
        <span>Estado de revisión humana: <strong>${escapeHTML(incident.analysis.status)}</strong></span>
      </div>
      <p>Acción recomendada: ${escapeHTML(incident.action)}</p>
      <div class="incident-card__footer">
        <span>${escapeHTML(incident.date)}</span>
        <span>${escapeHTML(incident.teacher)}</span>
      </div>
      <div class="incident-actions">
        <button type="button" class="js-view-analysis" data-id="${escapeHTML(incident.id)}">Ver análisis</button>
        <button type="button" class="js-generate-draft" data-id="${escapeHTML(incident.id)}">Generar borrador</button>
      </div>
      ${
        isExpanded
          ? `<div class="incident-detail">
              <strong>${escapeHTML(incident.analysis.status)}</strong>
              <span>${escapeHTML(incident.analysis.reason)}</span>
              <span>Documentos vinculados por el sistema: ${incident.analysis.documents.map(escapeHTML).join(", ")}</span>
              <span>Lectura para dirección: ${escapeHTML(incident.analysis.directiveReading)}</span>
              <div class="review-history">
                <p>Historial de revisión humana</p>
                ${buildReviewHistory(incident)
                  .map(
                    (item) => `
                    <span class="review-history__item review-history__item--${escapeHTML(item.status)}">
                      <strong>${escapeHTML(item.label)}</strong>
                      <em>${escapeHTML(item.detail)}</em>
                    </span>
                  `
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    </article>
  `;
}

function handleBoardAction(event) {
  const viewButton = event.target.closest(".js-view-analysis");
  const draftButton = event.target.closest(".js-generate-draft");

  if (viewButton) {
    const incident = incidents.find((item) => item.id === viewButton.dataset.id);
    if (!incident) return renderKanban();
    activeIncidentId = activeIncidentId === incident.id ? null : incident.id;
    renderAnalysis(incident);
    renderKanban();
    showToast("Análisis abierto en el panel de revisión.");
    return;
  }

  if (draftButton) {
    const incident = incidents.find((item) => item.id === draftButton.dataset.id);
    if (!incident) return renderKanban();
    generateDraft(inferDraftType(incident.type), incident);
    incidents = incidents.map((item) => (item.id === incident.id ? { ...item, state: "borrador" } : item));
    renderDashboard();
    showToast("Borrador contextual generado para revisión.");
    document.querySelector("#borradores").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
}

function renderAgents() {
  document.querySelector("#agentGrid").innerHTML = agents
    .map(
      (agent, index) => `
      <article class="agent-card agent-card--${escapeHTML(agent.code.toLowerCase())}">
        <div class="agent-card__top">
          <div>
            <span class="agent-card__index">0${index + 1}</span>
            <h3>${escapeHTML(agent.title)}</h3>
            <span class="status-chip status-chip--review">${escapeHTML(agent.status)}</span>
          </div>
          <span class="agent-mark">${escapeHTML(agent.code)}</span>
        </div>
        <p>${escapeHTML(agent.function)}</p>
        <div class="agent-card__example">
          <span>Ejemplo de salida</span>
          <p>${escapeHTML(agent.example)}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function renderDocuments() {
  const documentsGrid = document.querySelector("#documentsGrid");
  if (!documentsGrid) return;

  documentsGrid.innerHTML = documents
    .map(
      (doc) => `
      <article class="doc-card">
        <div class="doc-card__top">
          <div>
            <h3>${escapeHTML(doc.title)}</h3>
            <span class="tag">${escapeHTML(doc.scope)}</span>
          </div>
        </div>
        <p>${escapeHTML(doc.summary)}</p>
        <div class="doc-card__keywords">
          <span>Palabras clave</span>
          <div>${doc.keywords.map((keyword) => `<span class="tag">${escapeHTML(keyword)}</span>`).join("")}</div>
        </div>
        <div class="doc-card__usage">
          <span>Nivel de uso</span>
          <div class="usage-bar" aria-label="Nivel de uso ${doc.usage}%"><span style="width: ${doc.usage}%"></span></div>
        </div>
        ${
          doc.fragment
            ? `<div class="doc-card__application">
                <span>Fragmento institucional simulado</span>
                <p>${escapeHTML(doc.fragment)}</p>
                <span>Aplicación al caso</span>
                <p>${escapeHTML(doc.application)}</p>
              </div>`
            : ""
        }
      </article>
    `
    )
    .join("");
}

function initDraftOptions() {
  document.querySelectorAll(".draft-option").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".draft-option").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      generateDraft(button.dataset.draftType);
    });
  });
}

function inferDraftType(type) {
  if (type === "familias") return "familias";
  if (type === "coordinacion" || type === "tic" || type === "recursos") return "tarea";
  if (type === "convivencia") return "interna";
  if (type === "documentacion") return "acta";
  return "docente";
}

function generateDraft(type, incident) {
  document.querySelectorAll(".draft-option").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.draftType === type);
  });

  const context = incident
    ? {
        title: incident.title,
        owner: incident.owner,
        action: incident.action,
        docs: incident.analysis.documents.join(", ")
      }
    : {
        title: "la necesidad registrada",
        owner: "equipo directivo",
        action: "revisar la información aportada y definir los siguientes pasos",
        docs: "documentos institucionales relacionados"
      };

  const drafts = {
    docente: {
      title: "Respuesta a docente",
      body: `Gracias por trasladar ${context.title}. La dirección revisará la información aportada y contrastará el caso con ${context.docs}. Como siguiente paso, ${context.owner} valorará ${context.action.toLowerCase()} y comunicará el criterio acordado al equipo implicado.`
    },
    interna: {
      title: "Comunicación interna",
      body: `Se registra para revisión directiva la incidencia "${context.title}". Se propone que ${context.owner} coordine una actuación breve, documente los acuerdos y mantenga la trazabilidad de las medidas adoptadas. Esta comunicación no implica decisión automática.`
    },
    familias: {
      title: "Nota para familias",
      body: `Estimadas familias: el centro está revisando una situación relacionada con la organización y el uso adecuado de los canales de comunicación. En los próximos días se trasladarán orientaciones comunes por los cauces oficiales, una vez revisadas por el equipo directivo.`
    },
    acta: {
      title: "Acta breve",
      body: `Asunto: ${context.title}\nResponsable sugerido: ${context.owner}\nAcuerdos iniciales: revisar documentación vinculada, confirmar criterios de actuación y fijar seguimiento.\nEstado: pendiente de validación por el equipo directivo.`
    },
    tarea: {
      title: "Tarea para coordinación",
      body: `Crear tarea de seguimiento para ${context.owner}. Objetivo: ${context.action} Documentación de referencia: ${context.docs}. Plazo sugerido: 48 horas lectivas, sujeto a validación directiva.`
    }
  };

  const selected = drafts[type] || drafts.docente;
  document.querySelector("#draftOutput").innerHTML = `
    <span class="status-chip status-chip--draft">Borrador pendiente de revisión por el equipo directivo.</span>
    <h3>${escapeHTML(selected.title)}</h3>
    <p>${escapeHTML(selected.body)}</p>
  `;
}

function priorityTag(priority) {
  const className = `priority-tag--${priority.toLowerCase()}`;
  return `<span class="priority-tag ${className}">${escapeHTML(priority)}</span>`;
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initThreeBackground() {
  const canvas = document.querySelector("#ambientCanvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!canvas) return;

  if (!window.THREE) {
    initCanvasFallback(canvas, prefersReducedMotion);
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 6);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: false,
    preserveDrawingBuffer: true,
    powerPreference: "low-power"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const isSmall = window.innerWidth < 720;
  const particleCount = isSmall ? 42 : 76;
  const positions = [];
  const linePositions = [];

  for (let index = 0; index < particleCount; index += 1) {
    const x = (Math.random() - 0.5) * 8;
    const y = (Math.random() - 0.5) * 5;
    const z = (Math.random() - 0.5) * 2;
    positions.push(x, y, z);

    if (index > 0 && index % 2 === 0) {
      const previous = (index - 1) * 3;
      linePositions.push(positions[previous], positions[previous + 1], positions[previous + 2], x, y, z);
    }
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

  const particleMaterial = new THREE.PointsMaterial({
    color: 0x9fd1bc,
    size: isSmall ? 0.018 : 0.024,
    transparent: true,
    opacity: 0.68
  });

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));

  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x8eaebf,
    transparent: true,
    opacity: 0.16
  });

  const points = new THREE.Points(particleGeometry, particleMaterial);
  const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(points, lines);

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };

  window.addEventListener("resize", onResize, { passive: true });

  if (prefersReducedMotion) {
    renderer.render(scene, camera);
    markCanvasRendered(canvas, "three");
    return;
  }

  const animate = () => {
    if (!prefersReducedMotion) {
      points.rotation.y += 0.0008;
      points.rotation.x += 0.00035;
      lines.rotation.copy(points.rotation);
    }
    renderer.render(scene, camera);
    markCanvasRendered(canvas, "three");
    window.requestAnimationFrame(animate);
  };

  animate();
}

function markCanvasRendered(canvas, mode) {
  if (canvas.dataset.canvasChecked === "true") return;
  canvas.dataset.canvasChecked = "true";

  window.requestAnimationFrame(() => {
    try {
      const dataUrl = canvas.toDataURL("image/png");
      canvas.dataset.renderMode = mode;
      canvas.dataset.pixelSample = String(dataUrl.length);
      canvas.dataset.nonBlank = String(dataUrl.length > 1200);
    } catch (error) {
      canvas.dataset.renderMode = mode;
      canvas.dataset.pixelSample = error.message;
      canvas.dataset.nonBlank = "unknown";
    }
  });
}

function initCanvasFallback(canvas, prefersReducedMotion) {
  const context = canvas.getContext("2d");
  if (!context) {
    document.body.classList.add("three-fallback");
    return;
  }

  let points = [];
  let width = 0;
  let height = 0;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = width < 720 ? 38 : 68;
    points = Array.from({ length: count }, (_, index) => ({
      x: (index / count) * width + (Math.random() - 0.5) * 120,
      y: Math.random() * height,
      phase: Math.random() * Math.PI * 2
    }));
  };

  const draw = (time = 0) => {
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    context.strokeStyle = "rgba(142, 174, 191, 0.16)";
    context.fillStyle = "rgba(159, 209, 188, 0.62)";

    points.forEach((point, index) => {
      const y = prefersReducedMotion ? point.y : point.y + Math.sin(time * 0.00025 + point.phase) * 12;
      context.beginPath();
      context.arc(point.x, y, 1.4, 0, Math.PI * 2);
      context.fill();

      if (index > 0 && index % 2 === 0) {
        const previous = points[index - 1];
        const previousY = prefersReducedMotion ? previous.y : previous.y + Math.sin(time * 0.00025 + previous.phase) * 12;
        context.beginPath();
        context.moveTo(previous.x, previousY);
        context.lineTo(point.x, y);
        context.stroke();
      }
    });

    markCanvasRendered(canvas, "fallback-2d");
    if (!prefersReducedMotion) window.requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  draw();
}
