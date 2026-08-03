import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Privacy Policy", description: "How JadeDoiaz.com collects, uses, stores, and protects account, correspondence, membership, and website information." };

export default function PrivacyPage() {
  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Legal" title="Privacy Policy" deck="How JadeDoiaz.com handles account information, correspondence, membership activity, payments, and website use." />
      <section className="content-section">
        <div className="shell narrow-shell article-copy">
          <p><strong>Effective date:</strong> August 3, 2026</p>
          <h2>Information we collect</h2>
          <p>We collect information you provide when you create an account, update a profile, upload media, submit a classified, join the newsletter, contact us, propose a partnership, enter an Intimacy Lab activity, or begin a checkout. This may include your name, email address, profile details, uploaded content, messages, membership status, wallet activity, and moderation records.</p>
          <p>We also receive limited technical information needed to operate and secure the site, such as browser and device data, IP-derived security signals, request logs, authentication events, and cookie or session identifiers.</p>

          <h2>How information is used</h2>
          <p>Information is used to provide accounts and member features, authenticate users, deliver requested correspondence, maintain wallet and challenge records, review submitted content, prevent abuse, respond to support requests, improve the site, and meet legal or security obligations.</p>

          <h2>Payments and test checkout</h2>
          <p>Stripe handles payment details. JadeDoiaz.com does not store full card numbers. Stripe is currently configured in test mode, so test checkout activity does not create a real charge. We may retain Stripe customer, checkout, and subscription identifiers needed to reconcile membership records and diagnose billing flows.</p>

          <h2>Service providers</h2>
          <p>We use Supabase for authentication, member data, private storage, and application records; Stripe for checkout and billing tools; Mailchimp for newsletter subscriptions; Resend for transactional email; Sanity for editorial content; and Vercel for hosting and application delivery. These providers process information under their own terms and privacy practices.</p>
          <p>Clearly identified sponsored or affiliate content may be delivered by third-party advertising providers. Those providers may collect technical and interaction data through their own scripts or destination pages. Do not submit account passwords, payment credentials, or private messages to an advertisement.</p>

          <h2>Cookies and local storage</h2>
          <p>The site uses cookies or similar browser storage for authentication, security, session continuity, preferences, and necessary application functions. Third-party content may use its own technologies according to the provider’s privacy policy and your browser settings.</p>

          <h2>Sharing and disclosure</h2>
          <p>We do not sell private account messages, profile uploads, or contact-form content. Information may be shared with the service providers listed above, with moderators or contractors who need it to operate the platform, when you direct us to share it, or when disclosure is reasonably necessary to address fraud, abuse, safety, legal process, or protection of rights.</p>

          <h2>Retention and security</h2>
          <p>Records are retained for as long as reasonably needed to provide the service, preserve transaction and moderation history, resolve disputes, maintain security, or comply with applicable obligations. We use access controls, private storage for member uploads, encrypted connections, and managed service providers, but no online system can guarantee absolute security.</p>

          <h2>Your choices</h2>
          <p>You may update profile information from your account, unsubscribe from marketing email using the link in a message, and request access, correction, or deletion of personal information by contacting hello@jadedoiaz.com. Some records may be retained where needed for security, fraud prevention, legal compliance, or legitimate operational history. Additional rights may apply depending on your location.</p>

          <h2>Adult audience</h2>
          <p>This platform is intended for adults aged 18 and older. We do not knowingly collect personal information from children. Contact us if you believe a minor has created an account or submitted information.</p>

          <h2>Policy changes and contact</h2>
          <p>We may update this policy as services and legal requirements change. The effective date above will be revised when material changes are published. Privacy questions and requests may be sent to <a href="mailto:hello@jadedoiaz.com">hello@jadedoiaz.com</a>.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
