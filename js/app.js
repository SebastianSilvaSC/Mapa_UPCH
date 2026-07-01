const STATUS = {
  available: "Disponible",
  occupied: "Ocupado",
  soon: "Próx. libre",
  unavailable: "No disponible"
};

const MODE_COPY = {
  availability: {
    eyebrow: "Vista en tiempo real",
    title: "Disponibilidad de aulas",
    description: "Identifica aulas libres, ocupadas o próximas a liberarse antes de entrar al edificio.",
    sectionTitle: "Aulas útiles ahora"
  },
  schedule: {
    eyebrow: "Semana académica",
    title: "Mis horarios",
    description: "Revisa tus cursos de lunes a viernes y abre el aula exacta antes de llegar al edificio.",
    sectionTitle: "Horario semanal"
  },
  location: {
    eyebrow: "Orientacion para nuevos estudiantes",
    title: "Ubicación de edificios",
    description: "Ubica primero el edificio en el campus y luego abre sus pisos para encontrar el salón exacto.",
    sectionTitle: "Ubicación de edificios"
  },
  favorites: {
    eyebrow: "Accesos guardados",
    title: "Favoritos",
    description: "Guarda edificios y salónes que consultas seguido para encontrarlos rápido.",
    sectionTitle: "Guardados"
  },
  profile: {
    eyebrow: "Guía rápida",
    title: "Cómo usar el mapa",
    description: "Busca el código del salón, abre el edificio, cambia de piso y revisa su horario.",
    sectionTitle: "Ayuda para estudiantes"
  }
};

