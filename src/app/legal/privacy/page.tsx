import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { PageHero } from "@/components/sections/page-hero";

// NOTE FOR OPERATOR: This is a solid starting template, not legal advice. Have
// counsel review it and fill in the legal entity name + governing jurisdiction
// before relying on it. Flagged in the build report under PLACEHOLDERS.
export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How StudyDex collects, uses, and protects your data. We do not sell personal information.",
  path: "/legal/privacy",
});

const UPDATED = "July 15, 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/legal/privacy" },
        ]}
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Last updated ${UPDATED}`}
      />
      <section className="section">
        <div className="container-page prose-legal max-w-3xl">
          <p>
            This Privacy Policy explains what information {site.brand.name}{" "}
            (&ldquo;StudyDex&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects
            when you use {site.brand.domain}, why we collect it, and the choices
            you have. We aim to collect as little as possible.
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li>
              <strong>Account information</strong> — the email address you use to
              sign up, and any profile details you choose to add.
            </li>
            <li>
              <strong>Study content</strong> — the sets, cards, and progress data
              you create. This is yours; we process it only to provide the service.
            </li>
            <li>
              <strong>Usage data</strong> — basic, privacy-respecting analytics
              (such as page views) to understand how the product is used. We do not
              build advertising profiles.
            </li>
          </ul>

          <h2>How we use information</h2>
          <p>
            We use your information to operate StudyDex, schedule your reviews,
            respond to support requests, and improve the product. We do{" "}
            <strong>not</strong> sell your personal information.
          </p>

          <h2>Sharing</h2>
          <p>
            We share data only with service providers that help us run StudyDex
            (for example, hosting and email delivery), and only as needed to
            provide the service. We may disclose information if required by law.
          </p>

          <h2>Your rights</h2>
          <p>
            You can access, export, or delete your data at any time from your
            account, or by emailing us. Depending on where you live, you may have
            additional rights under laws such as the GDPR or CCPA.
          </p>

          <h2>Data retention</h2>
          <p>
            We keep your data while your account is active. If you delete your
            account, we remove your study content within a reasonable period,
            except where we must retain it to comply with legal obligations.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy? Email{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or use
            our <Link href="/contact">contact form</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
