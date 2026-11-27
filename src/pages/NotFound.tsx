import { Link } from "react-router";
import { Container } from "../components/layout/Container";
import { useContent } from "../data";

export function NotFound() {
  const { t, home } = useContent();
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">{t.error404}</p>
      <h1 className="mt-3 text-[38px] leading-tight sm:text-[48px]">{t.notFound}</h1>
      <p className="mt-4 max-w-md text-muted">{t.notFoundText}</p>
      <Link to={home()} className="link mt-8 text-ink">
        ← {t.backHome}
      </Link>
    </Container>
  );
}