const buildings = [
  {
    code: "A",
    name: "Pab. Central",
    fullName: "Pabellón Central",
    color: "#0b78ff",
    sector: "Zona central del campus",
    reference: "Frente a caja y comedor principal",
    description: "Aulas administrativas y servicios principales.",
    floors: [
      {
        number: 1,
        reference: "Ingreso central, lado de caja",
        notes: "Aulas cerca del patio central y servicios academicos.",
        rooms: [
          room("A-101", STATUS.available, 12, 18, 30, 30, "Aula Teórica", 38),
          room("A-102", STATUS.occupied, 50, 18, 30, 30, "Aula Teórica", 40),
          room("A-103", STATUS.available, 12, 56, 30, 28, "Laboratorio", 32),
          room("A-104", STATUS.soon, 50, 56, 30, 28, "Aula Teórica", 40)
        ]
      }
    ]
  },
  simpleBuilding({
    code: "B",
    name: "Pab. Monge",
    fullName: "Pabellón Monge",
    color: "#0b78ff",
    sector: "Zona inferior izquierda",
    reference: "Cerca del ingreso peatonal y cafeteria",
    description: "Aulas del pabellón Monge.",
    floorNumber: 1,
    roomType: "Aula Teórica",
    capacity: 36
  }),
  simpleBuilding({
    code: "C",
    name: "R. Guerra",
    fullName: "Pabellón Roger Guerra García",
    color: "#0b78ff",
    sector: "Lado izquierdo inferior",
    reference: "Junto al polideportivo CEGA",
    description: "Aulas y ambientes académicos del pabellón Roger Guerra García.",
    floorNumber: 1,
    roomType: "Aula Teórica",
    capacity: 34
  }),
  simpleBuilding({
    code: "D",
    name: "Enfermería",
    fullName: "Enfermería ETM",
    color: "#0b78ff",
    sector: "Zona izquierda central",
    reference: "Sobre el polideportivo CEGA",
    description: "Ambientes de atención y aulas de apoyo ETM.",
    floorNumber: 1,
    roomType: "Ambiente de práctica",
    capacity: 24
  }),
  simpleBuilding({
    code: "E",
    name: "V. Alzamora",
    fullName: "V. Alzamora",
    color: "#0b78ff",
    sector: "Lado izquierdo del campus",
    reference: "Debajo del bloque G y frente al patio central",
    description: "Aulas del bloque V. Alzamora.",
    floorNumber: 1,
    roomType: "Aula Teórica",
    capacity: 38
  }),
  simpleBuilding({
    code: "F",
    name: "WU",
    fullName: "Edificio WU",
    color: "#0b78ff",
    sector: "Lado izquierdo del campus",
    reference: "Junto a la calle Vargas Machuca",
    description: "Aulas del edificio WU.",
    floorNumber: 1,
    roomType: "Aula Teórica",
    capacity: 36
  }),
  {
    code: "G",
    name: "Aulas",
    fullName: "Edificio G - Aulas",
    color: "#1f2937",
    sector: "Lado izquierdo del campus",
    reference: "Junto al Auditorio Hernan Torres",
    description: "Bloque de aulas teoricas y auditorio.",
    floors: [
      {
        number: 1,
        reference: "Primer nivel, ingreso por pasillo lateral",
        notes: "Salones G-101 a G-106. El auditorio queda al centro del bloque.",
        rooms: [
          room("G-101", STATUS.available, 8, 12, 28, 30, "Aula Teórica", 40),
          room("G-102", STATUS.occupied, 42, 12, 24, 30, "Aula Teórica", 40),
          room("G-103", STATUS.available, 70, 12, 22, 30, "Aula Teórica", 36),
          room("G-104", STATUS.available, 8, 58, 28, 28, "Aula Teórica", 40),
          room("G-105", STATUS.soon, 42, 58, 24, 28, "Aula Teórica", 40),
          room("G-106", STATUS.available, 70, 58, 22, 28, "Aula Teórica", 36)
        ]
      },
      {
        number: 2,
        reference: "Segundo nivel, sobre el auditorio",
        notes: "Aulas G-201 a G-205. Ideal revisar código antes de subir.",
        rooms: [
          room("G-201", STATUS.available, 8, 14, 28, 32, "Aula Teórica", 42),
          room("G-202", STATUS.available, 42, 14, 24, 32, "Aula Teórica", 40),
          room("G-203", STATUS.occupied, 70, 14, 22, 32, "Aula Teórica", 36),
          room("G-204", STATUS.unavailable, 8, 60, 28, 26, "Aula Teórica", 40),
          room("G-205", STATUS.available, 42, 60, 24, 26, "Aula Teórica", 40)
        ]
      },
      {
        number: 3,
        reference: "Tercer nivel, ala norte",
        notes: "Aulas G-301 a G-304. Revisa disponibilidad antes de ingresar.",
        rooms: [
          room("G-301", STATUS.soon, 8, 16, 28, 30, "Aula Teórica", 38),
          room("G-302", STATUS.available, 42, 16, 24, 30, "Aula Teórica", 40),
          room("G-303", STATUS.available, 70, 16, 22, 30, "Aula Teórica", 36),
          room("G-304", STATUS.occupied, 8, 60, 28, 26, "Aula Teórica", 40)
        ]
      }
    ]
  },
  simpleBuilding({
    code: "H",
    name: "Veterinaria",
    fullName: "Veterinaria",
    color: "#0b78ff",
    sector: "Parte superior izquierda",
    reference: "Frente a la calle De La Vega",
    description: "Ambientes académicos y aulas de veterinaria.",
    floorNumber: 1,
    roomType: "Aula Especializada",
    capacity: 30
  }),
  {
    code: "I",
    name: "Biblioteca",
    fullName: "Biblioteca",
    color: "#4f2db9",
    sector: "Parte superior central",
    reference: "Entre Veterinaria y FASPA",
    description: "Salas de lectura, cubículos y ambientes de estudio.",
    floors: [
      {
        number: 2,
        reference: "Segundo nivel de Biblioteca",
        notes: "Salas silenciosas y cubículos para trabajo individual.",
        rooms: [
          room("I-201", STATUS.soon, 10, 18, 36, 32, "Sala de estudio", 24),
          room("I-202", STATUS.available, 54, 18, 34, 32, "Sala de lectura", 30),
          room("I-203", STATUS.occupied, 10, 60, 36, 26, "Cubiculos", 12),
          room("I-204", STATUS.available, 54, 60, 34, 26, "Sala de lectura", 30)
        ]
      }
    ]
  },
  simpleBuilding({
    code: "J",
    name: "FASPA",
    fullName: "FASPA",
    color: "#0b78ff",
    sector: "Parte superior central",
    reference: "Entre Biblioteca y Medicina",
    description: "Aulas y ambientes de FASPA.",
    floorNumber: 1,
    roomType: "Aula Teórica",
    capacity: 34
  }),
  simpleBuilding({
    code: "K",
    name: "Medicina",
    fullName: "Medicina",
    color: "#0b78ff",
    sector: "Parte superior central derecha",
    reference: "Junto a FASPA y frente al LID",
    description: "Aulas y ambientes académicos de Medicina.",
    floorNumber: 1,
    roomType: "Aula Teórica",
    capacity: 36
  }),
  {
    code: "L",
    name: "LID",
    fullName: "LID",
    color: "#0c9448",
    sector: "Lado derecho del campus",
    reference: "Frente al patio central y comedor",
    description: "Laboratorios e innovación digital.",
    floors: [
      {
        number: 3,
        reference: "Tercer nivel del LID",
        notes: "Laboratorios de tecnologia y espacios de practica.",
        rooms: [
          room("L-301", STATUS.occupied, 10, 16, 36, 32, "Laboratorio", 28),
          room("L-302", STATUS.available, 54, 16, 34, 32, "Laboratorio", 28),
          room("L-303", STATUS.available, 10, 58, 36, 28, "Laboratorio", 28)
        ]
      }
    ]
  },
  {
    code: "M",
    name: "Centro Dental",
    fullName: "Centro Dental Docente",
    color: "#ef7d00",
    sector: "Extremo derecho del campus",
    reference: "Junto a Clinica Medica Cayetano Heredia",
    description: "Ambientes clínicos y aulas del centro dental.",
    floors: [
      {
        number: 1,
        reference: "Primer nivel, ingreso por el bloque dental",
        notes: "Aulas clinicas y consultorios docentes.",
        rooms: [
          room("M-101", STATUS.available, 10, 18, 36, 30, "Aula Clinica", 24),
          room("M-102", STATUS.occupied, 54, 18, 34, 30, "Consultorio", 12),
          room("M-103", STATUS.available, 10, 58, 36, 28, "Aula Clinica", 24)
        ]
      }
    ]
  }
];

