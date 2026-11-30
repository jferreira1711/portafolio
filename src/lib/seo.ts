import { contentFor } from "../data";
import { profile } from "../data/profile";
import { homePath, langOf, translatePath, type Lang } from "./i18n";

export interface Seo {
  lang: Lang;
  title: string;
  description: string;
  path: string;
  image?: string;
  /** false en la página de error: no tiene versión en el otro idioma. */
  indexable: boolean;
}

/** Metadatos por ruta. Lo usan el prerenderizado (HTML inicial) y el cliente (al navegar). */
export function getSeo(pathname: string): Seo {
  const lang = langOf(pathname);
  const { t, getProject, projectUrl } = contentFor(lang);
  const m = pathname.match(/^\/(?:proyectos|en\/projects)\/([^/]+)\/?$/);
  const p = m && getProject(m[1]);
  if (p) {
    return {
      lang,
      title: `${p.title} - ${profile.shortName}`,
      description: p.summary,
      path: projectUrl(p.slug),
      image: p.cover.type === "screenshot" ? p.cover.light : undefined,
      indexable: true,
    };
  }
  if (/^\/(en\/?)?$/.test(pathname)) {
    return {
      lang,
      title: `${profile.name} - ${t.seoRole}`,
      description: t.seoHome,
      path: homePath(lang),
      image: "/og/portada.jpg",
      indexable: true,
    };
  }
  return { lang, title: `${t.notFound} - ${profile.shortName}`, description: t.seoHome, path: pathname, indexable: false };
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Etiquetas <head> para el HTML prerenderizado. */
export function headTags(seo: Seo): string {
  const base = profile.siteUrl.replace(/\/$/, "");
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="author" content="${esc(profile.name)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${seo.lang === "en" ? "en_US" : "es_ES"}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:card" content="${seo.image ? "summary_large_image" : "summary"}" />`,
  ];
  // hreflang exige URLs absolutas: solo con dominio definido en profile.siteUrl
  if (base && seo.indexable) {
    for (const l of ["es", "en"] as Lang[])
      tags.push(`<link rel="alternate" hreflang="${l}" href="${base}${translatePath(seo.path, l)}" />`);
  }
  if (base) {
    tags.push(`<link rel="canonical" href="${base}${seo.path}" />`);
    tags.push(`<meta property="og:url" content="${base}${seo.path}" />`);
    if (seo.image) tags.push(`<meta property="og:image" content="${base}${seo.image}" />`);
  }
  return tags.join("\n    ");
}

/** Actualiza idioma, título y descripción al navegar en el cliente. */
export function applySeo(pathname: string) {
  const seo = getSeo(pathname);
  document.documentElement.lang = seo.lang;
  document.title = seo.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
}
