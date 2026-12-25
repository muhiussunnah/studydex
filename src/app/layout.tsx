import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { themeScript } from "@/lib/theme-script";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { SkipLink } from "@/components/layout/skip-link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BottomBar } from "@/components/layout/bottom-bar";
import { JsonLd } from "@/components/ui/json-ld";
import { Analytics } from "@/components/analytics";
import { MainFrame, PublicOnly, TrackingGate } from "@/components/site-chrome";
import { SiteAdScripts, SiteAdStrip, SiteStickyAd, type PublicAdUnit } from "@/components/site-ads";
import DeferredScripts from "@/components/DeferredScripts";
import { getSiteContent } from "@/lib/site-content";
import { getMenus } from "@/lib/menus";
import { getEnabledScripts, groupByPosition } from "@/lib/site-scripts";
import {
  deferredScriptsIn,
  isDeferrableScript,
  renderBodySnippet,
  renderHeadScript,
  splitHeadSnippets,
} from "@/lib/render-head-script";
import { buildThemeCSS } from "@/lib/theme-colors";
import { activeUnits } from "@/lib/ads";
import { ADMIN_UI_COOKIE } from "@/lib/tracking";

// Pages re-render at most every 15 minutes. Admin saves refresh them at once
// with revalidatePath, so this is only the safety net after a deploy.
export const revalidate = 900;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...buildMetadata(),
  applicationName: site.brand.name,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: site.brand.name,
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },
  authors: [{ name: site.brand.name }],
  creator: site.brand.name,
  publisher: site.brand.name,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
};

/** What the browser needs to place ads. The code of framed units stays on the server. */
function publicAdUnits(): PublicAdUnit[] {
  return activeUnits().map((u: PublicAdUnit & { code: string }) => ({
    id: u.id,
    placement: u.placement,
    width: u.width,
    height: u.height,
    device: u.device,
    pages: u.pages,
    page_filter: u.page_filter,
    loading: u.loading,
    ...(u.placement === "sitewide_script" ? { scripts: deferredScriptsIn(u.code) } : {}),
  }));
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [siteContent, menus, scripts] = await Promise.all([
    getSiteContent(),
    getMenus(),
    getEnabledScripts(),
  ]);
  const { head, bodyStart, bodyEnd } = groupByPosition(scripts);
  // meta / link / style / JSON-LD stay in <head>. Analytics and pixel scripts
  // load later through <DeferredScripts>.
  const headSnippets = head.flatMap((s: { id: string; code: string }) =>
    splitHeadSnippets(s.code).map((code: string, i: number) => ({ code, key: `${s.id}-${i}` })),
  );
  const deferredScripts = [...head, ...bodyStart, ...bodyEnd].flatMap((s: { code: string }) =>
    deferredScriptsIn(s.code),
  );
  const themeCss = buildThemeCSS(siteContent.settings);
  const customCss = siteContent.settings.global_custom_css;
  const adUnits = publicAdUnits();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          // Sets the theme class before paint — no flash of the wrong theme.
          // No nonce: pages are cached, so a per-request nonce would force every
          // page to render dynamically.
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <script
          // The signed-in admin never sees ads, so their own visits are not counted.
          dangerouslySetInnerHTML={{
            __html: `try{if(document.cookie.indexOf('${ADMIN_UI_COOKIE}=')>-1)document.documentElement.classList.add('sd-no-ads')}catch(e){}`,
          }}
        />
        {headSnippets
          .filter((h: { code: string }) => !isDeferrableScript(h.code))
          .map((h: { code: string; key: string }) => renderHeadScript(h.code, h.key))}
        {themeCss && <style data-site-theme="" dangerouslySetInnerHTML={{ __html: themeCss }} />}
        {customCss && <style data-site-custom-css="" dangerouslySetInnerHTML={{ __html: customCss }} />}
      </head>
      <body
        className={cn(
          fontVariables,
          "min-h-dvh bg-background font-sans text-foreground antialiased",
        )}
      >
        {bodyStart.flatMap((s: { id: string; code: string }) => renderBodySnippet(s.code, s.id))}
        <DeferredScripts scripts={deferredScripts} />
        <PublicOnly>
          <SkipLink />
          <Header nav={menus.header} />
        </PublicOnly>
        <MainFrame>
          <SiteAdStrip units={adUnits} placement="header_strip" />
          {children}
          <SiteAdStrip units={adUnits} placement="footer_strip" />
        </MainFrame>
        <PublicOnly>
          <Footer menus={menus} settings={siteContent.settings} badges={siteContent.footerBadges} socialLinks={siteContent.socialLinks} />
          <BottomBar />
          {/* Spacer so the fixed mobile bottom bar never covers footer content. */}
          <div className="h-16 md:hidden" aria-hidden="true" />
          <JsonLd data={[organizationSchema(), websiteSchema()]} />
        </PublicOnly>
        <TrackingGate>
          <Analytics />
        </TrackingGate>
        <SiteAdScripts units={adUnits} />
        <SiteStickyAd units={adUnits} />
        {bodyEnd.flatMap((s: { id: string; code: string }) => renderBodySnippet(s.code, s.id))}
      </body>
    </html>
  );
}
