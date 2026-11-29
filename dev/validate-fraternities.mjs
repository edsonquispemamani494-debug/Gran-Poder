import assert from "node:assert/strict";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const require = createRequire(resolve(process.argv[2] ?? ".", "package.json"));
const { chromium } = require("playwright-core");
const browser = await chromium.launch({
  executablePath: process.env.GP_BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
});
const server = spawn(process.execPath, ["dev/server.mjs", "4190", "--dist"], { windowsHide: true });
try {
  await once(server.stdout, "data");
  const url = "http://127.0.0.1:4190/pages/fraternidades.html";
  const data = JSON.parse(await readFile("dist/data/fraternidades.json", "utf8"));
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(url + "?programa=promesa-2026#registro-promesa-2026-51");
    const dialog = page.getByRole("dialog");
    const trigger = page.locator("#registro-promesa-2026-51 summary");
    await trigger.press("Enter");
    await dialog.getByRole("heading", { name: /Eucaliptus/i }).waitFor();
    await dialog.locator("img").evaluate(img => img.decode());
    assert.match(await dialog.innerText(), /15:25/);
    await page.keyboard.press("Escape");
    assert(await trigger.evaluate(el => document.activeElement === el));
    await page.goto(url + "#inventario-2017-1");
    await page.locator("#inventario-2017-1 button").click();
    await dialog.getByText("19 de mayo de 1927, según AMUN").waitFor();
    await dialog.getByRole("button", { name: "Cerrar ficha" }).click();
    assert.equal(await dialog.count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    if (width === 390) {
      const allHistorical = page.locator("[data-inventory-record]");
      assert.equal(await allHistorical.count(),data.officialInventory.items.length);
      for (const button of await allHistorical.all()) {
        await button.evaluate(trigger => trigger.click());
        await dialog.getByRole("heading", { level: 2 }).waitFor();
        await dialog.getByRole("button", { name: "Cerrar ficha" }).evaluate(button => button.click());
      }
      for (const program of data.programs) {
        await page.goto(url + `?programa=${program.id}`);
        const results = page.locator("[data-documentary-results] summary");
        await results.first().waitFor();
        const more = page.locator("[data-documentary-more]");
        while (await more.isVisible()) await more.click();
        assert.equal(await results.count(),program.records.length);
        for (const row of await results.all()) {
          await row.evaluate(trigger => trigger.click());
          await dialog.getByRole("heading", { level: 2 }).waitFor();
          await dialog.getByRole("button", { name: "Cerrar ficha" }).evaluate(button => button.click());
        }
      }
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log("Verificadas las fichas de los 69 registros históricos y las 150 filas de programas, además de fotografía, fuentes y foco.");
} finally {
  await browser.close();
  server.kill();
}
