import { useCallback, useEffect } from "react";

type Theme = "light" | "dark";

function current(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function apply(t: Theme) {
  document.documentElement.setAttribute("data-theme", t);
}

function stored(): string | null {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null; // almacenamiento bloqueado: seguimos al sistema
  }
}

/**
 * Tema claro/oscuro.
 * Sin preferencia guardada, sigue al sistema (también si cambia en vivo).
 * El valor inicial lo pone el script en línea de index.html, antes de pintar.
 */
export function useTheme() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      const s = stored();
      if (s !== "light" && s !== "dark") apply(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* sin almacenamiento: el cambio dura esta visita */
    }
  }, []);

  return { toggle };
}