function simpleBuilding({ code, name, fullName, color, sector, reference, description, floorNumber, roomType, capacity }) {
  return {
    code,
    name,
    fullName,
    color,
    sector,
    reference,
    description,
    floors: [
      {
        number: floorNumber,
        reference: `${fullName}, piso ${floorNumber}`,
        notes: `Salones ${code}-${floorNumber}01 a ${code}-${floorNumber}04 disponibles para consulta.`,
        rooms: [
          room(`${code}-${floorNumber}01`, STATUS.available, 8, 16, 28, 30, roomType, capacity),
          room(`${code}-${floorNumber}02`, STATUS.occupied, 42, 16, 24, 30, roomType, capacity),
          room(`${code}-${floorNumber}03`, STATUS.soon, 70, 16, 22, 30, roomType, Math.max(20, capacity - 4)),
          room(`${code}-${floorNumber}04`, STATUS.available, 8, 60, 28, 26, roomType, capacity)
        ]
      }
    ]
  };
}

function room(code, status, x, y, w, h, type, capacity) {
  return {
    code,
    status,
    x,
    y,
    w,
    h,
    type,
    capacity,
    equipment: type.includes("Laboratorio") ? "PCs, Proyector, Pizarra" : "Proyector, Pizarra, AC",
    image: "assets/images/aula-referencia-g101.png",
    schedule: buildSchedule(status)
  };
}

function buildSchedule(status) {
  if (status === STATUS.available) {
    return [
      slot("08:00 - 10:00", "Libre", "", STATUS.available),
      slot("10:00 - 12:00", "Matemática I", "Prof. Juan Pérez", STATUS.occupied),
      slot("12:00 - 14:00", "Libre", "", STATUS.available),
      slot("14:00 - 16:00", "Física I", "Prof. María Lopez", STATUS.occupied),
      slot("16:00 - 18:00", "Libre", "", STATUS.available)
    ];
  }

  if (status === STATUS.occupied) {
    return [
      slot("08:00 - 10:00", "Clase en curso", "Docente asignado", STATUS.occupied),
      slot("10:00 - 12:00", "Libre", "", STATUS.available),
      slot("12:00 - 14:00", "Quimica I", "Prof. Carlos Ruiz", STATUS.occupied),
      slot("14:00 - 16:00", "Libre", "", STATUS.available),
      slot("16:00 - 18:00", "Comunicacion", "Prof. Ana Torres", STATUS.occupied)
    ];
  }

  if (status === STATUS.soon) {
    return [
      slot("08:00 - 10:00", "Clase por terminar", "Docente asignado", STATUS.occupied),
      slot("10:00 - 12:00", "Libre", "", STATUS.available),
      slot("12:00 - 14:00", "Libre", "", STATUS.available),
      slot("14:00 - 16:00", "Estadistica", "Prof. Luis Ramos", STATUS.occupied),
      slot("16:00 - 18:00", "Libre", "", STATUS.available)
    ];
  }

  return [
    slot("08:00 - 10:00", "Mantenimiento", "Administracion", STATUS.unavailable),
    slot("10:00 - 12:00", "No disponible", "", STATUS.unavailable),
    slot("12:00 - 14:00", "Revision tecnica", "Soporte", STATUS.unavailable),
    slot("14:00 - 16:00", "No disponible", "", STATUS.unavailable),
    slot("16:00 - 18:00", "No disponible", "", STATUS.unavailable)
  ];
}

function slot(time, label, teacher, state) {
  return { time, label, teacher, state };
}

function course(start, end, name, room, teacher, type, color) {
  return { start, end, name, room, teacher, type, color };
}

const featuredCodes = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"];
const weeklySchedule = [
  {
    key: "monday",
    short: "Lun",
    label: "Lunes",
    courses: [
      course("08:00", "09:40", "Matemática I", "A-101", "Mg. Laura Rojas", "Teoría", "#0b78ff"),
      course("10:00", "11:40", "Comunicación Académica", "G-101", "Lic. Daniel Paredes", "Taller", "#0dae43")
    ]
  },
  {
    key: "tuesday",
    short: "Mar",
    label: "Martes",
    courses: [
      course("08:00", "09:40", "Programación I", "C-101", "Ing. Marco Salazar", "Laboratorio", "#5a28ff"),
      course("12:00", "13:40", "Tutoría Universitaria", "I-201", "Dra. Paula Cárdenas", "Seminario", "#ef9d00")
    ]
  },
  {
    key: "wednesday",
    short: "Mié",
    label: "Miércoles",
    courses: [
      course("09:00", "10:40", "Anatomía General", "K-101", "Dra. Vanessa Torres", "Teoría", "#e92c2c"),
      course("14:00", "15:40", "Inglés I", "B-101", "Prof. Luis Herrera", "Práctica", "#0b78ff")
    ]
  },
  {
    key: "thursday",
    short: "Jue",
    label: "Jueves",
    courses: [
      course("08:00", "09:40", "Estadística Aplicada", "A-103", "Mg. Renzo Vega", "Laboratorio", "#0dae43"),
      course("11:00", "12:40", "Psicología del Aprendizaje", "E-101", "Lic. Carmen Núñez", "Teoría", "#5a28ff")
    ]
  },
  {
    key: "friday",
    short: "Vie",
    label: "Viernes",
    courses: [
      course("10:00", "11:40", "Metodología de Estudio", "J-101", "Mg. Andrea Flores", "Taller", "#ef9d00"),
      course("15:00", "16:40", "Computación Básica", "F-101", "Ing. Sergio Ramos", "Laboratorio", "#0b78ff")
    ]
  }
];
const mapView = document.querySelector("#mapView");
const buildingView = document.querySelector("#buildingView");
const roomView = document.querySelector("#roomView");
const modePanel = document.querySelector("#modePanel");
const buildingList = document.querySelector("#buildingList");
const nearbyRooms = document.querySelector("#nearbyRooms");
const searchForm = document.querySelector(".search-card");
const searchInput = document.querySelector("#searchInput");
const clearSearch = document.querySelector("#clearSearch");
const searchResults = document.querySelector("#searchResults");
const showAll = document.querySelector("#showAll");
const showRooms = document.querySelector("#showRooms");
const floorTabs = document.querySelector("#floorTabs");
const floorPlan = document.querySelector("#floorPlan");
const floorRoomList = document.querySelector("#floorRoomList");
const floorInfoToggle = document.querySelector("#floorInfoToggle");
const floorInfoPanel = document.querySelector("#floorInfoPanel");
const buildingFavorite = document.querySelector("#buildingFavorite");
const roomFavorite = document.querySelector("#roomFavorite");
const filterButtons = document.querySelectorAll(".filter-button");
const hotspotButtons = document.querySelectorAll(".hotspot");
const navItems = document.querySelectorAll(".nav-item");

