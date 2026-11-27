import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { LangSwitch } from "./LangSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { navItems } from "./nav";
import { useContent } from "../../data";

/** Navegación flotante: marca con foto, enlaces, tema, contacto y menú móvil. */
export function Header() {
  const { t, profile, home } = useContent();
  const [open, setOpen] = useState(false);
  const [activo, setActivo] = useState("");
  const location = useLocation();

  useEffect(() => setOpen(false), [location.key]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* Marca la sección visible en la página principal */
  useEffect(() => {
    if (!/^\/(en\/?)?$/.test(location.pathname) || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActivo(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    navItems.forEach((n) => {
      const s = document.getElementById(n.id);
      if (s) io.observe(s);
    });
    return () => io.disconnect();
  }, [location.pathname]);

  return (
    <header className="nav">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-1.5 focus:text-sm focus:text-on-ink"
      >
        {t.skip}
      </a>
      <div className="wrap">
        <div className="nav-in">
          <Link to={home()} className="marca" aria-label={`${profile.name}, ${t.home}`}>
            {profile.photo && <img src={profile.photo} alt="" width={72} height={72} />}
            <span>{profile.shortName}</span>
          </Link>

          <nav id="menu" aria-label={t.mainNav} className={`menu ${open ? "abierto" : ""}`}>
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={home(item.id)}
                className={activo === item.id ? "activo" : undefined}
                onClick={() => setOpen(false)}
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="nav-acc">
            <LangSwitch />
            <ThemeToggle />
            <Link className="btn btn-pri btn-ch nav-cta" to={home("contacto")}>
              {t.write}
            </Link>
            <button
              type="button"
              className="ico menu-btn"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? t.closeMenu : t.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={19} strokeWidth={1.6} aria-hidden="true" /> : <Menu size={19} strokeWidth={1.6} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
