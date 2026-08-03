import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  ["Home", "/"],
  ["Scholarship", "/library"],
  ["Blog", "/blog"],
  ["Membership", "/membership"],
  ["Lab", "/lab"],
  ["Salon", "/salon"],
  ["Book", "/book"],
  ["Newsletter", "/newsletter"],
  ["Advertise", "/advertise"]
] as const;

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo-link" aria-label="Jade Doiaz home"><Logo compact /></Link>
        <nav aria-label="Primary navigation" className="desktop-nav">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link href="/account" className="text-link hide-mobile">Account</Link>
          <Link href="/membership#join" className="button button-small">Join Vibe</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <span className="hamburger" aria-hidden="true"><i /><i /><i /></span>
          </summary>
          <nav>
            {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <Link href="/account">Account</Link>
            <Link href="/membership#join" className="mobile-join">Join Vibe</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
