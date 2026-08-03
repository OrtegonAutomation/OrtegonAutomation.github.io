const profileConfig = {
  username: "OrtegonAutomation",
  name: "Camilo Andres Ortegon Cuevas",
  locationFallback: "Bogotá, Colombia",
  githubUrl: "https://github.com/OrtegonAutomation",
  linkedinUrl: "https://www.linkedin.com/in/camiloandresortegon",
  avatarUrl: "https://avatars.githubusercontent.com/u/231487489?v=4",
  featuredRepos: [
    {
      name: "petrokit",
      category: "Biblioteca Python",
      group: "data",
      summary:
        "Librería abierta para análisis de producción y transporte de hidrocarburos, con modelos IPR, VLP, flowlines y análisis nodal.",
      impact:
        "Convierte cálculos técnicos de ingeniería en una base reutilizable, documentada y verificable para análisis operativo.",
      stack: ["Python", "Ingeniería", "Tests", "Docs"],
    },
    {
      name: "SIGMA",
      category: "Mantenimiento industrial",
      group: "industrial",
      summary:
        "Plataforma web para modernizar la gestión de órdenes de mantenimiento, KPIs, backlog, actas y reportes de desempeño.",
      impact:
        "Lleva procesos de mantenimiento desde herramientas tradicionales hacia una experiencia web con indicadores y trazabilidad.",
      stack: ["Next.js", "Power BI", "Microsoft Graph", "PDF"],
    },
    {
      name: "CronogramaGreenLog",
      category: "Control de proyectos",
      group: "industrial",
      summary:
        "Dashboard cliente y panel administrativo para seguimiento ambiental con base de datos en tiempo real y reportes bajo demanda.",
      impact:
        "Transforma el control de avance en una operación consultable, actualizable y lista para comunicación ejecutiva.",
      stack: ["HTML", "Supabase", "ExcelJS", "Python"],
    },
    {
      name: "FIFOImplementation",
      category: "Sistema desktop",
      group: "desktop",
      summary:
        "Aplicación WPF para administrar archivos de datos con estrategia FIFO, monitoreo de almacenamiento y trazabilidad de borrado.",
      impact:
        "Automatiza retención, limpieza y auditoría de archivos para servidores o activos con límites operativos de almacenamiento.",
      stack: ["C#", ".NET", "WPF", "SQLite"],
    },
    {
      name: "idc-fieldsense",
      category: "Operación de campo",
      group: "industrial",
      summary:
        "Sistema con web admin, integración a Hostinger API y pipeline APK para habilitar captura y gestión de información en campo.",
      impact:
        "Conecta administración web, despliegue móvil e infraestructura para que la operación capture datos donde ocurren.",
      stack: ["JavaScript", "Flutter", "API", "APK"],
    },
    {
      name: "HIVEStrategy",
      category: "Transformación RH",
      group: "web",
      summary:
        "Plan y arquitectura para migrar una herramienta de Recursos Humanos desde Power Apps hacia una aplicación web moderna.",
      impact:
        "Aplica transformación digital a procesos internos con autenticación Microsoft, roles, Dataverse y flujos de aprobación.",
      stack: ["React", "Vite", "Azure AD", "Dataverse"],
    },
  ],
};

const fallbackDescriptions = {
  "OrtegonAutomation.github.io":
    "Portafolio personal publicado en GitHub Pages para presentar proyectos de automatización y transformación digital.",
  EDAHR:
    "Experiencia web pública vinculada a análisis, reporte o estructuración de información operativa.",
  "ih01-sap":
    "Interfaz orientada a consulta o soporte de flujo SAP IH01 dentro de procesos técnicos.",
  Proyectos:
    "Repositorio C# para ejercicios, prototipos y componentes de aprendizaje técnico.",
  Greenlog:
    "Producto web relacionado con gestión GreenLog y organización de flujos operativos.",
  "ava-website":
    "Sitio o producto web construido con Next.js para una experiencia digital moderna.",
  EDARHROcensa:
    "Aplicación web en TypeScript/Vite para flujos de información y operación.",
  Hiremind:
    "Analizador automático de hojas de vida orientado a reducir revisión manual en selección.",
  hiremindDev:
    "Repositorio de desarrollo para evolución técnica de la línea Hiremind.",
  presentaciones:
    "Repositorio HTML para presentaciones, entregables visuales y comunicación de proyectos.",
  "Modelo-Heuris":
    "Modelo analítico en Python con fases de generación sintética, limpieza, entrenamiento y evaluación.",
};

const languageLabels = {
  csharp: "C#",
  css: "CSS",
  html: "HTML",
  javascript: "JavaScript",
  jupyter: "Jupyter Notebook",
  python: "Python",
  typescript: "TypeScript",
};

const categoryLabels = {
  all: "Todos",
  industrial: "Industrial",
  data: "Datos",
  web: "Web",
  desktop: "Desktop",
  archive: "Archivo",
};

