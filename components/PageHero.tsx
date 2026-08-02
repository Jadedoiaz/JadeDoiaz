import type { ReactNode } from "react";
import { GoldFlourish } from "./GoldFlourish";

export function PageHero({ kicker, title, deck, actions }: { kicker: string; title: string; deck: string; actions?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="bokeh bokeh-one" /><div className="bokeh bokeh-two" />
      <div className="shell page-hero-inner">
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
        <div className="ornament-rule"><span /></div>
        <p>{deck}</p>
        {actions ? <div className="hero-actions">{actions}</div> : null}
      </div>
      <GoldFlourish compact />
    </section>
  );
}
