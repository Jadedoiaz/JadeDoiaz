import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  ["Research", "#research"],
  ["The Book", "/book"],
  ["Membership", "#membership"],
  ["Classifieds", "#classifieds"],
  ["About", "#about"]
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="logo-link">
          <Logo />
        </Link>
        <nav aria-label="Primary navigation" className="desktop-nav">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link href="#membership" className="text-link hide-mobile">
            Sign in
          </Link>
          <Link href="#membership" className="button button-small">
            Join Vibe
          </Link>
        </div>
      </div>
    </header>
  );
}
