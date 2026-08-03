import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand"><Logo /><p>Scholarship. Empowerment. Intimacy.</p></div>
        <div className="footer-contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p>For inquiries, collaborations, and educational partnerships.</p>
          <div className="footer-links inline-links">
            <Link href="/blog">Blog</Link>
            <Link href="/library">Library</Link>
            <Link href="/lab">Intimacy Lab</Link>
            <Link href="/advertise">Ad space</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <blockquote>“The purpose of knowledge is not power over others, but power over ignorance.”<cite>— Jade Doiaz</cite></blockquote>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} JadeDoiaz.com. All rights reserved.</span>
        <div><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><Link href="/disclaimer">Disclaimer</Link><Link href="/test-mode">Test Mode</Link></div>
      </div>
    </footer>
  );
}
