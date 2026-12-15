"use strict";
/* Selector de idiomas ES/EN: diccionario propio, sin frameworks.
   Guarda la elección en localStorage y actualiza <html lang>. */
const TEXTS = {
  es: {
    navAbout: "Sobre mí", navPro: "Profesional", navContact: "Contacto",
    live: "EN DIRECTO",
    tagline: "Nacido en Madrid. Vive en Espartinas, Sevilla, España.",
    intro: "Arquitecto de software, DevOps, cloud y Kubernetes. También inteligencia artificial y fotografía. Esta es mi casa en la web: código propio, sin frameworks.",
    roleArch: "Arquitecto de software",
    seePro: "Ver sección profesional",
    photoCaption: "Alberto",
    aboutTitle: "Sobre mí",
    bornTitle: "Origen", bornText: "Nacido en Madrid, España.",
    homeTitle: "Donde vivo", homeText: "Espartinas, Sevilla, España.",
    interestsTitle: "Intereses",
    interestsText: "Tecnología, filosofía, ética, software como ser vivo y fotografía callejera.",
    proTitle: "Profesional",
    proNote: "Del diseño del sistema a producción: arquitectura, plataforma, despliegue y operación.",
    archTitle: "Arquitectura de software",
    archText: "Diseño de sistemas y decisiones técnicas: APIs, integración, modularidad y evolución del software sin perder de vista el mantenimiento.",
    devopsText: "Automatización de principio a fin: CI/CD, GitOps, observabilidad y despliegues repetibles, medibles y reversibles.",
    cloudText: "Plataformas en la nube e infraestructura como código: entornos reproducibles, seguridad y costes bajo control.",
    k8sText: "Contenedores y orquestación: despliegues, escalado, Helm y operación de servicios en clúster.",
    paraTitle: "La parafernalia",
    pipelineText: "código → build → test → imagen → despliegue → observabilidad",
    ubabiText: "ABI binaria universal: esquemas .ubabi, compilador, códecs y wrappers generados para C, Rust, Java, Ada y Go, con editor visual.",
    javaTitle: "IA con Java",
    javaText: "AI engineering con Java: informes y análisis semanales sobre cómo construir con IA de forma defensiva y verificable.",
    photoTitle: "Fotografía",
    photoText: "Portafolio fotográfico en Instagram: Espartinas y Sevilla, todas las fotos son mías.",
    contactTitle: "Contacto", emailLabel: "Correo",
    footer: "Hecha a mano: HTML, CSS y JS propios."
  },
  en: {
    navAbout: "About me", navPro: "Professional", navContact: "Contact",
    live: "LIVE",
    tagline: "Born in Madrid. Lives in Espartinas, Seville, Spain.",
    intro: "Software architect, DevOps, cloud and Kubernetes. Also artificial intelligence and photography. This is my home on the web: my own code, no frameworks.",
    roleArch: "Software architect",
    seePro: "See professional section",
    photoCaption: "Alberto",
    aboutTitle: "About me",
    bornTitle: "Origin", bornText: "Born in Madrid, Spain.",
    homeTitle: "Where I live", homeText: "Espartinas, Seville, Spain.",
    interestsTitle: "Interests",
    interestsText: "Technology, philosophy, ethics, software as a living being and street photography.",
    proTitle: "Professional",
    proNote: "From system design to production: architecture, platform, deployment and operations.",
    archTitle: "Software architecture",
    archText: "System design and technical decisions: APIs, integration, modularity and software evolution with maintainability always in sight.",
    devopsText: "End-to-end automation: CI/CD, GitOps, observability and repeatable, measurable, reversible deployments.",
    cloudText: "Cloud platforms and infrastructure as code: reproducible environments, security and costs under control.",
    k8sText: "Containers and orchestration: deployments, scaling, Helm and operating services on a cluster.",
    paraTitle: "The paraphernalia",
    pipelineText: "code → build → test → image → deploy → observability",
    ubabiText: "Universal binary ABI: .ubabi schemas, compiler, generated codecs and wrappers for C, Rust, Java, Ada and Go, with a visual editor.",
    javaTitle: "AI with Java",
    javaText: "AI engineering with Java: weekly reports and analysis on building with AI in a defensive, verifiable way.",
    photoTitle: "Photography",
    photoText: "Photographic portfolio on Instagram: Espartinas and Seville, all photos are mine.",
    contactTitle: "Contact", emailLabel: "Email",
    footer: "Handmade: my own HTML, CSS and JS."
  }
};

function setLanguage(lang) {
  const dict = TEXTS[lang] || TEXTS.es;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  try { localStorage.setItem("amf-lang", lang); } catch (e) { /* sin almacenamiento: no pasa nada */ }
}

document.querySelectorAll(".lang button").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

let initial = "es";
try {
  initial = localStorage.getItem("amf-lang") ||
    ((navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es");
} catch (e) { initial = "es"; }
setLanguage(initial);
document.getElementById("year").textContent = new Date().getFullYear();
