import Script from "next/script";
import { site } from "@/config/site";

/**
 * Privacy-first analytics, loaded only when configured (env-driven) and only
 * after the page is interactive — never render-blocking. No script is injected
 * when both IDs are empty, which is the default.
 */
export function Analytics({ nonce }: { nonce?: string }) {
  const { plausibleDomain, ga4Id } = site.analytics;
  if (!plausibleDomain && !ga4Id) return null;

  return (
    <>
      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
          nonce={nonce}
        />
      )}
      {ga4Id && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
            strategy="afterInteractive"
            nonce={nonce}
          />
          <Script id="ga4-init" strategy="afterInteractive" nonce={nonce}>
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}');`}
          </Script>
        </>
      )}
    </>
  );
}
