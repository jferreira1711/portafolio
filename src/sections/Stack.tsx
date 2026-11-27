import { Reveal } from "../components/ui/Reveal";
import { useContent } from "../data";
import type { SkillLevel } from "../types/content";

const niveles: SkillLevel[] = [5, 4, 3, 2, 1];

/** Herramientas: una caja por área, agrupadas por nivel. */
export function Stack() {
  const { lang, t, stack, skillLevels } = useContent();
  const usados = niveles.filter((n) => stack.some((g) => g.items.some((i) => i.level === n)));
  return (
    <section id="herramientas" aria-labelledby="herramientas-titulo" className="sec sec-0">
      <div className="wrap">
        <Reveal className="cab">
          <div>
            <h2 id="herramientas-titulo" className="h2">
              {t.nav.tools}
            </h2>
            <p>{t.toolsIntro}</p>
          </div>
        </Reveal>
        <div className="areas">
          {stack.map((g, gi) => (
            <Reveal key={g.id} className="panel area" delay={(gi % 2) * 80}>
              <h3>{g.label}</h3>
              <dl>
                {niveles.map((n) => {
                  const items = g.items.filter((i) => i.level === n);
                  if (!items.length) return null;
                  const cls = n >= 4 ? "" : "n3";
                  return (
                    <div key={n}>
                      <dt className={cls}>{skillLevels[n].label}</dt>
                      <dd className={cls}>
                        {items.map((i) => (
                          <span key={i.name}>{i.name}</span>
                        ))}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Reveal>
          ))}
        </div>
        <p className="nota">
          {usados.map((n) => `${skillLevels[n].label}: ${lang === "en" ? skillLevels[n].description : skillLevels[n].description.toLowerCase()}`).join(" ")}
        </p>
      </div>
    </section>
  );
}
