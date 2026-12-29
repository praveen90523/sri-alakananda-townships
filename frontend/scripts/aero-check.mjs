import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1100, height: 800 } });
  p.on("pageerror", (e) => console.log(e.message.slice(0, 250)));
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 160));
  });
  await p.goto(
    (process.env.PREVIEW_URL || "http://localhost:3000") + "/aero-experience",
    {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    },
  );
  await p.waitForSelector("canvas[data-fps]", { timeout: 60000 });
  await p.waitForTimeout(1800);
  console.log(
    await p
      .locator("canvas")
      .first()
      .evaluate((c) => ({ ...c.dataset })),
  );
  await p.evaluate(() =>
    window.scrollTo({
      top: document.querySelector(".aero").offsetHeight * 0.55,
      behavior: "instant",
    }),
  );
  await p.waitForTimeout(2200);
  assert.equal(await p.locator(".aero-copy h1").innerText(), "The layout");
  console.log(await p.locator(".aero-copy h1").innerText());
  await p.getByText("Explore plots", { exact: true }).click();
  assert.equal(await p.getByLabel("Model plot").locator("option").count(), 17);
  console.log(await p.locator(".aero-tools select").last().innerText());
  await p.getByLabel("Graphics", { exact: true }).selectOption("0");
  await p.getByLabel("Light", { exact: true }).selectOption("3");
  await p.getByLabel("Model plot").selectOption("5");
  await p.waitForTimeout(4000);
  console.log(
    await p.locator(".aero-panel").innerText(),
    await p
      .locator("canvas")
      .first()
      .evaluate((c) => ({ ...c.dataset })),
  );
  await p.screenshot({ path: "../docs/aero-night.jpg" });
  await p.getByText("Reset camera").click();
  await p.locator(".aero-panel").waitFor({ state: "hidden" });
  await p.keyboard.press("Escape");
  await p.locator(".aero-copy").waitFor();
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await p.waitForTimeout(1400);
  assert.equal(await p.locator(".aero-copy h1").innerText(), "Aero Connect");
  console.log(await p.locator(".aero-copy h1").innerText());
} finally {
  await browser.close();
}
