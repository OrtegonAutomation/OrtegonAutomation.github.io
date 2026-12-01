"use strict";

/* ── Datos ────────────────────────────────────────────────────────
 * Los proyectos privados se describen sin enlazar el código (son de
 * clientes u operación interna). Solo se enlaza lo que es público:
 * repositorios abiertos o demos desplegadas.
 */
const profileConfig = {
  username: "OrtegonAutomation",
  name: "Camilo Andres Ortegon Cuevas",
  locationFallback: "Bogotá, Colombia",
  githubUrl: "https://github.com/OrtegonAutomation",
  avatarUrl: "https://avatars.githubusercontent.com/u/231487489?v=4",
};

const featuredProjects = [
  {
    name: "IDC FieldSense",
    repo: "idc-fieldsense",
    category: "Operación de campo",
    visibility: "private",
    summary:
      "Plataforma para capturar información donde ocurre la operación: app móvil Flutter, consola web de administración y API en VPS con extracción OCR por IA.",
    metrics: ["App + web + API", "OCR con Gemini", "APK firmado en CI"],
    stack: ["Flutter", "Node.js", "Supabase", "Gemini", "GitHub Actions"],
  },
  {
    name: "FIFO Cleanup",
    repo: "FIFOImplementation",
    category: "Sistema desktop · En producción",
    visibility: "private",
    summary:
      "Gestión FIFO del almacenamiento de servidores de monitoreo industrial: inventario, simulación, ejecución y bitácora auditable con alertas multicanal.",
    metrics: ["500 GB en < 60 s", "Hasta 5M archivos", "82/82 pruebas"],
    stack: ["C#", ".NET 8", "WPF", "MVVM", "SQLite"],
  },
  {
    name: "OCR Operativo",
    repo: "Proyectos",
    category: "Agente IA · Industria azucarera",
    visibility: "private",
    summary:
      "Bot de Telegram que convierte fotos de registros de fallas en datos estructurados y responde consultas en lenguaje natural citando la evidencia real.",
    metrics: ["OCR en < 40 s", "24 nodos n8n", "54/54 pruebas"],
    stack: ["n8n", "Gemini Vision", "Telegram", "Google Sheets"],
  },
  {
    name: "SIGMA",
    repo: "SIGMA",
    category: "Mantenimiento industrial",
    visibility: "private",
    summary:
      "Evolución web de Power Apps para órdenes de mantenimiento: KPIs de cumplimiento y backlog, consulta de OTs y acta mensual en PDF lista para firma.",
    metrics: ["Usuarios externos sin licencia", "Acta PDF automática", "Multi-dispositivo"],
    stack: ["Next.js", "Tailwind", "Recharts", "jsPDF", "Graph API"],
  },
  {
    name: "Viáticos OCR",
    repo: "facturas-viaticos",
    category: "PWA · Finanzas de campo",
    visibility: "private",
    summary:
      "El equipo de campo fotografía la factura, una Edge Function la lee con Gemini Flash y el administrador gestiona saldos y notificaciones desde un panel.",
    metrics: ["Cámara → dato", "RLS por usuario", "Instalable (PWA)"],
    stack: ["React", "Vite", "Supabase", "Gemini", "Resend"],
  },
  {
    name: "Minutia",
    repo: "minutia",
    category: "Productividad · IA",
    visibility: "private",
    summary:
      "Actas de reunión automáticas: la app graba, Whisper transcribe, un modelo resume según la plantilla y el PDF y DOCX llegan a Google Drive.",
    metrics: ["Audio → acta", "Plantillas por reunión", "PDF + DOCX"],
    stack: ["Expo", "Node.js", "n8n", "Whisper", "OpenAI"],
  },
  {
    name: "VCSTR",
    repo: "VCSTR",
    category: "Talento humano · ATS",
    visibility: "private",
    summary:
      "Sistema de vacantes y candidatos con autenticación dual (externos y SSO corporativo), datos en Dataverse y evaluación de hojas de vida con IA.",
    metrics: ["SSO + externos", "Criterios por vacante", "Análisis de CV con IA"],
    stack: ["Next.js", "Node.js", "Dataverse", "Entra ID", "Gemini"],
  },
  {
    name: "PetroKit",
    repo: "petrokit",
    category: "Biblioteca Python · Abierta",
    visibility: "public",
    summary:
      "Librería para ingeniería de producción y transporte de hidrocarburos: curvas IPR y VLP, pérdidas en flowlines y análisis nodal reproducible.",
    metrics: ["IPR · VLP · Nodal", "Probada con CI", "Licencia MIT"],
    stack: ["Python", "NumPy", "Pytest", "Docs"],
  },
];

