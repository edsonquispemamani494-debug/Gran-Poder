import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { gzip } from "node:zlib";

const args = process.argv.slice(2);
const root = resolve(fileURLToPath(new URL(args.includes("--dist") ? "../dist/" : "../", import.meta.url)));
const port = Number(args.find(value => /^\d+$/.test(value)) ?? 4173);
const compress = promisify(gzip);
const compressible = new Set([".css", ".geojson", ".html", ".js", ".json", ".svg"]);
const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".geojson": "application/geo+json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", `http://${request.headers.host}`);
    const pathname = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
    const target = resolve(root, `.${pathname}`);

    if (target !== root && !target.startsWith(`${root}${sep}`)) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    const info = await stat(target);
    if (!info.isFile()) throw new Error("Not a file");
    const extension = extname(target);
    const body = await readFile(target);
    const acceptsGzip = request.headers["accept-encoding"]?.split(",").some(value => value.trim() === "gzip");
    const headers = {
      "Content-Type": types[extension] ?? "application/octet-stream",
      "Cache-Control": "no-store",
    };
    if (compressible.has(extension)) {
      headers.Vary = "Accept-Encoding";
      if (acceptsGzip) {
        const encoded = await compress(body);
        headers["Content-Encoding"] = "gzip";
        response.writeHead(200, headers).end(encoded);
        return;
      }
    }
    response.writeHead(200, headers).end(body);
  } catch {
    const isPage = request.headers.accept?.includes("text/html");
    const body = isPage ? await readFile(resolve(root,"404.html")).catch(() => null) : null;
    response.writeHead(404, { "Content-Type": body ? "text/html; charset=utf-8" : "text/plain; charset=utf-8" });
    response.end(body ?? "Página no encontrada");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Vista previa: http://localhost:${port}/`);
});
