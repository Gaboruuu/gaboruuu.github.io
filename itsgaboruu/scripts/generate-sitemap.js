// Writes build/sitemap.xml after `npm run build` (runs as the "postbuild" script).
// Pages: the static routes below plus every project `link` in src/data/projectsData.js.
// projectsData.js imports images, so Node can't load it directly; the links are read as text instead.
const fs = require("fs");
const path = require("path");

const SITE_URL = "https://gaborgabriel.com";
const STATIC_ROUTES = ["/", "/projects"];

const root = path.join(__dirname, "..");
const projectsSource = fs.readFileSync(
  path.join(root, "src", "data", "projectsData.js"),
  "utf8",
);
const projectRoutes = [
  ...projectsSource.matchAll(/^\s*link:\s*["'](\/projects\/[^"']+)["']/gm),
].map((match) => match[1]);

if (projectRoutes.length === 0) {
  throw new Error("generate-sitemap: no project links found in projectsData.js");
}

const urls = [...STATIC_ROUTES, ...projectRoutes]
  .map((route) => `  <url>\n    <loc>${SITE_URL}${route}</loc>\n  </url>`)
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const outFile = path.join(root, "build", "sitemap.xml");
fs.writeFileSync(outFile, xml);
console.log(
  `Sitemap written to build/sitemap.xml (${STATIC_ROUTES.length + projectRoutes.length} pages)`,
);