/* Repos privados que no están en la galería pero sí en el archivo. */
const privateArchive = [
  {
    name: "HIVEStrategy",
    language: "TypeScript",
    group: "web",
    description:
      "Arquitectura y plan para migrar una herramienta de Recursos Humanos desde Power Apps a React con Azure AD, roles, Dataverse y aprobaciones secuenciales.",
  },
  {
    name: "Guardianes del Conocimiento",
    language: "TypeScript",
    group: "web",
    description:
      "Plataforma para priorizar cargos críticos por votación de criticidad y esfuerzo, con frontend estático y backend en VPS conectado a Dataverse.",
  },
  {
    name: "Extractor SAP PM Web",
    language: "TypeScript",
    group: "industrial",
    description:
      "Lee exportes de SAP PM en el navegador con un Web Worker, los normaliza en tablas consultables y los exporta listos para análisis.",
  },
  {
    name: "HireMind",
    language: "JavaScript",
    group: "ai",
    url: "https://hiremind.site",
    linkLabel: "Sitio",
    description: "Asistente de carrera con IA que analiza hojas de vida y sugiere mejoras frente a una vacante objetivo.",
  },
  {
    name: "Portafolio IDC 2026",
    language: "C# · Python",
    group: "ai",
    description:
      "Líneas de analítica predictiva gestionadas como Product Owner (Aspen Mtell, agentes, FIFO, OCR, vibración, energía) con documentación PMI y ADRs.",
  },
  {
    name: "Portafolio de 25 PoCs",
    language: "Python",
    group: "data",
    description:
      "Catálogo de pruebas de concepto reproducibles para energía: mantenimiento predictivo, integridad de ductos, emisiones, SAP PM y copilotos operativos.",
  },
  {
    name: "AVA Website",
    language: "TypeScript",
    group: "web",
    description: "Sitio corporativo multilenguaje en Next.js con despliegue continuo y SEO técnico.",
  },
  {
    name: "Flujo Plantas",
    language: "Power Automate",
    group: "data",
    description: "Asignación semanal automática de tareas desde Excel en SharePoint con notificaciones por correo.",
  },
];

/* Respaldo si la API pública de GitHub no responde. */
const publicFallback = [
  { name: "petrokit", language: "Python", description: "Biblioteca Python para ingeniería de producción de hidrocarburos." },
  { name: "ih01-sap", language: "HTML", description: "Interfaz de consulta y soporte para el flujo SAP IH01 dentro de procesos técnicos." },
  { name: "Modelo-Heuris", language: "Python", description: "Modelo analítico con fases de generación sintética, limpieza, entrenamiento y evaluación." },
  { name: "hiremindDev", language: "JavaScript", description: "Repositorio de desarrollo para la evolución técnica de HireMind." },
];

const publicDescriptions = Object.fromEntries(publicFallback.map((r) => [r.name.toLowerCase(), r.description]));
const hiddenPublic = new Set(["skills-introduction-to-github", "edahr", "presentaciones", "ortegonautomation.github.io"]);

const categoryLabels = {
  all: "Todos",
  industrial: "Industrial",
  ai: "IA",
  data: "Datos",
  web: "Web",
  desktop: "Desktop",
  private: "Privados",
};

const marqueeItems = [
  "Power BI", "Python", "Power Automate", "SAP PM", "Dataverse", "Next.js", "C# / .NET", "n8n", "Gemini",
  "SQL Server", "Flutter", "Supabase", "Aspen Mtell", "Power Apps", "Three.js", "Docker", "Microsoft Graph",
  "Scikit-learn", "React", "OpenAI", "Expo", "GitHub Actions", "SharePoint", "TypeScript",
];

/* ── Utilidades ─────────────────────────────────────────────────── */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function formatDate(value) {
  if (!value) {
    return "";
  }
  return new Date(value).toLocaleDateString("es-CO", { year: "numeric", month: "short" });
}

function getPublicGroup(repository) {
  const name = repository.name.toLowerCase();
  const language = (repository.language || "").toLowerCase();
  if (name.includes("sap") || name.includes("field") || name.includes("sigma")) return "industrial";
  if (name.includes("hiremind")) return "ai";
  if (language === "python" || name.includes("modelo") || name.includes("eda")) return "data";
  if (language === "c#") return "desktop";
  return "web";
}

/* ── Proyectos destacados ───────────────────────────────────────── */
function drawScreen(canvas, index, project) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const amber = "#f2b434";
  const blue = "#648ddc";
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(239,242,236,0.06)";
  for (let x = 0; x <= w; x += 28) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += 28) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  const seed = project.name.length * 7 + index * 13;
  const variant = index % 4;
  ctx.lineWidth = 3;
  if (variant === 0 || variant === 2) {
    // Curva + barras
    for (let k = 0; k < 14; k++) {
      const bh = 30 + ((seed * (k + 3)) % 120);
      ctx.fillStyle = k % 5 === 0 ? amber : "rgba(165,175,173,0.28)";
      ctx.fillRect(30 + k * 36, h - 30 - bh, 20, bh);
    }
    ctx.strokeStyle = variant ? blue : amber;
    ctx.beginPath();
    for (let k = 0; k <= 30; k++) {
      const x = 30 + k * 17;
      const y = 110 - Math.sin(k * 0.42 + index) * 34 - k * 1.6;
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  } else if (variant === 1) {
    // Nodos conectados
    const pts = Array.from({ length: 11 }, (_, k) => [60 + ((seed * (k + 1) * 37) % (w - 120)), 40 + ((seed * (k + 2) * 53) % (h - 80))]);
    ctx.strokeStyle = "rgba(100,141,220,0.55)";
    ctx.lineWidth = 1.5;
    pts.forEach((p, k) => {
      const q = pts[(k + 3) % pts.length];
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    });
    pts.forEach((p, k) => {
      ctx.fillStyle = k % 4 === 0 ? amber : "#eff2ec";
      ctx.beginPath(); ctx.arc(p[0], p[1], k % 4 === 0 ? 7 : 4, 0, Math.PI * 2); ctx.fill();
    });
  } else {
    // Anillo de progreso + filas
    ctx.strokeStyle = "rgba(239,242,236,0.12)";
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(130, h / 2, 80, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = amber;
    ctx.beginPath(); ctx.arc(130, h / 2, 80, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.6); ctx.stroke();
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = "rgba(165,175,173,0.25)";
      ctx.fillRect(260, 60 + k * 34, 260, 12);
      ctx.fillStyle = k % 2 ? blue : amber;
      ctx.fillRect(260, 60 + k * 34, 80 + ((seed * (k + 1)) % 180), 12);
    }
  }
}

