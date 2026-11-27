import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight, ChartPieSlice, FlowArrow } from "./Icons";
import type { Project } from "../../types/content";
import { ProjectMedia } from "./ProjectMedia";
import { useContent } from "../../data";

const DUR = 7000;
const dos = (n: number) => String(n).padStart(2, "0");

/**
 * Carrusel de proyectos: escenario grande (imagen + texto) y miniaturas con barra de progreso.
 * Se navega con flechas, miniaturas, teclado y deslizando. Avanza solo cada 7 s mientras está
 * a la vista, se pausa con el ratón o el foco dentro, y respeta "reducir movimiento".
 */
export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const { t, statusText, projectUrl } = useContent();
  const donde = (p: Project) => (p.kind === "cliente" ? `${t.client}, ${p.country}` : t.own);
  /* En productos propios sin matiz, el estado repetiría "Producto propio". */
  const estado = (p: Project) => (p.status === "producto-propio" && !p.statusNote ? "" : statusText(p));
  const N = projects.length;
  const raiz = useRef<HTMLDivElement>(null);
  const miniRef = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);
  const [sale, setSale] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [pausa, setPausa] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [ciclo, setCiclo] = useState(0); /* reinicia la barra de progreso */

  useEffect(() => setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  const ir = useCallback(
    (n: number, dir?: number) => {
      setActual((prev) => {
        const sig = ((n % N) + N) % N;
        if (sig === prev) return prev;
        const d = dir ?? (sig > prev ? 1 : -1);
        /* El sentido se aplica antes del cambio de clase, para que la entrada parta del lado correcto */
        raiz.current?.style.setProperty("--dir", String(d));
        void raiz.current?.offsetWidth;
        setSale(prev);
        return sig;
      });
      setCiclo((c) => c + 1);
    },
    [N],
  );

  /* La diapositiva que sale deja de verse al terminar su animación */
  useEffect(() => {
    if (sale === null) return;
    const t = setTimeout(() => setSale(null), 550);
    return () => clearTimeout(t);
  }, [sale, actual]);

  /* La miniatura activa siempre a la vista */
  useEffect(() => {
    const m = miniRef.current;
    const b = m?.children[actual] as HTMLElement | undefined;
    if (!m || !b) return;
    if (b.offsetLeft < m.scrollLeft || b.offsetLeft + b.offsetWidth > m.scrollLeft + m.clientWidth)
      m.scrollTo({ left: b.offsetLeft - 8, behavior: reduce ? "auto" : "smooth" });
  }, [actual, reduce]);

  /* Solo avanza mientras está a la vista */
  useEffect(() => {
    const el = raiz.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const auto = visible && !reduce;
  useEffect(() => {
    if (!auto || pausa) return;
    const t = setTimeout(() => ir(actual + 1, 1), DUR);
    return () => clearTimeout(t);
  }, [auto, pausa, actual, ciclo, ir]);

  const pausar = (si: boolean) => {
    setPausa(si);
    if (!si) setCiclo((c) => c + 1);
  };

  /* Deslizar con el dedo o arrastrar con el ratón */
  const x0 = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a")) return;
    x0.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const o = x0.current;
    x0.current = null;
    if (!o) return;
    const dx = e.clientX - o.x;
    const dy = e.clientY - o.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) ir(actual + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  };

  return (
    <div
      ref={raiz}
      className={`car panel ${auto ? "auto" : ""} ${pausa ? "pausa" : ""}`}
      tabIndex={0}
      role="region"
      aria-roledescription={t.carousel}
      aria-label={t.nav.projects}
      onMouseEnter={() => pausar(true)}
      onMouseLeave={() => pausar(false)}
      onFocus={() => setPausa(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) pausar(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          ir(actual + 1, 1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          ir(actual - 1, -1);
        }
      }}
    >
      <div className="esc" aria-live="polite" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (x0.current = null)}>
        {projects.map((p, i) => {
          const on = i === actual;
          return (
            <article
              key={p.slug}
              id={`sl-${i}`}
              className={`sl ${on ? "on" : ""} ${sale === i ? "sale" : ""}`}
              role="tabpanel"
              aria-roledescription={t.slide}
              aria-label={`${i + 1} ${t.of} ${N}: ${p.title}`}
              aria-hidden={!on}
            >
              <div className="sl-m">
                <ProjectMedia media={p.cover} variant="fill" eager={i === 0} />
              </div>
              <div className="sl-t">
                <p className="sl-n an" style={{ "--k": 0 } as React.CSSProperties}>
                  <b>{dos(i + 1)}</b> / {dos(N)}
                </p>
                <p className="meta an" style={{ "--k": 1 } as React.CSSProperties}>
                  <span>{donde(p)}</span>
                  {estado(p) && <span className="est">{estado(p)}</span>}
                </p>
                <h3 className="an" style={{ "--k": 2 } as React.CSSProperties}>
                  {p.title}
                </h3>
                <p className="an" style={{ "--k": 3 } as React.CSSProperties}>
                  {p.tagline}
                </p>
                {p.highlight && (
                  <p className="dec an" style={{ "--k": 4 } as React.CSSProperties}>
                    <b>{t.keyDecision}</b>
                    {p.highlight}
                  </p>
                )}
                <div className="stk an" style={{ "--k": 5 } as React.CSSProperties}>
                  {p.stack.slice(0, 5).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <div className="pie an" style={{ "--k": 6 } as React.CSSProperties}>
                  <Link className="btn btn-pri btn-ch" to={projectUrl(p.slug)} tabIndex={on ? 0 : -1}>
                    {t.seeCase}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="car-bar">
        <div className="ctl">
          <button type="button" aria-label={t.prevProject} onClick={() => ir(actual - 1, -1)}>
            <ArrowLeft />
          </button>
          <button type="button" aria-label={t.nextProject} onClick={() => ir(actual + 1, 1)}>
            <ArrowRight />
          </button>
        </div>
        <div className="mini" ref={miniRef} role="tablist" aria-label={t.chooseProject}>
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === actual}
              aria-controls={`sl-${i}`}
              aria-label={p.title}
              onClick={() => ir(i)}
            >
              <span className="th">
                {p.cover.type === "screenshot" ? (
                  <img src={p.cover.light} alt="" loading="lazy" />
                ) : p.cover.type === "budget" ? (
                  <ChartPieSlice />
                ) : (
                  <FlowArrow />
                )}
              </span>
              <span className="nm">
                {p.shortTitle}
                <small>{donde(p)}</small>
              </span>
              <span className="prog" aria-hidden="true">
                <i key={i === actual ? ciclo : -1} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

