import { useState } from "react";
import { Reveal } from "../components/ui/Reveal";
import { GitHubIcon, LinkedInIcon, TelegramIcon } from "../components/ui/BrandIcons";
import { ContactButton } from "../components/ui/ContactDialog";
import { Check, Mail } from "../components/ui/Icons";
import { useContent } from "../data";
import { mailto, telegramUrl } from "../data/profile";

export function Contact() {
  const { t, profile } = useContent();
  const c = profile.contact;
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="sec sec-0">
      <div className="wrap">
        <Reveal className="panel ct">
          <h2 id="contacto-titulo">{profile.contactTitle}</h2>
          <p>{profile.contactText}</p>
          <ContactButton subject={t.project}>{t.write}</ContactButton>
          <div className="pld">
            <CopyEmail email={c.email} />
            <a href={telegramUrl} target="_blank" rel="noreferrer">
              <TelegramIcon className="size-4" />@{c.telegram}
            </a>
            <a href={c.linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
            <a href={c.github} target="_blank" rel="noreferrer">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** El email se copia al portapapeles; si no se puede, abre el cliente de correo. */
function CopyEmail({ email }: { email: string }) {
  const { t } = useContent();
  const [hecho, setHecho] = useState(false);
  return (
    <button
      type="button"
      title={t.copyEmail}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setHecho(true);
          setTimeout(() => setHecho(false), 1800);
        } catch {
          location.href = mailto(t.project);
        }
      }}
    >
      {hecho ? <Check /> : <Mail />}
      <span aria-live="polite">{hecho ? t.emailCopied : email}</span>
    </button>
  );
}