function renderFeatured() {
  const track = $("#featured-grid");
  const template = $("#featured-card-template");
  track.innerHTML = "";

  featuredProjects.forEach((project, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.style.setProperty("--i", index);
    $(".screen-index", card).textContent = String(index + 1).padStart(2, "0");
    $(".project-kicker", card).textContent = project.category;
    const badge = $(".visibility-badge", card);
    badge.textContent = project.visibility === "public" ? "Público" : "Privado";
    badge.classList.add(project.visibility === "public" ? "is-public" : "is-private");
    $("h3", card).textContent = project.name;
    $(".project-description", card).textContent = project.summary;

    const metrics = $(".project-metrics", card);
    project.metrics.forEach((metric) => {
      const li = document.createElement("li");
      li.textContent = metric;
      metrics.appendChild(li);
    });

    const stack = $(".project-stack", card);
    project.stack.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = item;
      stack.appendChild(chip);
    });

    const link = $(".project-link", card);
    if (project.visibility === "public") {
      link.href = `${profileConfig.githubUrl}/${project.repo}`;
      link.innerHTML = 'Ver repositorio <span aria-hidden="true">↗</span>';
    } else if (project.demo) {
      link.href = project.demo;
      link.innerHTML = 'Ver demo <span aria-hidden="true">↗</span>';
    } else {
      link.replaceWith(Object.assign(document.createElement("span"), {
        className: "project-link is-locked",
        textContent: "Código bajo confidencialidad",
      }));
    }

    drawScreen($(".screen-canvas", card), index, project);
    track.appendChild(card);
  });

  const count = $("#gallery-count");
  if (count) count.textContent = `01 / ${String(featuredProjects.length).padStart(2, "0")}`;
}

/* ── Archivo ────────────────────────────────────────────────────── */
let activeFilter = "all";
let archiveItems = [];

function buildArchive(publicRepos) {
  const featuredRepos = new Set(featuredProjects.map((p) => p.repo.toLowerCase()));
  const privateItems = privateArchive.map((item) => ({
    name: item.name,
    language: item.language,
    description: item.description,
    group: item.group,
    visibility: "private",
    url: item.url || "",
    linkLabel: item.linkLabel || "",
    updated: "",
  }));
  const publicItems = publicRepos
    .filter((repo) => !hiddenPublic.has(repo.name.toLowerCase()))
    .filter((repo) => !featuredRepos.has(repo.name.toLowerCase()))
    .map((repo) => ({
      name: repo.name,
      language: repo.language || "Repositorio",
      description: repo.description || publicDescriptions[repo.name.toLowerCase()] || "Repositorio público en GitHub.",
      group: getPublicGroup(repo),
      visibility: "public",
      url: repo.html_url || `${profileConfig.githubUrl}/${repo.name}`,
      linkLabel: "Abrir",
      updated: repo.updated_at || repo.pushed_at || "",
    }));
  archiveItems = [...publicItems, ...privateItems];
}

function renderArchive() {
  const grid = $("#repo-grid");
  const status = $("#repo-status");
  const template = $("#repo-card-template");
  grid.innerHTML = "";

  const items = archiveItems.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "private") return item.visibility === "private";
    return item.group === activeFilter;
  });

  const privateCount = archiveItems.filter((i) => i.visibility === "private").length + featuredProjects.filter((p) => p.visibility === "private").length;
  const publicCount = archiveItems.filter((i) => i.visibility === "public").length + 1;
  status.textContent = `${items.length} visibles · ${publicCount} públicos · ${privateCount} privados · filtro ${categoryLabels[activeFilter]}`;

  items.forEach((item, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.style.setProperty("--i", index % 6);
    $(".repo-language", card).textContent = item.language;
    const badge = $(".visibility-badge", card);
    badge.textContent = item.visibility === "public" ? "Público" : "Privado";
    badge.classList.add(item.visibility === "public" ? "is-public" : "is-private");
    $("h3", card).textContent = item.name;
    $(".repo-description", card).textContent = item.description;
    $(".repo-date", card).textContent = item.updated ? `Actualizado ${formatDate(item.updated)}` : categoryLabels[item.group] || "";
    const link = $(".repo-link", card);
    if (item.url) {
      link.href = item.url;
      link.firstChild.textContent = `${item.linkLabel || "Abrir"} `;
    } else {
      link.replaceWith(Object.assign(document.createElement("span"), { className: "text-link is-locked", textContent: "Confidencial" }));
    }
    grid.appendChild(card);
  });

  observeReveals();
  bindTilt();
}

function bindFilters() {
  $$(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      $$(".filter-button").forEach((b) => {
        const on = b === button;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      renderArchive();
    });
  });
}

async function loadGitHub() {
  buildArchive(publicFallback);
  renderArchive();

  try {
    const [profileResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${profileConfig.username}`),
      fetch(`https://api.github.com/users/${profileConfig.username}/repos?per_page=100&sort=updated`),
    ]);
    if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub API");
    const profile = await profileResponse.json();
    const repos = await reposResponse.json();

    const avatar = $("#profile-avatar");
    if (avatar && profile.avatar_url) avatar.src = profile.avatar_url;
    if (profile.location) $("#profile-location").textContent = profile.location;

    if (Array.isArray(repos) && repos.length) {
      buildArchive(repos.filter((repo) => !repo.fork));
      renderArchive();
    }
  } catch (error) {
    /* El respaldo ya está pintado. */
  }
}

