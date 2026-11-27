import type {
  BudgetMedia,
  DiagramMedia,
  ProjectMedia as Media,
  ScreenshotMedia,
} from "../../types/content";
import { BrowserFrame, PhoneFrame } from "./Frames";
import { FlowDiagram } from "../diagrams/FlowDiagram";

/** Imagen que cambia con el tema si tiene versión oscura. */
function ThemedImage({ m, className = "", eager }: { m: ScreenshotMedia; className?: string; eager?: boolean }) {
  const common = {
    width: m.width,
    height: m.height,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    decoding: "async" as const,
  };
  if (!m.dark) return <img src={m.light} alt={m.alt} className={className} {...common} />;
  return (
    <>
      <img src={m.light} alt={m.alt} className={`${className} dark:hidden`} {...common} />
      <img src={m.dark} alt={m.alt} className={`${className} hidden dark:block`} {...common} />
    </>
  );
}

/**
 * Media de un proyecto.
 * - `card`: portada de tarjeta, proporción 16:10 sin marco (el marco lo pone la tarjeta).
 * - `full`: página de detalle, con marco de navegador o de teléfono.
 */
export function ProjectMedia({
  media,
  variant = "full",
  eager,
}: {
  media: Media;
  variant?: "card" | "full" | "fill";
  eager?: boolean;
}) {
  const card = variant === "card";

  /* fill: ocupa todo su contenedor (posición absoluta). Lo usan el carrusel y los servicios. */
  if (variant === "fill") {
    if (media.type === "video")
      return (
        <img src={media.poster} alt={media.alt} loading={eager ? "eager" : "lazy"} decoding="async" className="absolute inset-0 h-full w-full bg-[#0e1119] object-contain" />
      );
    if (media.type === "screenshot")
      return (
        <ThemedImage
          m={media}
          eager={eager}
          className={`absolute inset-0 h-full w-full ${
            media.frame === "phone"
              ? "bg-soft object-contain p-4"
              : media.fit === "contain"
                ? "bg-[#0e1119] object-contain"
                : "object-cover object-center"
          }`}
        />
      );
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-soft p-5 sm:p-10">
        {media.type === "diagram" ? (
          <div className="w-full max-w-[560px]">
            <FlowDiagram columns={media.columns} compact />
          </div>
        ) : media.type === "budget" ? (
          <Budget media={media} compact />
        ) : (
          <span className="text-[15px] text-muted">{media.label}</span>
        )}
      </div>
    );
  }

  if (media.type === "placeholder") return <Placeholder label={media.label} />;

  if (media.type === "video") {
    if (card)
      return (
        <div className="aspect-[16/10] overflow-hidden bg-soft">
          <img src={media.poster} alt={media.alt} loading="lazy" className="h-full w-full object-cover" />
        </div>
      );
    return (
      <figure className="overflow-hidden rounded-md border border-line bg-black">
        <video
          src={media.src}
          poster={media.poster}
          width={media.width}
          height={media.height}
          controls
          playsInline
          preload="metadata"
          aria-label={media.alt}
          className="block aspect-video w-full"
        />
      </figure>
    );
  }

  if (media.type === "diagram") {
    if (card)
      return (
        <div className="flex aspect-[16/10] items-center justify-center bg-soft p-5 sm:p-7">
          <FlowDiagram columns={media.columns} compact />
        </div>
      );
    return <DiagramBlock media={media} />;
  }

  if (media.type === "budget") {
    if (card)
      return (
        <div className="flex aspect-[16/10] items-center justify-center bg-soft p-6">
          <Budget media={media} compact />
        </div>
      );
    return (
      <figure className="rounded-md border border-line bg-surface">
        <figcaption className="label border-b border-line px-5 py-3">{media.title}</figcaption>
        <div className="flex justify-center px-5 py-10 sm:py-14">
          <Budget media={media} />
        </div>
      </figure>
    );
  }

  if (card) {
    return (
      <div className="aspect-[16/10] overflow-hidden bg-soft">
        <ThemedImage
          m={media}
          eager={eager}
          className={`h-full w-full object-cover ${media.position === "center" ? "object-center" : "object-top"}`}
        />
      </div>
    );
  }

  if (media.frame === "phone") {
    return (
      <PhoneFrame>
        <ThemedImage m={media} eager={eager} className="w-full" />
      </PhoneFrame>
    );
  }

  return (
    <BrowserFrame url={media.url}>
      <ThemedImage m={media} eager={eager} className="w-full" />
    </BrowserFrame>
  );
}

function DiagramBlock({ media }: { media: DiagramMedia }) {
  return (
    <figure className="rounded-md border border-line bg-surface">
      <div className="label border-b border-line px-5 py-3">{media.title}</div>
      <div className="p-4 sm:p-8">
        <FlowDiagram columns={media.columns} />
      </div>
      {media.caption && (
        <figcaption className="border-t border-line px-5 py-3 text-[15px] text-muted sm:px-8">{media.caption}</figcaption>
      )}
    </figure>
  );
}

/** Barra 50/30/20 con leyenda. */
function Budget({ media, compact }: { media: BudgetMedia; compact?: boolean }) {
  const cols = media.parts.map((p) => `${p.value}fr`).join(" ");
  const tones = ["bg-ink", "bg-[#8792ad] dark:bg-[#6b7690]", "bg-accent"];
  return (
    <div className={`w-full ${compact ? "max-w-[380px]" : "max-w-[560px]"}`}>
      <div
        className="grid h-3.5 overflow-hidden rounded-[3px]"
        style={{ gridTemplateColumns: cols }}
        role="img"
        aria-label={media.parts.map((p) => `${p.label} ${p.value} %`).join(", ")}
      >
        {media.parts.map((p, i) => (
          <i key={p.label} className={tones[i % tones.length]} />
        ))}
      </div>
      <div className="mt-3 grid gap-2" style={{ gridTemplateColumns: cols }} aria-hidden="true">
        {media.parts.map((p) => (
          <span key={p.label} className="min-w-0 text-[12.5px] leading-tight text-muted">
            <b className={`block font-serif font-normal text-ink ${compact ? "text-[26px]" : "text-[34px]"}`}>{p.value}</b>
            {p.label}
          </span>
        ))}
      </div>
      {media.caption && !compact && <p className="mt-6 text-[14.5px] text-muted">{media.caption}</p>}
    </div>
  );
}

/** Hueco claramente marcado para contenido pendiente. */
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-line-strong bg-soft p-6 text-center ${className}`}
    >
      <span className="eyebrow">Pendiente</span>
      <span className="text-[15px] text-muted">{label}</span>
    </div>
  );
}
