import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import type { ScreenshotMedia, VideoMedia } from "../../types/content";
import { useContent } from "../../data";
import { Reveal } from "./Reveal";
import { ArrowLeft, ArrowRight } from "./Icons";

/** Video principal del proyecto, en un marco limpio con controles. */
export function ProjectVideo({ video }: { video: VideoMedia }) {
  return (
    <figure className="video-marco">
      <video
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        controls
        playsInline
        preload="metadata"
        aria-label={video.alt}
      />
    </figure>
  );
}

/**
 * Pantallas del proyecto, completas y sin recortes, cada una con su descripción.
 * La primera va destacada a todo el ancho; las de móvil, en su propio bloque.
 * Cualquiera se amplía en un visor a pantalla completa (flechas, teclado y Esc).
 */
export function Screens({ items, host }: { items: ScreenshotMedia[]; host?: string }) {
  const { t } = useContent();
  const [abierta, setAbierta] = useState<number | null>(null);
  const escritorio = items.filter((m) => m.frame !== "phone");
  const movil = items.filter((m) => m.frame === "phone");
  const orden = [...escritorio, ...movil];

  const tarjeta = (m: ScreenshotMedia, destacada = false) => {
    const i = orden.indexOf(m);
    return (
      <Reveal key={m.light} className={destacada ? "pantalla destacada" : "pantalla"} delay={destacada ? 0 : (i % 2) * 70}>
        <button type="button" className="pantalla-img" onClick={() => setAbierta(i)} aria-label={`${t.enlarge}: ${m.alt}`}>
          <span className="barra" aria-hidden="true">
            <i />
            <i />
            <i />
            {host && <span>{host}</span>}
          </span>
          <img src={m.light} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" />
        </button>
        <figcaption>{m.alt}</figcaption>
      </Reveal>
    );
  };

  return (
    <>
      {escritorio.length > 0 && (
        <div className="pantallas">
          {escritorio.map((m, i) => tarjeta(m, i === 0 && escritorio.length !== 2))}
        </div>
      )}

      {movil.length > 0 && (
        <Reveal className="en-movil panel">
          <div>
            <h3>{t.onMobile}</h3>
            <p>{t.onMobileText}</p>
          </div>
          <div className="telefonos">
            {movil.map((m) => (
              <button key={m.light} type="button" className="telefono" onClick={() => setAbierta(orden.indexOf(m))} aria-label={`${t.enlarge}: ${m.alt}`}>
                <img src={m.light} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </Reveal>
      )}

      {abierta !== null && <Visor fotos={orden} inicial={abierta} cerrar={() => setAbierta(null)} />}
    </>
  );
}

function Visor({ fotos, inicial, cerrar }: { fotos: ScreenshotMedia[]; inicial: number; cerrar: () => void }) {
  const { t } = useContent();
  const [i, setI] = useState(inicial);
  const n = fotos.length;
  const mover = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [cerrar, mover]);

  const f = fotos[i];
  return (
    <div className="visor" role="dialog" aria-modal="true" aria-label={t.screens} onClick={(e) => e.target === e.currentTarget && cerrar()}>
      <div className="visor-top">
        <span>
          {i + 1} / {n}
        </span>
        <button type="button" onClick={cerrar} aria-label={t.close} autoFocus>
          <X size={20} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
      <div className="visor-img" onClick={(e) => e.target === e.currentTarget && cerrar()}>
        <img key={f.light} src={f.light} alt={f.alt} />
      </div>
      <p className="visor-pie">{f.alt}</p>
      {n > 1 && (
        <>
          <button type="button" className="nav-visor ant" onClick={() => mover(-1)} aria-label={t.previous}>
            <ArrowLeft />
          </button>
          <button type="button" className="nav-visor sig" onClick={() => mover(1)} aria-label={t.next}>
            <ArrowRight />
          </button>
        </>
      )}
    </div>
  );
}
