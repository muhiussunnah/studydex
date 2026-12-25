import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000/";
const browser = await chromium.launch();

async function check(jsEnabled) {
  const ctx = await browser.newContext({ javaScriptEnabled: jsEnabled });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(1500);
  const h1opacity = await page.evaluate(() => {
    const el = document.querySelector("h1");
    if (!el) return "no-h1";
    let o = 1,
      n = el;
    while (n && n !== document.body) {
      const v = parseFloat(getComputedStyle(n).opacity);
      if (!Number.isNaN(v)) o = Math.min(o, v);
      n = n.parentElement;
    }
    return o;
  });
  const textLen = (await page.evaluate(() => (document.body.innerText || "").trim().length));
  await ctx.close();
  return { jsEnabled, h1opacity, textLen };
}

console.log(JSON.stringify(await check(false), null, 2));
console.log(JSON.stringify(await check(true), null, 2));
await browser.close();
