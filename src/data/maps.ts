import type { Lang } from "../lib/i18n";

/**
 * MAPAS DE CONEXIONES ("Cómo funciona" de cada caso de estudio)
 * ---------------------------------------------------------------
 * - Cada texto va en los dos idiomas: ["español", "inglés"].
 * - `col` (0 a 3) y `row` ("top" | "mid" | "bottom") colocan la pieza en el mapa de escritorio.
 *   En móvil las piezas se apilan en el orden en que aparecen aquí.
 * - `tone`: "key" (pieza central), "accent" (lo que se usa a diario), "external" (sistema ajeno),
 *   "person" (una persona o empresa).
 * - `vertical: true` hace que las conexiones entren por arriba o por abajo.
 * - Etiquetas de las conexiones: cortas (unos 18 caracteres), para que quepan entre piezas.
 */
type T = [es: string, en: string];

export interface MapNode {
  id: string;
  title: string;
  detail?: string;
  kicker?: string;
  col: 0 | 1 | 2 | 3;
  row: "top" | "mid" | "bottom";
  tone?: "key" | "accent" | "external" | "person";
  vertical?: boolean;
}
export interface MapEdge {
  from: string;
  to: string;
  label: string;
  both?: boolean;
}
export interface ConnectionMapData {
  nodes: MapNode[];
  edges: MapEdge[];
  caption: string;
}

type RawNode = Omit<MapNode, "title" | "detail" | "kicker"> & { title: T; detail?: T; kicker?: T };
interface RawMap {
  nodes: RawNode[];
  /** [desde, hasta, etiqueta, ida y vuelta] */
  edges: [from: string, to: string, label: T, both?: boolean][];
  caption: T;
}

const same = (s: string): T => [s, s];

