import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <main>
      <Header />
      <PageHero
        kicker="404"
        title="This page is not in the archive."
        deck="The route may have changed, or the requested thesis has not been published."
        actions={<Link href="/library" className="button">Open the research library</Link>}
      />
      <Footer />
    </main>
  );
}
