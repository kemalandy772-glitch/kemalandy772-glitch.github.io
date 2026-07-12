import assert from "node:assert/strict";
import test from "node:test";

async function worker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  return (await import(workerUrl.href)).default;
}

async function render(pathname = "/") {
  const app = await worker();
  return app.fetch(
    new Request(`https://rice-microplot.test${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Chinese research site with all 44 plots", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /水稻微区试验/);
  assert.match(html, /44个微区|四十四种精确坐标/);
  assert.equal((html.match(/data-plot-id=/g) ?? []).length, 44);
  assert.equal((html.match(/plot-card group-i\b/g) ?? []).length, 15);
  assert.equal((html.match(/plot-card group-ii\b/g) ?? []).length, 14);
  assert.equal((html.match(/plot-card group-iii\b/g) ?? []).length, 15);
  assert.match(html, /M₁NPK/);
  assert.match(html, /1575/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
  assert.doesNotMatch(html, /刘瑶|刘佳茵|8月6|8月23/);
});

test("English route shares the complete plot data", async () => {
  const response = await render("/en");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Rice Microplot Experiment/);
  assert.match(html, /Application rates for 15 treatments/);
  assert.equal((html.match(/data-plot-id=/g) ?? []).length, 44);
  assert.match(html, /Unfertilized control/);
  assert.match(html, /Pig manure level 1 \+ NPK/);
});

test("robots and sitemap expose both public language routes", async () => {
  const app = await worker();
  const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
  const ctx = { waitUntil() {}, passThroughOnException() {} };

  const robots = await app.fetch(new Request("https://rice-microplot.test/robots.txt"), env, ctx);
  const robotsText = await robots.text();
  assert.equal(robots.status, 200);
  assert.match(robotsText, /Allow: \//);
  assert.match(robotsText, /https:\/\/rice-microplot\.test\/sitemap\.xml/);

  const sitemap = await app.fetch(new Request("https://rice-microplot.test/sitemap.xml"), env, ctx);
  const sitemapText = await sitemap.text();
  assert.equal(sitemap.status, 200);
  assert.match(sitemapText, /<loc>https:\/\/rice-microplot\.test\/<\/loc>/);
  assert.match(sitemapText, /<loc>https:\/\/rice-microplot\.test\/en<\/loc>/);
  assert.match(sitemapText, /hreflang="zh-CN"/);
});