let selectedBuilding = buildings.find((building) => building.code === "G");
let selectedFloor = selectedBuilding.floors[0];
let selectedRoom = selectedFloor.rooms[0];
let currentMode = "availability";
let showEveryBuilding = false;
let showEveryRoom = false;
let floorInfoOpen = false;
let selectedScheduleDay = currentWeekdayKey();
const favorites = {
  buildings: new Set(),
  rooms: new Set()
};

function allRooms() {
  return buildings.flatMap((building) =>
    building.floors.flatMap((floor) =>
      floor.rooms.map((item) => ({ ...item, building, floor }))
    )
  );
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function currentWeekdayKey() {
  const weekdayIndex = new Date().getDay() - 1;
  return weeklySchedule[weekdayIndex]?.key || weeklySchedule[0].key;
}

function getScheduleDay(key) {
  return weeklySchedule.find((day) => day.key === key) || weeklySchedule[0];
}

function minutesFromTime(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function scheduleDuration(courses) {
  const minutes = courses.reduce((sum, item) => sum + minutesFromTime(item.end) - minutesFromTime(item.start), 0);
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!rest) return `${hours} h`;
  return `${hours} h ${rest} min`;
}

function scheduleRange(day) {
  return `${day.courses[0].start} - ${day.courses[day.courses.length - 1].end}`;
}

function statusClass(status) {
  return {
    [STATUS.available]: "available",
    [STATUS.occupied]: "occupied",
    [STATUS.soon]: "soon",
    [STATUS.unavailable]: "unavailable"
  }[status] || "unavailable";
}

function statusWeight(status) {
  return {
    [STATUS.available]: 0,
    [STATUS.soon]: 1,
    [STATUS.occupied]: 2,
    [STATUS.unavailable]: 3
  }[status] ?? 9;
}

function availableCount(building) {
  return building.floors.reduce(
    (sum, floor) => sum + floor.rooms.filter((item) => item.status === STATUS.available).length,
    0
  );
}

function roomCount(building) {
  return building.floors.reduce((sum, floor) => sum + floor.rooms.length, 0);
}

function nextFreeLabel(item) {
  const freeSlot = item.schedule.find((slotItem) => slotItem.state === STATUS.available);
  return freeSlot ? freeSlot.time : "Sin disponibilidad";
}

function startTime(range) {
  return range.split(" - ")[0] || range;
}

function nextBusySlot(item) {
  return item.schedule.find((slotItem) => slotItem.state === STATUS.occupied);
}

function currentRoomSlot(item) {
  return item.schedule.find((slotItem) => slotItem.state === item.status) || item.schedule[0];
}

function showView(name) {
  [mapView, buildingView, roomView].forEach((view) => view.classList.remove("active"));
  document.querySelector(`#${name}`).classList.add("active");
  refreshIcons();
}

function setMode(mode) {
  currentMode = mode;
  mapView.dataset.mode = mode;
  filterButtons.forEach((button) => {
    const label = button.dataset.filter;
    const isActive =
      (mode === "availability" && label === "Disponibilidad") ||
      (mode === "schedule" && label === "Horario") ||
      (mode === "location" && label.startsWith("Ubic"));
    button.classList.toggle("active", isActive);
  });
  renderModePanel();
  renderContextList();
}

function setActiveNav(nav) {
  navItems.forEach((item) => item.classList.toggle("active", item.dataset.nav === nav));
}

function renderModePanel() {
  const copy = MODE_COPY[currentMode] || MODE_COPY.availability;
  modePanel.innerHTML = `
    <div>
      <span>${copy.eyebrow}</span>
      <strong>${copy.title}</strong>
      <p>${copy.description}</p>
    </div>
  `;
}

function renderBuildings() {
  const visibleBuildings = showEveryBuilding
    ? buildings
    : featuredCodes.map((code) => buildings.find((building) => building.code === code));

  showAll.hidden = visibleBuildings.length >= buildings.length;
  buildingList.innerHTML = visibleBuildings
    .map((building) => `
      <button class="building-card${building.code === selectedBuilding.code ? " active" : ""}" type="button" data-building="${building.code}" style="--accent:${building.color}">
        <strong>${building.code}</strong>
        <span>${building.name}</span>
      </button>
    `)
    .join("");
}

function renderContextList() {
  const copy = MODE_COPY[currentMode] || MODE_COPY.availability;
  document.querySelector("#nearbyTitle").textContent = copy.sectionTitle;
  showRooms.hidden = ["schedule", "location", "favorites", "profile"].includes(currentMode);

  if (currentMode === "schedule") {
    renderScheduleOverview();
    return;
  }

  if (currentMode === "location") {
    renderLocationOverview();
    return;
  }

  if (currentMode === "favorites") {
    renderFavorites();
    return;
  }

  if (currentMode === "profile") {
    renderStudentGuide();
    return;
  }

  renderAvailabilityOverview();
}

function renderAvailabilityOverview() {
  const rooms = allRooms().sort((a, b) => a.code.localeCompare(b.code));
  const limit = showEveryRoom ? Number.POSITIVE_INFINITY : 2;
  const groups = [
    {
      key: "available",
      title: "Disponibles ahora",
      subtitle: "Aulas listas para estudiar, asesorías o una clase libre.",
      icon: "door-open",
      rooms: rooms.filter((item) => item.status === STATUS.available)
    },
    {
      key: "soon",
      title: "Próximas a liberarse",
      subtitle: "Útiles si puedes esperar unos minutos antes de ingresar.",
      icon: "clock-3",
      rooms: rooms.filter((item) => item.status === STATUS.soon)
    },
    {
      key: "occupied",
      title: "Clases en curso",
      subtitle: "Referencia rápida para estudiantes y docentes.",
      icon: "presentation",
      rooms: rooms.filter((item) => item.status === STATUS.occupied)
    }
  ];

  nearbyRooms.innerHTML = `
    <div class="availability-hub">
      <div class="availability-summary" aria-label="Resumen de disponibilidad">
        <div>
          <span>Libres</span>
          <strong>${groups[0].rooms.length}</strong>
        </div>
        <div>
          <span>Próx.</span>
          <strong>${groups[1].rooms.length}</strong>
        </div>
        <div>
          <span>Ocupadas</span>
          <strong>${groups[2].rooms.length}</strong>
        </div>
      </div>

      ${groups.map((group) => renderAvailabilityGroup(group, limit)).join("")}
    </div>
  `;
  refreshIcons();
}

function renderAvailabilityGroup(group, limit) {
  const visibleRooms = group.rooms.slice(0, limit);

  return `
    <section class="availability-group ${group.key}" aria-label="${group.title}">
      <div class="availability-group-heading">
        <span><i data-lucide="${group.icon}"></i></span>
        <div>
          <strong>${group.title}</strong>
          <small>${group.subtitle}</small>
        </div>
      </div>
      <div class="quick-room-list">
        ${visibleRooms.map((item) => renderQuickRoomCard(group.key, item)).join("")}
      </div>
    </section>
  `;
}

function renderQuickRoomCard(groupKey, item) {
  const busySlot = nextBusySlot(item);
  const freeSlot = item.schedule.find((slotItem) => slotItem.state === STATUS.available);
  const currentSlot = currentRoomSlot(item);
  const location = `Piso ${item.floor.number} · ${item.building.name}`;
  let headline = "Libre ahora";
  let detail = busySlot ? `Próxima clase: ${busySlot.label} · ${busySlot.time}` : "Sin clase programada";
  let action = "Ver aula";

  if (groupKey === "soon") {
    headline = freeSlot ? `Libre desde ${startTime(freeSlot.time)}` : "Por liberarse";
    detail = `${currentSlot.label}${currentSlot.teacher ? ` · ${currentSlot.teacher}` : ""}`;
    action = "Ver horario";
  }

  if (groupKey === "occupied") {
    headline = currentSlot.label;
    detail = `${currentSlot.time}${currentSlot.teacher ? ` · ${currentSlot.teacher}` : ""}`;
    action = "Ubicar";
  }

  return `
    <button class="quick-room-card ${groupKey}" type="button" data-room="${item.code}">
      <span class="quick-room-code">
        <strong>${item.code}</strong>
        <small>${location}</small>
      </span>
      <span class="quick-room-info">
        <strong>${headline}</strong>
        <small>${detail}</small>
      </span>
      <span class="quick-room-action">
        <small>${action}</small>
        <i data-lucide="chevron-right"></i>
      </span>
    </button>
  `;
}

function renderScheduleOverview() {
  const day = getScheduleDay(selectedScheduleDay);
  const roomDirectory = allRooms();

  nearbyRooms.innerHTML = `
    <div class="weekly-schedule">
      <div class="schedule-days" role="tablist" aria-label="Días de clase">
        ${weeklySchedule
          .map((item) => `
            <button class="schedule-day${item.key === day.key ? " active" : ""}" type="button" data-schedule-day="${item.key}" role="tab" aria-selected="${item.key === day.key}">
              <span>${item.short}</span>
              <strong>${item.label}</strong>
            </button>
          `)
          .join("")}
      </div>

      <section class="schedule-summary-panel" aria-label="Resumen del día seleccionado">
        <div>
          <span>${day.label}</span>
          <strong>${day.courses.length} cursos programados</strong>
        </div>
        <div class="schedule-summary-meta">
          <span><i data-lucide="clock-3"></i>${scheduleRange(day)}</span>
          <span><i data-lucide="timer"></i>${scheduleDuration(day.courses)}</span>
        </div>
      </section>

      <div class="course-list">
        ${day.courses
          .map((item, index) => {
            const roomInfo = roomDirectory.find((roomItem) => roomItem.code === item.room);
            const location = roomInfo
              ? `${roomInfo.building.fullName} · Piso ${roomInfo.floor.number}`
              : "Ubicación por confirmar";
            const status = roomInfo?.status || STATUS.unavailable;

            return `
              <button class="course-card" type="button" data-room="${item.room}" style="--accent:${item.color}">
                <span class="course-time">
                  <strong>${item.start}</strong>
                  <small>${item.end}</small>
                </span>
                <span class="course-marker" aria-hidden="true"><i>${index + 1}</i></span>
                <span class="course-content">
                  <span class="course-topline">
                    <strong>${item.name}</strong>
                    <em>${item.type}</em>
                  </span>
                  <span class="course-meta">
                    <span><i data-lucide="map-pin"></i>${item.room} · ${location}</span>
                    <span><i data-lucide="user-round"></i>${item.teacher}</span>
                  </span>
                </span>
                <span class="course-action">
                  <small class="${statusClass(status)}">${status}</small>
                  <i data-lucide="chevron-right"></i>
                </span>
              </button>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
  refreshIcons();
}

function renderLocationOverview() {
  nearbyRooms.innerHTML = buildings
    .map((building) => `
      <button class="nearby-room location-overview" type="button" data-building="${building.code}">
        <span class="nearby-icon location"><i data-lucide="building-2"></i></span>
        <span>
          <strong>${building.fullName}</strong>
          <small>${building.sector}<br>${building.reference}</small>
        </span>
        <span class="room-status">${availableCount(building)}/${roomCount(building)} libres</span>
      </button>
    `)
    .join("");
  refreshIcons();
}

function renderFavorites() {
  const savedRooms = allRooms().filter((item) => favorites.rooms.has(item.code));
  const savedBuildings = buildings.filter((building) => favorites.buildings.has(building.code));

  if (!savedRooms.length && !savedBuildings.length) {
    nearbyRooms.innerHTML = `
      <div class="empty-state">
        <i data-lucide="heart"></i>
        <strong>No tienes favoritos guardados</strong>
        <p>Abre un edificio o un salón y toca el corazon para guardarlo aquí.</p>
      </div>
    `;
    refreshIcons();
    return;
  }

  const buildingRows = savedBuildings.map((building) => `
    <button class="nearby-room location-overview" type="button" data-building="${building.code}">
      <span class="nearby-icon location"><i data-lucide="building-2"></i></span>
      <span>
        <strong>${building.fullName}</strong>
        <small>${building.sector}<br>${building.reference}</small>
      </span>
      <span class="room-status">Edificio</span>
    </button>
  `);

  const roomRows = savedRooms.map(({ building, floor, ...item }) => `
    <button class="nearby-room" type="button" data-room="${item.code}">
      <span class="nearby-icon ${statusClass(item.status)}"><i data-lucide="door-open"></i></span>
      <span>
        <strong>${item.code}</strong>
        <small>${item.type}<br>Piso ${floor.number} - ${building.name}</small>
      </span>
      <span class="room-status ${statusClass(item.status)}">${item.status}</span>
    </button>
  `);

  nearbyRooms.innerHTML = [...buildingRows, ...roomRows].join("");
  refreshIcons();
}

function renderStudentGuide() {
  nearbyRooms.innerHTML = `
    <div class="guide-list">
      <div><strong>1</strong><span>Busca el código del aula, por ejemplo G-101.</span></div>
      <div><strong>2</strong><span>Abre el edificio para ver el piso y la posición del salón.</span></div>
      <div><strong>3</strong><span>Revisa el horario para saber si esta libre u ocupado.</span></div>
      <div><strong>4</strong><span>Guarda el salón o edificio si lo usaras seguido.</span></div>
    </div>
  `;
}

function selectBuilding(code, floorNumber) {
  const nextBuilding = buildings.find((building) => building.code === code);
  if (!nextBuilding) return;

  selectedBuilding = nextBuilding;
  selectedFloor = floorNumber
    ? selectedBuilding.floors.find((floor) => floor.number === floorNumber) || selectedBuilding.floors[0]
    : selectedBuilding.floors[0];
  selectedRoom = selectedFloor.rooms[0];
  floorInfoOpen = false;

  hotspotButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.building === selectedBuilding.code);
  });

  renderBuildings();
  renderBuildingView();
  showView("buildingView");
}

