import { adFrameHtml, unitsFor } from "@/lib/ads";

type AdUnit = Parameters<typeof adFrameHtml>[0];

/** The framed units of one placement, for pages rendered on the server. */
export function AdSlot({ placement, path }: { placement: string; path: string }) {
  const units = unitsFor(placement, path) as AdUnit[];
  if (!units.length) return null;
  return <div dangerouslySetInnerHTML={{ __html: units.map(adFrameHtml).join("") }} />;
}
