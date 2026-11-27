import type { Ui } from "../../lib/i18n";

export const navItems: { id: string; key: keyof Ui["nav"] }[] = [
  { id: "sobre-mi", key: "about" },
  { id: "servicios", key: "services" },
  { id: "proyectos", key: "projects" },
  { id: "herramientas", key: "tools" },
  { id: "trayectoria", key: "path" },
];
