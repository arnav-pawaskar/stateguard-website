/* Build step 3 of 3 (see package.json "build"):
     1. vite build                    → dist/            (client bundle + index.html)
     2. vite build --ssr …            → dist-ssr/        (render() for Node)
     3. node scripts/prerender.mjs    → dist/<route>/index.html, dist/sitemap.xml

   Each route is rendered to static HTML with its own <head> values, so crawlers
   and link previews get real text, and the client hydrates it. No dependencies
   beyond React itself. */

import { readFileSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const { ROUTE_META, ROUTES } = await import(pathToFileURL(join(root, 'src/routes.js')).href);
const { SITE_URL } = await import(pathToFileURL(join(root, 'src/constants.js')).href);

const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Replace exactly one match, or fail the build — a silent miss would ship the
    home page's meta on another route. */
function replaceOnce(html, pattern, value, what) {
  const matches = html.match(new RegExp(pattern.source, 'g'));
  if (!matches || matches.length !== 1) {
    throw new Error(`prerender: expected one ${what} in index.html, found ${matches?.length ?? 0}`);
  }
  return html.replace(pattern, value);
}

function page(route) {
  const meta = ROUTE_META[route];
  const url = `${SITE_URL}${route === '/' ? '/' : route}`;
  const title = escapeAttr(meta.title);
  const desc = escapeAttr(meta.description);

  let html = template;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, '<title>');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*/, `$1${desc}`, 'description');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`, 'canonical');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`, 'og:url');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*/, `$1${title}`, 'og:title');
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*/, `$1${desc}`, 'og:description');
  html = replaceOnce(html, /(<meta name="twitter:title" content=")[^"]*/, `$1${title}`, 'twitter:title');
  html = replaceOnce(html, /(<meta name="twitter:description" content=")[^"]*/, `$1${desc}`, 'twitter:description');
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(route)}</div>`, 'root');
  return html;
}

for (const route of ROUTES) {
  const out = route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(route));
  console.log(`prerendered ${route} → ${out.slice(root.length + 1)}`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '/' : r}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log('wrote dist/sitemap.xml');

rmSync(ssrDir, { recursive: true, force: true });