/* ── Marquee de tecnologías ─────────────────────────────────────── */
function renderMarquee() {
  const fill = (el, items) => {
    if (!el) return;
    const row = document.createElement("div");
    row.className = "marquee-row";
    [...items, ...items].forEach((label, i) => {
      const chip = document.createElement("span");
      chip.textContent = label;
      if (i % 5 === 0) chip.className = "is-hot";
      row.appendChild(chip);
    });
    el.appendChild(row);
  };
  const half = Math.ceil(marqueeItems.length / 2);
  fill($("#marquee-a"), marqueeItems.slice(0, half));
  fill($("#marquee-b"), marqueeItems.slice(half));
}

/* ── Revelado 3D al entrar y salir del viewport ─────────────────── */
let revealObserver = null;

function observeReveals() {
  const elements = $$("[data-reveal]:not([data-reveal-bound])");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("is-visible");
            el.classList.remove("is-past");
          } else if (el.dataset.reveal !== "soft") {
            // Sale por arriba: se inclina hacia atrás; sale por abajo: vuelve al estado inicial.
            const above = entry.boundingClientRect.top < 0;
            el.classList.toggle("is-past", above);
            el.classList.remove("is-visible");
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
  }
  elements.forEach((el) => {
    el.dataset.revealBound = "";
    revealObserver.observe(el);
  });
}

/* ── Contadores ─────────────────────────────────────────────────── */
function bindCounters() {
  const counters = $$("[data-count]");
  const run = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (prefersReduced || target === 0) {
      el.textContent = String(target);
      return;
    }
    const start = performance.now();
    const dur = 1600;
    const step = (now) => {
      const p = clamp((now - start) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          run(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => io.observe(el));
}

/* ── Inclinación 3D con el puntero ──────────────────────────────── */
function bindTilt() {
  if (!finePointer || prefersReduced) return;
  $$(".tilt:not([data-tilt-bound])").forEach((card) => {
    card.dataset.tiltBound = "";
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
      card.classList.remove("is-tilting");
    });
  });
}

