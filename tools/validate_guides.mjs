// Checks every study guide: YAML parses, meta lengths, internal links resolve,
// figure files exist, product keys are real, widget type is known.
// Usage: node tools/validate_guides.mjs [--only <subject/slug,...>]
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { loadCalculators } from "./gems/load_calculators.mjs";

const ROOT = "src/content/study-guides";
const products = JSON.parse(fs.readFileSync("src/content/products.json", "utf8"));
const redirects = JSON.parse(fs.readFileSync("src/config/slug-redirects.json", "utf8")).map((r) => r.source);
const WIDGETS = new Set(["practice-quiz", "comparison-table", "step-flow", "timeline", "stat-slider", "svg-figure", "cui-marking-builder", "checklist-sorter", "lookup-finder", "decision-path", "date-planner", "quiz-set", "fill-builder", "score-calculator", "formula-calculator", "time-converter", "order-sorter", "va-ratings", "zulu-clock", "password-check", "signal-flags"]);
const { calculatorProblems } = await loadCalculators();
const onlyArg = process.argv.indexOf("--only");
const only = onlyArg > -1 ? new Set(process.argv[onlyArg + 1].split(",")) : null;

const all = new Set();
for (const subj of fs.readdirSync(ROOT)) {
  const d = path.join(ROOT, subj);
  if (!fs.statSync(d).isDirectory()) continue;
  for (const f of fs.readdirSync(d)) if (f.endsWith(".md")) all.add(`${subj}/${f.slice(0, -3)}`);
}

/** Publish time of every guide, read from its frontmatter. */
const publishTimes = new Map();
for (const ref of all) {
  const m = /^publishAt:\s*"?([^"\r\n]+)"?/m.exec(fs.readFileSync(path.join(ROOT, `${ref}.md`), "utf8"));
  if (m) publishTimes.set(ref, Date.parse(m[1]));
}

/** Checks the data of the interactive widgets, so a typo cannot ship a dead end. */
function widgetProblems(w) {
  const out = calculatorProblems(w); // score, formula, time, order-sorter, va-ratings, zulu-clock, password-check, signal-flags
  const x = w?.props ?? {};
  // Badge colours: any other word leaves the badge without a colour.
  if (["decision-path", "lookup-finder", "formula-calculator", "score-calculator"].includes(w?.type)) for (const [, tone] of JSON.stringify(x).matchAll(/"tone":"([^"]*)"/g)) if (!["yes", "no", "maybe"].includes(tone)) out.push(`unknown tone "${tone}"`);
  if (w?.type === "decision-path") {
    const qs = x.questions ?? {};
    const rs = x.results ?? {};
    if (!qs[x.start]) out.push(`decision-path start "${x.start}" is not a question`);
    const reached = new Set([x.start]);
    for (const [id, q] of Object.entries(qs)) {
      if (rs[id]) out.push(`decision-path id "${id}" is both a question and a result`);
      if (!q.options?.length) out.push(`decision-path question "${id}" has no options`);
      for (const o of q.options ?? []) {
        reached.add(o.next);
        if (!qs[o.next] && !rs[o.next]) out.push(`decision-path "${id}" leads to missing "${o.next}"`);
      }
    }
    for (const id of [...Object.keys(qs), ...Object.keys(rs)]) if (!reached.has(id)) out.push(`decision-path "${id}" is never reached`);
  }
  if (w?.type === "quiz-set") {
    if ((x.questions ?? []).length < 3) out.push("quiz-set needs 3+ questions");
    (x.questions ?? []).forEach((q, i) => {
      if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < (q.options ?? []).length)) out.push(`quiz-set question ${i + 1}: answer index out of range`);
      if (!q.why) out.push(`quiz-set question ${i + 1}: no explanation`);
    });
  }
  if (w?.type === "date-planner") {
    if (!(x.cases ?? []).length) out.push("date-planner has no cases");
    for (const c of x.cases ?? [])
      for (const r of c.rows ?? []) if (![r.years, r.months, r.days].some(Number.isInteger)) out.push(`date-planner row "${r.label}" has no whole-number offset`);
  }
  if (w?.type === "fill-builder") {
    const ids = (x.fields ?? []).map((f) => f.id);
    const used = [...(x.output ?? []).join("\n").matchAll(/\{([a-z0-9_-]+)\}/gi)].map((m) => m[1]);
    for (const id of used) if (!ids.includes(id)) out.push(`fill-builder output uses unknown field "${id}"`);
    for (const id of ids) if (!used.includes(id)) out.push(`fill-builder field "${id}" is never used in the output`);
  }
  if (w?.type === "practice-quiz") for (const i of x.correct ?? []) if (!(x.options ?? [])[i]) out.push(`practice-quiz correct index ${i} out of range`);
  if (w?.type === "checklist-sorter") {
    const ids = new Set((x.groups ?? []).map((g) => g.id));
    for (const it of x.items ?? []) if (!ids.has(it.group)) out.push(`checklist-sorter item "${it.label}" has unknown group "${it.group}"`);
  }
  return out;
}

