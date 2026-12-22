// Generuje statyczny HTML dla każdej podstrony (lepsze SEO i szybsze pierwsze wyświetlenie)
// oraz sitemap.xml i 404.html. Uruchamiane automatycznie przez `npm run build`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const DIST = resolve("dist");
const SSR = resolve("dist-ssr");
const SITE_URL = "https://sielskibartosz.pl";

const template = readFileSync(join(DIST, "index.html"), "utf-8");
const { render, ROUTES, renderHeadTags } = await import(pathToFileURL(join(SSR, "entry-server.js")).href);

function page(url) {
  return template
    .replace("<!--app-head-->", renderHeadTags(url))
    .replace("<!--app-html-->", render(url));
}

for (const url of ROUTES) {
  const file = join(DIST, url, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(url));
  console.log("prerendered", url);
}

// GitHub Pages zwraca 404.html dla nieistniejących adresów
writeFileSync(join(DIST, "404.html"), page("/404"));
console.log("prerendered 404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (u) => `  <url>
    <loc>${SITE_URL}${u}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u === "/" ? "1.0" : "0.7"}</priority>
  </url>`
).join("\n")}
</urlset>
`;
writeFileSync(join(DIST, "sitemap.xml"), sitemap);
console.log("sitemap.xml");

rmSync(SSR, { recursive: true, force: true });
