import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const paths = ["index.html","gran-poder","danzas","fraternidades","vestimenta","recorrido","memoria","multimedia"]
  .map(name => name.endsWith(".html") ? name : `pages/${name}.html`);
const activeData = ["danzas","fraternidades","gran-poder","memoria","multimedia","photo-credits","recorrido-agenda","search-index","sources","vestimenta"];
const metadataOnly = process.argv.includes("--metadata-only");
const dist = process.argv.includes("--dist");
if (metadataOnly && dist) throw new Error("Elige solo uno de los modos --dist y --metadata-only.");
const suppliedUrl = process.argv.find(value => value.startsWith("--base="))?.slice(7);
const base = suppliedUrl ? new URL(suppliedUrl) : null;
if (base && (base.protocol !== "https:" || base.search || base.hash || base.username || base.password || !base.pathname.endsWith("/"))) {
  throw new Error("La URL base debe ser HTTPS y terminar en /, sin parámetros ni credenciales.");
}
const output = dist ? join(root, "dist") : join(root,"..","GranPoderWeb-Archivo","output",`revision-fase-3-6-${new Date().toISOString().replace(/[:.]/g,"-")}`);
const prefix = base?.pathname ?? process.argv.find(value => value.startsWith("--prefix="))?.slice(9) ?? "/";
if (!/^\/(?:[a-zA-Z0-9._-]+\/)*$/.test(prefix) || prefix.split("/").some(segment => segment === "." || segment === "..")) {
  throw new Error("El prefijo debe empezar y terminar con / y usar segmentos de ruta simples.");
}
const escapeXml = value => value.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const copyToOutput = async path => {
  const target = join(output,path);
  await mkdir(dirname(target),{recursive:true});
  await copyFile(join(root,path),target);
};
const metadata = (html,path) => {
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const image = html.match(/<img src="([^"]+)"[^>]*fetchpriority="high"/)?.[1];
  const absolute = base ? new URL(path==="index.html" ? "./" : path,base).href : null;
  const tags = [
    ["og:type","website"],["og:site_name","Festividad del Señor Jesús del Gran Poder"],
    ["og:locale","es_BO"],["og:title",title],["og:description",description],
    ["og:url",absolute],["og:image",base && image ? new URL(image,absolute).href : null]
  ].filter(([,value])=>value).map(([property,value])=>`    <meta property="${property}" content="${escapeXml(value)}">`);
  if (absolute) tags.push(`    <link rel="canonical" href="${escapeXml(absolute)}">`);
  const structured = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    inLanguage: "es-BO",
    ...(absolute ? { url: absolute } : {}),
    about: {
      "@type": "Thing",
      name: "Festividad de la Santísima Trinidad del Señor Jesús del Gran Poder",
      sameAs: "https://ich.unesco.org/en/Decisions/14.COM/10.b.5"
    }
  };
  tags.push(`    <script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script>`);
  const cleaned = html.replace(/^    <(?:meta property="og:[^"]+"[^>]*|link rel="canonical"[^>]*)>\r?\n/gm,"")
    .replace(/^    <script type="application\/ld\+json">.*<\/script>\r?\n/gm, "");
  return cleaned.replace(/<\/title>\r?\n/,`</title>\n${tags.join("\n")}\n`);
};
async function bundleStyleSheets(html, pagePath) {
  if (!dist) return html;
  const ownSheet = /^    <link rel="stylesheet" href="((?:\.\.\/)?css\/[^"]+)">\r?\n/gm;
  const files = [...html.matchAll(ownSheet)];
  if (!files.length) return html;
  const sections = [];
  const target = `css/${posix.basename(pagePath, ".html")}.css`;
  for (const [, href] of files) {
    const source = posix.normalize(posix.join(posix.dirname(pagePath), href));
    const stylesheet = await readFile(join(root, source), "utf8");
    const rebased = stylesheet.replace(/url\((["']?)([^)"']+)\1\)/g, (full, quote, resource) => {
      if (/^(?:[a-z]+:|\/|#)/i.test(resource)) return full;
      const path = posix.normalize(posix.join(posix.dirname(source), resource));
      return `url("${posix.relative(posix.dirname(target), path)}")`;
    });
    sections.push(`/* ${source} */\n${rebased}`);
  }
  await mkdir(join(output, "css"), { recursive: true });
  await writeFile(join(output, target), sections.join("\n"));
  const href = posix.relative(posix.dirname(pagePath), target);
  let remaining = files.length;
  return html.replace(ownSheet, () => --remaining ? "" : `    <link rel="stylesheet" href="${href}">\n`);
}
if (dist && (await readdir(output).catch(error => {
  if (error.code === "ENOENT") return [];
  throw error;
})).length) throw new Error("Conserva la compilación anterior con otro nombre antes de volver a generar dist/.");
if (!metadataOnly) await mkdir(output,{recursive:true});
const references = [];
for (const path of paths) {
  const source = await readFile(join(root,path),"utf8");
  const html = await bundleStyleSheets(metadata(source,path), path);
  references.push(source);
  const target = join(metadataOnly ? root : output,path);
  await mkdir(dirname(target),{recursive:true});
  await writeFile(target,html);
}
if (metadataOnly) {
  console.log("Metadatos de las ocho vistas actualizados.");
  process.exit(0);
}
await copyToOutput("robots.txt");
const errorPage = await readFile(join(root,"404.html"),"utf8");
const errorHtml = errorPage.replace('<base href="/">',`<base href="${escapeXml(prefix)}">`);
await writeFile(join(output,"404.html"),await bundleStyleSheets(errorHtml, "404.html"));
for (const name of activeData) {
  await copyToOutput(`data/${name}.json`);
  if (name !== "photo-credits") references.push(await readFile(join(root,"data",`${name}.json`),"utf8"));
}
await copyToOutput("data/calles-la-paz.geojson");
const relativeImage = /(?:\.\.\/)?(assets\/images\/[^"' ,]+\.webp)/g;
const images = new Set(references.flatMap(value => [...value.matchAll(relativeImage)].map(([,path])=>path)));
for (const path of [...images]) {
  if (path.includes("imagen-senor-gran-poder-2010")) throw new Error(`Fotografía excluida referida: ${path}`);
  if (path.endsWith("-960.webp")) images.add(path.replace("-960.webp","-480.webp"));
}
const photoRegistry = JSON.parse(await readFile(join(root, "data/photo-credits.json"), "utf8"));
for (const photo of photoRegistry.photos) {
  if (photo.status === "verified-and-integrated" && photo.placements.includes("Mapa del recorrido")) {
    for (const path of photo.localFiles) images.add(path);
  }
}
for (const path of images) await copyToOutput(path);

async function copyDirectory(path) {
  for (const child of await readdir(join(root,path),{withFileTypes:true})) {
    if (child.name.startsWith(".")) continue;
    const childPath = join(path,child.name);
    if (child.isDirectory()) await copyDirectory(childPath);
    else await copyToOutput(childPath);
  }
}
for (const path of ["js","assets/fonts","assets/icons","assets/vendor/leaflet"]) await copyDirectory(path);
if (!dist) await copyDirectory("css");
if (base) {
  const sitemap = paths.map(path => new URL(path==="index.html" ? "./" : path,base).href)
    .map(url=>`  <url><loc>${escapeXml(url)}</loc></url>`).join("\n");
  await writeFile(join(output,"sitemap.xml"),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
}
console.log(output);
