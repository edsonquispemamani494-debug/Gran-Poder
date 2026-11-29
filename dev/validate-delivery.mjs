import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { setTimeout as wait } from "node:timers/promises";
import assert from "node:assert/strict";

const dependencyDir = resolve(process.argv[2] ?? ".");
const require = createRequire(resolve(dependencyDir, "package.json"));
const { chromium, firefox, webkit } = require("playwright-core");
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const executablePath = process.env.GP_BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const engine = { chromium, firefox, webkit }[process.env.GP_ENGINE ?? "chromium"];
const browser = await engine.launch({ executablePath });
const server = spawn(process.execPath, ["dev/server.mjs", "4187"], { windowsHide: true });
const root = "http://127.0.0.1:4187";
const base = root + "/dist/";
const slugs = ["inicio","gran-poder","danzas","fraternidades","vestimenta","recorrido","memoria","multimedia"];
const paths = slugs.map(slug => slug === "inicio" ? "index.html" : `pages/${slug}.html`);
const widths = [1920,1440,1024,768,390,360];
const report = { version: browser.version(), executablePath, widths, cases: [], flows: {}, links: {} };
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
const destinations = new Set();
page.setDefaultTimeout(6500);
page.on("pageerror", error => errors.push(error.message));
const go = path => page.goto(new URL(path, base).href, { waitUntil: "domcontentloaded" });
const captureDir = "capturas-fase-4";
const data = async file => JSON.parse(await readFile(`dist/data/${file}.json`, "utf8"));
async function flow(name, run) {
  try { report.flows[name] = await run() ?? true; }
  catch (error) { report.flows[name] = { error: error.message }; }
}

