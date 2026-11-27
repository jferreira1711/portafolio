import type { SkillLevel, StackGroup } from "../types/content";
import { visibleProjects } from "./projects";

/**
 * HERRAMIENTAS Y NIVEL
 * ---------------------------------------------------------------
 * Escala de 1 a 5, con un significado concreto para cada nivel
 * (así el nivel se puede defender en una entrevista).
 * Ajusta `level` con tu propio criterio. Ningún nivel es 5 a propósito:
 * "Experto" se reserva para cuando lo puedas justificar.
 *
 * "Usado en N proyectos" se calcula solo, buscando `match` (o el nombre)
 * en el stack de cada proyecto visible de src/data/projects.ts.
 */

export const skillLevels: Record<SkillLevel, { label: string; description: string }> = {
  5: { label: "Experto", description: "Lo enseño, diseño con él y resuelvo casos poco comunes." },
  4: { label: "Avanzado", description: "Lo uso en producción sin ayuda y tomo decisiones de diseño con él." },
  3: { label: "Sólido", description: "Lo he usado en proyectos reales; consulto documentación en lo menos habitual." },
  2: { label: "Básico", description: "Lo he usado en tareas concretas, con apoyo de documentación." },
  1: { label: "Aprendiendo", description: "Lo estoy estudiando o lo usé en prácticas." },
};

export const stack: StackGroup[] = [
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Python", level: 4 },
      { name: "FastAPI", level: 4 },
      { name: "APIs REST", level: 4, match: ["FastAPI"] },
      { name: "PostgreSQL", level: 4 },
      { name: "SQL", level: 3, match: ["PostgreSQL"] },
      { name: "SQLAlchemy y Alembic", level: 3, match: ["SQLAlchemy", "Alembic"] },
      { name: "Autenticación", level: 3, match: [] },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "TypeScript", level: 4 },
      { name: "JavaScript", level: 4, match: ["TypeScript", "React"] },
      { name: "React", level: 4 },
      { name: "Tailwind CSS", level: 4 },
      { name: "HTML y CSS", level: 4, match: ["React"] },
    ],
  },
  {
    id: "infra",
    label: "Infraestructura y despliegue",
    items: [
      { name: "Git y GitHub", level: 4, match: [] },
      { name: "Docker y Docker Compose", level: 3, match: ["Docker"] },
      { name: "GitHub Actions", level: 3 },
      { name: "Neon (Postgres serverless)", level: 3, match: ["Neon"] },
      { name: "Vercel, Netlify y Render", level: 3, match: ["Render", "Vercel", "Netlify"] },
      { name: "Hosting cPanel", level: 3, match: ["cPanel"] },
      { name: "Dominios y DNS", level: 3, match: ["DNS", "NIC.do"] },
    ],
  },
  {
    id: "automatizacion",
    label: "Automatización e integraciones",
    items: [
      { name: "Bots de Telegram", level: 4, match: ["Telegram"] },
      { name: "APIs de terceros", level: 4, match: ["Telegram", "GitHub Actions"] },
      { name: "n8n", level: 3 },
      { name: "Notificaciones por email", level: 3, match: [] },
    ],
  },
];

/** Proyectos visibles cuyo stack contiene alguna de las palabras de la habilidad. */
export function projectsUsing(skill: { name: string; match?: string[] }) {
  const keys = (skill.match ?? [skill.name]).map((k) => k.toLowerCase());
  if (keys.length === 0) return [];
  return visibleProjects.filter((p) => p.stack.some((s) => keys.some((k) => s.toLowerCase().includes(k))));
}
