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
    const icon = item.querySelector("img");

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

bindFilters();
bindScrollEffects();
bindNavSpy();
bindHeroLayoutMode();
observeReveals();
hydrateStackBadges();
loadPortfolio();