try {
  await wait(500);
  await mkdir(captureDir, { recursive: true });
  for (const [index, path] of paths.entries()) {
    for (const width of widths) {
      errors.length = 0;
      await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
      const response = await go(path);
      await page.waitForLoadState("load");
      await page.waitForLoadState("networkidle", { timeout: 2500 }).catch(() => {});
      if (slugs[index] === "multimedia") await page.locator(".multimedia-photo img").first().waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        const images = [...document.images].filter(image => !image.classList.contains("leaflet-tile"));
        for (const image of images) image.loading = "eager";
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        await Promise.all(images.map(image => image.decode().catch(() => {})));
      });
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate(async () => {
        const brokenImages = [];
        const pending = [...document.images].filter(img => !img.naturalWidth && !img.classList.contains("leaflet-tile"));
        await Promise.all(pending.map(async img => {
          const candidate = new Image();
          candidate.src = img.currentSrc || img.src;
          try { await candidate.decode(); }
          catch { brokenImages.push(candidate.src); }
        }));
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          brokenImages,
          noindex: document.querySelector('meta[name="robots"]')?.content.includes("noindex"),
          axe: (await window.axe.run()).violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target }) => target) }))
        };
      });
      report.cases.push({ page: slugs[index], width, http: response.status(), ...result, errors: [...errors] });
      if ([1440,390].includes(width) && !process.env.GP_NO_CAPTURES) {
        await page.screenshot({ path: `${captureDir}/${slugs[index]}-${width}.png`, fullPage: true, animations: "disabled" });
      }
      if (width === 1440) {
        for (const url of await page.locator("a[href]").evaluateAll(items => items.map(a => a.href))) {
          if (url.startsWith(base)) destinations.add(url);
        }
      }
    }
    console.log("Revisado", slugs[index]);
  }
  const [index, dances, fraternities, routes] = await Promise.all(["search-index","danzas","fraternidades","recorrido-agenda"].map(data));
  for (const item of index.items) destinations.add(new URL(item.url, base).href);
  const htmlCache = new Map();
  const broken = [];
  for (const destination of destinations) {
    const url = new URL(destination);
    const id = decodeURIComponent(url.hash.slice(1));
    const key = url.pathname;
    if (!htmlCache.has(key)) {
      const response = await page.request.get(url.origin + key);
      htmlCache.set(key, response.ok() ? await response.text() : null);
    }
    const html = htmlCache.get(key);
    if (html === null) { broken.push(destination); continue; }
    if (!id || html.includes(`id="${id}"`)) continue;
    if (key.endsWith("/fraternidades.html") && fraternities.officialInventory.items.some(x => id === "inventario-2017-" + x.number)) continue;
    if (key.endsWith("/danzas.html") && (dances.items.some(x => id === "danza-" + x.id) || dances.documentedInventory.some(x => id === "registro-" + x.id))) continue;
    if (key.endsWith("/fraternidades.html") && fraternities.programs.find(x => x.id === url.searchParams.get("programa"))?.records.some(x => id === "registro-" + x.id)) continue;
    if (key.endsWith("/recorrido.html") && routes.historicalActivities.some(x => id === "actividad-" + x.id && String(x.edition) === url.searchParams.get("edicion"))) continue;
    broken.push(destination);
  }
  report.links = { checked: destinations.size, broken };
  await page.setViewportSize({ width: 390, height: 844 });
  await flow("inicio", async () => {
    await go(paths[0]);
    await page.locator("[data-edition-source]").waitFor();
    assert.match(await page.locator("[data-edition-status]").innerText(), /22 de mayo de 2027/);
    await page.locator("[data-edition-digits]").waitFor();
    assert.match(await page.locator("[data-edition-calendar]").innerText(), /inicio del día en La Paz/);
    await page.locator("[data-gallery-step='1']").click();
    await page.waitForFunction(() => document.querySelector(".home-gallery__rail").scrollLeft > 0);
    const toggle = page.locator("[data-menu-open]");
    await toggle.click();
    await page.locator("[data-menu-close]").waitFor();
    await page.keyboard.press("Escape");
    await page.locator("[data-mobile-menu]").waitFor({ state: "hidden" });
    assert(await toggle.evaluate(el => document.activeElement === el));
    await page.locator(".search-button").click();
    const search = page.locator("#global-search-input");
    await search.fill("eucalip promes");
    await page.locator(".global-search__result").first().waitFor();
    await search.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.locator("#registro-promesa-2026-51 details[open]").waitFor();
  });
  await flow("contador-con-hora-aislado", async () => {
    const pattern = "**/data/recorrido-agenda.json";
    const fixture = await data("recorrido-agenda");
    fixture.nextEdition = {
      edition: 2027,
      status: "verified-official",
      startsAt: new Date(Date.now() + 172800000).toISOString(),
      sourceId: fixture.nextEdition.sourceId
    };
    await page.route(pattern, route => route.fulfill({ json: fixture }));
    try {
      await go(paths[0]);
      await page.locator("[data-edition-digits]").waitFor();
      assert(Number(await page.locator('[data-edition-unit="days"]').innerText()) >= 1);
    } finally {
      await page.unroute(pattern);
    }
  });
  for (const [slug, trigger] of [
    ["danzas","[data-open-dance]"],["fraternidades","[data-open-record]"],["vestimenta","[data-open-viewer]"],
    ["memoria","[data-open-viewer]"],["multimedia","[data-open-viewer]"]
  ]) await flow(`visor-${slug}`, async () => {
    await go(`pages/${slug}.html`);
    await page.locator(trigger).first().click();
    await page.locator("dialog[open]").waitFor();
    await page.keyboard.press("Escape");
    await page.locator("dialog[open]").waitFor({ state: "hidden" });
  });
  await flow("filtros", async () => {
    await go(paths[2]);
    await page.locator("[data-documentary-search]").fill("kantus");
    await page.locator("[data-documentary-inventory] summary").getByText("Khantus", { exact: true }).waitFor();
    await go(paths[3] + "?programa=promesa-2026");
    const roster = page.locator("[data-documentary-inventory=fraternidades]");
    await roster.getByText("74 registros", { exact: false }).first().waitFor();
    await roster.getByRole("button", { name: "Mostrar más fraternidades" }).click();
    assert.equal(await roster.locator("li").count(), 24);
    await roster.getByLabel("Danza").selectOption("Diablada");
    assert.equal(await roster.locator("li").count(), 4);
    await go(paths[6]);
    await page.locator("[data-year]:not([data-year=all])").first().click();
    await page.locator("[data-year]:not([data-year=all])[aria-pressed=true]").waitFor();
  });
  await flow("recorrido", async () => {
    await go(paths[5] + "?edicion=2026#actividad-entrada-2026");
    await page.locator("#actividad-entrada-2026").waitFor();
    await page.locator("#agenda-historica").getByLabel("Actividad").selectOption("Devoción");
    assert.equal(await page.locator("#agenda-historica li").count(),4);
    const map = page.locator("#route-map");
    await map.scrollIntoViewIfNeeded();
    await page.locator("#route-map[data-map-ready=true][data-marker-layers='4'][data-route-layers='1']").waitFor();
    await map.getByRole("button",{name:"Santuario del Gran Poder"}).press("Enter");
    await map.getByText("Referencia en OpenStreetMap",{exact:true}).waitFor();
    const status = page.locator("#map-network-status");
    await status.getByText(/conectado|sin conexión/).waitFor({ timeout:15000 });
    return { map: await status.innerText(), tiles: await map.locator(".leaflet-tile-loaded").count() };
  });
  await flow("youtube", async () => {
    const results = [];
    for (const { id } of (await data("multimedia")).videos.items.filter(item => item.embedUrl)) {
      await go(paths[7] + `?video=${id}#videos`);
      assert.equal(await page.locator("[data-video-player] iframe").count(), 0);
      await page.locator("[data-load-video]").click();
      const iframe = page.locator("[data-video-player] iframe");
      await iframe.waitFor();
      const frame = iframe.contentFrame();
      let plays = false;
      let message = "";
      try {
        const play = frame.locator(".ytp-large-play-button");
        if (await play.isVisible()) await play.click({ timeout: 3000 });
        await frame.locator("video").evaluate(element => new Promise((resolve, reject) => {
          const stop = setTimeout(() => { clearInterval(timer); reject(new Error("Sin reproducción")); }, 7000);
          const timer = setInterval(() => {
            if (element.currentTime > .2) { clearTimeout(stop); clearInterval(timer); resolve(); }
          }, 250);
        }), null, { timeout: 5500 });
        plays = true;
      } catch {
        message = (await frame.locator("body").innerText({ timeout: 1800 }).catch(() => "")).slice(0, 300);
      }
      results.push({ id, embed: await iframe.getAttribute("src"), plays, message });
    }
    return results;
  });
  await flow("404", async () => {
    const response = await go("ruta-inexistente/de-prueba");
    assert.equal(response.status(), 404);
    assert.match(await page.locator("h1").innerText(), /no encontrada/);
    return { noindex: (await page.locator('meta[name="robots"]').getAttribute("content")).includes("noindex") };
  });
  report.interactionErrors = errors;
} finally {
  await writeFile(process.env.GP_REPORT ?? "docs/fase-4-0-validacion.json", JSON.stringify(report,null,2) + "\n");
  await browser.close();
  server.kill();
}
