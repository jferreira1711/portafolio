import { Fragment } from "react";
import type { FlowColumn } from "../../types/content";

/**
 * Diagrama de flujo en HTML. Se adapta al ancho de su contenedor (container queries).
 * - compact (tarjetas): siempre en fila, solo títulos; los detalles aparecen si hay sitio.
 * - completo: en fila desde ~670 px de contenedor, en columna por debajo.
 */
export function FlowDiagram({ columns, compact }: { columns: FlowColumn[]; compact?: boolean }) {
  const label = columns.map((c) => `${c.label}: ${c.nodes.map((n) => n.title).join(", ")}`).join(" → ");

  return (
    <div className="@container w-full">
      <div
        role="img"
        aria-label={label}
        className={`flex gap-1.5 @md:gap-2.5 ${compact ? "flex-row items-stretch" : "flex-col @2xl:flex-row @2xl:items-stretch"}`}
      >
        {columns.map((col, i) => (
          <Fragment key={col.label}>
            {i > 0 && <Arrow compact={compact} />}
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <span className={`label truncate ${compact ? "hidden @md:block" : ""}`}>{col.label}</span>
              <div
                className={`flex flex-1 flex-col justify-center gap-1.5 @md:gap-2 ${
                  col.boundary ? "rounded-[4px] border border-dashed border-line-strong p-1.5 @md:p-2" : ""
                }`}
              >
                {col.nodes.map((n) => (
                  <div
                    key={n.title}
                    className={`rounded-[4px] border px-2 py-1.5 text-center @md:px-3 @md:py-2.5 ${
                      n.tone === "accent"
                        ? "border-ink bg-surface"
                        : n.tone === "muted"
                          ? "border-line bg-transparent"
                          : "border-line bg-surface"
                    }`}
                  >
                    <div className="text-[12.5px] leading-snug text-ink @md:text-[14px]">{n.title}</div>
                    {n.detail && (
                      <div className={`mt-0.5 text-[11.5px] leading-4 text-muted @md:text-[12.5px] ${compact ? "hidden @lg:block" : ""}`}>
                        {n.detail}
                      </div>
                    )}
                  </div>
                ))}
                {col.boundary && (
                  <div className={`mt-auto pt-1 text-center text-[11.5px] leading-4 text-muted ${compact ? "hidden @lg:block" : ""}`}>
                    {col.boundary}
                  </div>
                )}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function Arrow({ compact }: { compact?: boolean }) {
  return (
    <div aria-hidden="true" className={`flex shrink-0 items-center justify-center text-subtle ${compact ? "@md:pt-6" : "@2xl:pt-6"}`}>
      <svg
        viewBox="0 0 24 24"
        className={`size-3.5 @md:size-4 ${compact ? "" : "rotate-90 @2xl:rotate-0"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 12h15M14 7l5 5-5 5" />
      </svg>
    </div>
  );
}