function renderBuildingView(highlightCode) {
  document.querySelector("#buildingScreenTitle").textContent = selectedBuilding.fullName;
  updateFavoriteButtons();

  floorTabs.innerHTML = selectedBuilding.floors
    .map((floor) => `
      <button class="${floor.number === selectedFloor.number ? "active" : ""}" type="button" data-floor="${floor.number}">
        Piso ${floor.number}
      </button>
    `)
    .join("");

  floorPlan.innerHTML = `
    <div class="corridor corridor-horizontal"></div>
    <div class="corridor corridor-vertical"></div>
    ${selectedFloor.rooms
      .map((item) => `
        <button class="room-block ${statusClass(item.status)}${item.code === highlightCode ? " selected" : ""}" type="button" data-room="${item.code}" style="--x:${item.x}%; --y:${item.y}%; --w:${item.w}%; --h:${item.h}%;">
          <strong>${item.code}</strong>
          <span>${currentMode === "schedule" ? nextFreeLabel(item) : item.status}</span>
        </button>
      `)
      .join("")}
  `;

  floorRoomList.innerHTML = selectedFloor.rooms
    .map((item) => `
      <button class="floor-room" type="button" data-room="${item.code}">
        <span>
          <strong class="${statusClass(item.status)}">${item.code}</strong>
          <small>${item.type}<br>Capacidad: ${item.capacity} · Libre: ${nextFreeLabel(item)}</small>
        </span>
        <span class="room-status ${statusClass(item.status)}">${item.status}</span>
        <i data-lucide="chevron-right"></i>
      </button>
    `)
    .join("");

  renderFloorInfo();
  refreshIcons();
}

