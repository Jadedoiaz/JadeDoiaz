import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  ["Library", "/library"],
  ["The Book", "/book"],
  ["Membership", "/membership"],
  ["Salon", "/salon"],
  ["Classifieds", "/classifieds"],
  ["About", "/#about"]
];

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="logo-link" aria-label="Jade Doiaz home">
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
          <Link href="/sign-in" className="text-link hide-mobile">
            Sign in
          </Link>
          <Link href="/membership#join" className="button button-small">
            Join Vibe
          </Link>
        </div>
      </div>
    </header>
  );
}