function bindMagnetic() {
  if (!finePointer || prefersReduced) return;
  $$(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate3d(${x * 0.18}px, ${y * 0.28}px, 0)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}


/* ── Héroe: palabra rotativa en 3D ──────────────────────────────── */
function bindRotator() {
  const words = $$(".rotator b");
  if (!words.length) return;
  let i = 0;
  words[0].classList.add("is-active");
  if (prefersReduced) return;
  setInterval(() => {
    const prev = words[i];
    i = (i + 1) % words.length;
    prev.classList.remove("is-active");
    prev.classList.add("is-leaving");
    words[i].classList.remove("is-leaving");
    words[i].classList.add("is-active");
    setTimeout(() => prev.classList.remove("is-leaving"), 900);
  }, 2600);
}

/* ── Valor: mazo 3D guiado por scroll ───────────────────────────── */
const valueDeck = { section: null, cards: [], index: [], count: null, last: -1 };

function measureValueDeck() {
  const section = valueDeck.section;
  if (!section) return;
  if (prefersReduced) {
    section.classList.add("is-static");
    section.style.height = "";
    return;
  }
  // Cada tarjeta ocupa ~65% de la altura de pantalla de recorrido
  section.style.height = `${window.innerHeight * (1 + (valueDeck.cards.length - 1) * 0.65)}px`;
}

function updateValueDeck(vh) {
  const section = valueDeck.section;
  if (!section || prefersReduced) return;
  const rect = section.getBoundingClientRect();
  if (rect.bottom < -vh || rect.top > vh * 2) return;
  const total = rect.height - vh;
  const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
  const n = valueDeck.cards.length;
  const k = p * (n - 1);

  valueDeck.cards.forEach((card, i) => {
    const d = i - k;
    // Saliente: sube, gira y pasa junto a la cámara desvaneciéndose rápido.
    // Entrantes: apiladas detrás, más oscuras cuanto más lejos.
    const out = clamp(-d, 0, 1);
    const behind = clamp(d, 0, n);
    const x = -out * 40;
    const y = -behind * 26 - out * 140;
    const z = -behind * 150 + out * 260;
    const rx = out * 18;
    const ry = out * 24 + behind * -4;
    card.style.transform = `translate3d(${x}%, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    card.style.opacity = String(d < 0 ? clamp(1 - out * 2.4, 0, 1) : clamp(1 - behind * 0.3, 0, 1));
    card.style.visibility = d < -0.6 || d > 3.5 ? "hidden" : "";
    card.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
    card.style.filter = behind > 0.05 ? `brightness(${clamp(1 - behind * 0.25, 0.4, 1)})` : "";
  });

  const active = clamp(Math.round(k), 0, n - 1);
  if (active !== valueDeck.last) {
    valueDeck.last = active;
    valueDeck.index.forEach((li, i) => {
      li.classList.toggle("is-active", i === active);
      li.classList.toggle("is-past", i < active);
    });
    if (valueDeck.count) valueDeck.count.textContent = String(active + 1).padStart(2, "0");
  }
}

/* ── Servicios: la fila más cercana al centro se enciende ───────── */
let serviceRows = [];

function updateServices(vh) {
  serviceRows.forEach((row) => {
    const r = row.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) {
      row.style.setProperty("--a", "0");
      return;
    }
    const center = r.top + r.height / 2;
    // Meseta: la fila queda totalmente encendida en una franja amplia alrededor del centro
    const dist = Math.abs(center - vh * 0.5) / r.height;
    const a = prefersReduced ? 1 : clamp(1.3 - dist * 1.1, 0, 1);
    row.style.setProperty("--a", (a * a * (3 - 2 * a)).toFixed(3));
  });
}

/* ── Motor de scroll ────────────────────────────────────────────── */
const motion = {
  world: null,
  sections: [],
  gallery: null,
  track: null,
  cards: [],
  galleryDistance: 0,
  processItems: [],
  timeline: null,
  depthEls: [],
  lastY: window.scrollY,
  velocity: 0,
  ticking: false,
};

function useGalleryPin() {
  return !prefersReduced;
}

function measureGallery() {
  const gallery = motion.gallery;
  const track = motion.track;
  if (!gallery || !track) return;
  if (!useGalleryPin()) {
    gallery.classList.add("is-static");
    gallery.style.height = "";
    return;
  }
  // Recorrido = distancia entre el centro de la primera y la última tarjeta
  const cards = motion.cards;
  const distance = cards.length > 1 ? Math.max(0, cards[cards.length - 1].offsetLeft - cards[0].offsetLeft) : 0;
  motion.galleryDistance = distance;
  // Altura = viewport + recorrido horizontal (1 px vertical ≈ 1 px horizontal)
  gallery.style.height = `${window.innerHeight + distance}px`;
}

function updateGallery(vh) {
  const gallery = motion.gallery;
  if (!gallery || !useGalleryPin()) return null;
  const rect = gallery.getBoundingClientRect();
  const total = rect.height - vh;
  const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
  motion.track.style.transform = `translate3d(${-p * motion.galleryDistance}px, 0, 0)`;

  const vr = motion.gallery.getBoundingClientRect();
  const center = vr.left + vr.width / 2;
  let active = 0;
  let best = Infinity;
  motion.cards.forEach((card, i) => {
    const r = card.getBoundingClientRect();
    const d = (r.left + r.width / 2 - center) / window.innerWidth;
    const ad = Math.abs(d);
    card.style.setProperty("--d", d.toFixed(3));
    card.style.setProperty("--ad", Math.min(ad, 1.2).toFixed(3));
    card.classList.toggle("is-center", ad < 0.22);
    if (ad < best) {
      best = ad;
      active = i;
    }
  });
  const bar = $("#gallery-progress");
  if (bar) bar.style.transform = `scaleX(${p})`;
  const count = $("#gallery-count");
  if (count) count.textContent = `${String(active + 1).padStart(2, "0")} / ${String(motion.cards.length).padStart(2, "0")}`;
  return p;
}

function updateProcess() {
  const items = motion.processItems;
  for (let i = 0; i < items.length; i++) {
    const card = items[i].firstElementChild;
    const next = items[i + 1];
    let q = 0;
    if (next) {
      const a = items[i].getBoundingClientRect();
      const b = next.getBoundingClientRect();
      q = clamp(1 - (b.top - a.top) / Math.max(1, a.height), 0, 1);
    }
    card.style.setProperty("--q", q.toFixed(3));
  }
}

function updateTimeline(vh) {
  const tl = motion.timeline;
  if (!tl) return;
  const r = tl.getBoundingClientRect();
  const p = clamp((vh * 0.6 - r.top) / r.height, 0, 1);
  const fill = $("#timeline-fill");
  if (fill) fill.style.transform = `scaleY(${p})`;
}

function updateDepth(vh) {
  motion.depthEls.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const p = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1);
    el.style.setProperty("--p", p.toFixed(3));
    el.style.setProperty("--ap", Math.abs(p).toFixed(3));
  });
}

/* Posición continua en el mundo 3D: índice de isla + transición al final de cada bloque. */
function sceneProgress(vh) {
  const secs = motion.sections;
  if (!secs.length) return 0;
  const mid = window.scrollY + vh * 0.5;
  for (let i = 0; i < secs.length; i++) {
    const s = secs[i];
    const rect = s.el.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const bottom = top + rect.height;
    if (mid < bottom || i === secs.length - 1) {
      const t = clamp((mid - top) / Math.max(1, bottom - top), 0, 1);
      const next = secs[i + 1];
      if (!next || next.scene === s.scene) return s.scene;
      const blend = clamp((t - 0.72) / 0.28, 0, 1);
      return s.scene + (next.scene - s.scene) * blend;
    }
  }
  return 0;
}

let currentSectionTitle = "";

function updateNav(vh) {
  const links = $$(".rail-nav a");
  const mid = window.scrollY + vh * 0.4;
  let activeId = "top";
  let activeTitle = "Inicio";
  motion.sections.forEach((s) => {
    if (s.el.getBoundingClientRect().top + window.scrollY <= mid) {
      activeId = s.navId;
      activeTitle = s.el.dataset.title || activeTitle;
    }
  });
  links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`));
  if (activeTitle !== currentSectionTitle) {
    currentSectionTitle = activeTitle;
    const idx = links.findIndex((l) => l.getAttribute("href") === `#${activeId}`);
    const label = $("#mobile-section");
    if (label) label.textContent = `${String(Math.max(0, idx) + 1).padStart(2, "0")} · ${activeTitle}`;
  }
}

function onFrame() {
  motion.ticking = false;
  const vh = window.innerHeight;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - vh;
  const progress = max > 0 ? y / max : 0;

  motion.velocity = clamp(y - motion.lastY, -80, 80);
  motion.lastY = y;
  document.documentElement.style.setProperty("--velocity", motion.velocity.toFixed(1));

  const bar = $("#scroll-progress");
  if (bar) bar.style.transform = `scaleX(${progress})`;
  const meter = $("#rail-meter");
  if (meter) meter.style.transform = `scaleY(${progress})`;

  // Héroe: la cámara "se aleja" del contenido inicial
  const hero = clamp(y / (vh * 0.9), 0, 1);
  document.documentElement.style.setProperty("--hero", hero.toFixed(3));

  const galleryP = updateGallery(vh);
  updateValueDeck(vh);
  updateServices(vh);
  updateProcess();
  updateTimeline(vh);
  updateDepth(vh);
  updateNav(vh);

  if (motion.world) {
    motion.world.setProgress(sceneProgress(vh));
    if (galleryP !== null) motion.world.setGallery(galleryP);
  }
}

function requestFrame() {
  if (!motion.ticking) {
    motion.ticking = true;
    requestAnimationFrame(onFrame);
  }
}

function initMotion() {
  motion.gallery = $("#featured");
  motion.track = $("#featured-grid");
  motion.cards = $$(".project-card", motion.track);
  motion.processItems = $$(".process-step");
  motion.timeline = $("#timeline");
  motion.depthEls = $$("[data-depth]");
  valueDeck.section = $("#value");
  valueDeck.cards = $$("#value-deck .value-card");
  valueDeck.index = $$("#value-index li");
  valueDeck.count = $("#value-count");
  serviceRows = $$(".service-row");

  const navTargets = new Set($$(".rail-nav a").map((a) => a.getAttribute("href").slice(1)));
  let lastNav = "top";
  motion.sections = $$("[data-scene]").map((el) => {
    const id = el.id || "top";
    if (navTargets.has(id) || el.classList.contains("command-hero")) lastNav = el.classList.contains("command-hero") ? "top" : id;
    return { el, scene: Number(el.dataset.scene) || 0, navId: lastNav };
  });

  measureGallery();
  measureValueDeck();
  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      measureGallery();
      measureValueDeck();
      requestFrame();
    },
    { passive: true }
  );
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureGallery();
      requestFrame();
    });
  }
  onFrame();
}

