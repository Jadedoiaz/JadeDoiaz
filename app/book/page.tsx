import type { Metadata } from "next";
import Link from "next/link";
import { InteractiveBook } from "@/components/InteractiveBook";
import { Logo } from "@/components/Logo";
import { getSanityBookGuide } from "@/lib/sanity/content";

export const metadata: Metadata = {
  title: "The Architecture of Intimacy",
  description: "An interactive educational guide to consent, communication, boundaries, responsiveness, repair, and trust.",
  alternates: { canonical: "/book" }
};

export default async function BookPage() {
  const guide = await getSanityBookGuide();

  return (
    <main className="book-page">
      <header className="book-page-header shell">
        <Link href="/" aria-label="Return home"><Logo /></Link>
        <Link href="/salon" className="text-link">Return to the salon</Link>
      </header>
      <div className="shell">
        <InteractiveBook guide={guide} />
        <div className="book-disclaimer">
          <strong>Educational guide.</strong> This edition supports reflection and informed conversation. It does not replace medical care, therapy, legal advice, or emergency support.
        </div>
      </div>
    </main>
  );
}
