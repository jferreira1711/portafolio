import { useId } from "react";
import type { ConnectionMapData, MapEdge, MapNode } from "../../data/maps";
import { useContent } from "../../data";

const W = 202;
const H = 76;
const X = [119, 437, 743, 1061];
const Y = { top: 62, mid: 206, bottom: 350 };
const R = 36; /* radio del círculo de una persona */

type P = { x: number; y: number };
const pos = (n: MapNode): P => ({ x: X[n.col], y: Y[n.row] });
const media = (n: MapNode) => (n.tone === "person" ? R : W / 2);

/** Puntos de control de cada conexión, según dónde estén las piezas. */
function curva(a: MapNode, b: MapNode): [P, P, P, P] {
  const p = pos(a);
  const q = pos(b);
  const recta = (s: P, e: P): [P, P, P, P] => [s, s, e, e];
  const dx = Math.sign(q.x - p.x);
  const dy = Math.sign(q.y - p.y);

  if (p.x === q.x) return recta({ x: p.x, y: p.y + (dy * H) / 2 }, { x: q.x, y: q.y - dy * (H / 2 + 2) });
  if (p.y === q.y) return recta({ x: p.x + dx * media(a), y: p.y }, { x: q.x - dx * (media(b) + 2), y: q.y });

  /* Borde superior o inferior. Debajo de una persona va su nombre. */
  const borde = (n: MapNode, haciaAbajo: boolean) => {
    const c = pos(n);
    if (n.tone === "person") return { x: c.x, y: haciaAbajo ? c.y + R + 32 : c.y - R - 2 };
    return { x: c.x, y: c.y + (haciaAbajo ? 1 : -1) * (H / 2 + 2) };
  };
  const esV = (n: MapNode) => n.tone === "person" || n.vertical;
  if (esV(b)) {
    const s = { x: p.x + dx * media(a), y: p.y };
    const e = borde(b, dy < 0);
    return [s, { x: s.x + (e.x - s.x) * 0.75, y: s.y }, { x: e.x, y: s.y + (e.y - s.y) * 0.25 }, e];
  }
  if (esV(a)) {
    const s = borde(a, dy > 0);
    const e = { x: q.x - dx * (media(b) + 2), y: q.y };
    return [s, { x: s.x, y: e.y + (s.y - e.y) * 0.25 }, { x: e.x + (s.x - e.x) * 0.75, y: e.y }, e];
  }
  const s = { x: p.x + dx * media(a), y: p.y };
  const e = { x: q.x - dx * (media(b) + 2), y: q.y };
  const m = (s.x + e.x) / 2;
  return [s, { x: m, y: s.y }, { x: m, y: e.y }, e];
}

const punto = ([a, b, c, d]: [P, P, P, P], t: number): P => {
  const u = 1 - t;
  const f = (k: "x" | "y") => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k];
  return { x: f("x"), y: f("y") };
};

/**
 * Mapa de conexiones: piezas unidas por flechas que dicen qué se transmite, con un punto que recorre
 * cada conexión. En contenedores estrechos se convierte en una lista vertical con la misma información.
 */
