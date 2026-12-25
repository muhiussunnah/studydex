/**
 * Turns the markdown library into the modules the site loads at run time:
 *
 *   src/generated/content.js        every guide and blog post, parsed
 *   src/generated/guide-times.json  "<subject>/<slug>" -> publish time in ms (0 = always live)
 *
 * Cloudflare Workers have no project folder to read, so nothing reads src/content
 * while the site runs. Runs before build, dev, typecheck and the tests.
 * The output is git-ignored: the markdown files are the source.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import matter from "gray-matter";

const GUIDES_DIR = "src/content/study-guides";
const BLOG_DIR = "src/content/blog";
const OUT_DIR = "src/generated";

/** FNV-1a: gives each bundled guide an id that survives redeploys. */
function hash32(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const isObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const text = (v) => (v ? String(v) : undefined);

function readGuide(subject, file) {
  const { data, content } = matter(fs.readFileSync(path.join(GUIDES_DIR, subject, file), "utf8"));
  const slug = String(data.slug ?? file.replace(/\.mdx?$/, ""));
  return {
    id: 1_000_000 + (hash32(`${subject}/${slug}`) % 4_000_000_000),
    slug,
    subject,
    title: String(data.title ?? slug),
    answer: String(data.answer ?? ""),
    volume: Number(data.volume ?? 0),
    publishAt: text(data.publishAt),
    updated: String(data.updated ?? "2026-07-16"),
    widget: isObject(data.widget) ? data.widget : undefined,
    faq: Array.isArray(data.faq) ? data.faq.filter((f) => f && f.q && f.a) : [],
    related: Array.isArray(data.related) ? data.related.map(String) : [],
    metaTitle: text(data.metaTitle),
    metaDescription: text(data.metaDescription),
    featuredImage: text(data.featuredImage),
    featuredImageAlt: text(data.featuredImageAlt),
    products: Array.isArray(data.products) ? data.products.map(String) : undefined,
    figures: isObject(data.figures) ? data.figures : undefined,
    body: content,
  };
}

function readPost(file) {
  const { data, content } = matter(fs.readFileSync(path.join(BLOG_DIR, file), "utf8"));
  const slug = file.replace(/\.mdx?$/, "");
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: String(data.date ?? "1970-01-01"),
    author: String(data.author ?? "The StudyDex team"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    content,
  };
}

const markdownIn = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).sort() : []);

function writeIfChanged(file, body) {
  if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === body) return;
  fs.writeFileSync(file, body);
}

export function buildContent() {
  const subjects = fs.readdirSync(GUIDES_DIR).filter((s) => fs.statSync(path.join(GUIDES_DIR, s)).isDirectory()).sort();
  const guides = subjects.flatMap((s) => markdownIn(path.join(GUIDES_DIR, s)).map((f) => readGuide(s, f)));
  const posts = markdownIn(BLOG_DIR).map(readPost);

  const times = {};
  for (const g of guides) {
    const at = g.publishAt ? Date.parse(g.publishAt) : 0;
    if (Number.isNaN(at)) throw new Error(`${g.subject}/${g.slug}: publishAt "${g.publishAt}" is not a date`);
    times[`${g.subject}/${g.slug}`] = at;
  }
  if (Object.keys(times).length !== guides.length) throw new Error("two guides share one URL");

  fs.mkdirSync(OUT_DIR, { recursive: true });
  // A JSON string is far quicker to load than an object literal of this size.
  const json = JSON.stringify(JSON.stringify({ guides, posts }));
  writeIfChanged(path.join(OUT_DIR, "content.js"), `// Written by tools/build-content.mjs. Do not edit.\nexport default JSON.parse(${json});\n`);
  writeIfChanged(path.join(OUT_DIR, "guide-times.json"), JSON.stringify(times, null, 1) + "\n");
  return { guides: guides.length, posts: posts.length };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const { guides, posts } = buildContent();
  console.log(`content: ${guides} guides, ${posts} blog posts -> ${OUT_DIR}`);
}