const stackBadgeLabels = {
  "Power BI": "BI",
  Python: "Py",
  Pandas: "Pd",
  "Scikit-learn": "SK",
  Jupyter: "Jp",
  "SQL Server": "SQL",
  "Power Apps": "PA",
  "Power Automate": "Au",
  Azure: "Az",
  SharePoint: "SP",
  "Excel / 365": "Ex",
  "SAP PM / MM": "SAP",
  "SAP PM/MM": "SAP",
  JavaScript: "JS",
  TypeScript: "TS",
  React: "R",
  "Next.js": "N",
  "C# / WPF": "C#",
  "C#": "C#",
  ".NET": ".N",
  Flutter: "Fl",
  Supabase: "Su",
  "HTML / CSS": "Hc",
  SQLite: "SQ",
  GitHub: "GH",
  Git: "Git",
};

const featuredGrid = document.querySelector("#featured-grid");
const repoGrid = document.querySelector("#repo-grid");
const repoStatus = document.querySelector("#repo-status");
const featuredTemplate = document.querySelector("#featured-card-template");
const repoTemplate = document.querySelector("#repo-card-template");
const filterButtons = document.querySelectorAll(".filter-button");
const scrollProgress = document.querySelector("#scroll-progress");

let activeFilter = "all";
let allOtherRepositories = [];

function formatDate(value) {
  if (!value) {
    return "Sin fecha";
  }

  return new Date(value).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatLanguage(language) {
  if (!language) {
    return "Repositorio";
  }

  const normalizedLanguage = language.toLowerCase();
  return languageLabels[normalizedLanguage] || language;
}

function getRepositoryDescription(repository) {
  return (
    repository.description ||
    fallbackDescriptions[repository.name] ||
    "Repositorio público disponible en GitHub."
  );
}

function getFeaturedConfig(repositoryName) {
  return profileConfig.featuredRepos.find(
    (featuredRepo) => featuredRepo.name.toLowerCase() === repositoryName.toLowerCase()
  );
}

function getRepositoryGroup(repository) {
  const featuredConfig = getFeaturedConfig(repository.name);

  if (featuredConfig) {
    return featuredConfig.group;
  }

  const name = repository.name.toLowerCase();
  const language = (repository.language || "").toLowerCase();

  if (name.includes("sigma") || name.includes("greenlog") || name.includes("field") || name.includes("sap")) {
    return "industrial";
  }

  if (language === "python" || name.includes("modelo") || name.includes("eda")) {
    return "data";
  }

  if (language === "c#" || language === "csharp" || name.includes("fifo") || name.includes("proyectos")) {
    return "desktop";
  }

  if (["typescript", "javascript", "html", "css"].includes(language)) {
    return "web";
  }

  return "archive";
}

function createChip(text) {
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = text;
  return chip;
}

function createStackBadge(label) {
  const badge = document.createElement("span");
  badge.className = "stack-badge";
  badge.textContent = stackBadgeLabels[label] || label.replace(/[^A-Za-z0-9#]/g, "").slice(0, 3).toUpperCase();
  badge.setAttribute("aria-hidden", "true");
  badge.title = label;
  return badge;
}

function hydrateStackBadges() {
  document.querySelectorAll(".stack-item").forEach((item) => {
    const icon = item.querySelector("img, .stack-ico");

    if (!icon) {
      return;
    }

    const label = item.querySelector("span:last-child")?.textContent?.trim() || item.textContent.trim();
    icon.replaceWith(createStackBadge(label));
  });
}

function setText(selector, value) {
  const element = document.querySelector(selector);

  if (element) {
    element.textContent = value;
  }
}

function updateProfile(profile) {
  const avatar = document.querySelector("#profile-avatar");

  if (avatar) {
    avatar.src = profile.avatar_url || profileConfig.avatarUrl;
    avatar.alt = `Foto de perfil de ${profile.name || profileConfig.name}`;
  }

  setText("#profile-location", profile.location || profileConfig.locationFallback);
}

function renderFeatured(repositoriesByName) {
  featuredGrid.innerHTML = "";

  profileConfig.featuredRepos.forEach((featuredRepo, index) => {
    const repository = repositoriesByName.get(featuredRepo.name.toLowerCase());
    const clone = featuredTemplate.content.firstElementChild.cloneNode(true);
    const stack = clone.querySelector(".project-stack");

    clone.dataset.group = featuredRepo.group;
    clone.querySelector(".project-index").textContent = String(index + 1).padStart(2, "0");
    clone.querySelector(".project-kicker").textContent = featuredRepo.category;
    clone.querySelector("h3").textContent = repository?.name || featuredRepo.name;
    clone.querySelector(".project-description").textContent = featuredRepo.summary;
    clone
      .querySelector(".project-visual")
      .classList.add(`visual-${featuredRepo.name.toLowerCase()}`);
    clone.querySelector(".project-link").href =
      repository?.html_url || `${profileConfig.githubUrl}/${featuredRepo.name}`;

    featuredRepo.stack.forEach((item) => stack.appendChild(createChip(item)));
    featuredGrid.appendChild(clone);
  });

  observeReveals();
  bindInteractiveCards();
}

function getFilteredRepositories() {
  if (activeFilter === "all") {
    return allOtherRepositories;
  }

  return allOtherRepositories.filter((repository) => getRepositoryGroup(repository) === activeFilter);
}

function renderRepositories() {
  repoGrid.innerHTML = "";

  const repositories = getFilteredRepositories();
  const label = categoryLabels[activeFilter] || "Archivo";

  if (!repositories.length) {
    repoStatus.textContent = `No hay repositorios en la categoría ${label}.`;
    return;
  }

  repoStatus.textContent = `${repositories.length} proyectos visibles · filtro ${label}.`;

  for (const repository of repositories) {
    const group = getRepositoryGroup(repository);
    const clone = repoTemplate.content.firstElementChild.cloneNode(true);

    clone.dataset.group = group;
    clone.querySelector(".repo-language").textContent = formatLanguage(repository.language);
    clone.querySelector(".repo-category").textContent = categoryLabels[group] || "Archivo";
    clone.querySelector("h3").textContent = repository.name;
    clone.querySelector(".repo-description").textContent = getRepositoryDescription(repository);
    clone.querySelector(".repo-date").textContent = `Actualizado ${formatDate(repository.updated_at)}`;
    clone.querySelector(".repo-link").href = repository.html_url;

    repoGrid.appendChild(clone);
  }

  observeReveals();
  bindInteractiveCards();
}

function bindFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      renderRepositories();
    });
  });
}

