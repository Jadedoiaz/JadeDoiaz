import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { VibeCheckoutRedirect } from "@/components/VibeCheckoutRedirect";

export const metadata: Metadata = {
  title: "Join Vibe",
  description: "Begin secure checkout for Jade Doiaz Vibe membership.",
  robots: { index: false, follow: false }
};

export default function JoinVibePage() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="Vibe membership"
        title="Open the full experience."
        deck="Secure monthly checkout for the complete research library, interactive books, Intimacy Lab, member tools, and classifieds."
      />
      <section className="content-section">
        <div className="shell narrow-shell">
          <VibeCheckoutRedirect />
        </div>
      </section>
      <Footer />
    </main>
  );
}