function renderFloorInfo() {
  const free = selectedFloor.rooms.filter((item) => item.status === STATUS.available).length;
  floorInfoToggle.classList.toggle("open", floorInfoOpen);
  floorInfoPanel.classList.toggle("open", floorInfoOpen);
  floorInfoPanel.innerHTML = `
    <div class="floor-info-grid">
      <div>
        <span>Edificio</span>
        <strong>${selectedBuilding.code}</strong>
      </div>
      <div>
        <span>Piso</span>
        <strong>${selectedFloor.number}</strong>
      </div>
      <div>
        <span>Aulas libres</span>
        <strong>${free}/${selectedFloor.rooms.length}</strong>
      </div>
    </div>
    <p>${selectedFloor.reference}. ${selectedFloor.notes}</p>
  `;
}

function selectRoom(code) {
  const found = allRooms().find((item) => item.code === code);
  if (!found) return;

  selectedBuilding = found.building;
  selectedFloor = found.floor;
  selectedRoom = found;

  document.querySelector("#roomHeaderTitle").textContent = selectedRoom.code;
  document.querySelector("#roomTitle").textContent = selectedRoom.code;
  document.querySelector("#roomType").textContent = selectedRoom.type;
  document.querySelector("#roomCapacity").textContent = `Capacidad: ${selectedRoom.capacity} personas`;
  document.querySelector("#roomLocation").textContent = `Piso ${selectedFloor.number} - ${selectedBuilding.fullName}`;
  document.querySelector("#roomEquipment").textContent = selectedRoom.equipment;
  document.querySelector("#roomImage").src = selectedRoom.image;
  document.querySelector("#roomStatusBadge").textContent = selectedRoom.status;
  document.querySelector("#roomStatusBadge").className = `floating-status ${statusClass(selectedRoom.status)}`;
  updateFavoriteButtons();

  document.querySelector("#scheduleList").innerHTML = selectedRoom.schedule
    .map((slotItem) => `
      <div class="schedule-slot ${slotItem.state === STATUS.available ? "free" : ""} ${statusClass(slotItem.state)}">
        <span class="time">${slotItem.time}</span>
        <span>
          <strong>${slotItem.label}</strong>
          ${slotItem.teacher ? `<small>${slotItem.teacher}</small>` : ""}
        </span>
        <em>${slotItem.state}</em>
      </div>
    `)
    .join("");

  showView("roomView");
}

