import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(resolve(process.argv[2] ?? ".", "package.json"));
const { chromium } = require("playwright-core");
const executablePath = process.env.GP_BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = await chromium.launch({ executablePath });
const photos = [
  ["morenada-gran-poder-2014-960-inicio.webp", "morenada-gran-poder-2014-768-inicio.webp"],
  ["platilleros-gran-poder-2023-960.webp", "platilleros-gran-poder-2023-768.webp"]
];
const folder = "assets/images/gran-poder/";
try {
  const page = await browser.newPage();
  for (const [input, output] of photos) {
    const source = await readFile(folder + input);
    const encoded = await page.evaluate(async (dataUrl) => {
      const img = new Image();
      img.src = dataUrl;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 768;
      canvas.height = Math.round(768 * img.naturalHeight / img.naturalWidth);
      const context = canvas.getContext("2d");
      context.imageSmoothingQuality = "high";
      context.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/webp", .76);
    }, "data:image/webp;base64," + source.toString("base64"));
    if (!encoded.startsWith("data:image/webp;base64,")) throw new Error("Codificador WebP no disponible");
    const optimized = Buffer.from(encoded.split(",")[1], "base64");
    if (optimized.length >= source.length) throw new Error("La variante no reduce el peso");
    await writeFile(folder + output, optimized);
    console.log(output, source.length, "→", optimized.length, "bytes");
  }
} finally {
  await browser.close();
}
