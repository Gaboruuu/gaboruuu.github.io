// Runs after `npm run build` (the "postbuild" script).
//
// GitHub Pages has no file for client-side routes such as /projects/hourglass, so it answers
// them with 404.html and a 404 status. Visitors are redirected into the app, but Google sees
// the 404 and won't index the page. To avoid that, this script:
//   1. writes a copy of build/index.html for every route, so GitHub Pages returns 200,
//      each with its own canonical URL and og:url;
//   2. writes build/sitemap.xml listing the same URLs.
// Routes: STATIC_ROUTES below plus every project `link` in src/data/projectsData.js.
// A route ending in "/" is written as <route>/index.html, anything else as <route>.html.
// "/projects/" keeps its trailing slash because the project pages live in that folder,
// and GitHub Pages redirects /projects to /projects/ when that folder exists.
// projectsData.js imports images, so Node can't load it directly; the links are read as text instead.
const fs = require("fs");
const path = require("path");

const SITE_URL = "https://gaborgabriel.com";
const STATIC_ROUTES = ["/", "/projects/"];

const root = path.join(__dirname, "..");
const buildDir = path.join(root, "build");

const projectsSource = fs.readFileSync(
  path.join(root, "src", "data", "projectsData.js"),
  "utf8",
);
const projectRoutes = [
  ...projectsSource.matchAll(/^\s*link:\s*["'](\/projects\/[^"']+)["']/gm),
].map((match) => match[1]);

if (projectRoutes.length === 0) {
  throw new Error("generate-static-pages: no project links found in projectsData.js");
}

const routes = [...STATIC_ROUTES, ...projectRoutes];

// The home page's canonical URL, as written in public/index.html.
const HOME_URL = `${SITE_URL}/`;
const template = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");
for (const tag of [`rel="canonical" href="${HOME_URL}"`, `property="og:url" content="${HOME_URL}"`]) {
  if (!template.includes(tag)) {
    throw new Error(`generate-static-pages: build/index.html is missing ${tag}`);
  }
}

for (const route of routes.filter((r) => r !== "/")) {
  const url = SITE_URL + route;
  const html = template
    .replace(`rel="canonical" href="${HOME_URL}"`, `rel="canonical" href="${url}"`)
    .replace(`property="og:url" content="${HOME_URL}"`, `property="og:url" content="${url}"`);
  const file = route.endsWith("/") ? `${route}index.html` : `${route}.html`;
  const outFile = path.join(buildDir, ...file.split("/").filter(Boolean));
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
}

const urls = routes
  .map((route) => `  <url>\n    <loc>${SITE_URL}${route}</loc>\n  </url>`)
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

fs.writeFileSync(path.join(buildDir, "sitemap.xml"), xml);
console.log(
  `Wrote ${routes.length - 1} route pages and build/sitemap.xml (${routes.length} URLs)`,
);
