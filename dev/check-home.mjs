import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const require = createRequire(resolve(process.argv[2] ?? ".", "package.json"));
const { chromium } = require("playwright-core");
const browser = await chromium.launch({ executablePath: process.env.GP_BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const server = spawn(process.execPath, ["dev/server.mjs", "4194", "--dist"], { windowsHide: true });
const shots = await mkdtemp(join(tmpdir(), "gp-inicio-"));
const home = "http://127.0.0.1:4194/";
try {
  await once(server.stdout, "data");
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert((await page.goto(home)).ok());
    await page.waitForLoadState("networkidle");
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const image of document.images) image.loading = "eager";
    });
    await page.locator("[data-edition-source]").waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.equal(await page.locator(".home-palette").count(), 0);
    assert.equal(await page.locator(".home-hero + [data-next-edition]").count(), 1);
    for (const section of [".home-culture", ".home-features", ".heritage-panel", ".agenda-panel", ".home-documentary", ".route-panel", ".home-gallery"]) {
      assert(await page.locator(section).isVisible(), section);
    }
    await page.locator("[data-edition-digits]").waitFor();
    assert.match(await page.locator("[data-edition-calendar]").innerText(), /inicio del día en La Paz/);
    assert.match(await page.locator("[data-edition-status]").innerText(), /22 de mayo de 2027/);
    for (const img of await page.locator("main img").all()) {
      await img.evaluate(el => {
        const probe = new Image();
        probe.src = el.currentSrc || el.src;
        return probe.decode();
      });
    }
    if ([390,1440].includes(width)) {
      await page.screenshot({ path: join(shots, `inicio-${width}.png`), fullPage: true });
      await page.addScriptTag({ content: await readFile(require.resolve("axe-core/axe.min.js"), "utf8") });
      const violations = await page.evaluate(async () => (await window.axe.run()).violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })));
      console.log(width, "axe", JSON.stringify(violations));
    }
    await page.locator('.home-gallery__controls [data-gallery-step="1"]').click();
    await page.waitForFunction(() => document.querySelector(".home-gallery__rail").scrollLeft > 0);
  }
  await page.locator("[data-home-video]").click();
  await page.locator(".home-documentary iframe").waitFor();
  assert.match(await page.locator(".home-documentary iframe").getAttribute("src"), /youtube-nocookie/);
  const timed = await browser.newPage();
  await timed.clock.install({ time: new Date("2027-05-22T03:59:55Z") });
  await timed.goto(home);
  const seconds = timed.locator('[data-edition-unit="seconds"]');
  await seconds.waitFor();
  const initial = Number(await seconds.innerText());
  await timed.clock.runFor(1000);
  assert(Number(await seconds.innerText()) < initial);
  await timed.clock.runFor(5000);
  assert.equal(await timed.locator("[data-edition-digits]").isVisible(), false);
  assert.match(await timed.locator("[data-edition-calendar]").innerText(), /Hoy es la fecha anunciada/);
  await timed.close();
  const animated = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await animated.goto(home);
  const hero = animated.locator(".home-hero");
  await hero.hover({ position: { x: 300, y: 150 } });
  await animated.waitForFunction(() => document.querySelector(".home-hero").style.getPropertyValue("--hero-x"));
  await animated.emulateMedia({ reducedMotion: "reduce" });
  await animated.waitForFunction(() => !document.querySelector(".home-hero").style.getPropertyValue("--hero-x"));
  await animated.close();
  assert.deepEqual(errors, []);
  console.log("Inicio verificado a 360, 390, 768, 1024 y 1440 px.", shots);
} finally {
  await browser.close();
  server.kill();
}
