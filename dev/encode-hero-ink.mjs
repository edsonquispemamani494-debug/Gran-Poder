import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(resolve(process.argv[2], "package.json"));
const { chromium } = require("playwright-core");
const browser = await chromium.launch({
  executablePath: process.env.GP_BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
});
try {
  const page = await browser.newPage();
  const png = await readFile(process.argv[3]);
  const widths = process.argv.slice(4).map(Number);
  const variants = await page.evaluate(async ({ source, widths }) => {
    const img = new Image();
    img.src = source;
    await img.decode();
    return widths.map(width => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = Math.round(width * img.height / img.width);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      return { width, height: canvas.height, data: canvas.toDataURL("image/webp", .86).split(",")[1] };
    });
  }, { source: "data:image/png;base64," + png.toString("base64"), widths: widths.length ? widths : [480, 960, 1800] });
  for (const { width, height, data } of variants) {
    const image = Buffer.from(data, "base64");
    await writeFile(`assets/images/gran-poder/hero-tinta-${width}.webp`, image);
    console.log(width, height, image.length);
  }
} finally {
  await browser.close();
}
