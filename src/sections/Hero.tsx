import { Link } from "react-router";
import { useContent } from "../data";

export function Hero() {
  const { t, profile, home } = useContent();
  return (
    <section aria-labelledby="hero-titulo" className="wrap">
      <div className="hero panel">
        <div className="hero-txt">
          <p className="eyebrow">{profile.name}</p>
          <h1 id="hero-titulo">{profile.headline}</h1>
          <p className="lead">{profile.lead}</p>
          <div className="cta">
            <Link className="btn btn-pri" to={home("proyectos")}>
              {t.seeProjects}
            </Link>
            <Link className="btn btn-sec" to={home("contacto")}>
              {t.write}
            </Link>
            {profile.cv && (
              <a className="btn btn-sec" href={profile.cv} download>
                {t.downloadCv}
              </a>
            )}
          </div>
        </div>
        {profile.photo && (
          <figure className="foto">
            <img src={profile.photo} alt={`${t.portrait} ${profile.name}`} width={800} height={1000} fetchPriority="high" />
          </figure>
        )}
      </div>
    </section>
  );
}
