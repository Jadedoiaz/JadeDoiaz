import type { Metadata } from "next";
import Link from "next/link";
import { InteractiveBook } from "@/components/InteractiveBook";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Interactive Book",
  description: "A page-flip educational guide exploring consent, communication, boundaries, and trust.",
  alternates: { canonical: "/book" }
};

export default function BookPage() {
  return (
    <main className="book-page">
      <header className="book-page-header shell">
        <Link href="/" aria-label="Return home"><Logo /></Link>
        <Link href="/salon" className="text-link">Return to the salon</Link>
      </header>
      <div className="shell">
        <InteractiveBook />
        <div className="book-disclaimer">
          <strong>Prototype content.</strong> In production, each page is sourced from a structured
          guide document in Sanity, with access determined by the member’s entitlement.
        </div>
      </div>
    </main>
  );
}
