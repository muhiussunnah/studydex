import { chromium } from "playwright";

const url = process.argv[2] || "https://studydex.io/";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("console", (m) => {
  if (m.type() === "error") errors.push("console.error: " + m.text());
});
page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

const resp = await page.goto(url, { waitUntil: "load", timeout: 45000 });
await page.waitForTimeout(3000);

const status = resp?.status();
const bodyText = (await page.evaluate(() => document.body.innerText || "")).trim();
const h1opacity = await page.evaluate(() => {
  const el = document.querySelector("h1");
  if (!el) return "no-h1";
  let o = 1;
  let n = el;
  while (n && n !== document.body) {
    const c = getComputedStyle(n);
    const v = parseFloat(c.opacity);
    if (!Number.isNaN(v)) o = Math.min(o, v);
    n = n.parentElement;
  }
  return o;
});

let flip = "n/a";
try {
  const card = page.getByRole("button", { name: /Flashcard:/ });
  await card.scrollIntoViewIfNeeded();
  const before = await card.getAttribute("aria-pressed");
  await card.click();
  await page.waitForTimeout(400);
  const after = await card.getAttribute("aria-pressed");
  flip = `aria-pressed ${before} -> ${after}`;
} catch (e) {
  flip = "ERR " + String(e.message).slice(0, 80);
}

await page.screenshot({ path: "diag.png" });
console.log(
  JSON.stringify(
    { status, bodyTextLen: bodyText.length, bodyTextSample: bodyText.slice(0, 140), h1opacity, flip, errors: errors.slice(0, 15) },
    null,
    2,
  ),
);
await browser.close();
