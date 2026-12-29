import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const url = process.env.PREVIEW_URL || "http://localhost:3000";
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.text().includes("Shader Error")) errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) console.warn(r.status(), r.url().slice(0, 100));
  });
  const btn = (name) => page.getByRole("button", { name, exact: true });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("canvas");
  await page.waitForTimeout(1500);
  await btn("Day").click();
  await page.evaluate(() => window.scrollTo(0, 980));
  await btn("Explore master plan").waitFor();
  await page.evaluate(() => window.scrollTo(0, 0));
  await btn("Enter the Township").click();
  await btn("Night").click();
  await page.getByLabel("Views", { exact: true }).selectOption("Master plan");
  await page.waitForTimeout(1600);
  await btn("2D").click();
  await btn("Demo plot 23").click();
  await btn("Next").click();
  await page.getByRole("heading", { name: "Demo plot 24" }).waitFor();
  await btn("Enquire or book a visit").click();
  await btn("Open WhatsApp").click();
  await page.getByText("Enter your full name.").waitFor();
  await btn("Close").click();
  await btn("Exit experience").click();
  await page.goto(url + "/gallery", { waitUntil: "domcontentloaded" });
  assert((await page.locator("main img").count()) > 0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  for (const width of [320, 375, 390, 430, 768, 1280]) {
    await page.setViewportSize({ width, height: 820 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await btn("Enter the Township").click();
  await btn("Demo plot 69").click();
  await page.getByRole("heading", { name: "Demo plot 69" }).waitFor();
  assert.deepEqual(errors, []);
  console.log("Tour checks passed");
} finally {
  await browser.close();
}
