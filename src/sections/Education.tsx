import { Reveal } from "../components/ui/Reveal";
import { useContent } from "../data";

/** Trayectoria e idiomas en un mismo panel. */
export function Education() {
  const { t, timeline, profile } = useContent();
  return (
    <section id="trayectoria" aria-labelledby="trayectoria-titulo" className="sec sec-0">
      <div className="wrap">
        <Reveal className="panel tray">
          <div>
            <h2 id="trayectoria-titulo" className="h2">
              {t.nav.path}
            </h2>
            <div className="tl" style={{ marginTop: 14 }}>
              {timeline.map((x) => (
                <div key={x.title}>
                  <span className="per">{x.period.replace(/\s*—\s*/, "-")}</span>
                  <h3>{x.title}</h3>
                  <p>{x.place}</p>
                  {x.detail && <p className="det">{x.detail}</p>}
                </div>
              ))}
            </div>
          </div>
          <div className="caja" style={{ padding: 0 }}>
            <h3>{t.languages}</h3>
            <dl className="datos">
              {profile.languages.map((l) => (
                <div key={l.name}>
                  <dt>{l.name}</dt>
                  <dd>{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
