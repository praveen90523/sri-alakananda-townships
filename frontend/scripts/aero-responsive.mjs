import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const url = process.env.PREVIEW_URL || "http://localhost:3000";
try {
  const p = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  for (const path of ["/aero-experience", "/"]) {
    await p.goto(url + path, { waitUntil: "domcontentloaded" });
    await p.waitForSelector(".aero canvas[data-fps]", { timeout: 60000 });
    for (const width of [360, 390, 768, 1024, 1366, 1440, 1920]) {
      await p.setViewportSize({ width, height: width < 700 ? 800 : 900 });
      await p.waitForTimeout(300);
      assert(
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            [
              ...document.querySelectorAll(
                ".aero-actions a,.aero-actions button",
              ),
            ].every((a) => a.getBoundingClientRect().right <= innerWidth),
        ),
      );
      console.log(path, width);
      if (width === 390 && path !== "/") {
        await p.getByText("Explore plots", { exact: true }).tap();
        await p.getByLabel("Model plot").selectOption("16");
        await p.locator(".aero-panel").waitFor();
        await p.getByText("Reset camera").tap();
        await p.getByText("Return to tour", { exact: false }).tap();
      }
    }
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto(url + "/aero-experience", { waitUntil: "domcontentloaded" });
  await p.waitForSelector(".aero canvas[data-fps]");
  assert.equal(await p.locator(".film").count(), 0);
  await p.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await p.goto(url + "/aero-experience", { waitUntil: "domcontentloaded" });
  await p.locator(".aero-actions").getByText("Project details").waitFor();
  for (const path of [
    "/contact",
    "/projects",
    "/projects/vizianagaram/aero-connect",
    "/gallery",
  ]) {
    const response = await p.request.get(url + path);
    console.log(path, response.status());
    assert(response.ok());
  }
  console.log(errors);
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
}
