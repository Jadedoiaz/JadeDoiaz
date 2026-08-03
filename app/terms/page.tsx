import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms governing adult educational content, member accounts, community participation, wallet features, and checkout on JadeDoiaz.com." };

export default function TermsPage() {
  return (
    <main className="luxury-page">
      <Header />
      <PageHero kicker="Legal" title="Terms of Use" deck="The rules for educational access, member accounts, community participation, intellectual property, and checkout." />
      <section className="content-section">
        <div className="shell narrow-shell article-copy">
          <p><strong>Effective date:</strong> August 3, 2026</p>
          <h2>Acceptance and adult eligibility</h2>
          <p>By accessing JadeDoiaz.com, creating an account, or using a member feature, you agree to these Terms and the Privacy Policy. The platform is intended only for adults aged 18 or older. Do not use the site if you are not legally permitted to view adult educational material in your location.</p>

          <h2>Educational purpose</h2>
          <p>The site provides adult education, scholarly commentary, interactive learning, and community resources concerning intimacy, consent, communication, relationships, sexuality, and related subjects. Content is general information and is not individualized medical, mental-health, legal, financial, or emergency advice.</p>

          <h2>Accounts and security</h2>
          <p>You are responsible for providing accurate account information, maintaining the confidentiality of your credentials, and promptly reporting suspected unauthorized access. You may not impersonate another person, create accounts for deceptive purposes, evade moderation, or attempt to access another member’s private information.</p>

          <h2>Membership and billing</h2>
          <p>Vibe membership is offered as a recurring monthly subscription at the price shown during enrollment and checkout. Stripe processes payments and billing records. Unless otherwise stated at checkout, subscriptions renew automatically until cancelled. Members may use Stripe’s customer portal to review invoices, update payment details, or cancel. Access may continue through the end of a paid billing period. Refunds are provided only where required by law or expressly stated in a published refund policy.</p>

          <h2>Credits, Tokens, and rewards</h2>
          <p>Credits and Tokens are limited digital features used inside the Intimacy Lab. They have no cash value, are not cryptocurrency, cannot be transferred or redeemed for money, and may be adjusted when necessary to correct errors, fraud, duplicate rewards, chargebacks, or system abuse. Wallet packs are optional one-time purchases and do not alter Vibe membership.</p>

          <h2>Community content and classifieds</h2>
          <p>You retain responsibility for content you submit. By submitting profile media, a classified, or other community material, you grant JadeDoiaz.com a limited license to store, review, moderate, display, and process that content for operation of the service. Submissions may be rejected or removed for safety, quality, legal, or editorial reasons.</p>
          <p>Prohibited content includes harassment, threats, exploitation, nonconsensual material, sexual content involving minors, trafficking, illegal services, deceptive claims, impersonation, doxxing, malware, spam, copyright infringement, and attempts to move users into unsafe or fraudulent transactions.</p>

          <h2>Acceptable use</h2>
          <p>You may not scrape or republish substantial portions of the site, reverse engineer protected features, interfere with security, automate abusive requests, manipulate rewards, submit false payment events, or use the platform to facilitate coercion, violence, fraud, discrimination, or unlawful conduct.</p>

          <h2>Intellectual property</h2>
          <p>Unless otherwise stated, the site’s articles, guides, games, visual design, branding, and educational resources are owned by or licensed to JadeDoiaz.com. Personal, noncommercial reading and use are permitted. Republishing, resale, dataset extraction, model training, or commercial distribution requires written permission.</p>

          <h2>Third-party services, links, and advertising</h2>
          <p>The site relies on third-party technology and may display clearly identified sponsored or affiliate content. External websites are controlled by their operators. JadeDoiaz.com does not guarantee their availability, accuracy, privacy practices, safety, or products. Review the destination and its terms before providing information or making a decision.</p>

          <h2>Moderation, suspension, and termination</h2>
          <p>Access may be limited or terminated when reasonably necessary to address abuse, fraud, security risks, legal demands, repeated policy violations, or harm to other users. You may request account deletion by contacting hello@jadedoiaz.com, subject to retention needed for security, legal, and operational records.</p>

          <h2>No warranties and limitation of responsibility</h2>
          <p>The site is provided on an “as available” basis. We work to maintain accurate, functional, and secure services but do not promise uninterrupted access or that educational information will fit every individual circumstance. To the extent permitted by applicable law, JadeDoiaz.com is not responsible for indirect or consequential losses arising from reliance on content, third-party services, member conduct, or unavailable features.</p>

          <h2>Changes and contact</h2>
          <p>These Terms may be updated as the platform changes. Continued use after revised Terms are posted means you accept the updated version. Questions may be sent to <a href="mailto:hello@jadedoiaz.com">hello@jadedoiaz.com</a>.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
