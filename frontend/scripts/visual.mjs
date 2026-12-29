import { chromium } from "playwright-core";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  p.on("pageerror", console.error);
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 200));
  });
  const tag = process.argv[2];
  await p.goto(
    (process.env.PREVIEW_URL || "http://localhost:3091") + "/aero-experience",
    { waitUntil: "domcontentloaded" },
  );
  const snap = async (name) => {
    await p.waitForTimeout(2600);
    console.log(
      name,
      await p.locator(".aero canvas").evaluate((c) => ({ ...c.dataset })),
    );
    await p.screenshot({
      path: "../docs/" + tag + name + ".jpg",
      quality: 86,
      timeout: 60000,
    });
  };
  await p.waitForSelector(".aero canvas[data-fps]", { timeout: 90000 });
  await snap("aerial");
  for (const i of [1, 2, 3, 4, 5, 6, 7, 8]) {
    await p.evaluate((i) => {
      const a = document.querySelector(".aero"),
        start = a.getBoundingClientRect().top + scrollY - innerHeight * 0.12;
      scrollTo({
        top: start + ((a.offsetHeight - innerHeight * 0.88) * i) / 8,
        behavior: "instant",
      });
    }, i);
    await snap(i);
  }
} finally {
  await browser.close();
}
