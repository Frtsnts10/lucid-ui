const assert = require("node:assert/strict");
const path = require("node:path");
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const url = "file://" + path.join(__dirname, "../docs/index.html");
  const page = await browser.newPage({ viewport: { width: 360, height: 740 }, colorScheme: "dark" });
  // pages arrive after a short loading state, so wait it out after every navigation
  const go = page.goto.bind(page);
  page.goto = async (...args) => { const done = await go(...args); await page.waitForTimeout(500); return done; };
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const noOverflow = async (where) => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 360, "overflow on " + where);
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const role = (r, name) => page.getByRole(r, { name, exact: true });

  await page.goto(url);
  assert.equal(await bg(), "rgb(16, 17, 26)", "follows device dark mode");
  // phone: light/dark sits inside the menu; wide screens keep the icon button
  await role("button", "Menu").click();
  await page.locator(".menu-mode").getByRole("radio", { name: /^(Terang|Light)$/ }).click();
  assert.equal(await bg(), "rgb(247, 248, 252)");
  await page.keyboard.press("Escape");
  await noOverflow("home");
  assert.ok(await page.locator(".brand img").evaluate((i) => i.complete && i.naturalWidth > 0), "header logo loads");
  await role("button", "EN").click();
  assert.match(await page.locator("h1").innerText(), /Clear/);

  for (const [width, height] of [[320, 568], [360, 640], [390, 700], [768, 1024], [1366, 650], [1536, 730], [1920, 960], [2560, 1300], [800, 600]]) {
    await page.setViewportSize({ width, height });
    for (const lang of ["ID", "EN"]) {
      await role("button", lang).click();
      const extra = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      assert.equal(extra, 0, `home scrolls by ${extra}px at ${width}x${height} ${lang}`);
    }
  }
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(url + "#/install");
  assert.equal(await page.locator("pre").count(), 3);
  await noOverflow("install");
  await page.getByRole("radio", { name: "Flutter" }).check({ force: true });
  assert.match(await page.locator("pre").first().innerText(), /flutter pub add velune_ui --git-url=/);
  assert.equal(await page.locator("pre").count(), 3);
  await noOverflow("install flutter");
  await page.getByRole("radio", { name: "Next.js" }).check({ force: true });

  await page.goto(url + "#/components");
  await noOverflow("components");
  await page.setViewportSize({ width: 1100, height: 800 });
  const uneven = await page.evaluate(() => [...document.querySelectorAll(".grid")].flatMap((grid) => {
    const rows = {};
    for (const c of grid.children) (rows[c.offsetTop] ??= new Set()).add(c.offsetHeight);
    return Object.values(rows).filter((heights) => heights.size > 1);
  }).length);
  assert.equal(uneven, 0, "cards in a row share a height");
  await page.setViewportSize({ width: 360, height: 740 });
  const card = (name) => page.locator("#" + name);

  // search and size picker: one row when there is room, stacked on a phone
  const row = () => page.$$eval(".find-row > *", (els) => els.map((e) => e.getBoundingClientRect().toJSON()));
  assert.ok((await row())[1].top >= (await row())[0].bottom, "picker wraps under the search on a phone");
  await page.setViewportSize({ width: 1100, height: 800 });
  const [findBox, pickBox] = await row();
  assert.ok(pickBox.left > findBox.right && Math.abs(pickBox.top - findBox.top) < 2 && Math.abs(pickBox.height - findBox.height) < 2, "picker sits beside the search at the same height");
  await page.setViewportSize({ width: 360, height: 740 });

  // demos mount only near the viewport
  assert.ok((await page.locator(".appear").count()) < 99, "demos load lazily");
  for (const c of await page.locator(".grid > .vl-card").all()) {
    await c.scrollIntoViewIfNeeded();
    await c.locator(".appear").waitFor();
  }
  assert.equal(await page.locator(".appear").count(), 99);

  const email = card("Input").getByLabel("Email");
  assert.equal(await email.getAttribute("autocomplete"), "email");
  await email.fill("hi@");
  await email.blur();
  assert.match(await card("Input").innerText(), /valid email/);
  await email.fill("hi@velune.app");
  assert.doesNotMatch(await card("Input").innerText(), /valid email/);
  const password = card("Input").getByLabel("Password", { exact: true });
  assert.equal(await password.getAttribute("type"), "password");
  assert.equal(await password.getAttribute("autocomplete"), "current-password");
  await password.fill("rahasia");
  await card("Input").getByRole("button", { name: "Show password" }).click();
  assert.equal(await password.getAttribute("type"), "text");
  assert.equal(await password.inputValue(), "rahasia");
  await card("Input").getByRole("button", { name: "Hide password" }).click();
  assert.equal(await password.getAttribute("type"), "password");

  await card("ConfirmDialog").getByRole("button", { name: "Delete file" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete", exact: true }).click();
  await card("ConfirmDialog").getByText("Deleted", { exact: true }).waitFor();
  assert.match(await card("ConfirmDialog").innerText(), /Deleted/);

  await card("Sheet").getByRole("button", { name: "Drawer" }).click();
  assert.ok(await page.locator("dialog[open]").isVisible());
  await page.keyboard.press("Escape");
  await page.locator("dialog[open]").waitFor({ state: "hidden" });
  assert.equal(await card("Sheet").locator("dialog.vl-sheet-right").count(), 1, "a closing drawer stays a drawer");

  await card("Menu").getByRole("button", { name: "Actions" }).click();
  await card("Menu").getByRole("button", { name: "Rename" }).click();
  assert.match(await card("Menu").innerText(), /Rename/);

  const combo = card("Combobox").getByRole("combobox");
  await combo.click();
  await combo.fill("man");
  await combo.press("Enter");
  assert.equal(await combo.inputValue(), "Mango");

  // the open list must sit above the cards that come after it
  await combo.click();
  const last = card("Combobox").getByRole("option", { name: "Orange" });
  await last.click();
  assert.equal(await combo.inputValue(), "Orange");

  await card("Toast").locator(".stage button").first().click();
  assert.match(await page.locator(".vl-toasts").innerText(), /Saved/);

  await card("Stepper").getByRole("button", { name: "Quantity +1" }).click();
  assert.equal(await card("Stepper").locator("output").innerText(), "3");

  await card("OtpInput").getByLabel("Verification code").fill("12a345678");
  assert.equal(await card("OtpInput").getByLabel("Verification code").inputValue(), "123456");

  const file = card("Upload").locator("input[type=file]");
  await file.setInputFiles({ name: "a.txt", mimeType: "text/plain", buffer: Buffer.from("x") });
  assert.match(await card("Upload").innerText(), /a\.txt/); // any file type shows up
  await file.setInputFiles({ name: "coast.png", mimeType: "image/png", buffer: Buffer.from("x") });
  assert.match(await card("Upload").innerText(), /coast\.png/);

  const firstName = () => card("Table").locator("tbody tr").first().locator("td").nth(1).innerText();
  await card("Table").getByRole("button", { name: "Files" }).click();
  assert.equal(await firstName(), "Nadia"); // 9 sorts before 30 and 120
  await card("Table").getByRole("button", { name: "Files" }).click();
  assert.equal(await firstName(), "Arlo");

  const pressed = card("Calendar").locator('[aria-pressed="true"]');
  await card("Calendar").locator('button[tabindex="0"]').focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  assert.equal(await pressed.count(), 1);

  await card("DatePicker").getByRole("button", { name: /Due date/ }).click();
  await card("DatePicker").locator('button[tabindex="0"]').click();
  await card("DatePicker").locator(".vl-calendar").waitFor({ state: "detached" });

  // past days are blocked, except for a date of birth
  const pick = (name) => card("DatePicker").getByRole("button", { name }).click();
  await pick(/Due date/);
  const cal = card("DatePicker").locator(".vl-calendar");
  const blocked = () => cal.locator('button[aria-disabled="true"]').count();
  assert.equal(await blocked(), new Date().getDate() - 1, "past days blocked");
  assert.ok(await cal.locator("header button").first().isDisabled(), "no previous month");
  await pick(/Due date/);
  await cal.waitFor({ state: "detached" });
  await pick(/Birth date/);
  await cal.getByRole("combobox", { name: "Year" }).click();
  await cal.getByRole("option", { name: "1995" }).click();
  await cal.getByRole("combobox", { name: "Month" }).click();
  await cal.getByRole("option", { name: "Jan" }).click();
  assert.equal(await blocked(), 0);
  await cal.locator('button[tabindex="0"]').click();
  assert.match(await card("DatePicker").innerText(), /1995/);

  const fold = card("Accordion").locator(".vl-item > button").first();
  const panel = card("Accordion").locator('.vl-item [role="region"]').first();
  await fold.click();
  await panel.waitFor();
  await fold.click();
  await panel.waitFor({ state: "hidden" });

  for (const name of ["BottomBar", "Sidebar"]) {
    const mark = card(name).locator("nav > i");
    const before = await mark.evaluate((e) => getComputedStyle(e).transform);
    await card(name).locator("nav button").nth(1).click();
    await page.waitForTimeout(500);
    assert.notEqual(await mark.evaluate((e) => getComputedStyle(e).transform), before, `${name} highlight moves`);
  }

  const [due, birth] = await Promise.all([/Due date/, /Birth date/].map((name) => card("DatePicker").getByRole("button", { name }).boundingBox()));
  assert.ok(birth.y - (due.y + due.height) >= 8, "stacked fields have a gap");

  const city = card("Select").getByRole("combobox", { name: "City" });
  const native = card("Select").locator("select").first();
  await city.click();
  await card("Select").getByRole("option", { name: "Medan" }).click();
  assert.match(await city.innerText(), /Medan/);
  assert.equal(await native.inputValue(), await native.locator("option", { hasText: "Medan" }).getAttribute("value"));
  await card("Select").getByRole("listbox").waitFor({ state: "detached" }); // still closing otherwise
  await city.press("ArrowDown"); // open, move to the next city, choose it
  await city.press("ArrowDown");
  await city.press("Enter");
  assert.match(await city.innerText(), /Jakarta/);
  await city.press("m"); // type-ahead
  await city.press("Enter");
  assert.match(await city.innerText(), /Medan/);
  await city.press("Enter");
  await city.press("Escape");
  await card("Select").getByRole("listbox").waitFor({ state: "detached" });

  const money = card("CurrencyInput").locator("input:not([type=hidden])");
  await money.fill("2500000abc");
  assert.equal(await money.inputValue(), "2.500.000");
  await money.press("Home");
  await money.press("ArrowRight");
  await money.press("9"); // typing in the middle keeps the caret in place
  await money.press("9");
  assert.equal(await money.inputValue(), "299.500.000");

  const [rp, amount] = await Promise.all([card("CurrencyInput").locator(".vl-money b").boundingBox(), money.boundingBox()]);
  assert.ok(rp.x < amount.x && rp.y + rp.height > amount.y, "prefix sits beside the amount");

  const time = card("TimePicker");
  await time.getByRole("button", { name: /Start time/ }).click();
  await time.getByRole("group", { name: "Hour" }).getByRole("button", { name: "14" }).click();
  await time.getByRole("group", { name: "Minute" }).getByRole("button", { name: "30" }).click();
  await time.locator(".vl-time").waitFor({ state: "detached" });
  assert.match(await time.innerText(), /14:30/);

  const multi = card("MultiSelect");
  await multi.getByRole("button", { name: /Toppings/ }).click();
  await multi.locator(".vl-multi").getByText("Cheese").click();
  await multi.getByRole("searchbox").fill("mat");
  await multi.locator(".vl-multi").getByText("Matcha").click();
  await page.keyboard.press("Escape");
  await multi.locator(".vl-multi").waitFor({ state: "detached" });
  assert.match(await multi.innerText(), /Cheese, Matcha/);

  const stay = card("DateRangePicker");
  await stay.getByRole("button", { name: /Stay/ }).click();
  const days = stay.locator('.vl-calendar > div button:not([aria-disabled="true"])');
  await stay.getByRole("button", { name: "Next month" }).click();
  await days.nth(2).click();
  await days.nth(6).click();
  await stay.locator(".vl-calendar").waitFor({ state: "detached" });
  assert.match(await stay.innerText(), /3 .* – 7 /);

  const table = card("Table");
  const fits = await table.evaluate((c) => [...c.querySelectorAll(".vl-search, .vl-table")].every((e) => e.getBoundingClientRect().right <= c.getBoundingClientRect().right));
  assert.ok(fits, "table stays inside its card");
  await table.getByRole("searchbox").fill("");
  assert.equal(await table.locator("tbody tr").count(), 4);
  await table.getByRole("button", { name: "2", exact: true }).click();
  const moving = await table.locator(".vl-table").evaluate((box) => box.getAnimations({ subtree: true }).map((a) => a.effect.target.tagName));
  assert.ok(moving.includes("TR") && moving.includes("DIV"), `rows slide and height eases on page change: ${moving}`);
  assert.equal(await table.locator("tbody tr").count(), 2);
  await table.locator("thead .vl-check").click();
  assert.equal(await table.locator("tbody input:checked").count(), 2, "select all covers every page");
  await table.getByRole("searchbox").fill("budi");
  assert.equal(await table.locator("tbody tr").count(), 1);
  assert.equal(await table.locator("tbody input:checked").count(), 1);

  await card("Pagination").getByRole("button", { name: "12" }).click();
  assert.ok(await card("Pagination").getByRole("button", { name: "Next" }).isDisabled());

  await card("Carousel").getByRole("button", { name: "Next slide" }).click();
  await page.waitForFunction(() => !document.querySelector("#Carousel .vl-prev").disabled);

  await role("searchbox", "Search components").fill("calendar");
  assert.equal(await page.locator(".stage").count(), 2); // Calendar and DatePicker
  await card("Calendar").getByRole("button", { name: "Code", exact: true }).click();
  assert.match(await page.locator("dialog[open] pre").innerText(), /import \{.*Calendar.*\} from "velune-ui"/);
  await page.locator("dialog[open]").getByRole("button", { name: "Close" }).click();

  await page.goto(url + "#/icons");
  const tiles = page.locator(".icon-grid button");
  assert.ok((await tiles.count()) >= 70, "icon pack listed");
  // every path must draw something inside the 24px grid
  const bad = await page.locator(".icon-grid path").evaluateAll((all) => all.map((p) => [p.closest("button").innerText, p.getBBox()])
    .filter(([, b]) => (!b.width && !b.height) || b.x < 1 || b.y < 1 || b.x + b.width > 23 || b.y + b.height > 23).map(([n]) => n));
  assert.deepEqual(bad, []);
  await noOverflow("icons");
  await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.resolve(); });
  await tiles.filter({ hasText: "moon" }).click();
  assert.match(await page.locator(".copy-alert .vl-alert").innerText(), /Copied[\s\S]*<Icon name="moon" \/>/);
  await page.locator(".copy-alert .vl-alert").waitFor({ state: "detached" });
  { // a phone gets dropdowns
    assert.equal(await page.locator(".icon-picks .vl-tabs").first().isVisible(), false);
    const style = page.locator(".icon-picks").getByRole("combobox", { name: "Style" });
    await style.click();
    await page.getByRole("option", { name: "Duotone" }).click();
    assert.match(await style.innerText(), /Duotone/);
    await noOverflow("icons with dropdowns");
  }
  // the rest drives the tabs, which show from tablet up
  await page.setViewportSize({ width: 700, height: 740 });
  const tops = await page.locator(".icon-picks .vl-tabs, .icon-grid").evaluateAll((l) => l.map((e) => e.getBoundingClientRect().toJSON()));
  assert.ok(tops.slice(1, 4).every((b, i) => b.top - tops[i].bottom >= 12) && tops[4].top - tops[3].bottom >= 20, "icon pickers and grid have breathing room");
  {
    await page.setViewportSize({ width: 1100, height: 800 });
    const row = await page.locator(".icon-picks .vl-tabs").evaluateAll((l) => l.map((e) => e.getBoundingClientRect().toJSON()));
    assert.ok(row.every((b) => Math.abs(b.top - row[0].top) < 2) && row[1].left > row[0].right && row[2].left > row[1].right && row[3].left > row[2].right, "icon pickers share one row on a desktop");
    await page.setViewportSize({ width: 700, height: 740 });
  }
  assert.equal(await page.locator(".icon-grid .vl-duo").count(), await tiles.count(), "every icon has a duotone layer");
  await tiles.filter({ hasText: "moon" }).click();
  assert.match(await page.locator(".copy-alert .vl-alert").innerText(), /<Icon name="moon" variant="duotone" \/>/);
  for (const [label, strokes] of [["Doodle", 1], ["Sketch", 2], ["Marker", 1]]) {
    await page.locator(".icon-picks label").filter({ hasText: label }).click();
    const drawn = await page.locator(".icon-grid svg").evaluateAll((l) => l.map((e) => [...e.querySelectorAll("path")].map((q) => q.getAttribute("d"))));
    assert.ok(drawn.every((ds) => (label === "Marker" ? ds.length >= strokes : ds.length === strokes) && ds.every((d) => d && !/NaN|Infinity/.test(d))), `every icon draws as ${label}`);
    // the shaken line stays on the outline it came from
    const stray = await page.locator(".icon-grid svg").evaluateAll((l) => l.filter((e) => { const b = e.querySelector("path:last-child").getBBox(); return b.x < 0 || b.y < 0 || b.x + b.width > 24 || b.y + b.height > 24; }).map((e) => e.parentElement.textContent));
    assert.deepEqual(stray, [], `${label} icons stay inside their box`);
  }
  // the Velune touch: glass by default, then print, both and none
  const marks = async () => [await page.locator(".icon-grid .vl-shard").count(), await page.locator(".icon-grid .vl-print").count()];
  const n = await tiles.count();
  // social media marks take no touch unless asked
  const plain = (await import("../dist/index.js")).socialIconNames.length;
  for (const [label, want] of [[null, [n - plain, 0]], ["Print", [0, n]], ["Both", [n, n]], ["Plain", [0, 0]]]) {
    if (label) await page.locator(".icon-picks label").filter({ hasText: label }).click();
    assert.deepEqual(await marks(), want, `touch ${label ?? "default"}`);
  }
  await page.locator(".icon-picks label").filter({ hasText: "Glass" }).click();
  await page.locator(".icon-picks label").filter({ hasText: "16px" }).click();
  const ids = await page.locator(".icon-grid linearGradient").evaluateAll((l) => l.map((e) => e.id));
  assert.equal(new Set(ids).size, ids.length, "every shard has its own gradient");
  await role("searchbox", "Search icons").fill("trash");
  assert.equal(await tiles.count(), 1);

  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(url + "#/components");
  { // the sun and moon switch shows what is on screen and flips it
    const card = page.locator("#ThemeToggle");
    await card.scrollIntoViewIfNeeded();
    const sw = card.getByRole("switch", { name: "Appearance" });
    const dark = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    // an earlier check left a mode chosen, so start from the device setting
    await card.getByText("System", { exact: true }).click();
    const [was, bg] = [await sw.getAttribute("aria-checked"), await dark()];
    await sw.click();
    assert.notEqual(await sw.getAttribute("aria-checked"), was);
    assert.notEqual(await dark(), bg, "switch changes the page");
    assert.equal(await sw.evaluate((e) => e.offsetHeight), 44);
    await card.getByText("System", { exact: true }).click();
    assert.equal(await sw.getAttribute("aria-checked"), was, "back to the device setting");
  }

  await page.goto(url + "#/components");
  {
    const open = async (id) => { const c = page.locator("#" + id); await c.scrollIntoViewIfNeeded(); await c.locator(".appear").waitFor(); return c; };
    const pager = await open("Pager");
    await pager.getByRole("button", { name: "Next" }).click();
    assert.match(await pager.innerText(), /11–20 of 47/);
    await pager.locator("select").selectOption("25");
    assert.match(await pager.innerText(), /1–25 of 47/);

    const photo = await open("ImagePositioner");
    const frame = photo.getByRole("group", { name: "Photo position" });
    const img = frame.locator("img");
    await frame.scrollIntoViewIfNeeded();
    const box = await frame.boundingBox();
    const at = () => img.evaluate((e) => e.style.objectPosition);
    const before = await at();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x - 2000, box.y - 2000);
    await page.mouse.up();
    assert.notEqual(await at(), before);
    assert.equal(await at(), "100% 100%", "dragging stops at the edge of the photo");

    // file:// cannot read the clipboard back, so record what is written
    await page.evaluate(() => { navigator.clipboard.writeText = async (t) => { window.copied = t; }; });
    const copy = await open("CopyButton");
    await copy.getByRole("button", { name: "Copy link" }).click();
    await copy.getByRole("button", { name: "Copied" }).waitFor();
    assert.equal(await page.evaluate(() => window.copied), "https://velune-ui.vercel.app");

    const when = await open("DateTimePicker");
    const field = when.getByRole("button", { name: /Pickup/ });
    await field.click();
    const hours = when.getByRole("group", { name: "Hour" }).getByRole("button");
    await when.locator('[aria-current="date"]').click();
    const now = new Date().getHours();
    if (now > 0) assert.ok(await hours.nth(now - 1).isDisabled(), "a past hour cannot be picked");
    assert.match(await field.innerText(), /\d{2}[.:]\d{2}/);
    await page.keyboard.press("Escape");

    const bell = await open("NotificationBell");
    await bell.getByRole("button", { name: "Notifications (2)" }).click();
    await bell.getByRole("button", { name: "Mark all read" }).click();
    await bell.getByRole("button", { name: "Notifications", exact: true }).waitFor();
    await page.keyboard.press("Escape");

    const news = await open("AnnouncementBar");
    await news.getByRole("button", { name: "Close" }).first().click();
    await page.waitForFunction(() => document.querySelectorAll("#AnnouncementBar .vl-announcement").length === 1);

    const hero = await open("HeroBanner");
    await page.mouse.move(0, 0);
    await page.waitForFunction(() => document.querySelector("#HeroBanner .vl-carousel > div").scrollLeft > 50, null, { timeout: 8000 });
    await hero.getByRole("button", { name: "Pause" }).click();
    await hero.getByRole("button", { name: "Play" }).waitFor();
  }

  await page.goto(url + "#/components");
  {
    const tabs = page.locator("#ThemeToggle");
    await tabs.scrollIntoViewIfNeeded();
    await tabs.locator(".appear").waitFor();
    // an indicator shadow escaping the pill makes Safari draw a square behind it
    assert.match(await tabs.locator(".vl-tabs > i").evaluate((e) => getComputedStyle(e).boxShadow), /0px 1px 2px/);
  }
  await page.goto(url + "#/components");
  { // velune-motion
    const { spring } = await import("../motion/dist/spring.js");
    const soft = spring(), stiff = spring({ stiffness: 900, damping: 60 });
    assert.ok(soft.duration > stiff.duration && /^linear\(0, .*, 1\)$/.test(soft.easing), "spring to easing");
    assert.ok(spring({ damping: 0 }).duration <= 4100, "a spring that never rests is cut off");

    const open = async (id) => { const c = page.locator("#" + id); await c.scrollIntoViewIfNeeded(); await c.locator(".appear").waitFor(); return c; };
    const enter = await open("MotionEnter");
    await page.waitForTimeout(900);
    assert.equal(await enter.locator(".vl-alert").first().evaluate((e) => getComputedStyle(e.parentElement).opacity), "1");
    await enter.getByRole("button", { name: "Hide" }).click();
    assert.equal(await enter.locator(".vl-alert").count(), 3, "still there while leaving");
    await page.waitForFunction(() => !document.querySelector("#MotionEnter .vl-alert"));

    const drag = await open("MotionDrag");
    const dot = drag.getByRole("group", { name: "Draggable card" });
    await dot.scrollIntoViewIfNeeded();
    const at = () => dot.evaluate((e) => { const a = e.getBoundingClientRect(), b = e.parentElement.getBoundingClientRect(); return [Math.round(a.left - b.left), Math.round(a.top - b.top), Math.round(b.right - a.right)]; });
    const home = await at();
    await dot.focus();
    await page.keyboard.press("ArrowRight");
    assert.equal((await at())[0], home[0] + 10, "arrow keys drag");
    const box = await dot.boundingBox();
    await page.mouse.move(box.x + 40, box.y + 40);
    await page.mouse.down();
    await page.mouse.move(box.x + 900, box.y + 40, { steps: 5 });
    await page.mouse.up();
    await page.waitForTimeout(1200);
    assert.ok(Math.abs((await at())[2]) <= 1, "stops at the edge of its container");

    const swipe = await open("MotionSwipe");
    const row = swipe.getByRole("group", { name: "Invoice 0041" });
    await row.scrollIntoViewIfNeeded();
    const r = await row.boundingBox();
    await page.mouse.move(r.x + r.width - 140, r.y + 8);
    await page.mouse.down();
    await page.mouse.move(r.x + r.width - 300, r.y + 8, { steps: 5 });
    await page.mouse.up();
    await page.waitForFunction(() => document.querySelectorAll('#MotionSwipe [aria-label^="Invoice"]').length === 2);
    await swipe.getByRole("button", { name: "Delete" }).first().click();
    await page.waitForFunction(() => document.querySelectorAll('#MotionSwipe [aria-label^="Invoice"]').length === 1);

    const layout = await open("MotionLayout");
    const a = layout.locator('[data-id="A"]');
    await a.scrollIntoViewIfNeeded();
    await layout.getByRole("button", { name: "Shuffle" }).click();
    assert.ok(await a.evaluate((e) => e.getAnimations().length), "moves instead of jumping");
    await page.waitForTimeout(900);
    assert.equal(await a.evaluate((e) => getComputedStyle(e).transform), "none");

    const gesture = await open("MotionGesture");
    const press = gesture.getByRole("button", { name: "Press me" });
    await press.scrollIntoViewIfNeeded();
    await press.hover();
    await page.waitForFunction(() => [...document.querySelectorAll("#MotionGesture button")].some((b) => b.style.scale === "1.06"));
    await page.mouse.move(0, 0);
    await press.focus();
    await page.keyboard.down("Space");
    await page.waitForFunction(() => [...document.querySelectorAll("#MotionGesture button")].some((b) => b.style.scale === "0.92"));
    await page.keyboard.up("Space");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await layout.getByRole("button", { name: "Shuffle" }).click();
    assert.equal(await layout.locator("[data-id]").evaluateAll((l) => l.flatMap((e) => e.getAnimations()).filter((x) => x.effect.getTiming().duration > 0).length), 0, "reduced motion");
    await page.emulateMedia({ reducedMotion: null });
  }
  await page.goto(url + "#/theme");
  // buttons, badge and chip in one row share one height
  const rowHeights = await page.locator(".theme-col .demo-row").filter({ hasText: "Publish" }).locator("> *").evaluateAll((l) => l.map((e) => e.offsetHeight));
  assert.deepEqual(rowHeights, [44, 44, 44, 44], "same height in one row");
  await role("button", "Peach").click();
  assert.match(await page.locator("pre").innerText(), /--velune-accent: #ffae93/);
  await page.getByText("Glass blur").click();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.veluneBlur), "off");
  await noOverflow("theme");
  // theme layout: controls stacked on the left, preview then CSS on the right, 16px apart
  const cards = await page.$$eval(".theme-col .vl-card", (els) => els.map((c) => c.getBoundingClientRect().toJSON()));
  assert.equal(cards.length, 4);
  for (const [a, b] of [[cards[0], cards[1]], [cards[2], cards[3]]]) assert.deepEqual([Math.round(b.top - a.bottom), Math.round(b.left - a.left)], [16, 0], "theme cards stack with a gap");
  if (page.viewportSize().width >= 700) assert.ok(cards[2].left > cards[0].right && Math.round(cards[2].top) === Math.round(cards[0].top), "preview sits to the right");
  // the sticky header is frosted glass with its own blur, whatever the theme's blur strength
  const header = () => page.locator("header.top").evaluate((el) => getComputedStyle(el).backdropFilter);
  const off = await page.evaluate(() => document.documentElement.dataset.veluneBlur === "off");
  assert.match(await header(), off ? /^none$/ : /blur\(24px\)/);

  // theme: the choice applies site-wide, survives reload, and keeps readable text
  const accentNow = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--velune-accent").trim());
  await role("tab", "Sharp").click().catch(() => page.getByText("Sharp", { exact: true }).click());
  await page.reload();
  assert.equal(await accentNow(), "#ffae93");
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--velune-round").trim()), "0.35");
  await page.getByRole("button", { name: "Reset" }).click();

  { // 0.13: toasts over dialogs, dialog slots, new form and site pieces, locked theme areas
    await page.setViewportSize({ width: 360, height: 740 });
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto(url + "#/components");
    await page.reload();
    const card = (name) => page.locator(`#${name}`);
    const open = async (name) => { await card(name).scrollIntoViewIfNeeded(); await card(name).locator(".appear").waitFor(); return card(name); };

    const toast = await open("Toast");
    const modal = await open("Modal");
    await modal.getByRole("button", { name: "Open modal" }).click();
    const dialog = page.locator("dialog[open]");
    const done = dialog.getByRole("button", { name: "Done" });
    await dialog.locator(".vl-dialog-content").evaluate((d) => (d.scrollTop = d.scrollHeight));
    assert.ok((await done.boundingBox()).y < 740, "footer stays on screen");
    await toast.getByRole("button", { name: "Show toast" }).evaluate((b) => b.click());
    const note = dialog.locator(".vl-toast");
    await note.waitFor();
    await note.getByRole("button", { name: "Close" }).click(); // a real click: fails if the dialog covers it
    await note.waitFor({ state: "detached" });
    assert.equal(await dialog.count(), 1, "closing a toast keeps the dialog");
    await done.click();
    await page.locator(".vl-toasts").evaluate((e) => !e.closest("dialog"));

    // a toast added while its dialog is already gone from the page must not throw
    await modal.getByRole("button", { name: "Open modal" }).click();
    const thrown = [];
    const note2 = (e) => thrown.push(e.message);
    page.on("pageerror", note2);
    await dialog.evaluate((d) => d.remove());
    await toast.getByRole("button", { name: "Show toast" }).evaluate((b) => b.click());
    await page.waitForTimeout(200);
    page.off("pageerror", note2);
    assert.deepEqual(thrown, []);
    await page.reload();

    const confirm = await open("ConfirmDialog");
    await confirm.getByRole("button", { name: "Delete file" }).click();
    const yes = dialog.getByRole("button", { name: "Delete", exact: true });
    await yes.click();
    assert.equal(await dialog.getByRole("button", { name: "Cancel" }).isDisabled(), true);
    await page.keyboard.press("Escape");
    assert.equal(await dialog.count(), 1, "stays open while working");
    await dialog.waitFor({ state: "detached" }).catch(() => {});
    await confirm.getByText("Deleted", { exact: true }).waitFor();

    const area = await open("Textarea");
    await area.getByRole("textbox").fill("abc");
    assert.equal(await area.locator(".vl-count").innerText(), "3/140");

    const chips = await open("FilterChips");
    await chips.getByRole("button", { name: "App 4" }).click();
    assert.equal(await chips.getByRole("group", { name: "Category" }).locator('[aria-pressed="true"]').innerText().then((t) => t.startsWith("App")), true);
    await chips.getByRole("button", { name: "Sale" }).click();
    assert.equal(await chips.getByRole("group", { name: "Tags" }).locator('[aria-pressed="true"]').count(), 2);

    const sort = await open("SortableList");
    await sort.getByRole("button", { name: "Move down: Landing page" }).click();
    assert.deepEqual(await sort.locator("li strong").allInnerTexts(), ["Online shop", "Landing page"]);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute("aria-label")), "Move up: Landing page", "focus follows the item");

    for (const [name, button] of [["AppSidebar", "Menu"], ["SiteNavbar", "Menu"]]) {
      const demo = await open(name);
      await demo.getByRole("button", { name: button, exact: true }).click();
      await dialog.locator("a[href]").first().click();
      await page.locator("dialog[open]").waitFor({ state: "detached" }).catch(() => {});
      assert.equal(await dialog.count(), 0, `${name} drawer closes after a choice`);
    }

    const cta = await open("CtaBanner");
    const shade = await cta.locator(".vl-cta h2").evaluate((e) => getComputedStyle(e).color);
    assert.equal(shade, "rgb(245, 246, 252)", "a dark area stays dark in light mode");
    assert.ok(await (await open("LinkButton")).locator("a.vl-button[href]").count() === 3);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, "no sideways scroll on a phone");

    // makeTheme: surfaces per mode, a dark accent of its own, and locked areas
    const { makeTheme } = await import(path.join(__dirname, "../dist/make-theme.js"));
    assert.match(makeTheme({ font: "var(--font-sans, Inter), sans-serif" }), /--velune-font: var\(--font-sans, Inter\), sans-serif;/);
    assert.equal(makeTheme({ font: "x(" }), "");
    assert.equal(makeTheme({ bg: "red;}body{", glass: "url(x)" }), "");
    const css = makeTheme({ color: "#aa0000", bg: "#fff0f0", glass: "rgb(255 0 0 / .2)", dark: { color: "#88ff88", bg: "#001100" } });
    const read = () => page.evaluate(() => {
      const area = document.body.appendChild(document.createElement("div"));
      const of = (el) => ["bg", "accent"].map((k) => getComputedStyle(el).getPropertyValue(`--velune-${k}`).trim()).join(" ");
      const out = [of(document.documentElement)];
      for (const t of ["light", "dark"]) { area.dataset.theme = t; out.push(of(area)); }
      area.remove();
      return out;
    });
    await page.addStyleTag({ content: css });
    await page.evaluate(() => delete document.documentElement.dataset.theme); // follow the device
    assert.deepEqual(await read(), ["#fff0f0 #aa0000", "#fff0f0 #aa0000", "#001100 #88ff88"]);
    await page.emulateMedia({ colorScheme: "dark" });
    assert.deepEqual(await read(), ["#001100 #88ff88", "#fff0f0 #aa0000", "#001100 #88ff88"]);
    await page.reload();
  }

  // accent text stays readable for any input colour, in both modes
  const { accents, contrast, makeTheme } = await import(path.join(__dirname, "../dist/make-theme.js"));
  for (let i = 0; i < 4096; i += 7) {
    const color = "#" + [...i.toString(16).padStart(3, "0")].map((c) => c + c).join("");
    for (const mode of ["light", "dark"]) {
      const a = accents(color, color, mode);
      assert.ok(contrast(a.on, a.accent) >= 4.5, `text on ${color} ${mode}`);
    }
  }
  assert.equal(makeTheme({ color: "red;}body{", font: "x}</style>" }).includes("body{"), false);
  assert.equal(makeTheme({ font: "x}</style>" }).includes("<"), false);

  // new in 0.11: the veil hides until asked, the palette opens with Ctrl+K, weights change the line width
  await page.goto(url + "#/components");
  const veil = page.locator("#Veil");
  await veil.scrollIntoViewIfNeeded();
  const hidden = veil.locator(".vl-veil-stage > div").first();
  assert.equal(await hidden.getAttribute("aria-hidden"), "true");
  const blurOf = () => hidden.evaluate((el) => getComputedStyle(el).filter);
  assert.match(await blurOf(), /blur/, "veiled content is blurred itself");
  assert.equal(await veil.locator(".vl-veil-lens").count(), 0);
  await veil.locator(".vl-veil-stage > i").hover();
  await veil.locator(".vl-veil-lens").waitFor();
  await veil.getByRole("button", { name: "Show" }).click();
  assert.equal(await hidden.getAttribute("aria-hidden"), "false");
  await page.waitForFunction(() => getComputedStyle(document.querySelector("#Veil .vl-veil-stage > div")).filter === "none");
  const palette = page.locator("#CommandPalette");
  await palette.scrollIntoViewIfNeeded();
  await palette.locator(".appear").waitFor();
  await page.keyboard.press("Control+k");
  await page.getByRole("combobox", { name: "Type a command" }).fill("sett");
  await page.keyboard.press("Enter");
  await page.locator(".vl-toasts").getByText("Settings").waitFor();
  await page.goto(url + "#/icons");
  await page.setViewportSize({ width: 700, height: 740 });
  await page.locator(".icon-picks label").filter({ hasText: "Bold" }).click();
  assert.equal(await page.locator(".icon-grid svg").first().getAttribute("stroke-width"), "2.5");
  await page.setViewportSize({ width: 360, height: 740 });

  // example page: uses every component and every icon, on each menu
  const source = require("node:fs").readFileSync(path.join(__dirname, "../docs/src/preview.jsx"), "utf8");
  const lib = require("node:fs").readdirSync(path.join(__dirname, "../src")).map((f) => require("node:fs").readFileSync(path.join(__dirname, "../src", f), "utf8")).join("");
  const names = [...lib.matchAll(/^export (?:function|const) ([A-Z][a-z]\w*)\b(?=\(| = \()/gm)].map((m) => m[1]).filter((n) => n !== "ToastProvider");
  assert.ok(names.length >= 50, `components found: ${names.length}`);
  assert.deepEqual(names.filter((n) => !new RegExp(`<${n}\\b`).test(source)), [], "components missing from the example page");
  for (const width of [1100, 360]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(url + "#/preview");
    const menu = page.getByRole("navigation", { name: "Menu" });
    for (const item of ["Orders", "Products", "Customers", "Settings", "Home"]) {
      await menu.getByRole("button", { name: item }).click();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow on preview ${item} at ${width}`);
    }
  }
  // nothing on the dashboard spills out of its card
  for (const width of [320, 1100]) {
    await page.setViewportSize({ width, height: 800 });
    await page.getByRole("navigation", { name: "Menu" }).getByRole("button", { name: "Home" }).click();
    const spill = await page.locator(".pv .vl-calendar").evaluate((c) => c.getBoundingClientRect().right - c.closest(".vl-card").getBoundingClientRect().right);
    assert.ok(spill <= 0, `calendar spills by ${spill} at ${width}`);
  }
  for (const width of [390, 1100]) {
    await page.setViewportSize({ width, height: 800 });
    await page.getByRole("navigation", { name: "Menu" }).getByRole("button", { name: "Orders" }).click();
    for (const name of [/Filter/, /Actions/]) {
      const button = page.locator(".pv-tools").getByRole("button", { name });
      await button.click({ trial: true }); // visible and not covered
      assert.ok((await button.boundingBox()).height <= 70, `toolbar button stretched at ${width}`);
    }
  }
  await page.getByRole("navigation", { name: "Menu" }).getByRole("button", { name: "Products" }).click();
  const heights = await page.locator(".pv-form .vl-field:not(textarea):not(:has(textarea))").evaluateAll((l) => [...new Set(l.map((e) => e.offsetHeight))]);
  assert.equal(heights.length, 1, `form fields differ in height: ${heights}`);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.getByRole("navigation", { name: "Menu" }).getByRole("button", { name: "Settings" }).click();
  assert.ok(await page.locator(".pv-icons button").count() >= 70);
  await page.locator(".pv-icons").getByRole("button", { name: "star", exact: true }).click();

  // header menu: every link fully inside the screen on small phones, in two rows of three
  const links = page.locator(".top nav a");
  for (const width of [320, 360, 390]) {
    await page.setViewportSize({ width, height: 800 });
    for (const lang of ["EN", "ID"]) {
      await role("button", lang).click();
      assert.ok(!(await links.first().isVisible()), "menu starts closed on a phone");
      await role("button", "Menu").click();
      await page.waitForTimeout(400);
      assert.ok(await page.locator(".menu-mode").isVisible(), "light/dark is inside the menu");
      const boxes = await page.locator(".top nav a").evaluateAll((l) => l.map((a) => a.getBoundingClientRect().toJSON()));
      assert.ok(boxes.every((b) => b.left >= 0 && b.right <= width), `menu clipped at ${width} ${lang}`);
      assert.equal(new Set(boxes.map((b) => Math.round(b.top))).size, 2, `menu is not two tidy rows at ${width} ${lang}`);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(400);
      assert.ok(!(await links.first().isVisible()), "Escape closes the menu");
    }
    await role("button", "EN").click();
  }
  // a loading state between pages, then the highlight sits on the current menu link
  await page.setViewportSize({ width: 1100, height: 800 });
  await page.locator(".top nav a").filter({ hasText: "Theme" }).click();
  await page.locator('.page-loading[data-shape="#/theme"] .theme-grid .vl-skeleton').first().waitFor();
  await page.locator(".page-loading").waitFor({ state: "detached" });
  // every page has its own placeholder, and none of them scrolls sideways
  await page.setViewportSize({ width: 360, height: 800 });
  for (const route of ["#/components", "#/icons", "#/preview", "#/theme", "#/install", "#/changelog", "#/"]) {
    await page.evaluate((r) => { location.hash = r; }, route);
    await page.locator(`.page-loading[data-shape="${route === "#/" ? "home" : route}"]`).waitFor();
    await noOverflow(`loading ${route}`);
    await page.locator(".page-loading").waitFor({ state: "detached" });
  }
  await page.evaluate(() => { location.hash = "#/theme"; });
  await page.locator(".page-loading").waitFor({ state: "detached" });
  await page.waitForTimeout(500);
  const [mark, here] = await page.locator(".top nav > i, .top nav a[aria-current]").evaluateAll((l) => l.map((e) => e.getBoundingClientRect().toJSON()));
  assert.ok(Math.abs(mark.left - here.left) < 2 && Math.abs(mark.width - here.width) < 2, "menu highlight is on the current page");
  await page.setViewportSize({ width: 360, height: 800 });

  await page.goto(url + "#/changelog");
  assert.match(await page.locator("main").innerText(), /0\.13\.0[\s\S]*0\.12\.0[\s\S]*0\.11\.0[\s\S]*0\.10\.0[\s\S]*0\.9\.0[\s\S]*0\.8\.1[\s\S]*0\.8\.0[\s\S]*0\.7\.2[\s\S]*0\.7\.1[\s\S]*0\.7\.0[\s\S]*0\.6\.0[\s\S]*0\.5\.0[\s\S]*0\.4\.0[\s\S]*0\.3\.0[\s\S]*Added[\s\S]*0\.2\.0[\s\S]*0\.1\.0/);
  assert.equal(await page.locator(".release").count(), 22);
  await noOverflow("changelog");

  { // 0.12 components
  await page.setViewportSize({ width: 1100, height: 800 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  await page.goto(url + "#/components");
  await page.evaluate(() => { localStorage.removeItem("velune-theme"); delete document.documentElement.dataset.theme; });
  await page.reload();
  const open = async (name) => { await card(name).scrollIntoViewIfNeeded(); await card(name).locator(".appear").waitFor(); return card(name); };

  // light and dark follow the device, with no class or script involved
  const light = await bg();
  await page.emulateMedia({ colorScheme: "dark" });
  assert.notEqual(await bg(), light);
  await page.emulateMedia({ colorScheme: "light" });

  const modal = await open("Modal");
  await modal.getByRole("button", { name: "Open modal" }).click();
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), "hidden", "page locked behind a dialog");
  await page.getByRole("dialog").getByRole("button", { name: "Close" }).click();
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  assert.notEqual(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), "hidden");

  const select = await open("Select");
  await select.getByRole("combobox", { name: "Plan" }).click();
  assert.equal(await select.getByRole("option", { name: "Team (soon)" }).getAttribute("aria-disabled"), "true");
  await select.getByRole("option", { name: "Team (soon)" }).click({ force: true });
  await select.getByRole("option", { name: "Pro" }).click();
  assert.equal(await select.locator("select").nth(1).inputValue(), "pro");
  await select.getByRole("combobox", { name: "Plan" }).press("End"); // open
  await select.getByRole("combobox", { name: "Plan" }).press("End"); // jump to the last enabled option
  await select.getByRole("combobox", { name: "Plan" }).press("Enter");
  assert.equal(await select.locator("select").nth(1).inputValue(), "pro", "disabled options are skipped");

  const list = await open("FeatureListInput");
  const rows = () => list.locator("li input").evaluateAll((l) => l.map((i) => i.value));
  await list.getByRole("button", { name: "Move down 1" }).click();
  assert.deepEqual(await rows(), ["Fast search", "Dark mode"]);
  await list.getByRole("textbox", { name: "Add: Features" }).fill("Offline");
  await list.getByRole("textbox", { name: "Add: Features" }).press("Enter");
  await list.getByRole("button", { name: "Remove 1" }).click();
  assert.deepEqual(await rows(), ["Dark mode", "Offline"]);

  const image = await open("ImageField");
  const link = image.getByRole("textbox", { name: "Image URL" });
  await link.fill("javascript:alert(1)");
  await image.getByRole("button", { name: "Use link" }).click();
  assert.match(await image.getByRole("alert").innerText(), /http or https/);
  const picker = image.locator("input[type=file]");
  await picker.setInputFiles({ name: "big.png", mimeType: "image/png", buffer: Buffer.alloc(3 * 1024 * 1024) });
  assert.match(await image.getByRole("alert").innerText(), /too large/);
  await picker.setInputFiles({ name: "ok.png", mimeType: "image/png", buffer: require("node:fs").readFileSync(path.join(__dirname, "../docs/logo.svg")).subarray(0, 100) });
  await image.locator(".stage img").waitFor({ state: "attached" });
  await image.getByRole("button", { name: "Remove" }).click();
  await image.locator(".stage img").waitFor({ state: "detached", timeout: 5000 });

  const table = await open("Table");
  assert.equal(await table.locator("tbody tr.vl-clickable").count(), 4);
  assert.equal(await table.getByRole("button", { name: /^Edit / }).count(), 4);

  const toast = await open("Toast");
  await toast.getByRole("button", { name: "Simple toast" }).click();
  const simple = page.locator(".vl-toast", { hasText: "Copied" });
  assert.equal(await simple.locator("button").count(), 0);
  await simple.waitFor({ state: "detached", timeout: 5000 });

  const reveal = await open("Reveal");
  await reveal.locator(".vl-reveal-shown").first().waitFor();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await reveal.getByRole("button", { name: "Replay" }).click();
  assert.equal(await reveal.locator(".vl-reveal-idle").count(), 3, "no animation with reduced motion");
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 360, height: 800 });
  }

  assert.deepEqual(errors, []);
  console.log("SITE CHECKS PASSED");
  await browser.close();
})().catch((e) => { console.error(e.stack); process.exit(1); });
