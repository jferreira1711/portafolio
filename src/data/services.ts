import type { Service } from "../types/content";

/** SERVICIOS. Cada uno con proyectos reales como ejemplo. */
export const services: Service[] = [
  {
    id: "automatizacion",
    short: "Automatización",
    title: "Automatización e integraciones",
    text: "Conecto los sistemas que ya usas, programo tareas y hago que los avisos lleguen a tiempo por Telegram o email.",
    includes: ["Integración con APIs de terceros", "Tareas programadas", "Bots de Telegram", "Flujos con n8n"],
    examples: ["alertas-inventario", "finanzas-personales"],
    visual: "alertas-inventario",
  },
  {
    id: "backend",
    short: "Backend",
    title: "Backend y sistemas a medida",
    text: "APIs y paneles internos con FastAPI y PostgreSQL: autenticación, reglas de negocio y reportes.",
    includes: ["APIs REST", "Paneles con inicio de sesión", "Bases de datos PostgreSQL", "Despliegue con Docker"],
    examples: ["horario", "finanzas-personales"],
    visual: "horario",
  },
  {
    id: "web",
    short: "Sitios web",
    title: "Sitios web institucionales",
    text: "Sitios rápidos y bilingües, entregados con dominio, hosting y formulario de contacto funcionando.",
    includes: ["Diseño y desarrollo", "Dominio y DNS", "Hosting cPanel", "Formulario sin servicios externos"],
    examples: ["sur-sport", "inversiones-var", "doseli"],
    visual: "sur-sport",
  },
];
