/**
 * Tipos del contenido del portafolio.
 * Los datos viven en src/data/*.ts; los componentes solo los leen.
 */

/** Estado visible en la tarjeta y en el caso de estudio. */
export type ProjectStatus =
  | "publicado"
  | "en-uso"
  | "en-desarrollo"
  | "producto-propio"
  | "en-diseno";

export type ProjectKind = "cliente" | "propio";

/** Grupos que se muestran juntos en la home. */
export type ProjectGroup = "destacados" | "productos" | "marcas-rd";

/** Captura de pantalla dentro de un marco de navegador o de teléfono. */
export interface ScreenshotMedia {
  type: "screenshot";
  frame: "browser" | "phone";
  /** Ruta desde /public. Si solo hay una versión, usa `light`. */
  light: string;
  /** Versión para modo oscuro (opcional). */
  dark?: string;
  width: number;
  height: number;
  alt: string;
  /** Texto que aparece en la barra de direcciones del marco. */
  url?: string;
  /** Recorte vertical en la tarjeta: "top" muestra la parte superior. */
  position?: "top" | "center";
  /** "contain": se ve completa (sin recortes) en el carrusel. Para fotogramas de video. */
  fit?: "cover" | "contain";
}

/** Video con portada. Se reproduce en el carrusel (silenciado) y en la página del proyecto (con controles). */
export interface VideoMedia {
  type: "video";
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
}

/** Nodo de un diagrama de flujo. */
export interface FlowNode {
  title: string;
  detail?: string;
  /** "accent" resalta el nodo principal del flujo. */
  tone?: "default" | "accent" | "muted";
}

/** Columna de un diagrama de flujo (se leen de izquierda a derecha). */
export interface FlowColumn {
  label: string;
  nodes: FlowNode[];
  /** Dibuja un borde discontinuo: "sistema ajeno, solo lectura". */
  boundary?: string;
}

/** Diagrama de arquitectura construido con HTML (se adapta al tema y al ancho). */
export interface DiagramMedia {
  type: "diagram";
  title: string;
  columns: FlowColumn[];
  caption?: string;
}

/** Hueco marcado para una imagen que aún no existe. */
export interface PlaceholderMedia {
  type: "placeholder";
  label: string;
}

/** Reparto de un presupuesto en barras (p. ej. 50/30/20). Ilustrativo, no datos reales. */
export interface BudgetMedia {
  type: "budget";
  title: string;
  parts: { label: string; value: number }[];
  caption?: string;
}

export type ProjectMedia = ScreenshotMedia | DiagramMedia | PlaceholderMedia | BudgetMedia | VideoMedia;

export interface Decision {
  title: string;
  body: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Nombre corto para miniaturas y enlaces. */
  shortTitle: string;
  /** Quién es el cliente, sin nombres de personas. */
  client: string;
  country: string;
  kind: ProjectKind;
  group: ProjectGroup;
  /** Orden dentro de la home (menor = antes). */
  order: number;
  /** false = no aparece en ningún sitio ni se genera su página. */
  visible: boolean;
  status: ProjectStatus;
  /** Matiz del estado, p. ej. "En uso personal". Si falta, se usa la etiqueta por defecto. */
  statusNote?: string;
  /** Una línea con el problema, para la tarjeta. */
  tagline: string;
  /** La decisión técnica que define el proyecto, en una frase (carrusel de la home). */
  highlight?: string;
  /** Resumen de 1–2 frases para la cabecera del caso de estudio y SEO. */
  summary: string;
  role?: string;
  problem: string[];
  constraint?: string[];
  solution: string[];
  decisions: Decision[];
  stack: string[];
  facts?: Fact[];
  links: {
    live?: string;
    repo?: string;
  };
  cover: ProjectMedia;
  gallery?: ProjectMedia[];
}

export interface Principle {
  title: string;
  body: string;
  /** slug del proyecto donde se tomó esta decisión. */
  source: string;
}

/** Nivel de dominio de 1 a 5 (ver `skillLevels` en src/data/stack.ts). */
export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface Skill {
  name: string;
  level: SkillLevel;
  /**
   * Palabras que se buscan en el `stack` de cada proyecto para contar dónde se usó.
   * Por defecto, el propio nombre.
   */
  match?: string[];
}

export interface StackGroup {
  id: "lenguajes" | "backend" | "frontend" | "infra" | "automatizacion";
  label: string;
  items: Skill[];
}

export interface Service {
  id: string;
  /** Nombre corto para el selector. */
  short: string;
  title: string;
  text: string;
  includes: string[];
  /** slugs de proyectos de ejemplo */
  examples: string[];
  /** slug del proyecto cuya portada ilustra el servicio */
  visual: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  place: string;
  detail?: string;
  kind: "formacion" | "experiencia";
}
