/**
 * PERFIL
 * Datos personales, textos del hero y de "Sobre mí", y contacto.
 */

export const profile = {
  name: "Juan Sebastián Ferreira Pabón",
  shortName: "Juan Sebastián Ferreira",
  initials: "JF",

  /** Título corto (metadatos y pestaña del navegador). */
  title: "Ingeniero de Software · Backend & Automatización",

  /** Hero: titular, texto y botones. */
  headline: "Software para negocios reales",
  lead: "Backend, integraciones y automatización para pequeñas y medianas empresas, en remoto desde Rusia y Colombia.",

  /** Frase de valor (metadatos y respaldo). */
  valueProposition:
    "Construyo sistemas que funcionan dentro de las restricciones reales de un negocio: integraciones con lo que ya existe, automatizaciones que avisan a tiempo y sitios que no necesitan que nadie los vigile.",

  /** Recuadro "En breve" junto a Sobre mí. */
  facts: [
    { label: "Base", value: "Taganrog, Rusia" },
    { label: "Modalidad", value: "Remoto" },
    { label: "Formación", value: "Ing. de Software, ЮФУ 2026" },
    { label: "Intereses", value: "Agentes de IA, n8n, automatización para pymes" },
  ],

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Ruso", level: "B2" },
    { name: "Inglés", level: "A2, en estudio" },
  ],

  contactTitle: "¿Hay un proceso que hoy revisas a mano?",
  contactText: "Cuéntame qué necesitas. Respondo en español o en ruso.",

  about: [
    "Soy ingeniero de software, graduado en 2026 de la Universidad Federal del Sur (ЮФУ), en Rusia. Trabajo en backend, integraciones y automatización: sistemas que se conectan con lo que el negocio ya usa, en lugar de pedirle que lo cambie todo.",
    "Trabajo en remoto con clientes de Ecuador y República Dominicana: explico las decisiones técnicas sin jerga, en español o en ruso, y me coordino entre distintos husos horarios.",
  ],

  /** Ruta desde /public. null = se muestra el monograma. */
  // Foto con fondo transparente, 800×1000 (4:5). Se muestra sobre el color de fondo del tema.
  photo: "/images/profile.webp" as string | null,

  /** Ruta desde /public. null = el botón de CV no se muestra. */
  // Hoja de vida en PDF (se genera desde cv/cv-es.html y se copia a public/cv/).
  cv: "/cv/Juan-Sebastian-Ferreira-CV.pdf" as string | null,

  contact: {
    email: "jsfpbarcelona@gmail.com",
    telegram: "Juansebas189",
    linkedin: "https://www.linkedin.com/in/sebastian-ferreira-codea",
    github: "https://github.com/jferreira1711",
  },

  /** URL pública del portafolio (para metadatos y enlaces para compartir). */
  // Dominio publicado en Netlify. Si compras un dominio propio, cámbialo aquí.
  siteUrl: "https://sebastian-ferreira-dev.netlify.app",
};

export const mailto = (subject = "Proyecto") =>
  `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}`;

/** Abre Gmail en el navegador con el mensaje preparado (no necesita programa de correo). */
export const gmailUrl = (subject = "Proyecto") =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.contact.email)}&su=${encodeURIComponent(subject)}`;

export const telegramUrl = `https://t.me/${profile.contact.telegram}`;
