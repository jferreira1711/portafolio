import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Copy, Mail as MailIcon, X } from "lucide-react";
import { useContent } from "../../data";
import { gmailUrl, mailto, telegramUrl } from "../../data/profile";
import { GitHubIcon, LinkedInIcon, TelegramIcon } from "./BrandIcons";
import { ArrowUpRight, Check } from "./Icons";

/**
 * Botón "Escríbeme": abre una ventana con todas las formas de contacto.
 * `subject` se usa como asunto del correo y como mensaje inicial de Telegram.
 */
export function ContactButton({ subject, children }: { subject: string; children: ReactNode }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <>
      <button type="button" className="btn btn-pri" aria-haspopup="dialog" onClick={() => setAbierta(true)}>
        {children}
      </button>
      {abierta && createPortal(<ContactDialog subject={subject} cerrar={() => setAbierta(false)} />, document.body)}
    </>
  );
}

/** Ventana nativa <dialog>: Esc, foco contenido y fondo bloqueado vienen de serie. */
function ContactDialog({ subject, cerrar }: { subject: string; cerrar: () => void }) {
  const { t, profile } = useContent();
  const c = profile.contact;
  const ref = useRef<HTMLDialogElement>(null);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    /* Bloquea el desplazamiento del fondo y compensa el ancho de la barra para que nada salte */
    const { style } = document.body;
    const antes = { overflow: style.overflow, paddingRight: style.paddingRight };
    const barra = window.innerWidth - document.documentElement.clientWidth;
    style.overflow = "hidden";
    if (barra > 0) style.paddingRight = `${barra}px`;
    return () => {
      Object.assign(style, antes);
    };
  }, []);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(c.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      /* sin portapapeles: la dirección se ve y se puede seleccionar */
    }
  };

  const canales = [
    { id: "telegram", icono: <TelegramIcon className="size-[22px]" />, nombre: "Telegram", valor: `@${c.telegram}`, href: `${telegramUrl}?text=${encodeURIComponent(subject)}` },
    { id: "linkedin", icono: <LinkedInIcon className="size-5" />, nombre: "LinkedIn", valor: profile.shortName, href: c.linkedin },
    { id: "github", icono: <GitHubIcon className="size-[22px]" />, nombre: "GitHub", valor: c.github.replace("https://github.com/", ""), href: c.github },
  ];

  return (
    <dialog
      ref={ref}
      className="dialogo"
      aria-labelledby="dialogo-titulo"
      onClose={cerrar}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
    >
      <div className="dialogo-in">
        <button type="button" className="ico dialogo-x" onClick={() => ref.current?.close()} aria-label={t.close}>
          <X size={20} strokeWidth={1.6} aria-hidden="true" />
        </button>
        <div className="dialogo-cab">
          {profile.photo && <img src={profile.photo} alt="" width={64} height={64} />}
          <div>
            <h2 id="dialogo-titulo">{t.contactTitle}</h2>
            <p>{t.contactHint}</p>
          </div>
        </div>

        <div className="canal canal-email">
          <span className="logo email">
            <MailIcon size={21} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="canal-txt">
            <b>Email</b>
            <span>{c.email}</span>
          </span>
          <div className="canal-acc">
            <a href={gmailUrl(subject)} target="_blank" rel="noreferrer">
              {t.openGmail}
            </a>
            <a href={mailto(subject)}>{t.mailApp}</a>
            <button type="button" onClick={copiar}>
              {copiado ? <Check /> : <Copy size={15} strokeWidth={1.8} aria-hidden="true" />}
              <span aria-live="polite">{copiado ? t.copied : t.copy}</span>
            </button>
          </div>
        </div>

        {canales.map((x) => (
          <a key={x.id} className="canal" href={x.href} target="_blank" rel="noreferrer">
            <span className={`logo ${x.id}`}>{x.icono}</span>
            <span className="canal-txt">
              <b>{x.nombre}</b>
              <span>{x.valor}</span>
            </span>
            <ArrowUpRight className="ir" />
          </a>
        ))}
      </div>
    </dialog>
  );
}
