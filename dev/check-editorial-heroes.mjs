import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const require = createRequire(resolve(process.argv[2] ?? ".", "package.json"));
const { chromium } = require("playwright-core");
const browser = await chromium.launch({
  executablePath: process.env.GP_BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
});
const server = spawn(process.execPath, ["dev/server.mjs", "4191", "--dist"], { windowsHide: true });
const shots = await mkdtemp(join(tmpdir(), "gp-heroes-"));
const root = "http://127.0.0.1:4191";
try {
  await once(server.stdout, "data");
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const photos = new Set();
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ["inicio", "gran-poder", "danzas", "fraternidades", "vestimenta", "recorrido", "memoria", "multimedia"]) {
      const response = await page.goto(root + (slug === "inicio" ? "/" : `/pages/${slug}.html`));
      assert(response.ok(), slug);
      const hero = page.locator(".home-hero, .editorial-hero").first();
      await hero.locator("img").first().evaluate(img => img.decode());
      const result = await hero.evaluate(async (section) => {
        await document.fonts.ready;
        const heading = section.querySelector("h1");
        const range = document.createRange();
        range.selectNodeContents(heading);
        return {
          pageWidth: document.documentElement.scrollWidth,
          width: section.getBoundingClientRect().width,
          titleFits: [...range.getClientRects()].every(rect => rect.left >= 0 && rect.right <= innerWidth),
          credit: section.querySelector("figcaption, .photo-credit")?.textContent,
          photo: section.querySelector("img").currentSrc,
          buttonTarget: Boolean(document.getElementById(section.querySelector(".button").hash.slice(1)))
        };
      });
      assert.equal(result.pageWidth, width, slug);
      assert(Math.abs(result.width - width) < 1, slug);
      assert(result.titleFits, slug + " título cortado");
      if (slug === "inicio") {
        assert.match(result.photo, /morenada-gran-poder-2014/);
      }
      assert.match(result.credit, /CC BY/);
      assert(result.buttonTarget, slug);
      if (width === 1440) photos.add(result.photo);
      if ([390, 1440].includes(width) && ["fraternidades", "memoria", "vestimenta"].includes(slug)) {
        await page.screenshot({ path: join(shots, `${slug}-${width}.png`) });
      }
    }
  }
  assert.equal(photos.size, 8, "Cada vista tiene una foto distinta");
  await page.goto(root + "/pages/fraternidades.html#inventario-2017");
  await page.locator("#inventario-2017-1 button").click();
  const dialog = page.getByRole("dialog");
  assert.doesNotMatch(await dialog.innerText(), /MDCyT|MCDy/);
  assert.doesNotMatch(await page.locator("[data-inventory-list]").innerText(), /MDCyT|MCDy/);
  await page.keyboard.press("Escape");
  assert(await page.locator("#inventario-2017-1 button").evaluate(el => document.activeElement === el));
  console.log("32 combinaciones verificadas. Fotos distintas, créditos, accesos y fichas sin códigos visibles.", shots);
} finally {
  await browser.close();
  server.kill();
}