function initWorld() {
  const canvas = $("#world");
  if (!canvas || typeof window.PortfolioScene !== "function") {
    document.documentElement.classList.add("no-webgl");
    return;
  }
  const world = window.PortfolioScene(canvas, { labels: featuredProjects.map((p) => p.name) });
  if (!world.ok) {
    document.documentElement.classList.add("no-webgl");
    return;
  }
  motion.world = world;
  document.documentElement.classList.add("has-webgl");

  if (finePointer) {
    window.addEventListener(
      "pointermove",
      (event) => {
        world.setPointer((event.clientX / window.innerWidth) * 2 - 1, -((event.clientY / window.innerHeight) * 2 - 1));
      },
      { passive: true }
    );
  }
}

/* ── Navegación móvil ───────────────────────────────────────────── */
function bindMobileNav() {
  const toggle = $(".menu-toggle");
  const nav = $("#site-nav");
  if (!toggle || !nav) return;
  const set = (open) => {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    $(".sr-only", toggle).textContent = open ? "Cerrar menú" : "Abrir menú";
  };
  toggle.addEventListener("click", () => set(!document.body.classList.contains("nav-open")));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") set(false);
  });
}

function finishIntro() {
  const done = () => document.documentElement.classList.add("is-loaded");
  if (prefersReduced) {
    done();
    return;
  }
  setTimeout(done, 650);
}

/* ── Calculadora: independiente vs. empleado directo ──────────
 * Parámetros de ley vigentes en Colombia para 2026.
 * Empleado: el presupuesto es el costo total, así que el salario
 * se despeja dividiendo por el factor de carga.
 * Independiente: el presupuesto son los honorarios; la seguridad
 * social la asume el contratista sobre un IBC del 40%.
 */
const legal2026 = {
  smmlv: 1750905,
  auxilioTransporte: 249095,
  topeAuxilio: 1750905 * 2,
  ibcIndependiente: 0.4,
  saludIndependiente: 0.125,
  pensionIndependiente: 0.16,
  topeIbc: 1750905 * 25,
  empleador: {
    pension: 0.12,
    salud: 0.085,
    caja: 0.04,
    sena: 0.02,
    icbf: 0.03,
  },
  prestaciones: {
    cesantias: 0.0833,
    interesesCesantias: 0.01,
    prima: 0.0833,
    vacaciones: 0.0417,
  },
};

const currencyFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

function formatCurrency(value) {
  return currencyFormatter.format(Math.round(value || 0));
}

function parseCurrencyInput(value) {
  const digits = String(value).replace(/\D/g, "");
  return digits ? Number(digits) : 0;
}

function formatThousands(value) {
  return new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(value);
}

/* Costo total para la empresa por cada peso de salario. El auxilio de
 * transporte no cotiza a seguridad social pero sí entra en las bases de
 * cesantías y prima, por eso se maneja aparte del factor multiplicativo. */
function computeEmployerFactors({ exonerado, arlRate }) {
  const { empleador, prestaciones } = legal2026;

  const sobreSalario =
    empleador.pension +
    empleador.caja +
    arlRate / 100 +
    (exonerado ? 0 : empleador.salud + empleador.sena + empleador.icbf);

  const sobreSalarioYAuxilio =
    prestaciones.cesantias + prestaciones.interesesCesantias + prestaciones.prima;

  return {
    salaryFactor: 1 + sobreSalario + sobreSalarioYAuxilio + prestaciones.vacaciones,
    auxilioFactor: 1 + sobreSalarioYAuxilio,
    sobreSalario,
    sobreSalarioYAuxilio,
  };
}

/* Costo total mensual para la empresa de un empleado con este salario.
 * El auxilio de transporte solo aplica hasta 2 SMMLV. */
function computeEmployeeCost(salary, options) {
  const factors = computeEmployerFactors(options);
  const { auxilioTransporte, topeAuxilio } = legal2026;
  const auxilio =
    options.incluirAuxilio && salary <= topeAuxilio ? auxilioTransporte : 0;

  return {
    salary,
    auxilio,
    total: salary * factors.salaryFactor + auxilio * factors.auxilioFactor,
    takeHome: salary + auxilio,
    factors,
  };
}