export function ConnectionMap({ map }: { map: ConnectionMapData }) {
  const { t } = useContent();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const nodo = (k: string) => map.nodes.find((n) => n.id === k)!;
  const resumen = map.edges
    .map((e) => `${nodo(e.from).title} ${e.both ? "↔" : "→"} ${nodo(e.to).title}: ${e.label}`)
    .join(". ");
  const alto = map.nodes.some((n) => n.row === "bottom") ? 418 : 300;

  return (
    <figure className="mapa panel">
      <div className="mapa-ancho">
        <svg viewBox={`0 0 1180 ${alto}`} role="img" aria-label={resumen}>
          <defs>
            <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path className="punta" d="M0 0L10 5L0 10z" />
            </marker>
          </defs>

          {map.edges.map((e, i) => {
            const c = curva(nodo(e.from), nodo(e.to));
            const d = `M${c[0].x} ${c[0].y}C${c[1].x} ${c[1].y} ${c[2].x} ${c[2].y} ${c[3].x} ${c[3].y}`;
            return (
              <g key={i}>
                <path className="via" d={d} markerEnd={`url(#${id})`} markerStart={e.both ? `url(#${id})` : undefined} />
                <circle className="pulso" r="4.5" opacity="0">
                  <set attributeName="opacity" to="1" begin={`${i * 0.45}s`} />
                  <animateMotion dur={`${2.6 + (i % 3) * 0.3}s`} begin={`${i * 0.45}s`} repeatCount="indefinite" path={d} />
                </circle>
              </g>
            );
          })}

          {map.nodes.map((n) => (
            <Pieza key={n.id} n={n} />
          ))}

          {map.edges.map((e, i) => (
            <Etiqueta key={i} e={e} a={nodo(e.from)} b={nodo(e.to)} />
          ))}
        </svg>
      </div>

      {/* Versión estrecha: cada pieza indica cómo se conecta con las anteriores. */}
      <ol className="mapa-lista">
        {map.nodes.map((n, i) => {
          const antes = map.nodes.slice(0, i);
          const vias = map.edges.filter(
            (e) => (e.to === n.id && antes.some((x) => x.id === e.from)) || (e.from === n.id && antes.some((x) => x.id === e.to)),
          );
          return (
            <li key={n.id}>
              {vias.length > 0 && (
                <ul className="enlaces">
                  {vias.map((e) => {
                    const llega = e.to === n.id;
                    const otro = nodo(llega ? e.from : e.to);
                    return (
                      <li key={e.from + e.to}>
                        <span aria-hidden="true">{e.both ? "↕" : llega ? "↓" : "↑"}</span>
                        <span>
                          <b>{e.label}</b>
                          {otro.id !== map.nodes[i - 1].id && <small>{` ${e.both ? t.mapWith : llega ? t.mapFrom : t.mapTo} ${otro.title}`}</small>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className={`ficha-nodo ${n.tone ?? ""}`}>
                {n.kicker && <em>{n.kicker}</em>}
                <strong>{n.title}</strong>
                {n.detail && <span>{n.detail}</span>}
              </div>
            </li>
          );
        })}
      </ol>
      <figcaption>{map.caption}</figcaption>
    </figure>
  );
}

function Pieza({ n }: { n: MapNode }) {
  const { x, y } = pos(n);
  if (n.tone === "person")
    return (
      <g className="pieza person">
        <circle cx={x} cy={y} r={R} />
        <g className="silueta">
          <circle cx={x} cy={y - 10} r={9} />
          <path d={`M${x - 17} ${y + 19}c2-13 32-13 34 0`} />
        </g>
        <text className="tit" x={x} y={y + R + 22} textAnchor="middle">
          {n.title}
        </text>
      </g>
    );
  return (
    <g className={`pieza ${n.tone ?? ""}`}>
      {n.kicker && (
        <text className="kic" x={x} y={y - H / 2 - 11} textAnchor="middle">
          {n.kicker}
        </text>
      )}
      <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx={6} />
      <text className="tit" x={x} y={y + (n.detail ? -4 : 6)} textAnchor="middle">
        {n.title}
      </text>
      {n.detail && (
        <text className="det" x={x} y={y + 18} textAnchor="middle">
          {n.detail}
        </text>
      )}
    </g>
  );
}

function Etiqueta({ e, a, b }: { e: MapEdge; a: MapNode; b: MapNode }) {
  const c = curva(a, b);
  const m = punto(c, 0.5);
  if (a.col === b.col)
    return (
      <text className="eti" x={m.x + 14} y={m.y + 5}>
        {e.label}
      </text>
    );
  return (
    <text className="eti" x={m.x} y={a.row === b.row ? m.y - 11 : m.y + 5} textAnchor="middle">
      {e.label}
    </text>
  );
}
