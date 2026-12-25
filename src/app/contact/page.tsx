import type { Metadata } from "next";
import { Mail, MessageSquare, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { JsonLd } from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Get in Touch with StudyDex",
  description:
    "Questions, feedback, or partnership ideas? Send the StudyDex team a message and we'll reply within one business day. No bots, no phone tree.",
  path: "/contact",
  keywords: ["contact StudyDex", "StudyDex support"],
});

const DETAILS = [
  { icon: Mail, label: "Email", value: site.contact.email },
  { icon: MessageSquare, label: "What we help with", value: "Accounts, billing, feedback, and press" },
  { icon: Clock, label: "Response time", value: "Within one business day" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        eyebrow="Contact"
        title="Talk to a human."
        description="Tell us what's on your mind — a bug, a feature idea, or a question about your account. We read everything."
      />
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            {DETAILS.map((d) => (
              <div key={d.label} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-link">
                  <d.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{d.label}</p>
                  {d.label === "Email" ? (
                    <a
                      href={`mailto:${d.value}`}
                      className="font-medium text-link underline-offset-4 hover:underline"
                    >
                      {d.value}
                    </a>
                  ) : (
                    <p className="font-medium">{d.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="card-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}