function buildEmployeeBreakdown(salary, auxilio, options) {
  const { empleador, prestaciones } = legal2026;
  const base = salary;
  const baseConAuxilio = salary + auxilio;
  const rows = [];

  rows.push({ label: "Salario base", value: salary });

  if (auxilio > 0) {
    rows.push({ label: "Auxilio de transporte", value: auxilio });
  }

  rows.push({ label: "Pensión empleador (12%)", value: base * empleador.pension });

  if (!options.exonerado) {
    rows.push({ label: "Salud empleador (8,5%)", value: base * empleador.salud });
    rows.push({ label: "SENA (2%)", value: base * empleador.sena });
    rows.push({ label: "ICBF (3%)", value: base * empleador.icbf });
  }

  rows.push({ label: "Caja de compensación (4%)", value: base * empleador.caja });
  rows.push({ label: `ARL (${options.arlRate}%)`, value: base * (options.arlRate / 100) });
  rows.push({ label: "Cesantías (8,33%)", value: baseConAuxilio * prestaciones.cesantias });
  rows.push({
    label: "Intereses de cesantías (1%)",
    value: baseConAuxilio * prestaciones.interesesCesantias,
  });
  rows.push({ label: "Prima de servicios (8,33%)", value: baseConAuxilio * prestaciones.prima });
  rows.push({ label: "Vacaciones (4,17%)", value: base * prestaciones.vacaciones });

  return rows;
}

function buildIndependentBreakdown(fee, arlRate) {
  const { ibcIndependiente, saludIndependiente, pensionIndependiente, smmlv, topeIbc } = legal2026;

  const ibc = Math.min(Math.max(fee * ibcIndependiente, smmlv), topeIbc);
  const salud = ibc * saludIndependiente;
  const pension = ibc * pensionIndependiente;
  const arl = ibc * (arlRate / 100);

  const totalContractorCost = salud + pension + arl;

  return {
    ibc,
    salud,
    pension,
    arl,
    totalContractorCost,
    net: fee - totalContractorCost,
    contractorRows: [
      { label: "IBC (40% del contrato)", value: ibc, muted: true },
      { label: "Salud 12,5% — la asumo yo", value: salud, muted: true },
      { label: "Pensión 16% — la asumo yo", value: pension, muted: true },
      { label: `ARL ${arlRate}% — la asumo yo`, value: arl, muted: true },
    ],
  };
}

function renderBreakdown(container, rows) {
  container.innerHTML = "";

  for (const row of rows) {
    const item = document.createElement("li");

    if (row.muted) {
      item.classList.add("is-muted");
    }

    const label = document.createElement("span");
    label.textContent = row.label;

    const value = document.createElement("b");
    value.textContent = row.value === 0 && row.muted ? "$0" : formatCurrency(row.value);

    item.append(label, value);
    container.appendChild(item);
  }
}

