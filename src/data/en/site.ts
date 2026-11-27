import type { Principle, ProjectStatus, Service, SkillLevel, TimelineItem } from "../../types/content";

/** Versión en inglés de perfil, servicios, principios, trayectoria y niveles. */

export const profileEn = {
  title: "Software Engineer · Backend & Automation",
  headline: "Software for real businesses",
  lead: "Backend, integrations and automation for small and medium-sized businesses, working remotely from Russia and Colombia.",
  valueProposition:
    "I build systems that work within the real constraints of a business: integrations with what already exists, automations that alert on time, and websites nobody has to watch over.",
  facts: [
    { label: "Based in", value: "Taganrog, Russia" },
    { label: "Working mode", value: "Remote" },
    { label: "Education", value: "Software Eng., SFedU 2026" },
    { label: "Interests", value: "AI agents, n8n, business automation" },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "Russian", level: "B2" },
    { name: "English", level: "A2, studying" },
  ],
  contactTitle: "Is there a process you still check by hand?",
  contactText: "Tell me what you need. You can write to me in Spanish, Russian or simple English.",
  about: [
    "I'm a software engineer who graduated in 2026 from Southern Federal University (SFedU, ЮФУ) in Russia. I work on backend, integrations and automation: systems that connect with what the business already uses, instead of asking it to change everything.",
    "I work remotely with clients in Ecuador and the Dominican Republic: I explain technical decisions without jargon, in Spanish or Russian, and coordinate across time zones.",
  ],
};

export const servicesEn: Record<string, Pick<Service, "short" | "title" | "text" | "includes">> = {
  automatizacion: {
    short: "Automation",
    title: "Automation and integrations",
    text: "I connect the systems you already use, schedule tasks and make sure alerts arrive on time by Telegram or email.",
    includes: ["Third-party API integration", "Scheduled tasks", "Telegram bots", "n8n workflows"],
  },
  backend: {
    short: "Backend",
    title: "Backend and custom systems",
    text: "APIs and internal dashboards with FastAPI and PostgreSQL: authentication, business rules and reports.",
    includes: ["REST APIs", "Dashboards with login", "PostgreSQL databases", "Docker deployment"],
  },
  web: {
    short: "Websites",
    title: "Company websites",
    text: "Fast, bilingual websites, delivered with domain, hosting and a working contact form.",
    includes: ["Design and development", "Domain and DNS", "cPanel hosting", "Contact form with no external services"],
  },
};

export const principlesEn: Pick<Principle, "title" | "body">[] = [
  {
    title: "Work with the real constraints",
    body: "If the client can't change their system, the solution is built beside it, not on top of it. With no access to the provider's code or database, the alert system only reads and never writes.",
  },
  {
    title: "Infrastructure in proportion to the problem",
    body: "A check every half hour doesn't need a server running all day. Scheduled tasks on GitHub Actions, serverless PostgreSQL and static sites, for as long as they are enough.",
  },
  {
    title: "The user stays in control",
    body: "The software suggests and the person decides. Horario says when the day isn't long enough, but never cuts anything on its own. The finance bot asks for confirmation before saving.",
  },
  {
    title: "Alerts that don't become noise",
    body: "An alert repeated every 30 minutes stops being read. You are told when something changes, and also when the system itself stops working.",
  },
];

export const timelineEn: Pick<TimelineItem, "period" | "title" | "place" | "detail">[] = [
  {
    period: "2022-2026",
    title: "Bachelor's degree in Software Engineering",
    place: "Southern Federal University (SFedU, ЮФУ) · Taganrog, Russia",
    detail:
      "Institute of Computer Technologies and Information Security (ИКТИБ), МОП ЭВМ department. Programme 09.03.04 «Программная инженерия» (Software Engineering).",
  },
];

export const skillLevelsEn: Record<SkillLevel, { label: string; description: string }> = {
  5: { label: "Expert", description: "I teach it, design with it and solve uncommon cases." },
  4: { label: "Advanced", description: "I use it in production without help and make design decisions with it." },
  3: { label: "Solid", description: "I have used it in real projects; I check the documentation for less common things." },
  2: { label: "Basic", description: "I have used it for specific tasks, with the documentation at hand." },
  1: { label: "Learning", description: "I am studying it or have used it in practice exercises." },
};

/** Grupos y herramientas cuyo nombre cambia en inglés. */
export const stackNamesEn: Record<string, string> = {
  "Infraestructura y despliegue": "Infrastructure and deployment",
  "Automatización e integraciones": "Automation and integrations",
  "APIs REST": "REST APIs",
  "SQLAlchemy y Alembic": "SQLAlchemy and Alembic",
  Autenticación: "Authentication",
  "HTML y CSS": "HTML and CSS",
  "Git y GitHub": "Git and GitHub",
  "Docker y Docker Compose": "Docker and Docker Compose",
  "Neon (Postgres serverless)": "Neon (serverless Postgres)",
  "Vercel, Netlify y Render": "Vercel, Netlify and Render",
  "Hosting cPanel": "cPanel hosting",
  "Dominios y DNS": "Domains and DNS",
  "Bots de Telegram": "Telegram bots",
  "APIs de terceros": "Third-party APIs",
  "Notificaciones por email": "Email notifications",
};

export const statusLabelEn: Record<ProjectStatus, string> = {
  publicado: "Live",
  "en-uso": "In use",
  "en-desarrollo": "In development",
  "producto-propio": "Own product",
  "en-diseno": "In design",
};
