import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const require = createRequire(resolve(process.argv[2] ?? ".", "package.json"));
const lighthouse = require.resolve("lighthouse/cli/index.js");
const chromium = process.env.GP_BROWSER ?? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const output = "docs/fase-4-0-lighthouse";
await mkdir(output, { recursive: true });
const server = spawn(process.execPath, ["dev/server.mjs", "4188", "--dist"], { windowsHide: true });
const paths = ["inicio","gran-poder","danzas","fraternidades","vestimenta","recorrido","memoria","multimedia"];
const results = [];
try {
  await sleep(600);
  for (const name of paths) {
    const reportPath = `${output}/${name}.json`;
    const page = name === "inicio" ? "/" : `/pages/${name}.html`;
    const code = await new Promise((done, fail) => {
      const audit = spawn(process.execPath, [
        lighthouse, `http://127.0.0.1:4188${page}`, "--quiet", "--output=json", `--output-path=${reportPath}`,
        "--only-categories=performance,accessibility", "--chrome-flags=--headless --disable-gpu"
      ], { stdio: "inherit", windowsHide: true, env: { ...process.env, CHROME_PATH: chromium } });
      audit.once("error", fail);
      audit.once("exit", done);
    });
    if (code !== 0) { results.push({ name, error: `Lighthouse terminó con código ${code}` }); continue; }
    const report = JSON.parse(await readFile(reportPath,"utf8"));
    const lcp = report.audits["largest-contentful-paint"].numericValue;
    const cls = report.audits["cumulative-layout-shift"].numericValue;
    results.push({
      name,
      lighthouse: report.lighthouseVersion,
      performance: Math.round(report.categories.performance.score * 100),
      accessibility: Math.round(report.categories.accessibility.score * 100),
      lcpSeconds: +(lcp / 1000).toFixed(3),
      cls: +cls.toFixed(4)
    });
    console.log(results.at(-1));
  }
} finally {
  server.kill();
  await writeFile("docs/fase-4-0-rendimiento.json", JSON.stringify(results,null,2)+"\n");
}
