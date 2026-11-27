import type { ReactNode } from "react";
import { Link, useParams } from "react-router";
import { ProjectMedia } from "../components/ui/ProjectMedia";
import { ConnectionMap } from "../components/diagrams/ConnectionMap";
import { ProjectVideo, Screens } from "../components/ui/Gallery";
import { mapFor } from "../data/maps";
import { Reveal } from "../components/ui/Reveal";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "../components/ui/Icons";
import { useContent } from "../data";
import { ContactButton } from "../components/ui/ContactDialog";
import type { ScreenshotMedia, VideoMedia } from "../types/content";
import { NotFound } from "./NotFound";

const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export function ProjectDetail() {
  const { slug = "" } = useParams();
  const { lang, t, projects: visibleProjects, getProject, statusText, home, projectUrl } = useContent();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  const idx = visibleProjects.findIndex((p) => p.slug === project.slug);
  const next = visibleProjects[(idx + 1) % visibleProjects.length];
  const host = project.links.live?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const galeria = project.gallery ?? [];
  const video = galeria.find((m): m is VideoMedia => m.type === "video");
  const pantallas = galeria.filter((m): m is ScreenshotMedia => m.type === "screenshot");
  const mapa = mapFor(project.slug, lang);
  const urlMarco = host ?? (project.cover.type === "screenshot" ? project.cover.url : undefined);

  return (
    <article className="caso">
      {/* Cabecera */}
      <header className="wrap caso-cab">
        <Link to={home("proyectos")} className="volver">
          <ArrowLeft /> {t.allProjects}
        </Link>
        <Reveal className="caso-intro">
          <p className="eyebrow">{project.kind === "cliente" ? `${t.client} · ${project.country}` : t.own}</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          <div className="caso-acc">
            <span className="estado">{statusText(project)}</span>
            {project.links.live && (
              <a className="btn btn-pri" href={project.links.live} target="_blank" rel="noreferrer">
                {t.visit} {host} <ArrowUpRight />
              </a>
            )}
            {project.links.repo && (
              <a className="btn btn-sec" href={project.links.repo} target="_blank" rel="noreferrer">
                {t.seeCode} <ArrowUpRight />
              </a>
            )}
            {video && (
              <a className="btn btn-sec" href="#video">
                {t.seeVideo}
              </a>
            )}
          </div>
        </Reveal>
      </header>

      {/* Imagen principal */}
      <div className="wrap">
        <Reveal className="caso-portada">
          <ProjectMedia media={project.cover} eager />
        </Reveal>

        {project.facts && project.facts.length > 0 && (
          <Reveal className="cifras">
            {project.facts.map((f) => (
              <div key={f.label} className="panel">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </Reveal>
        )}
      </div>

      {/* Video */}
      {video && (
        <section id="video" className="sec" aria-labelledby="video-titulo">
          <div className="wrap">
            <Reveal className="cab">
              <div>
                <h2 id="video-titulo" className="h2">
                  {t.inAction}
                </h2>
                <p>{t.inActionText(project.shortTitle)}</p>
              </div>
            </Reveal>
            <Reveal>
              <ProjectVideo video={video} />
            </Reveal>
          </div>
        </section>
      )}

      {/* El caso */}
      <section className={`sec ${video ? "sec-0" : ""}`} aria-label={t.theCase}>
        <div className="wrap">
          <Reveal className="panel ficha">
            <Fila titulo={t.problem}>
              {project.problem.map((x) => (
                <p key={x}>{x}</p>
              ))}
            </Fila>
            {project.constraint && project.constraint.length > 0 && (
              <Fila titulo={t.constraints}>
                <Lista items={project.constraint} />
              </Fila>
            )}
            <Fila titulo={t.solution}>
              <Lista items={project.solution} />
            </Fila>
          </Reveal>
        </div>
      </section>

      {/* Cómo funciona */}
      {mapa && (
        <section className="sec sec-0" aria-labelledby="funciona-titulo">
          <div className="wrap">
            <Reveal className="cab">
              <h2 id="funciona-titulo" className="h2">
                {t.howItWorks}
              </h2>
            </Reveal>
            <Reveal>
              <ConnectionMap map={mapa} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Pantallas */}
      {pantallas.length > 0 && (
        <section className="sec sec-0" aria-labelledby="pantallas-titulo">
          <div className="wrap">
            <Reveal className="cab">
              <div>
                <h2 id="pantallas-titulo" className="h2">
                  {t.screens}
                </h2>
                <p>{t.screensText}</p>
              </div>
            </Reveal>
            <Screens items={pantallas} host={urlMarco} />
          </div>
        </section>
      )}

      {/* Decisiones técnicas */}
      {project.decisions.length > 0 && (
        <section className="sec sec-0" aria-labelledby="decisiones-titulo">
          <div className="wrap">
            <Reveal className="cab">
              <h2 id="decisiones-titulo" className="h2">
                {t.decisions}
              </h2>
            </Reveal>
            <ol className="decisiones">
              {project.decisions.map((d, i) => (
                <Reveal as="li" key={d.title} className="panel" delay={(i % 2) * 70}>
                  <span className="num">{roman[i]}.</span>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Ficha técnica */}
      <section className="sec sec-0" aria-label={t.techSheet}>
        <div className="wrap">
          <Reveal className="panel ficha-tec">
            <div>
              <h3>{t.technologies}</h3>
              <ul className="chips">
                {project.stack.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            {project.role && (
              <div>
                <h3>{t.role}</h3>
                <p>{project.role}</p>
              </div>
            )}
            <div>
              <h3>{t.status}</h3>
              <p>
                {statusText(project)}
                {project.links.live && (
                  <>
                    {" · "}
                    <a href={project.links.live} target="_blank" rel="noreferrer" className="enl">
                      {host}
                    </a>
                  </>
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Siguiente proyecto y contacto */}
      <section className="sec sec-0" aria-label={t.nextProject}>
        <div className="wrap siguiente">
          <Link to={projectUrl(next.slug)} className="panel sig-tarjeta">
            <div className="sig-img">
              <ProjectMedia media={next.cover} variant="fill" />
            </div>
            <div className="sig-txt">
              <p className="eyebrow">{t.nextCase}</p>
              <h2>{next.title}</h2>
              <p>{next.tagline}</p>
              <span className="enl">
                {t.seeCase} <ArrowRight />
              </span>
            </div>
          </Link>
          <div className="panel sig-contacto">
            <h2>{t.needSimilar}</h2>
            <p>{t.needSimilarText}</p>
            <ContactButton subject={`${t.similarTo}: ${project.title}`}>{t.write}</ContactButton>
          </div>
        </div>
      </section>
    </article>
  );
}

function Fila({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="fila">
      <h2>{titulo}</h2>
      <div>{children}</div>
    </section>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="lista">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
