import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { PageHero } from "@/components/sections/page-hero";

// NOTE FOR OPERATOR: Starting template, not legal advice. Have counsel review and
// set the governing law + legal entity before relying on it. See build report.
export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "The terms that govern your use of StudyDex: using the service, your content, plans and billing, availability, changes to these terms and how to reach us.",
  path: "/legal/terms",
});

const UPDATED = "July 15, 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/legal/terms" },
        ]}
        eyebrow="Legal"
        title="Terms of Service"
        description={`Last updated ${UPDATED}`}
      />
      <section className="section">
        <div className="container-page prose-legal max-w-3xl">
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of{" "}
            {site.brand.name} at {site.brand.domain}. By creating an account or
            using the service, you agree to these Terms.
          </p>

          <h2>Using StudyDex</h2>
          <p>
            You must be able to form a binding contract to use StudyDex. You are
            responsible for your account and for keeping your login secure. Don&rsquo;t
            misuse the service — no attempts to break, overload, or reverse-engineer
            it, and no uploading content you don&rsquo;t have the rights to.
          </p>

          <h2>Your content</h2>
          <p>
            You own the study content you create. You grant us the limited license
            needed to store and display it back to you as part of running the
            service. We claim no ownership over your sets.
          </p>

          <h2>Plans and billing</h2>
          <p>
            The Free plan is available at no cost. Paid plans are billed in advance
            on the interval you select and renew automatically until cancelled. You
            can cancel anytime; access continues through the end of the paid period.
          </p>

          <h2>Availability</h2>
          <p>
            We work to keep StudyDex available and reliable, but the service is
            provided &ldquo;as is&rdquo; without warranties. We are not liable for
            indirect or incidental damages to the extent permitted by law.
          </p>

          <h2>Changes</h2>
          <p>
            We may update these Terms as the product evolves. If we make material
            changes, we&rsquo;ll take reasonable steps to let you know. Continued use
            after changes means you accept the updated Terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these Terms? Email{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
