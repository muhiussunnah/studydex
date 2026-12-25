import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import type { MenuLink } from "@/config/nav";
import { activeSocialLinks, site } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { FOOTER_COLUMNS } from "@/lib/cms-seed";

const SOCIAL_ICON = {
  twitter: Twitter,
  instagram: Instagram,
  linkedin: Linkedin,
  youtube: Youtube,
  github: Github,
} as const;

type FooterProps = {
  menus: Record<string, MenuLink[]>;
  settings: Record<string, string>;
  badges: Record<string, FooterBadge[]>;
  socialLinks: SocialLink[];
};

type FooterBadge = { id: string; image_url: string; link_url: string; alt_text?: string | null; width?: number; height?: number | null };
type SocialLink = { id: string; label: string; href: string; icon_svg: string; bg_color: string; icon_color: string };

export function Footer({ menus, settings, badges, socialLinks }: FooterProps) {
  const socials = activeSocialLinks();
  const year = new Date().getFullYear();
  const description = settings.footer_description || `${site.brand.tagline} ${site.brand.description}`;
  const copyright = (settings.copyright_text || `© {year} ${site.brand.name}. All rights reserved.`).replaceAll("{year}", String(year));
  const tagline = settings.footer_tagline;

  return (
    <footer className="border-t border-border bg-surface-1">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              {description}
            </p>
            {socialLinks.length > 0 && (
              <div className="flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={s.label}
                    style={{ background: s.bg_color, color: s.icon_color }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md"
                    dangerouslySetInnerHTML={{ __html: s.icon_svg }}
                  />
                ))}
              </div>
            )}
            {socials.length > 0 && (
              <div className="flex gap-2">
                {socials.map(({ key, href }) => {
                  const Icon = SOCIAL_ICON[key as keyof typeof SOCIAL_ICON];
                  if (!Icon) return null;
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={`StudyDex on ${key}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {FOOTER_COLUMNS.map((column) => {
            const title = settings[column.settingKey] || column.title;
            return (
              <nav key={column.location} aria-label={title} className="flex flex-col gap-3">
                {/* Not a heading: this is a nav-column label, not page content.
                    The <nav aria-label> already names the group for assistive tech,
                    so keeping it out of the H2–H6 outline avoids polluting every
                    page's heading structure. */}
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
                <ul className="flex flex-col gap-2.5">
                  {(menus[column.location] ?? []).map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.url}
                        target={item.target === "_blank" ? "_blank" : undefined}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                {(badges[column.location] ?? []).map((b) => (
                  <a key={b.id} href={b.link_url} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.image_url} alt={b.alt_text ?? ""} width={b.width ?? 120} height={b.height ?? undefined} loading="lazy" />
                  </a>
                ))}
              </nav>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>{copyright}</p>
          {tagline && <p className="text-xs">{tagline}</p>}
        </div>
      </div>
    </footer>
  );
}
