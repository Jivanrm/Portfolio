export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <div className="panel-label mb-2">{eyebrow}</div> : null}
      <h1 className="display-font text-3xl font-bold tracking-wide text-navy sm:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-ink-soft sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function SectionBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="schematic-frame rounded-xl p-5 sm:p-6">
      <h2 className="display-font text-xl font-bold tracking-wide text-navy">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft sm:text-base">
        {children}
      </div>
    </section>
  );
}
