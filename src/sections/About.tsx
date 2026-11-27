import { Reveal } from "../components/ui/Reveal";
import { useContent } from "../data";

export function About() {
  const { t, profile } = useContent();
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-titulo" className="sec">
      <div className="wrap dos">
        <Reveal className="panel caja">
          <h2 id="sobre-mi-titulo" className="h2">
            {t.nav.about}
          </h2>
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
        <Reveal className="panel caja" delay={80}>
          <h3>{t.brief}</h3>
          <dl className="datos">
            {profile.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
