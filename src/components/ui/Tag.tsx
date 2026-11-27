export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-[3px] border border-line bg-surface px-2.5 py-0.5 text-[14px] leading-6 text-fg">
      {children}
    </span>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
      {items.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}
