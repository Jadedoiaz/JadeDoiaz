import type { ReactNode } from "react";

export function PageHero({
  kicker,
  title,
  deck,
  actions
}: {
  kicker: string;
  title: string;
  deck: string;
  actions?: ReactNode;
}) {
  return (
    <section className="page-hero section-dark">
      <div className="shell page-hero-inner">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p>{deck}</p>
        {actions ? <div className="hero-actions">{actions}</div> : null}
      </div>
    </section>
  );
}
