// Every demo must server-render and hydrate inside a real Next.js app.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ colorScheme: "light" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("http://localhost:3999", { waitUntil: "networkidle" });
  const card = page.locator("#ModalDemo");
  const css = (prop) => card.evaluate((el, p) => getComputedStyle(el)[p], prop);

  assert.equal(await page.locator('.vl-card[id$="Demo"]').count(), 85);
  assert.match(await css("backdropFilter"), /blur/);
  assert.equal(await css("borderTopColor"), "rgba(0, 0, 0, 0)", "no border in light mode");
  await page.emulateMedia({ colorScheme: "dark" });
  assert.notEqual(await css("borderTopColor"), "rgba(0, 0, 0, 0)");
  await card.getByRole("button", { name: "Open modal" }).click();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await page.locator("#ToastDemo button").first().click();
  await page.locator(".vl-toasts").getByText("Saved").waitFor();
  await page.evaluate(() => (document.documentElement.dataset.veluneBlur = "off"));
  assert.equal(await css("backdropFilter"), "none");
  assert.deepEqual(errors, []);
  console.log("ALL CHECKS PASSED");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
