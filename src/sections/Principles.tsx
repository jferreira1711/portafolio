import { useRef } from "react";
import { Link } from "react-router";
import { Reveal } from "../components/ui/Reveal";
import { ArrowLeft, ArrowRight } from "../components/ui/Icons";
import { useContent } from "../data";

/** Cómo trabajo: carril horizontal con flechas. */
export function Principles() {
  const { t, principles, getProject, projectUrl } = useContent();
  const carril = useRef<HTMLDivElement>(null);
  const mover = (dir: number) => {
    const c = carril.current;
    const a = c?.querySelector("article");
    if (!c || !a) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    c.scrollBy({ left: dir * (a.getBoundingClientRect().width + 16), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="como-trabajo" aria-labelledby="como-trabajo-titulo" className="sec sec-0">
      <div className="wrap">
        <Reveal className="cab">
          <h2 id="como-trabajo-titulo" className="h2">
            {t.how}
          </h2>
          <div className="ctl">
            <button type="button" aria-label={t.previous} onClick={() => mover(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" aria-label={t.next} onClick={() => mover(1)}>
              <ArrowRight />
            </button>
          </div>
        </Reveal>
        <div className="carril" ref={carril} tabIndex={0} aria-label={t.howList}>
          {principles.map((pr) => {
            const src = getProject(pr.source);
            return (
              <article key={pr.title} className="panel">
                <h3>{pr.title}</h3>
                <p>{pr.body}</p>
                {src && (
                  <p className="src">
                    {t.seenIn}{" "}
                    <Link className="enl" to={projectUrl(src.slug)}>
                      {src.shortTitle}
                    </Link>
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
