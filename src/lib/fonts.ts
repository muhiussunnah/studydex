import localFont from "next/font/local";

/**
 * Self-hosted variable fonts (latin), from src/fonts, so a build needs nothing
 * from Google. Each exposes a distinct CSS variable that the Tailwind v4 theme
 * maps onto --font-sans / --font-display / --font-mono (see globals.css). The
 * source variable names are deliberately NOT --font-sans etc. to avoid colliding
 * with the theme tokens. All three are under the SIL Open Font License.
 *
 * Pairing: Fraunces (a "wonky" optical-size display serif) for oversized display
 * type + Inter Tight (a tighter, denser grotesque) for UI and body.
 */
export const fontDisplay = localFont({
  src: [
    { path: "../fonts/fraunces.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/fraunces-italic.woff2", weight: "400 900", style: "italic" },
  ],
  display: "swap",
  variable: "--font-fraunces",
  adjustFontFallback: "Times New Roman",
});

export const fontSans = localFont({
  src: "../fonts/inter-tight.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-inter",
});

export const fontMono = localFont({
  src: "../fonts/jetbrains-mono.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--font-jetbrains",
});

export const fontVariables = `${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`;