function observeReveals() {
  const revealElements = document.querySelectorAll("[data-reveal]:not(.is-visible)");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealElements.forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${Math.min(index * 45, 220)}ms`);
    revealObserver.observe(element);
  });
}

function bindInteractiveCards() {
  document.querySelectorAll(".interactive-card:not([data-pointer-bound])").forEach((card) => {
    card.dataset.pointerBound = "true";

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      card.style.setProperty("--mx", `${x}%`);
      card.style.setProperty("--my", `${y}%`);
    });
  });
}

function bindScrollEffects() {
  let ticking = false;

  const updateScrollState = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

    document.documentElement.style.setProperty("--scroll", String(scrollTop));
    scrollProgress.style.width = `${progress}%`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateScrollState();
}

function bindNavSpy() {
  const links = [...document.querySelectorAll(".rail-nav a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) {
        return;
      }

      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    },
    {
      threshold: [0.22, 0.36, 0.5],
      rootMargin: "-18% 0px -55% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function bindHeroLayoutMode() {
  const heroLayout = document.querySelector(".hero-layout");

  if (!heroLayout) {
    return;
  }

  const updateHeroMode = () => {
    const heroWidth = heroLayout.getBoundingClientRect().width;
    const shouldCompact = heroWidth < 1080;
    const shouldMedium = heroWidth >= 1080 && heroWidth < 1450;

    heroLayout.classList.toggle("is-compact", shouldCompact);
    heroLayout.classList.toggle("is-medium", shouldMedium);
  };

  updateHeroMode();

  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(() => {
      updateHeroMode();
    });

    observer.observe(heroLayout);
  }

  window.addEventListener("resize", updateHeroMode, { passive: true });
}

async function loadPortfolio() {
  try {
    const [profileResponse, repositoriesResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${profileConfig.username}`),
      fetch(`https://api.github.com/users/${profileConfig.username}/repos?per_page=100&sort=updated`),
    ]);

    if (!profileResponse.ok || !repositoriesResponse.ok) {
      throw new Error("GitHub API unavailable");
    }

    const profile = await profileResponse.json();
    const repositories = await repositoriesResponse.json();
    const repositoriesByName = new Map(
      repositories.map((repository) => [repository.name.toLowerCase(), repository])
    );
    const featuredNames = new Set(
      profileConfig.featuredRepos.map((repository) => repository.name.toLowerCase())
    );

    allOtherRepositories = repositories.filter(
      (repository) => !featuredNames.has(repository.name.toLowerCase())
    );

    updateProfile(profile);
    renderFeatured(repositoriesByName);
    renderRepositories();
  } catch (error) {
    renderFeatured(new Map());
    repoStatus.textContent =
      "No fue posible cargar automáticamente GitHub en este momento. Los proyectos destacados siguen visibles.";
  }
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

bindFilters();
bindRoiCalculator();
bindScrollEffects();
bindNavSpy();
bindHeroLayoutMode();
bindInteractiveCards();
observeReveals();
hydrateStackBadges();
loadPortfolio();
