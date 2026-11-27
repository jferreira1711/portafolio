import { Fragment, useRef, useState } from "react";
import { Link } from "react-router";
import { Reveal } from "../components/ui/Reveal";
import { ProjectMedia } from "../components/ui/ProjectMedia";
import { Check } from "../components/ui/Icons";
import { useContent } from "../data";

/** Servicios con control segmentado; cada uno ilustrado con un proyecto real. */
export function Services() {
  const { t, services, getProject, projectUrl } = useContent();
  const [actual, setActual] = useState(0);
  const [cambio, setCambio] = useState(false);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  const s = services[actual];
  const visual = getProject(s.visual);

  const elegir = (i: number) => {
    if (i === actual) return;
    setCambio(true);
    clearTimeout(espera.current);
    espera.current = setTimeout(() => {
      setActual(i);
      setCambio(false);
    }, 220);
  };

  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="sec sec-0">
      <div className="wrap">
        <Reveal className="cab">
          <h2 id="servicios-titulo" className="h2">
            {t.nav.services}
          </h2>
          <div className="seg" role="tablist" aria-label={t.nav.services}>
            {services.map((x, i) => (
              <button key={x.id} type="button" role="tab" aria-selected={i === actual} aria-controls="srv" onClick={() => elegir(i)}>
                {x.short}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <div id="srv" className={`panel srv ${cambio ? "cambio" : ""}`} role="tabpanel">
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.includes.map((x) => (
                  <li key={x}>
                    <Check />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="ej">
                {t.examples}{" "}
                {s.examples.map((slug, i) => {
                  const p = getProject(slug);
                  if (!p) return null;
                  return (
                    <Fragment key={slug}>
                      {i > 0 && ", "}
                      <Link className="enl" to={projectUrl(slug)}>
                        {p.shortTitle}
                      </Link>
                    </Fragment>
                  );
                })}
              </p>
            </div>
            {visual && (
              <div className="srv-m">
                <ProjectMedia media={visual.cover} variant="fill" />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
