import type { BundledGuide } from "@/lib/guides-bundled";

/** Shape of content.js, which tools/build-content.mjs writes before every build. */
export type BundledPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  content: string;
};

declare const content: { guides: BundledGuide[]; posts: BundledPost[] };
export default content;