const raw: Record<string, RawMap> = {
  "alertas-inventario": {
    nodes: [
      { id: "api", col: 0, row: "mid", tone: "external", kicker: ["Sistema del proveedor", "Provider's system"], title: ["API de inventario", "Inventory API"], detail: ["no se modifica", "never modified"] },
      { id: "cron", col: 1, row: "mid", tone: "key", title: same("GitHub Actions"), detail: ["cada 30 min, 07:00 a 21:30", "every 30 min, 07:00-21:30"] },
      { id: "db", col: 1, row: "bottom", title: ["PostgreSQL en Neon", "PostgreSQL on Neon"], detail: ["umbrales e historial", "thresholds and history"] },
      { id: "bot", col: 2, row: "top", tone: "accent", title: ["Bot de Telegram", "Telegram bot"], detail: ["un mensaje agrupado", "one grouped message"] },
      { id: "panel", col: 2, row: "bottom", tone: "accent", title: ["Panel web", "Web dashboard"], detail: ["con inicio de sesión", "with login"] },
      { id: "empresa", col: 3, row: "mid", tone: "person", title: ["La empresa", "The company"] },
    ],
    edges: [
      ["api", "cron", ["solo lectura", "read-only"]],
      ["cron", "db", ["guarda y compara", "stores and compares"], true],
      ["cron", "bot", ["si algo cambia", "if it changes"]],
      ["db", "panel", ["umbrales", "thresholds"], true],
      ["bot", "empresa", ["aviso", "alert"]],
      ["empresa", "panel", ["ajusta", "adjusts"]],
    ],
    caption: [
      "El servicio nunca escribe en el sistema del proveedor. Toda la lógica vive del lado del cliente.",
      "The service never writes to the provider's system. All the logic lives on the client's side.",
    ],
  },

  "sur-sport": {
    nodes: [
      { id: "contenido", col: 0, row: "mid", title: ["Archivos de contenido", "Content files"], detail: ["textos, cifras y enlaces", "texts, figures and links"] },
      { id: "build", col: 1, row: "mid", tone: "key", title: same("Vite + React"), detail: ["genera archivos estáticos", "builds static files"] },
      { id: "dns", col: 2, row: "top", title: ["Dominio y DNS", "Domain and DNS"], detail: same("sursport.com.do") },
      { id: "hosting", col: 2, row: "mid", tone: "accent", title: ["Hosting cPanel", "cPanel hosting"], detail: ["sin backend ni base", "no backend or database"] },
      { id: "visitante", col: 3, row: "mid", tone: "person", title: ["Visitante", "Visitor"] },
      { id: "correo", col: 2, row: "bottom", tone: "accent", title: ["Correo de la empresa", "Company email"], detail: ["no se guardan datos", "no data is stored"] },
    ],
    edges: [
      ["contenido", "build", ["español e inglés", "ES and EN"]],
      ["build", "hosting", ["paquete listo", "ready package"]],
      ["dns", "hosting", ["apunta al sitio", "points to the site"]],
      ["hosting", "visitante", ["sitio", "website"]],
      ["visitante", "correo", ["solicitud", "request"]],
    ],
    caption: [
      "Sin servidor propio: el resultado es una carpeta de archivos que cualquier hosting puede servir.",
      "No server of its own: the result is a folder of files that any hosting can serve.",
    ],
  },

  horario: {
    nodes: [
      { id: "usuario", col: 0, row: "mid", tone: "person", title: ["Usuario", "User"] },
      { id: "web", col: 1, row: "top", tone: "accent", title: ["Aplicación web", "Web app"], detail: ["React, detrás de Caddy", "React, behind Caddy"] },
      { id: "api", col: 2, row: "top", tone: "key", title: same("API · FastAPI"), detail: ["busca huecos y conflictos", "finds gaps and conflicts"] },
      { id: "db", col: 3, row: "mid", vertical: true, title: same("PostgreSQL"), detail: ["plan, sesiones y límites", "plan, sessions and limits"] },
      { id: "worker", col: 2, row: "bottom", title: same("Worker"), detail: ["un solo proceso", "a single process"] },
      { id: "aviso", col: 1, row: "bottom", tone: "accent", title: ["Telegram y email", "Telegram and email"], detail: ["antes de cada actividad", "before each activity"] },
    ],
    edges: [
      ["usuario", "web", ["planifica y decide", "plans and decides"], true],
      ["web", "api", ["propuesta", "suggestion"], true],
      ["api", "db", ["guarda el plan", "stores the plan"], true],
      ["db", "worker", ["qué toca ahora", "what's next"]],
      ["worker", "aviso", ["recordatorio", "reminder"]],
      ["aviso", "usuario", ["aviso", "alert"]],
    ],
    caption: [
      "Horario propone y el usuario decide: nada se mueve ni se borra por su cuenta.",
      "Horario suggests and the user decides: nothing is moved or deleted on its own.",
    ],
  },

  "finanzas-personales": {
    nodes: [
      { id: "usuario", col: 0, row: "mid", tone: "person", title: ["Usuario", "User"] },
      { id: "telegram", col: 1, row: "top", tone: "accent", title: same("Telegram"), detail: ["«gasté 15000 en mercado»", "“spent 15000 on groceries”"] },
      { id: "n8n", col: 2, row: "top", title: same("n8n"), detail: ["solo reenvía el texto", "only forwards the text"] },
      { id: "panel", col: 1, row: "bottom", tone: "accent", title: ["Panel web", "Web dashboard"], detail: ["registro y reporte PDF", "entries and PDF report"] },
      { id: "api", col: 2, row: "mid", tone: "key", title: same("API · FastAPI"), detail: ["interpreta y clasifica", "interprets and classifies"] },
      { id: "reglas", col: 3, row: "top", title: ["Motor de reglas", "Rules engine"], detail: ["archivo YAML", "YAML file"] },
      { id: "db", col: 3, row: "bottom", title: same("PostgreSQL"), detail: ["tres monedas", "three currencies"] },
    ],
    edges: [
      ["usuario", "telegram", ["un gasto", "an expense"], true],
      ["telegram", "n8n", ["mensaje", "message"], true],
      ["n8n", "api", ["texto", "text"], true],
      ["usuario", "panel", ["revisa", "reviews"], true],
      ["panel", "api", ["datos", "data"], true],
      ["api", "reglas", ["destino del 20 %", "where 20% goes"], true],
      ["api", "db", ["movimientos", "transactions"], true],
    ],
    caption: [
      "El usuario confirma lo que el bot no entiende con certeza antes de que se guarde.",
      "The user confirms whatever the bot doesn't understand with certainty before it is saved.",
    ],
  },

  "inversiones-var": {
    nodes: [
      { id: "contenido", col: 0, row: "top", title: ["Archivo de contenido", "Content file"], detail: ["textos y datos de contacto", "texts and contact details"] },
      { id: "fotos", col: 0, row: "bottom", title: ["Fotos originales", "Original photos"], detail: ["de la marca", "from the brand"] },
      { id: "build", col: 1, row: "mid", tone: "key", title: same("Vite + React"), detail: ["misma base que Sur Sport", "same base as Sur Sport"] },
      { id: "hosting", col: 2, row: "mid", tone: "accent", title: ["Hosting cPanel", "cPanel hosting"], detail: ["sitio estático y PHP", "static site and PHP"] },
      { id: "visitante", col: 3, row: "mid", tone: "person", title: ["Visitante", "Visitor"] },
      { id: "correo", col: 2, row: "bottom", tone: "accent", title: ["Correo de la empresa", "Company email"], detail: ["sin servicios externos", "no external services"] },
    ],
    edges: [
      ["contenido", "build", ["textos", "texts"]],
      ["fotos", "build", ["tamaño y formato", "size and format"]],
      ["build", "hosting", ["un comando", "one command"]],
      ["hosting", "visitante", ["formulario", "form"], true],
      ["hosting", "correo", ["mensaje por PHP", "message via PHP"]],
      ["correo", "visitante", ["respuesta", "reply"]],
    ],
    caption: [
      "El formulario funciona en el propio hosting: la respuesta llega directa al correo del visitante.",
      "The form runs on the hosting itself: the reply goes straight to the visitor's email.",
    ],
  },

  doseli: {
    nodes: [
      { id: "logo", col: 0, row: "top", title: same("Logo"), detail: ["negro y lima", "black and lime"] },
      { id: "textos", col: 0, row: "bottom", title: ["Archivos de contenido", "Content files"], detail: ["español e inglés", "Spanish and English"] },
      { id: "build", col: 1, row: "mid", tone: "key", title: same("Vite + React"), detail: ["genera el sitio estático", "builds the static site"] },
      { id: "es", col: 2, row: "top", tone: "accent", title: ["Página en español", "Spanish page"], detail: same("doseli.com.do/") },
      { id: "form", col: 2, row: "mid", title: ["Formulario PHP", "PHP form"], detail: ["antispam sin captcha", "captcha-free anti-spam"] },
      { id: "en", col: 2, row: "bottom", tone: "accent", title: ["Página en inglés", "English page"], detail: same("doseli.com.do/en/") },
      { id: "visitante", col: 3, row: "mid", tone: "person", title: ["Visitante", "Visitor"] },
    ],
    edges: [
      ["logo", "build", ["paleta", "palette"]],
      ["textos", "build", ["dos idiomas", "two languages"]],
      ["build", "es", ["genera", "builds"]],
      ["build", "en", ["genera", "builds"]],
      ["es", "visitante", ["en español", "in Spanish"]],
      ["en", "visitante", ["en inglés", "in English"]],
      ["visitante", "form", ["consulta", "enquiry"]],
    ],
    caption: [
      "El logo define la paleta y cada idioma es una página real, visible por separado en buscadores.",
      "The logo defines the palette, and each language is a real page that search engines list separately.",
    ],
  },
};

export function mapFor(slug: string, lang: Lang): ConnectionMapData | undefined {
  const m = raw[slug];
  if (!m) return undefined;
  const i = lang === "en" ? 1 : 0;
  return {
    nodes: m.nodes.map((n) => ({ ...n, title: n.title[i], detail: n.detail?.[i], kicker: n.kicker?.[i] })),
    edges: m.edges.map(([from, to, label, both]) => ({ from, to, label: label[i], both })),
    caption: m.caption[i],
  };
}
