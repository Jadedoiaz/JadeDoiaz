"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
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

type MemberState = {
  displayName: string;
  email: string;
  tier: string;
};

export function Header() {
  const [member, setMember] = useState<MemberState | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadMember() {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!mounted) return;

      if (!user) {
        setMember(null);
        return;
      }

      const [{ data: profile }, { data: membership }] = await Promise.all([
        supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle(),
        supabase.from("memberships").select("tier").eq("profile_id", user.id).maybeSingle()
      ]);

      if (!mounted) return;
      const email = user.email ?? "";
      setMember({
        displayName: profile?.display_name?.trim() || email.split("@")[0] || "Member",
        email,
        tier: membership?.tier ?? "FREE"
      });
    }

    void loadMember();
    const { data: listener } = supabase.auth.onAuthStateChange(() => { void loadMember(); });
    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const isVibe = member?.tier === "VIBE";
  const initial = useMemo(() => member?.displayName.trim().charAt(0).toUpperCase() || "M", [member]);
  const membershipHref = member ? "/account" : "/membership";

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo-link" aria-label="Jade Doiaz home"><Logo compact /></Link>
        <nav aria-label="Primary navigation" className="desktop-nav">
          {links.map(([label, href]) => <Link key={href} href={label === "Membership" ? membershipHref : href}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          {member ? (
            <>
              <Link href="/account" className="member-indicator" aria-label={`Signed in as ${member.displayName}`}>
                <span className="member-avatar" aria-hidden="true">{initial}</span>
                <span className="member-indicator-copy">
                  <strong>{member.displayName}</strong>
                  <small><i className="presence-dot" aria-hidden="true" />{isVibe ? "Vibe member" : "Signed in"}</small>
                </span>
              </Link>
              <Link href={isVibe ? "/account" : "/join-vibe"} className="button button-small">{isVibe ? "My Account" : "Upgrade"}</Link>
            </>
          ) : (
            <>
              <Link href="/account" className="text-link hide-mobile">Account</Link>
              <Link href="/join-vibe" className="button button-small">Join Vibe</Link>
            </>
          )}
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open navigation menu">
            <span className="hamburger" aria-hidden="true"><i /><i /><i /></span>
          </summary>
          <nav>
            {links.map(([label, href]) => <Link key={href} href={label === "Membership" ? membershipHref : href}>{label}</Link>)}
            {member ? (
              <>
                <Link href="/account" className="mobile-member-indicator">
                  <span className="member-avatar" aria-hidden="true">{initial}</span>
                  <span><strong>{member.displayName}</strong><small>{isVibe ? "Vibe member" : "Signed in"}</small></span>
                </Link>
                <Link href={isVibe ? "/account" : "/join-vibe"} className="mobile-join">{isVibe ? "Open My Account" : "Upgrade to Vibe"}</Link>
              </>
            ) : (
              <>
                <Link href="/account">Account</Link>
                <Link href="/join-vibe" className="mobile-join">Join Vibe</Link>
              </>
            )}
          </nav>
        </details>
      </div>
    </header>
  );
}
