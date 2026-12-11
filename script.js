(() => {
  "use strict";

  document.body.classList.add("is-loading");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const originalText = new Map();

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    originalText.set(element.dataset.i18n, element.innerHTML);
  });

  const fr = {
    loader_status: "Chargement",
    nav_home: "Accueil",
    nav_about: "À propos",
    nav_experience: "Expérience",
    nav_projects: "Projets",
    nav_formation: "Formation",
    nav_contact: "Contact",
    hero_status: "Disponible pour de nouvelles opportunités",
    hero_subtitle: "Génie Digital & Intelligence Artificielle en Santé",
    hero_desc: "Je suis Haitam Tedbir, étudiant en Génie Digital et Intelligence Artificielle en Santé. Passionné par la technologie, l’IA, les réseaux, le DevOps et les solutions numériques, je développe continuellement mes compétences à travers des projets académiques, des stages et des expériences concrètes.",
    hero_cta_contact: "Me contacter",
    hero_scroll: "Défiler",
    about_tag: "À propos",
    about_title_1: "L’intelligence au service",
    about_title_2: "de la santé et au-delà",
    about_sub1: "Résumé professionnel",
    about_p1: "Étudiant motivé en Génie Digital & IA en Santé, je m’intéresse fortement à la technologie, au développement logiciel, au DevOps, à la virtualisation et à la cybersécurité. Mon parcours académique a renforcé mon esprit analytique et ma capacité à résoudre des problèmes complexes, tandis que mon expérience chez Decathlon a développé mon leadership, mon travail en équipe, ma communication et mon sens du service.",
    about_sub2: "Pourquoi travailler avec moi",
    about_p2: "J’apporte une approche analytique et structurée, portée par une réelle passion pour la compréhension des systèmes complexes. Rigoureux, curieux et pleinement investi, j’aime aller au-delà de la surface, relier les données et transformer les idées en solutions concrètes.",
    stat_roles: "Postes & stages",
    stat_projects: "Projets",
    stat_certs: "Certifications",
    stat_skills: "Compétences clés",
    expertise_title: "Domaines d’expertise",
    exp_html: "Structuration sémantique de pages web modernes et accessibles",
    exp_css: "Mise en forme, responsive design et animations d’interfaces",
    exp_js: "Développement d’interactions dynamiques côté client",
    exp_python: "Scripts, automatisation et projets en intelligence artificielle",
    exp_ml_title: "Machine Learning",
    exp_ml: "Conception de modèles prédictifs et traitement de données",
    exp_sec_title: "Sécurité réseau",
    exp_sec: "Durcissement et surveillance des infrastructures",
    exp_devops: "Virtualisation, administration de serveurs et pipelines CI/CD",
    exp_video: "Adobe Premiere Pro, After Effects, montage et sous-titrage",
    exp_cisco: "Switches, routeurs, Windows Server et supervision réseau",
    mesh_cat_web: "Web",
    mesh_cat_ai: "IA & Data",
    mesh_cat_infra: "Infra & Sécurité",
    mesh_cat_media: "Création",
    exp_tag: "Expérience",
    exp_title_1: "Un parcours diversifié en",
    exp_title_2: "tech, leadership & création",
    exp_sub: "Un parcours qui combine développement web, management d’équipe, création de contenu et support technique.",
    present: "Présent",
    remote: "À distance",
    type_internship: "Stage",
    type_job: "Emploi",
    type_freelance: "Freelance",
    job1_1: "Développement de pages web responsive avec HTML5, CSS3 et JavaScript",
    job1_2: "Conception et implémentation d’interfaces utilisateur modernes et responsives",
    job1_3: "Ajout de fonctionnalités interactives et d’éléments dynamiques en JavaScript",
    job1_4: "Amélioration de la structure, du style et de l’expérience utilisateur",
    job1_5: "Collaboration sur des projets web selon les bonnes pratiques front-end",
    job2_1: "Gestion d’une équipe en magasin et sur le rayon",
    job2_2: "Garantie de la sécurité des clients et des collaborateurs",
    job2_3: "Suivi des performances du rayon : chiffre d’affaires, marge, rentabilité, KPI et plans d’action",
    job2_4: "Accompagnement et formation des nouveaux collaborateurs, suivi de l’intégration et des compétences",
    job2_5: "Planification et animation des temps forts commerciaux et campagnes saisonnières",
    job3_title: "Monteur vidéo & Content Manager",
    job3_1: "Utilisation d’Adobe Premiere Pro et After Effects pour monter et enrichir les contenus",
    job3_2: "Ajout d’effets visuels, transitions, sous-titres et animations",
    job3_3: "Collaboration avec des équipes créatives pour produire des contenus de qualité",
    job3_4: "Optimisation des vidéos pour YouTube, Instagram et TikTok",
    job3_5: "Gestion des délais et organisation des fichiers pour une production efficace",
    job4_company: "Préfecture de Mohammedia",
    job4_1: "Support technique aux utilisateurs : diagnostic et résolution des incidents informatiques",
    job4_2: "Installation, configuration et maintenance des postes, imprimantes et périphériques",
    job4_3: "Diagnostic réseau et configuration de switchs et routeurs",
    job4_4: "Administration Windows Server : comptes, partages réseau et droits d’accès",
    job4_5: "Installation des applications et maintien de la conformité des systèmes",
    proj_tag: "Projets",
    proj_title_1: "Une sélection de travaux en",
    proj_title_2: "IA, santé & web",
    proj_sub: "Des projets académiques et numériques qui illustrent mes compétences techniques et ma capacité à construire des solutions concrètes.",
    status_progress: "En cours",
    status_done: "Terminé",
    proj1_desc: "Assistant de documentation médicale qui transforme l’audio d’une consultation en notes médicales structurées.",
    proj2_desc: "Préparation et structuration d’un dossier de marché public consacré à l’équipement médical.",
    proj3_desc: "Flowly est une application de gestion des tâches et des projets qui t’aide à organiser tes priorités, suivre ton avancement et respecter tes échéances grâce à une interface simple et intuitive.<br>Tes idées, tes priorités, ton rythme.",
    proj4_title: "Développement web responsive",
    proj4_desc: "Interface web moderne et responsive avec fonctionnalités interactives côté client et structure claire.",
    view_docs: "Voir la documentation",
    view_demo: "Voir la démonstration",
    edu_tag: "Formation",
    edu_title_1: "Parcours académique",
    edu_title_2: "& certifications",
    edu_sub: "Un parcours solide en technologies numériques et en intelligence artificielle, complété par des certifications reconnues.",
    edu_academic: "Formation académique",
    status_obtained: "Obtenu",
    edu1_title: "Génie Digital & IA en Santé",
    edu1_year: "4e année",
    edu1_tag1: "IA appliquée à la santé",
    edu1_tag2: "Projets académiques en IA & technologies de santé",
    edu1_act1: "Responsable communication, Apex Digital – UIB",
    edu1_act2: "Dossier de marché public MEDIPRO",
    edu1_act3: "Développement d’une solution basée sur l’IA",
    edu2_title: "Diplôme en Infrastructure Digitale",
    edu3_title: "Baccalauréat Sciences Physiques",
    edu3_school: "Lycée",
    cert_title: "Certifications professionnelles",
    cert1_desc: "Introduction aux fondamentaux de l’intelligence artificielle et à ses applications concrètes.",
    cert2_desc: "Panorama des techniques modernes d’IA et de leurs usages en entreprise.",
    cert3_desc: "Maîtrise des outils d’analyse web et du suivi de la performance digitale.",
    footer_cta_1: "Prêt à",
    footer_cta_2: "collaborer ?",
    footer_cta_desc: "Discutons de la façon dont je peux contribuer à vos projets digitaux, IA et développement web.",
    footer_bio: "Étudiant en Génie Digital & IA en Santé, passionné par la tech, l’intelligence artificielle et le développement web.",
    footer_links: "Liens rapides",
    footer_expertise: "Expertise",
    rights: "Tous droits réservés."
  };

  function setLanguage(language) {
    const selectedLanguage = language === "fr" ? "fr" : "en";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (selectedLanguage === "fr" && fr[key] !== undefined) {
        element.innerHTML = fr[key];
      } else if (originalText.has(key)) {
        element.innerHTML = originalText.get(key);
      }
    });

    document.documentElement.lang = selectedLanguage;
    document.querySelectorAll(".lang-btn").forEach((button) => {
      const isActive = button.dataset.lang === selectedLanguage;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    document.title = selectedLanguage === "fr"
      ? "Haitam Tedbir — Génie Digital & IA en Santé"
      : "Haitam Tedbir — Digital & AI in Healthcare";
    localStorage.setItem("portfolio-language", selectedLanguage);
  }

  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  const themeToggle = document.getElementById("themeToggle");

  function setTheme(theme) {
    const useLightTheme = theme === "light";
    document.body.classList.toggle("light-mode", useLightTheme);
    themeToggle.innerHTML = useLightTheme
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
    themeToggle.setAttribute("aria-label", useLightTheme ? "Use dark theme" : "Use light theme");
    localStorage.setItem("portfolio-theme", useLightTheme ? "light" : "dark");
  }

  themeToggle.addEventListener("click", () => {
    setTheme(document.body.classList.contains("light-mode") ? "dark" : "light");
  });

  setTheme(localStorage.getItem("portfolio-theme") || "dark");
  setLanguage(localStorage.getItem("portfolio-language") || "en");

  const loader = document.getElementById("loader");

  function dismissLoader() {
    loader.classList.add("loaded");
    document.body.classList.remove("is-loading");
  }

  window.addEventListener("load", () => window.setTimeout(dismissLoader, 350), { once: true });
  window.setTimeout(dismissLoader, 2200);

  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px" });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const counterElements = document.querySelectorAll("[data-count]");

  function animateCounter(element) {
    const target = Number(element.dataset.count) || 0;
    if (prefersReducedMotion) {
      element.textContent = String(target);
      return;
    }

    const startTime = performance.now();
    const duration = 900;

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.75 });
    counterElements.forEach((element) => counterObserver.observe(element));
  } else {
    counterElements.forEach(animateCounter);
  }

  const navLinks = [...document.querySelectorAll(".nav-link")];
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNavigation() {
    const targetLine = window.scrollY + window.innerHeight * 0.38;
    let currentSection = trackedSections[0];

    trackedSections.forEach((section) => {
      if (section.offsetTop <= targetLine) currentSection = section;
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentSection.id}`;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  const toTopButton = document.querySelector(".to-top");
  let scrollQueued = false;

  window.addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      updateActiveNavigation();
      toTopButton.classList.toggle("visible", window.scrollY > 700);
      scrollQueued = false;
    });
  }, { passive: true });

  updateActiveNavigation();
  toTopButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));

  const cursor = document.querySelector(".cursor");
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");

  if (window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion) {
    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let mouseX = ringX;
    let mouseY = ringY;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    }, { passive: true });

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }

    animateCursor();
    document.querySelectorAll("a, button, [data-tilt]").forEach((element) => {
      element.addEventListener("mouseenter", () => cursor.classList.add("is-active"));
      element.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
    });
  }

  const canvas = document.getElementById("webglCanvas");
  const context = canvas.getContext("2d");

  if (context && !prefersReducedMotion) {
    let width = 0;
    let height = 0;
    let points = [];

    function resizeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      points = Array.from({ length: Math.max(16, Math.min(38, Math.floor(width / 42))) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.4 + Math.random() * 1.15,
        speed: 0.08 + Math.random() * 0.18,
        drift: (Math.random() - 0.5) * 0.1
      }));
    }

    function drawCanvas() {
      context.clearRect(0, 0, width, height);
      const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim();
      context.fillStyle = accent;
      context.globalAlpha = 0.22;

      points.forEach((point) => {
        point.y -= point.speed;
        point.x += point.drift;
        if (point.y < -5) point.y = height + 5;
        if (point.x < -5) point.x = width + 5;
        if (point.x > width + 5) point.x = -5;
        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        context.fill();
      });

      context.globalAlpha = 1;
      requestAnimationFrame(drawCanvas);
    }

    resizeCanvas();
    drawCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
  }

  const demoModal = document.getElementById("demoModal");
  if (demoModal) {
    const demoVideo = demoModal.querySelector("video");
    let lastTrigger = null;
    const closeDemo = () => {
      demoVideo.pause();
      demoVideo.removeAttribute("src");
      demoVideo.load();
      demoModal.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    };
    document.querySelectorAll("[data-demo]").forEach((button) => {
      button.addEventListener("click", () => {
        lastTrigger = button;
        demoVideo.poster = button.dataset.poster || "";
        demoVideo.src = button.dataset.demo;
        demoModal.hidden = false;
        document.body.style.overflow = "hidden";
        demoVideo.play().catch(() => {});
        demoModal.querySelector(".demo-close").focus();
      });
    });
    demoModal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeDemo));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !demoModal.hidden) closeDemo();
    });
  }
})();
