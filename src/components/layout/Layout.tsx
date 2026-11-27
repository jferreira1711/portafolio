import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { applySeo } from "../../lib/seo";

/** Marco común: cabecera, contenido y pie. Gestiona el scroll y el título al navegar. */
export function Layout() {
  const { pathname, hash, key, state } = useLocation();
  const keep = Boolean((state as { keepScroll?: boolean } | null)?.keepScroll);

  useEffect(() => {
    applySeo(pathname);
  }, [pathname]);

  useEffect(() => {
    if (keep) return; // cambio de idioma: misma página, mismo punto de lectura
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        return;
      }
    }
    // "default" es la primera carga: el navegador ya está en su sitio.
    if (key !== "default") window.scrollTo(0, 0);
  }, [pathname, hash, key, keep]);

  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <Header />
      <main id="contenido" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
