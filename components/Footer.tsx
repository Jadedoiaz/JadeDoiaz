import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <strong className="footer-name">Jade Doiaz</strong>
          <p>Sexual health education for thoughtful adults.</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href="/library">Research library</Link>
          <Link href="/sources">Source index</Link>
          <Link href="/book">Interactive book</Link>
          <Link href="/membership">Membership</Link>
          <Link href="/newsletter">Newsletter</Link>
        </div>
        <div className="footer-legal">
          <p>Educational content only. Not medical diagnosis, treatment, or emergency care.</p>
          <p>© {new Date().getFullYear()} Jade Doiaz.</p>
          <Link href="/test-mode" className="test-mode-link">Integration status</Link>
        </div>
      </div>
    </footer>
  );
}
