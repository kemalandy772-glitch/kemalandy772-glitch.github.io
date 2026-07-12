import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "static-site");
const origin = process.env.GITHUB_PAGES_URL ?? "https://kemalandy772-glitch.github.io";

await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, "en"), { recursive: true });

const workerUrl = pathToFileURL(path.join(root, "dist", "server", "index.js"));
workerUrl.searchParams.set("export", `${Date.now()}`);
const { default: worker } = await import(workerUrl.href);
const env = {
  ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
};
const ctx = { waitUntil() {}, passThroughOnException() {} };

async function render(pathname, destination) {
  const response = await worker.fetch(
    new Request(new URL(pathname, origin), { headers: { accept: "text/html" } }),
    env,
    ctx,
  );
  if (!response.ok) throw new Error(`Failed to render ${pathname}: ${response.status}`);
  const html = (await response.text()).replaceAll("http://localhost:3000", origin);
  await writeFile(path.join(out, destination), html, "utf8");
}

await Promise.all([
  render("/", "index.html"),
  render("/en", path.join("en", "index.html")),
  cp(path.join(root, "dist", "client", "assets"), path.join(out, "assets"), { recursive: true }),
  cp(path.join(root, "public", "favicon.svg"), path.join(out, "favicon.svg")),
  cp(path.join(root, "public", "og.png"), path.join(out, "og.png")),
]);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${origin}/</loc><changefreq>monthly</changefreq><priority>1.0</priority><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/"/><xhtml:link rel="alternate" hreflang="en" href="${origin}/en/"/></url>
  <url><loc>${origin}/en/</loc><changefreq>monthly</changefreq><priority>0.9</priority><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/"/><xhtml:link rel="alternate" hreflang="en" href="${origin}/en/"/></url>
</urlset>`;

await Promise.all([
  writeFile(path.join(out, ".nojekyll"), "", "utf8"),
  writeFile(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`, "utf8"),
  writeFile(path.join(out, "sitemap.xml"), sitemap, "utf8"),
  cp(path.join(out, "index.html"), path.join(out, "404.html")),
]);

console.log(`Static site exported to ${out}`);
