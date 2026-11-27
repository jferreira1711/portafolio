import type { ReactNode } from "react";

/** Marco de navegador discreto, con la dirección del sitio. */
export function BrowserFrame({ url, children, className = "" }: { url?: string; children: ReactNode; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-md border border-line bg-surface ${className}`}>
      <div className="flex h-8 items-center gap-3 border-b border-line px-3" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </div>
        {url && (
          <div className="mx-auto max-w-[60%] truncate rounded-[3px] bg-soft px-3 text-[12px] leading-5 text-muted">{url}</div>
        )}
        <div className="w-[30px]" />
      </div>
      {children}
    </figure>
  );
}

/** Marco de teléfono sobrio. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <figure
      className={`mx-auto w-full max-w-[260px] overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface p-1.5 ${className}`}
    >
      <div className="overflow-hidden rounded-[1.35rem] border border-line">{children}</div>
    </figure>
  );
}