function renderSearchResults(query) {
  const normalized = normalizeText(query.trim());
  clearSearch.classList.toggle("visible", normalized.length > 0);

  if (!normalized) {
    searchResults.classList.remove("visible");
    searchResults.innerHTML = "";
    return [];
  }

  const roomMatches = allRooms().filter((item) =>
    normalizeText(`${item.code} ${item.type} ${item.building.fullName} ${item.floor.number}`).includes(normalized)
  );
  const buildingMatches = buildings.filter((building) =>
    normalizeText(`${building.code} ${building.name} ${building.fullName} ${building.description}`).includes(normalized)
  );

  const roomHtml = roomMatches.slice(0, 5).map((item) => `
    <button class="result-item" type="button" data-room="${item.code}">
      <span class="result-code" style="--accent:${item.building.color}">${item.code.split("-")[0]}</span>
      <span>
        <strong>${item.code}</strong>
        <small>${item.type} - Piso ${item.floor.number}, ${item.building.name}</small>
      </span>
      <span class="result-status ${statusClass(item.status)}">${item.status}</span>
    </button>
  `);

  const buildingHtml = buildingMatches.slice(0, 3).map((building) => `
    <button class="result-item" type="button" data-building="${building.code}">
      <span class="result-code" style="--accent:${building.color}">${building.code}</span>
      <span>
        <strong>${building.fullName}</strong>
        <small>${building.description}</small>
      </span>
      <span class="result-status">Ver pisos</span>
    </button>
  `);

  searchResults.innerHTML = [...roomHtml, ...buildingHtml].join("") ||
    `<div class="result-empty"><strong>Sin resultados</strong><small>Prueba con el código del salón o edificio.</small></div>`;
  searchResults.classList.add("visible");
  return [...roomMatches, ...buildingMatches];
}