function bindRoiCalculator() {
  const form = document.querySelector("#roi-form");

  if (!form) {
    return;
  }

  const salaryInput = document.querySelector("#roi-salary");
  const salaryRange = document.querySelector("#roi-salary-range");
  const splitRange = document.querySelector("#roi-split");
  const splitValue = document.querySelector("#roi-split-value");
  const splitFlag = document.querySelector("#roi-split-flag");
  const arlInput = document.querySelector("#roi-arl");
  const arlIndInput = document.querySelector("#roi-arl-ind");
  const exoneradoInput = document.querySelector("#roi-exonerado");
  const transporteInput = document.querySelector("#roi-transporte");

  const empTotal = document.querySelector("#roi-emp-total");
  const empTake = document.querySelector("#roi-emp-take");
  const empBreakdown = document.querySelector("#roi-emp-breakdown");
  const indTotal = document.querySelector("#roi-ind-total");
  const indNet = document.querySelector("#roi-ind-net");
  const indBreakdown = document.querySelector("#roi-ind-breakdown");
  const delta = document.querySelector("#roi-delta");
  const deltaSub = document.querySelector("#roi-delta-sub");
  const deltaYear = document.querySelector("#roi-delta-year");
  const deltaPct = document.querySelector("#roi-delta-pct");
  const verdictNote = document.querySelector("#roi-verdict-note");

  const clampSalary = (value) => {
    const min = Number(salaryRange.min);
    const max = Number(salaryRange.max);
    return Math.min(Math.max(value, min), max);
  };

  const update = () => {
    const salary = clampSalary(parseCurrencyInput(salaryInput.value));
    const arlRate = Number(arlInput.value) || 0;
    const arlRateInd = Number(arlIndInput.value) || 0;
    const options = {
      exonerado: exoneradoInput.checked,
      incluirAuxilio: transporteInput.checked,
      arlRate,
    };

    /* La exoneración del Art. 114-1 solo cubre salarios bajo 10 SMMLV. */
    if (options.exonerado && salary >= legal2026.smmlv * 10) {
      options.exonerado = false;
      options.exoneracionAnulada = true;
    }

    const employee = computeEmployeeCost(salary, options);
    const employeeRows = buildEmployeeBreakdown(employee.salary, employee.auxilio, options);

    /* El ahorro bruto es toda la carga que desaparece. El deslizador
     * decide qué parte se queda la empresa y qué parte va a la tarifa. */
    const grossSaving = employee.total - employee.takeHome;
    const companyShare = Number(splitRange.value) / 100;
    const fee = employee.takeHome + grossSaving * (1 - companyShare);
    const companySaving = employee.total - fee;
    const pct = employee.total > 0 ? (companySaving / employee.total) * 100 : 0;

    const independent = buildIndependentBreakdown(fee, arlRateInd);

    splitValue.textContent = `${Math.round((1 - companyShare) * 100)}% / ${Math.round(
      companyShare * 100
    )}%`;

    /* Si el neto queda por debajo del salario nominal, la modalidad deja de
     * ser equivalente para mí: hay que decirlo en vez de esconderlo. */
    const netBelowSalary = independent.net < employee.takeHome;
    splitFlag.hidden = !netBelowSalary;

    if (netBelowSalary) {
      splitFlag.textContent = `Con este reparto mi neto (${formatCurrency(
        independent.net
      )}) queda por debajo del salario del cargo (${formatCurrency(
        employee.takeHome
      )}). El ahorro para la empresa sigue siendo real, pero la tarifa deja de ser equivalente para mí.`;
    }

    empTotal.textContent = formatCurrency(employee.total);
    empTake.textContent = formatCurrency(employee.takeHome);
    renderBreakdown(empBreakdown, employeeRows);

    indTotal.textContent = formatCurrency(fee);
    indNet.textContent = formatCurrency(independent.net);
    renderBreakdown(indBreakdown, [
      { label: "Honorarios mensuales", value: fee },
      { label: "Prestaciones sociales", value: 0, muted: true },
      { label: "Seguridad social empleador", value: 0, muted: true },
      { label: "Parafiscales (SENA, ICBF, caja)", value: 0, muted: true },
      ...independent.contractorRows,
    ]);

    delta.textContent = formatCurrency(companySaving);
    deltaYear.textContent = formatCurrency(companySaving * 12);
    deltaPct.textContent = `${pct.toFixed(0)}%`;
    deltaSub.textContent = `Por el mismo perfil, la empresa pasa de pagar ${formatCurrency(
      employee.total
    )} a ${formatCurrency(fee)} al mes. Mismo trabajo, sin nómina ni carga prestacional.`;

    const exoneracionNota = options.exoneracionAnulada
      ? ` La exoneración del Art. 114-1 no aplica porque el salario supera 10 SMMLV (${formatCurrency(
          legal2026.smmlv * 10
        )}).`
      : "";

    verdictNote.textContent = `Un salario de ${formatCurrency(
      employee.salary
    )} le cuesta realmente ${formatCurrency(
      employee.total
    )} al mes: sobre el salario van prestaciones, seguridad social del empleador y parafiscales. Ese recargo desaparece con un contrato de prestación de servicios, porque salud (12,5%), pensión (16%) y ARL las asumo yo sobre mi IBC de ${formatCurrency(
      independent.ibc
    )}.${exoneracionNota}`;
  };

  salaryInput.addEventListener("input", () => {
    const raw = parseCurrencyInput(salaryInput.value);
    salaryInput.value = raw ? formatThousands(raw) : "";
    salaryRange.value = String(clampSalary(raw));
    update();
  });

  salaryInput.addEventListener("blur", () => {
    const value = clampSalary(parseCurrencyInput(salaryInput.value));
    salaryInput.value = formatThousands(value);
    salaryRange.value = String(value);
    update();
  });

  salaryRange.addEventListener("input", () => {
    salaryInput.value = formatThousands(Number(salaryRange.value));
    update();
  });

  [splitRange, arlInput, arlIndInput, exoneradoInput, transporteInput].forEach((input) => {
    input.addEventListener("input", update);
    input.addEventListener("change", update);
  });

  form.addEventListener("submit", (event) => event.preventDefault());

  update();
}



/* ── Consola del agente: recorre las rutinas como si se ejecutaran ── */
function bindAgentConsole() {
  const items = $$("#routine-list li");
  const log = $("#agent-log");
  if (!items.length || !log) return;
  const logs = [
    ["consultando órdenes abiertas en SAP PM…", "brief enviado a 4 destinatarios"],
    ["revisando 38 alertas de la última hora…", "2 avisos propuestos, esperan aprobación"],
    ["leyendo adjunto factura_0193.pdf…", "registro creado y validado"],
    ["transcribiendo 42 min de audio…", "acta en Drive con 6 compromisos"],
    ["consolidando indicadores de la semana…", "informe publicado para el comité"],
  ];
  let i = 0;
  let timer = null;
  const paint = () => {
    items.forEach((li, k) => {
      li.classList.toggle("is-running", k === i);
      li.classList.toggle("is-done", k < i);
    });
  };
  const step = () => {
    const current = i;
    paint();
    log.textContent = `› ${logs[current][0]}`;
    setTimeout(() => {
      log.textContent = `✓ ${logs[current][1]}`;
    }, 1500);
    i = (i + 1) % items.length;
  };
  const start = () => {
    if (timer) return;
    step();
    timer = setInterval(step, 3000);
  };
  const stop = () => {
    clearInterval(timer);
    timer = null;
  };
  if (prefersReduced) {
    paint();
    log.textContent = `✓ ${logs[0][1]}`;
    return;
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => (entries[0].isIntersecting ? start() : stop()), { threshold: 0.2 }).observe($("#routine-list"));
  } else {
    start();
  }
}

/* ── Arranque ───────────────────────────────────────────────────── */
function init() {
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  renderFeatured();
  renderMarquee();
  bindFilters();
  bindRoiCalculator();
  bindMobileNav();
  bindAgentConsole();
  bindRotator();
  bindCounters();
  bindTilt();
  bindMagnetic();
  observeReveals();
  initWorld();
  initMotion();
  finishIntro();
  loadGitHub().then(() => {
    measureGallery();
    requestFrame();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
