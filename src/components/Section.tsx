import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  badge?: ReactNode;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, description, badge, children }: SectionProps) {
  return (
    <section id={id} className="container-page scroll-mt-24 py-14 sm:py-20">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {eyebrow ? <p className="heading-eyebrow">{eyebrow}</p> : null}
          <h2 className="heading-title">{title}</h2>
          {description ? <p className="heading-sub">{description}</p> : null}
        </div>
        {badge ? <div className="flex shrink-0 items-center gap-2">{badge}</div> : null}
      </header>
      <div className="mt-8">{children}</div>
    </section>
  );
}
