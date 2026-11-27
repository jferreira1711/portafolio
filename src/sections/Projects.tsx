import { Reveal } from "../components/ui/Reveal";
import { ProjectCarousel } from "../components/ui/ProjectCarousel";
import { useContent } from "../data";

export function Projects() {
  const { t, projects } = useContent();
  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo" className="sec sec-0">
      <div className="wrap">
        <Reveal className="cab">
          <div>
            <h2 id="proyectos-titulo" className="h2">
              {t.nav.projects}
            </h2>
            <p>{t.projectsIntro}</p>
          </div>
        </Reveal>
        <Reveal>
          <ProjectCarousel projects={projects} />
        </Reveal>
      </div>
    </section>
  );
}
