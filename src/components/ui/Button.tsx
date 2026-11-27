import type { ReactNode } from "react";
import { Link } from "react-router";

type Variant = "primary" | "secondary";

const base =
  "inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-ink px-[22px] text-[15px] font-semibold transition-colors duration-200";
const variants: Record<Variant, string> = {
  primary: "bg-ink text-on-ink hover:bg-ink-hover hover:border-ink-hover",
  secondary: "text-ink hover:bg-ink hover:text-on-ink",
};

export function ButtonLink({
  to,
  href,
  children,
  variant = "primary",
  external,
  download,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  download?: boolean;
}) {
  const cls = `${base} ${variants[variant]}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
    >
      {children}
    </a>
  );
}
