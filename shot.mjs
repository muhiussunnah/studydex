import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
await page.goto(process.argv[2] || "https://studydex.io/", { waitUntil: "load", timeout: 45000 });
await page.waitForTimeout(2000);
await page.screenshot({ path: "hero.png" });
await browser.close();
console.log("ok");
