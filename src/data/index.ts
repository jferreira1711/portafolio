import { useLocation } from "react-router";
import type { Project, ProjectMedia } from "../types/content";
import { homePath, langOf, projectPath, ui, type Lang } from "../lib/i18n";
import { timeline } from "./education";
import { principles } from "./principles";
import { profile } from "./profile";
import { statusLabel, visibleProjects } from "./projects";
import { services } from "./services";
import { skillLevels, stack } from "./stack";
import { projectsEn } from "./en/projects";
import { principlesEn, profileEn, servicesEn, skillLevelsEn, stackNamesEn, statusLabelEn, timelineEn } from "./en/site";

/** Aplica los textos en inglés sobre el proyecto en español. Lo no traducido se queda como está. */
function toEnglish(p: Project): Project {
  const e = projectsEn[p.slug];
  if (!e) return p;
  const { cover, gallery, ...texts } = e;
  return {
    ...p,
    ...texts,
    cover: cover ? ({ ...p.cover, ...cover } as ProjectMedia) : p.cover,
    gallery: p.gallery?.map((m, i) => ({ ...m, ...gallery?.[i] }) as ProjectMedia),
  };
}

function build(lang: Lang) {
  const en = lang === "en";
  const projects = en ? visibleProjects.map(toEnglish) : visibleProjects;
  const labels = en ? statusLabelEn : statusLabel;
  const t = ui[lang];
  const name = (s: string) => (en ? (stackNamesEn[s] ?? s) : s);

  return {
    lang,
    t,
    profile: en ? { ...profile, ...profileEn } : profile,
    services: en ? services.map((s) => ({ ...s, ...servicesEn[s.id] })) : services,
    principles: en ? principles.map((p, i) => ({ ...p, ...principlesEn[i] })) : principles,
    timeline: en ? timeline.map((x, i) => ({ ...x, ...timelineEn[i] })) : timeline,
    skillLevels: en ? skillLevelsEn : skillLevels,
    stack: stack.map((g) => ({ ...g, label: name(g.label), items: g.items.map((i) => ({ ...i, name: name(i.name) })) })),
    projects,
    getProject: (slug: string) => projects.find((p) => p.slug === slug),
    /** "Publicado", "En uso personal"… */
    statusText: (p: Project) =>
      p.status === "producto-propio"
        ? (p.statusNote ?? labels[p.status])
        : p.statusNote
          ? `${labels[p.status]} · ${p.statusNote}`
          : labels[p.status],
    home: (hash?: string) => homePath(lang, hash),
    projectUrl: (slug: string) => projectPath(lang, slug),
  };
}

export type Content = ReturnType<typeof build>;

const cache: Record<Lang, Content> = { es: build("es"), en: build("en") };

export const contentFor = (lang: Lang) => cache[lang];

/** Todo el contenido en el idioma de la URL actual. */
export const useContent = () => cache[langOf(useLocation().pathname)];
