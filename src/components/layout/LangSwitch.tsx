import { Link, useLocation } from "react-router";
import { translatePath, type Lang } from "../../lib/i18n";
import { useContent } from "../../data";

const idiomas: { id: Lang; corto: string; nombre: string }[] = [
  { id: "es", corto: "ES", nombre: "Español" },
  { id: "en", corto: "EN", nombre: "English" },
];

/** Selector ES | EN: lleva a la misma página en el otro idioma sin perder el punto de lectura. */
export function LangSwitch() {
  const { lang, t } = useContent();
  const { pathname } = useLocation();
  return (
    <div className="idioma" role="group" aria-label={t.language}>
      {idiomas.map((i) => (
        <Link
          key={i.id}
          to={translatePath(pathname, i.id)}
          state={{ keepScroll: true }}
          replace={i.id === lang}
          hrefLang={i.id}
          lang={i.id}
          aria-label={i.nombre}
          aria-current={i.id === lang ? "true" : undefined}
        >
          {i.corto}
        </Link>
      ))}
    </div>
  );
}
