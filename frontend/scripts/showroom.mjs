import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const url = process.env.PREVIEW_URL || "http://localhost:3091";
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error")
      console.log(m.location().url, m.text().slice(0, 100));
  });
  const snap = async (n) => {
    await p.waitForTimeout(1600);
    await p.screenshot({ path: "../docs/" + n + ".jpg", quality: 85 });
  };
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await p.waitForSelector(".aero canvas[data-fps]", { timeout: 90000 });
  await snap("desktop");
  await p.getByText("Watch film", { exact: false }).first().click();
  await p.waitForFunction(
    () => document.querySelector(".aero video").currentTime > 0.1,
  );
  console.log("Film plays");
  await p.keyboard.press("Escape");
  await p.setViewportSize({ width: 390, height: 844 });
  await snap("mobile");
  await p.locator('.aero a[href="/aero-experience"]').click();
  await p.waitForSelector(".aero canvas[data-fps]", { timeout: 90000 });
  await p.getByRole("button", { name: "At home", exact: true }).click();
  await p.getByRole("heading", { name: "At home", exact: true }).waitFor();
  await p.getByText("Explore plots", { exact: true }).click();
  await p.getByLabel("Model plot").selectOption("5");
  await p.locator(".aero-panel").waitFor();
  await snap("mobile-plot");
  console.log(await p.locator(".aero-stage").boundingBox());
  await p.setViewportSize({ width: 1100, height: 800 });
  for (let i = 0; i < 4; i++) {
    await p.getByLabel("Graphics", { exact: true }).selectOption(String(i));
    await p.getByLabel("Light", { exact: true }).selectOption(String(i));
    await snap("mode-" + i);
    console.log(
      i,
      await p
        .locator(".aero canvas")
        .evaluate((c) => [c.width, c.dataset.time, c.dataset.fps]),
    );
  }
  await p.goto(url + "/contact", { waitUntil: "domcontentloaded" });
  const phone = p.locator('input[id$="-phone"]').first();
  await p.waitForTimeout(1600);
  await phone.fill("123");
  await phone
    .locator("xpath=ancestor::form")
    .locator("button[type=submit]")
    .click();
  console.log(await phone.evaluate((e) => e.form.innerText.slice(0, 400)));
  await p.getByText("Enter a 10-digit mobile number.").first().waitFor();
  console.log("Invalid phone rejected", errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
