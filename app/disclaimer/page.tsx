import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Educational Disclaimer", description: "Important limits on the educational, health, relationship, third-party, and sponsored content published by JadeDoiaz.com." };

export default function DisclaimerPage() {
  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Educational notice" title="Read with discernment." deck="JadeDoiaz.com offers evidence-informed adult education—not diagnosis, treatment, crisis intervention, or a substitute for individualized professional care." />
      <section className="content-section">
        <div className="shell narrow-shell article-copy">
          <h2>General education only</h2>
          <p>Articles, research summaries, guides, games, newsletters, and community resources are provided for general adult education and reflection. They do not establish a clinician–patient, therapist–client, attorney–client, educator–student, fiduciary, or other professional relationship.</p>

          <h2>Not medical or mental-health care</h2>
          <p>Do not use this site to diagnose or treat a physical or mental-health condition. Sexual pain, trauma symptoms, medication concerns, pregnancy, infection risk, abuse, and other health or safety issues should be discussed with an appropriately qualified professional who can evaluate your circumstances.</p>

          <h2>Consent and safety</h2>
          <p>Educational examples cannot determine whether a real-world situation is consensual, lawful, or safe. Consent must be voluntary, informed, specific, and open to revision. No article, score, badge, membership, or game result should be interpreted as approval of a particular relationship, practice, or person.</p>

          <h2>Research has limits</h2>
          <p>Research findings are shaped by study design, samples, definitions, culture, measurement, and publication date. Evidence may evolve, and a population-level association does not predict an individual outcome. Interpretive commentary is identified as education rather than presented as settled fact.</p>

          <h2>Third-party links and member content</h2>
          <p>External links, classifieds, advertisements, and member submissions are not professional endorsements. Review a provider’s qualifications, policies, safety practices, and claims independently. JadeDoiaz.com is not responsible for transactions, communications, or content controlled by third parties.</p>

          <h2>Sponsored and affiliate content</h2>
          <p>Some pages may display clearly identified sponsored or affiliate material. JadeDoiaz.com may receive compensation when a visitor follows or acts on certain links. Compensation does not change the educational standards applied to editorial content, but advertising destinations operate under their own terms and privacy practices.</p>

          <h2>Emergencies and immediate danger</h2>
          <p>This platform does not provide crisis response. In an emergency, imminent danger, suspected abuse, or risk of harm, contact local emergency services or an appropriate crisis, medical, legal, or safeguarding resource in your location.</p>

          <h2>Questions</h2>
          <p>Questions about the scope of this educational platform may be sent to <a href="mailto:hello@jadedoiaz.com">hello@jadedoiaz.com</a>.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
