import { useContent } from "../../data";

export function Footer() {
  const { t, profile } = useContent();
  const year = new Date().getFullYear();
  return (
    <footer className="pie-pag">
      <div className="wrap">
        <span>
          © <span suppressHydrationWarning>{year}</span> {profile.name}
        </span>
        <a className="enl" href="#top">
          {t.top}
        </a>
      </div>
    </footer>
  );
}
