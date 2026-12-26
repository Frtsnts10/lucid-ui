const assert = require("node:assert/strict");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ colorScheme: "light" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("http://localhost:3999", { waitUntil: "networkidle" });
  const out = page.locator("output");
  const card = page.locator(".lu-card");
  const css = (prop) => card.evaluate((el, p) => getComputedStyle(el)[p], prop);

  assert.match(await css("backdropFilter"), /blur/);
  assert.equal(await css("borderTopColor"), "rgba(0, 0, 0, 0)", "no border in light mode");
  await page.emulateMedia({ colorScheme: "dark" });
  assert.notEqual(await css("borderTopColor"), "rgba(0, 0, 0, 0)");

  await page.getByRole("button", { name: "Publish" }).click();
  assert.ok(await page.getByRole("dialog").isVisible());
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await page.getByRole("button", { name: "Publish" }).click();
  await page.getByRole("button", { name: "Close" }).click();
  await page.getByRole("dialog").waitFor({ state: "hidden" });

  assert.ok(await page.getByRole("button", { name: "Saving" }).isDisabled());
  assert.ok(await page.getByLabel("Email").getAttribute("aria-invalid"));
  await page.getByText("Remember me").click();
  assert.ok(await page.getByRole("switch").isChecked());
  await page.getByText("Board").click();
  assert.equal(await out.textContent(), "board");
  await page.getByRole("button", { name: "More" }).click();
  await page.getByRole("button", { name: "Rename" }).click();
  assert.equal(await out.textContent(), "renamed");
  await page.getByRole("button", { name: "More" }).click();
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("button", { name: "Rename" }).count(), 0);
  await page.getByRole("button", { name: "Remove" }).click();
  assert.equal(await out.textContent(), "removed");
  assert.equal(await page.getByRole("progressbar").getAttribute("aria-valuenow"), "100");

  await page.evaluate(() => (document.documentElement.dataset.lucidBlur = "off"));
  assert.equal(await css("backdropFilter"), "none");
  assert.deepEqual(errors, []);
  console.log("ALL CHECKS PASSED");
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
