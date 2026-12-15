"use strict";
/* Selector de idiomas ES/EN: diccionario propio, sin frameworks.
   Guarda la elección en localStorage y actualiza <html lang>. */
const TEXTS = {
  es: {
    navAbout: "Sobre mí", navPro: "Profesional", navContact: "Contacto",
    live: "EN DIRECTO",
    tagline: "Nacido en Madrid, viviendo en Sevilla",
    intro: "Arquitecto de software, diseñando e implementando soluciones en tiempo real, carga y tráfico aéreo desde 1998.",
    roleArch: "Arquitecto de software",
    roleRealtime: "Tiempo real", roleProtocols: "Protocolos de comunicaciones", roleCargo: "Carga aérea", roleFlow: "Tráfico aéreo · flow", roleSince: "Desde 1998",
    seePro: "Ver sección profesional",
    photoCaption: "Alberto",
    aboutTitle: "Sobre mí",
    bornTitle: "Origen", bornText: "Nacido en Madrid, España.",
    homeTitle: "Donde vivo", homeText: "Sevilla, España.",
    interestsTitle: "Intereses",
    interestsText: "Tecnología, filosofía, ética, software como ser vivo y fotografía callejera.",
    proTitle: "Profesional",
    proNote: "Desde 1998, del tiempo real y los protocolos a la arquitectura, la plataforma y la operación en producción.",
    archTitle: "Arquitectura de software",
    archText: "Diseño de sistemas y decisiones técnicas: APIs, integración, modularidad y evolución del software sin perder de vista el mantenimiento.",
    devopsText: "Automatización de principio a fin: CI/CD, GitOps, observabilidad y despliegues repetibles, medibles y reversibles.",
    cloudText: "Plataformas en la nube e infraestructura como código: entornos reproducibles, seguridad y costes bajo control.",
    k8sText: "Contenedores y orquestación: despliegues, escalado, Helm y operación de servicios en clúster.",
    realtimeTitle: "Tiempo real y automáticos",
    realtimeText: "Mi oficio desde 1998: software que responde en plazo y sistemas automáticos que tienen que funcionar siempre, también cuando nadie está mirando.",
    protocolsTitle: "Protocolos de comunicaciones",
    protocolsText: "Diseño e implementación de protocolos: tramas, estados, tiempos y errores, para que sistemas distintos se entiendan sin ambigüedad.",
    stackTitle: "Lenguajes y plataformas",
    stackText: "C, C++, Java y Python sobre Linux, con BBDD relacionales y no relacionales. Programación orientada a objetos o procedural: la que pida el problema, no la moda.",
    dataTitle: "Mensajería, stream de datos y bucket S3",
    dataText: "Conocimientos de mensajería para desacoplar sistemas, procesamiento en stream de datos y almacenamiento en bucket S3: piezas de plataforma para mover, procesar y guardar datos con fiabilidad.",
    lakeTitle: "Data lakes, Iceberg y Parquet",
    lakeText: "Conocimientos de data lakes con tablas Iceberg y formato Parquet: almacenamiento analítico abierto, versionado y eficiente para consultar grandes volúmenes de datos.",
    cargoTitle: "Carga aérea",
    cargoText: "Software para el mundo de la carga aérea, donde cada kilo, cada plazo y cada documento cuentan, y la operación no espera.",
    flowTitle: "Tráfico aéreo · flow",
    flowText: "Software de flujo de tráfico aéreo: equilibrar demanda y capacidad para que el cielo fluya sin atascos, con datos y en tiempo real.",
    paraTitle: "El taller",
    paraText: "Casi tres décadas de oficio: del código que no puede llegar tarde al clúster que se despliega solo.",
    pipelineText: "señal → protocolo → tiempo real → build → despliegue → observabilidad",
    chipOop: "orientado a objetos", chipCargo: "carga aérea",
    chipMessaging: "mensajería", chipStreaming: "stream de datos", chipBucket: "bucket S3",
    timelineThen: "tiempo real, automáticos, protocolos, carga aérea y flow",
    timelineNowLabel: "hoy", timelineNow: "arquitectura, DevOps, cloud y Kubernetes",
    ubabiText: "ABI binaria universal: esquemas .ubabi, compilador, códecs y wrappers generados para C, Rust, Java, Ada y Go, con editor visual.",
    javaTitle: "IA con Java",
    javaText: "AI engineering con Java: informes y análisis semanales sobre cómo construir con IA de forma defensiva y verificable.",
    photoTitle: "Fotografía",
    photoText: "Portafolio fotográfico en Instagram: Sevilla, todas las fotos son mías.",
    contactTitle: "Contacto", emailLabel: "Correo",
    footer: "Hecha a mano: HTML, CSS y JS propios."
  },
  en: {
    navAbout: "About me", navPro: "Professional", navContact: "Contact",
    live: "LIVE",
    tagline: "Born in Madrid, living in Seville",
    intro: "Software architect, designing and implementing real-time, air cargo and air traffic solutions since 1998.",
    roleArch: "Software architect",
    roleRealtime: "Real-time", roleProtocols: "Communications protocols", roleCargo: "Air cargo", roleFlow: "Air traffic · flow", roleSince: "Since 1998",
    seePro: "See professional section",
    photoCaption: "Alberto",
    aboutTitle: "About me",
    bornTitle: "Origin", bornText: "Born in Madrid, Spain.",
    homeTitle: "Where I live", homeText: "Seville, Spain.",
    interestsTitle: "Interests",
    interestsText: "Technology, philosophy, ethics, software as a living being and street photography.",
    proTitle: "Professional",
    proNote: "Since 1998, from real-time systems and protocols to architecture, platform and operations in production.",
    archTitle: "Software architecture",
    archText: "System design and technical decisions: APIs, integration, modularity and software evolution with maintainability always in sight.",
    devopsText: "End-to-end automation: CI/CD, GitOps, observability and repeatable, measurable, reversible deployments.",
    cloudText: "Cloud platforms and infrastructure as code: reproducible environments, security and costs under control.",
    k8sText: "Containers and orchestration: deployments, scaling, Helm and operating services on a cluster.",
    realtimeTitle: "Real-time and automatic systems",
    realtimeText: "My trade since 1998: software that answers on deadline and automatic systems that have to keep working, even when nobody is watching.",
    protocolsTitle: "Communications protocols",
    protocolsText: "Protocol design and implementation: frames, states, timing and errors, so different systems understand each other without ambiguity.",
    stackTitle: "Languages and platforms",
    stackText: "C, C++, Java and Python on Linux, with relational and non-relational databases. Object-oriented or procedural programming: whichever the problem asks for, not the fashion.",
    dataTitle: "Messaging, data streaming and S3 buckets",
    dataText: "Knowledge of messaging to decouple systems, data-stream processing and S3 bucket storage: platform pieces for moving, processing and storing data reliably.",
    lakeTitle: "Data lakes, Iceberg and Parquet",
    lakeText: "Knowledge of data lakes with Iceberg tables and the Parquet format: open, versioned and efficient analytical storage for querying large volumes of data.",
    cargoTitle: "Air cargo",
    cargoText: "Software for the air cargo world, where every kilo, every deadline and every document counts, and operations do not wait.",
    flowTitle: "Air traffic · flow",
    flowText: "Air traffic flow software: balancing demand and capacity so the sky keeps flowing without jams, with data and in real time.",
    paraTitle: "The workshop",
    paraText: "Almost three decades of trade: from code that cannot be late to the cluster that deploys itself.",
    pipelineText: "signal → protocol → real-time → build → deploy → observability",
    chipOop: "object-oriented", chipCargo: "air cargo",
    chipMessaging: "messaging", chipStreaming: "data streaming", chipBucket: "S3 bucket",
    timelineThen: "real-time, automatic systems, protocols, air cargo and flow",
    timelineNowLabel: "today", timelineNow: "architecture, DevOps, cloud and Kubernetes",
    ubabiText: "Universal binary ABI: .ubabi schemas, compiler, generated codecs and wrappers for C, Rust, Java, Ada and Go, with a visual editor.",
    javaTitle: "AI with Java",
    javaText: "AI engineering with Java: weekly reports and analysis on building with AI in a defensive, verifiable way.",
    photoTitle: "Photography",
    photoText: "Photographic portfolio on Instagram: Seville, all photos are mine.",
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
