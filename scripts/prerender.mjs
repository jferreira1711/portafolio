// Genera un HTML estático por ruta a partir del build del cliente y del build SSR.
// Así cada caso de estudio tiene su propio título, descripción y vista previa al compartirlo.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const template = await readFile(join(dist, "index.html"), "utf8");
const { render, routes } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

for (const url of routes) {
  const { html, head, lang } = render(url);
  const page = template
    .replace('<html lang="es">', `<html lang="${lang}">`)
    .replace(/<!--head-->[\s\S]*?<!--\/head-->/, head)
    .replace('<div id="root"><!--app--></div>', `<div id="root" data-route="${url}">${html}</div>`);
  const file =
    url === "/" ? join(dist, "index.html") : url === "/404" ? join(dist, "404.html") : join(dist, url, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
  console.log(`  prerender  ${url.padEnd(34)} → ${file.slice(root.length + 1)}`);
}

await rm(ssrDir, { recursive: true, force: true });
