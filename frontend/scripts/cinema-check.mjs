import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const origin = process.env.PREVIEW_URL || "http://localhost:3196";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
try {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
    { width: 844, height: 390 },
  ]) {
    const page = await browser.newPage({ viewport });
    await page.route("**/cinema/**", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 120));
      await route.continue().catch(() => {});
    });
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".film canvas[data-frame]");
    const frames = await page.evaluate(async () => {
      const canvas = document.querySelector(".film canvas");
      const samples = [];
      for (let i = 1; i <= 30; i++) {
        scrollTo({ top: (i * innerHeight) / 55, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 28));
        samples.push(Number(canvas.dataset.frame));
      }
      return samples;
    });
    assert.ok(new Set(frames).size >= 4, "Playback stalled during scrolling");
    const header = await page.locator("header").boundingBox();
    const toggle = await page.locator(".film-switch").first().boundingBox();
    assert.ok(toggle.y >= header.y + header.height, "Header overlaps lighting switch");
    console.log(viewport, "distinct frames during delayed scroll", new Set(frames).size);
    await page.close();
  }
  for (const width of [1440, 1024, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".film canvas[data-frame]");
    const film = page.locator(".film").first();
    const frame = () => film.locator("canvas").getAttribute("data-frame");
    const initial = await frame();
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    await page.evaluate(() =>
      scrollTo({ top: innerHeight * 0.4, behavior: "instant" }),
    );
    await page.waitForFunction(
      (first) => document.querySelector(".film canvas").dataset.frame !== first,
      initial,
    );
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForFunction(
      (first) => document.querySelector(".film canvas").dataset.frame === first,
      initial,
    );
    await film.getByRole("button", { name: "night" }).click();
    await page.waitForFunction(() =>
      document.querySelector(".film img").currentSrc.includes("/night/"),
    );
    await film.locator("canvas[data-frame]").waitFor();
    const stats = await page.evaluate(() => {
      const requests = performance
        .getEntriesByType("resource")
        .filter((r) => r.name.includes("/cinema/"));
      return {
        requests: requests.length,
        transfer: requests.reduce((sum, r) => sum + r.transferSize, 0),
      };
    });
    assert.ok(stats.requests < 60);
    await page.locator(".film").last().scrollIntoViewIfNeeded();
    await page.locator(".film").last().locator("canvas[data-frame]").waitFor();
    assert.equal(
      await page
        .locator(".film")
        .last()
        .getByRole("button", { name: "night" })
        .getAttribute("aria-pressed"),
      "true",
    );
    if (width === 390) {
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.getByLabel("Open navigation menu").click();
      await page.locator("#mobile-nav").waitFor();
    }
    assert.deepEqual(errors, []);
    console.log(width, stats);
    await page.close();
  }
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".film[data-static]");
  assert.equal(await page.locator(".film canvas[data-frame]").count(), 0);
  await page.goto(origin + "/contact#site-visit", {
    waitUntil: "domcontentloaded",
  });
  const form = page.locator("form").first();
  await form.locator("button[type=submit]").click();
  await form.locator("[aria-invalid=true]").first().waitFor();
  await form
    .getByRole("textbox", { name: /full name|your name/i })
    .fill("Cinema Test");
  await form.locator("input[type=tel]").fill("9876543210");
  await form.locator("textarea").fill("Test enquiry for a guided site visit");
  await page.evaluate(() => {
    window.open = (url) => {
      document.body.dataset.enquiry = String(url);
      return null;
    };
  });
  await form.locator("button[type=submit]").click();
  await page.waitForFunction(() =>
    document.body.dataset.enquiry?.includes("Cinema%20Test"),
  );
  assert.ok(
    (
      await page.request.get(
        origin +
          "/brochures/sri-lakshmi-narasimha-nagar/Sri-Lakshmi-Narasimha-Nagar-Brochure.pdf",
      )
    ).ok(),
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.route("**/cinema/day/*-1280.webp", (route) =>
    route.request().url().endsWith("/1-1280.webp")
      ? route.continue()
      : route.abort(),
  );
  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".film canvas[data-frame]");
  await page.evaluate(() => scrollTo({ top: 600, behavior: "instant" }));
  await page.waitForTimeout(400);
  assert.ok(
    await page.locator(".film canvas").first().getAttribute("data-frame"),
  );
  console.log(
    "Reduced motion, enquiry validation and handoff, brochure and frame failures passed",
  );
} finally {
  await browser.close();
}
