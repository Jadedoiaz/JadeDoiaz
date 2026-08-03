import type { Metadata } from "next";
import { AdProposalForm } from "@/components/AdProposalForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LuxuryIcon } from "@/components/LuxuryIcon";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Ad Space & Partnerships",
  description: "Submit an advertising, sponsorship, affiliate, or educational partnership proposal for JadeDoiaz.com."
};

const placements = [
  ["Homepage feature", "A restrained, clearly disclosed placement within a high-visibility editorial section."],
  ["Newsletter sponsorship", "A sponsored note or supporting partner placement in selected Salon correspondence."],
  ["Library or blog", "Contextual sponsorship near aligned educational content without influencing conclusions."],
  ["Interactive placement", "A clearly identified widget, story, or creative experience reviewed for technical, audience, and policy fit."]
];

export default function AdvertisePage() {
  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Ad space offer" title="Partnerships with standards." deck="JadeDoiaz.com considers thoughtful proposals from scholarly, wellness, publishing, hospitality, cultural, design, and adult-oriented organizations whose promotions respect consent, legality, privacy, and informed choice." />
      <section className="content-section">
        <div className="shell placement-grid">
          {placements.map(([title, copy]) => <article className="placement-card" key={title}><LuxuryIcon name="spark" /><h2>{title}</h2><p>{copy}</p></article>)}
        </div>
      </section>
      <section className="proposal-section">
        <div className="shell proposal-layout">
          <aside className="proposal-policy">
            <p className="eyebrow">Editorial review</p>
            <h2>Audience trust comes first.</h2>
            <p>Submitting a proposal does not guarantee acceptance. Paid and affiliate placements are disclosed, reviewed for audience fit, and kept separate from editorial conclusions.</p>
            <h3>Not accepted</h3>
            <ul><li>Misleading health or performance claims</li><li>Coercive, exploitative, or nonconsensual services</li><li>Unlawful or age-inappropriate material</li><li>Unverified supplements or restricted medical products</li><li>Political persuasion campaigns</li><li>Predatory financial offers, malware, spam, or deceptive traffic</li></ul>
            <p>Questions may also be sent to <a href="mailto:hello@jadedoiaz.com">hello@jadedoiaz.com</a>.</p>
          </aside>
          <div className="proposal-card"><p className="eyebrow">Submit for consideration</p><h2>Ad Space Proposal</h2><AdProposalForm /></div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
