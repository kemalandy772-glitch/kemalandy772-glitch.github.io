export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const lastmod = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${origin}/</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/"/><xhtml:link rel="alternate" hreflang="en" href="${origin}/en"/></url>
  <url><loc>${origin}/en</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.9</priority><xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}/"/><xhtml:link rel="alternate" hreflang="en" href="${origin}/en"/></url>
</urlset>`;
  return new Response(xml, {
    headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
