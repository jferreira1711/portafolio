import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/source-sans-3";
import "./styles/globals.css";
import "./styles/site.css";
import { App } from "./App";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// En producción el HTML viene prerenderizado para una ruta concreta (data-route).
// Se hidrata si corresponde a la URL actual (o es la página 404). Si el hosting
// devolviera otro HTML (p. ej. un fallback de SPA), se monta desde cero.
const prerendered = root.dataset.route;
const path = window.location.pathname.replace(/\/+$/, "") || "/";
// El 404 prerenderizado está en español: en rutas /en/ se monta desde cero.
const es404 = prerendered === "/404" && !/^\/en(\/|$)/.test(path);
if (root.firstElementChild && (prerendered === path || es404)) {
  hydrateRoot(root, app);
} else {
  root.textContent = "";
  createRoot(root).render(app);
}
