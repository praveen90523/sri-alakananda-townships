import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const origin = process.env.PREVIEW_URL || "http://localhost:3091";
p.on("pageerror", (e) => console.log("ERROR", e.message.slice(0, 160)));
p.on("console", (m) => {
  if (m.type() === "error") console.log("console", m.text().slice(0, 140));
});
p.setDefaultTimeout(10000);
async function go(path) {
  const r = await p.goto(origin + path, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  console.log(path, r.status());
  await p.waitForTimeout(650);
}
const snap = (name) =>
  p.screenshot({ path: "../docs/refined-" + name + ".jpg", quality: 84 });
try {
  await go("/");
  await p.waitForSelector(".aero canvas[data-fps]", { timeout: 60000 });
  await snap("desktop");
  await p.getByRole("button", { name: "Media", exact: false }).first().click();
  await p.locator("header .nav-group a").first().waitFor();
  await p.keyboard.press("Escape");
  await p
    .getByRole("button", { name: /Resources/ })
    .first()
    .click();
  await p.locator("header .nav-group a").first().waitFor();
  await p.keyboard.press("Escape");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForTimeout(1200);
  await snap("mobile");
  await p.getByLabel("Open navigation menu").click();
  await p.locator("#mobile-nav").getByText("Gallery", { exact: true }).click();
  await p.waitForURL("**/gallery");
  await p.locator("main article button").first().click();
  await p.keyboard.press("ArrowRight");
  await p.locator("dialog").getByText(/^2 \//).waitFor();
  await p.keyboard.press("Escape");
  await p.locator("main select").selectOption({ index: 1 });
  console.log("gallery ok");
  for (const path of [
    "/",
    "/projects",
    "/projects/vizianagaram/aero-connect",
    "/locations",
    "/gallery",
    "/projects/videos",
    "/blogs",
    "/about",
    "/property-guide",
    "/contact",
    "/aero-experience",
    "/township-tour",
  ]) {
    await go(path);
    for (const width of [360, 390, 768, 1024, 1366, 1440, 1920]) {
      await p.setViewportSize({ width, height: width < 700 ? 810 : 900 });
      await p.waitForTimeout(100);
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (overflow > 0) console.log("overflow", width, overflow);
      if (
        width === 1366 &&
        ["/projects", "/gallery", "/about", "/contact"].includes(path)
      )
        await snap(path.slice(1));
    }
    if (path === "/projects") {
      await p.getByPlaceholder(/Search by name/).fill("Aero");
      await p.waitForTimeout(500);
      console.log("search results", await p.locator("main article").count());
    }
    if (path === "/projects/videos") {
      const v = p.locator('button[aria-label^="Play the"]').first();
      if (await v.count()) {
        await v.click();
        await p.waitForTimeout(500);
        console.log("video frame", await p.locator("iframe").count());
        await p.keyboard.press("Escape");
      }
    }
  }
} finally {
  await b.close();
}
