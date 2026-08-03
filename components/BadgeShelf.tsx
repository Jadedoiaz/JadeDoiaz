import type { MemberBadge } from "@/lib/memberBadges";

export function BadgeShelf({ badges }: { badges: MemberBadge[] }) {
  const earned = badges.filter((badge) => badge.earned).length;

  return (
    <section className="account-panel account-badges" aria-labelledby="member-awards-title">
      <div className="account-panel-head badge-shelf-heading">
        <div>
          <p className="eyebrow">Member awards</p>
          <h2 id="member-awards-title">Your badge shelf</h2>
          <p>Badges are earned from real activity across the Lab, profile, membership, and community.</p>
        </div>
        <div className="badge-count" aria-label={`${earned} of ${badges.length} badges earned`}>
          <strong>{earned}</strong>
          <span>of {badges.length} earned</span>
        </div>
      </div>

      <div className="badge-grid">
        {badges.map((badge) => (
          <article
            className={`member-badge badge-${badge.rarity} ${badge.earned ? "earned" : "locked"}`}
            key={badge.key}
            aria-label={`${badge.title}: ${badge.earned ? "earned" : "locked"}`}
          >
            <div className="badge-medallion" aria-hidden="true"><span>{badge.mark}</span></div>
            <div className="badge-copy">
              <div className="badge-title-line">
                <h3>{badge.title}</h3>
                <span>{badge.earned ? "Earned" : "Locked"}</span>
              </div>
              <p>{badge.description}</p>
              <small>{badge.progress}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
