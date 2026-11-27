import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "./App";
import { getSeo, headTags } from "./lib/seo";
import { visibleProjects } from "./data/projects";
import { langOf, projectPath } from "./lib/i18n";

/** Rutas que se generan como HTML estático en el build. */
export const routes = [
  "/",
  ...visibleProjects.map((p) => projectPath("es", p.slug)),
  "/en",
  ...visibleProjects.map((p) => projectPath("en", p.slug)),
  "/404",
];

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: headTags(getSeo(url)), lang: langOf(url) };
}