const problems = [];
let checked = 0;
const words = [];
for (const ref of [...all].sort()) {
  if (only && !only.has(ref)) continue;
  checked++;
  const file = path.join(ROOT, `${ref}.md`);
  const raw = fs.readFileSync(file, "utf8");
  let fm, body;
  try {
    ({ data: fm, content: body } = matter(raw));
  } catch (e) {
    problems.push(`${ref}: YAML error ${e.message.split("\n")[0]}`);
    continue;
  }
  const p = (m) => problems.push(`${ref}: ${m}`);
  const [subj, slug] = ref.split("/");
  if (fm.slug !== slug) p(`slug field "${fm.slug}" != file name`);
  if (fm.subject !== subj) p(`subject field "${fm.subject}" != folder`);
  for (const k of ["title", "answer", "updated", "publishAt"]) if (!fm[k]) p(`missing ${k}`);
  if (fm.metaTitle !== undefined) {
    const t = String(fm.metaTitle);
    if (t.length > 70 || t.length < 25) p(`metaTitle length ${t.length}`);
    if (/studydex|\|/i.test(t)) p(`metaTitle has brand or pipe`);
  }
  if (fm.metaDescription !== undefined) {
    const d = String(fm.metaDescription);
    if (d.length > 160 || d.length < 110) p(`metaDescription length ${d.length}`);
  }
  for (const k of fm.products ?? []) if (!products[k]) p(`unknown product key ${k}`);
  for (const m of body.matchAll(/\{\{product:([a-z0-9-]+)\}\}/g)) if (!products[m[1]]) p(`unknown product marker ${m[1]}`);
  for (const m of body.matchAll(/\{\{figure:(diagram|infographic)\}\}/g)) {
    const img = path.join("public/guides", slug, `${m[1]}.webp`);
    if (!fs.existsSync(img)) p(`missing ${img}`);
    if (!fm.figures?.[m[1]]) p(`figure ${m[1]} used but not in frontmatter`);
  }
  if (fm.widget && !WIDGETS.has(fm.widget.type)) p(`unknown widget ${fm.widget.type}`);
  for (const m of widgetProblems(fm.widget)) p(m);
  // A page must not link to a guide that goes live later: the link would 404 until then.
  const mine = Date.parse(fm.publishAt);
  for (const m of (body + JSON.stringify(fm.faq ?? [])).matchAll(/\/study-guides\/([a-z0-9-]+\/[a-z0-9-]+)/g)) {
    const t = publishTimes.get(m[1]);
    if (t !== undefined && t > mine && t > Date.now()) p(`links to ${m[1]}, which publishes later`);
  }
  for (const m of (body + JSON.stringify(fm.faq ?? [])).matchAll(/\]\((\/study-guides\/[^)#?\s]+)/g)) {
    const target = m[1].replace(/\/$/, "");
    const parts = target.split("/").filter(Boolean); // study-guides, subject, slug?
    if (parts.length === 2) continue; // hub link; subject existence checked by build
    if (redirects.includes(target)) p(`links to redirected URL ${target}`);
    else if (!all.has(`${parts[1]}/${parts[2]}`)) p(`broken internal link ${target}`);
  }
  words.push([ref, body.split(/\s+/).filter(Boolean).length]);
}
console.log(`checked ${checked} guides, ${problems.length} problems`);
for (const x of problems) console.log("  " + x);
if (only) for (const [r, w] of words) console.log(`  ${w} words  ${r}`);
process.exit(problems.length ? 1 : 0);