function updateFavoriteButtons() {
  buildingFavorite.classList.toggle("active", favorites.buildings.has(selectedBuilding.code));
  buildingFavorite.setAttribute("aria-pressed", String(favorites.buildings.has(selectedBuilding.code)));
  roomFavorite.classList.toggle("active", favorites.rooms.has(selectedRoom.code));
  roomFavorite.setAttribute("aria-pressed", String(favorites.rooms.has(selectedRoom.code)));
}

function toggleBuildingFavorite() {
  if (favorites.buildings.has(selectedBuilding.code)) {
    favorites.buildings.delete(selectedBuilding.code);
  } else {
    favorites.buildings.add(selectedBuilding.code);
  }
  updateFavoriteButtons();
  if (currentMode === "favorites") renderFavorites();
}

function toggleRoomFavorite() {
  if (favorites.rooms.has(selectedRoom.code)) {
    favorites.rooms.delete(selectedRoom.code);
  } else {
    favorites.rooms.add(selectedRoom.code);
  }
  updateFavoriteButtons();
  if (currentMode === "favorites") renderFavorites();
}

function openSearchTarget(target) {
  if (!target) return;
  if ("floors" in target) {
    selectBuilding(target.code);
  } else {
    selectRoom(target.code);
  }
}

buildingList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-building]");
  if (button) selectBuilding(button.dataset.building);
});

hotspotButtons.forEach((button) => {
  button.addEventListener("click", () => selectBuilding(button.dataset.building));
});

nearbyRooms.addEventListener("click", (event) => {
  const dayButton = event.target.closest("[data-schedule-day]");
  const roomButton = event.target.closest("[data-room]");
  const buildingButton = event.target.closest("[data-building]");

  if (dayButton) {
    selectedScheduleDay = dayButton.dataset.scheduleDay;
    renderScheduleOverview();
    return;
  }

  if (roomButton) selectRoom(roomButton.dataset.room);
  if (buildingButton) selectBuilding(buildingButton.dataset.building);
});

floorTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-floor]");
  if (!button) return;
  selectedFloor = selectedBuilding.floors.find((floor) => floor.number === Number(button.dataset.floor));
  selectedRoom = selectedFloor.rooms[0];
  floorInfoOpen = false;
  renderBuildingView();
});

floorPlan.addEventListener("click", (event) => {
  const button = event.target.closest("[data-room]");
  if (button) selectRoom(button.dataset.room);
});

floorRoomList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-room]");
  if (button) selectRoom(button.dataset.room);
});

searchInput.addEventListener("input", (event) => renderSearchResults(event.target.value));

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const matches = renderSearchResults(searchInput.value);
  openSearchTarget(matches[0]);
  if (matches.length) {
    searchInput.value = "";
    renderSearchResults("");
  }
});

searchResults.addEventListener("click", (event) => {
  const roomButton = event.target.closest("[data-room]");
  const buildingButton = event.target.closest("[data-building]");

  if (roomButton) selectRoom(roomButton.dataset.room);
  if (buildingButton) selectBuilding(buildingButton.dataset.building);

  if (roomButton || buildingButton) {
    searchInput.value = "";
    renderSearchResults("");
  }
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  renderSearchResults("");
  searchInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveNav("map");
    showView("mapView");
    if (button.dataset.filter === "Horario") setMode("schedule");
    else if (button.dataset.filter.startsWith("Ubic")) setMode("location");
    else setMode("availability");
  });
});

showAll.addEventListener("click", () => {
  showEveryBuilding = !showEveryBuilding;
  showAll.textContent = showEveryBuilding ? "Ver menos" : "Ver todos";
  renderBuildings();
});

showRooms.addEventListener("click", () => {
  showEveryRoom = !showEveryRoom;
  showRooms.textContent = showEveryRoom ? "Ver menos" : "Ver todos";
  renderContextList();
});

floorInfoToggle.addEventListener("click", () => {
  floorInfoOpen = !floorInfoOpen;
  renderFloorInfo();
});

buildingFavorite.addEventListener("click", toggleBuildingFavorite);
roomFavorite.addEventListener("click", toggleRoomFavorite);

document.querySelector("#backToMap").addEventListener("click", () => {
  showView("mapView");
  setActiveNav(currentMode === "schedule" ? "schedule" : "map");
});

document.querySelector("#backToBuilding").addEventListener("click", () => {
  renderBuildingView(selectedRoom.code);
  showView("buildingView");
});

document.querySelector("#showRoomOnPlan").addEventListener("click", () => {
  renderBuildingView(selectedRoom.code);
  showView("buildingView");
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const nav = item.dataset.nav;
    setActiveNav(nav);
    showView("mapView");

    if (nav === "search") {
      searchInput.focus();
      return;
    }

    if (nav === "schedule") {
      setMode("schedule");
      return;
    }

    if (nav === "favorites") {
      setMode("favorites");
      return;
    }

    if (nav === "profile") {
      setMode("profile");
      return;
    }

    setMode("availability");
  });
});

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

renderBuildings();
setMode("availability");
renderBuildingView();
updateFavoriteButtons();
refreshIcons();
