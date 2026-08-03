import Link from "next/link";

export function MembershipCheckoutButton() {
  return (
    <div className="checkout-action">
      <Link className="button" href="/join-vibe">Start Vibe membership</Link>
      <p className="form-status" aria-live="polite" />
    </div>
  );
}
