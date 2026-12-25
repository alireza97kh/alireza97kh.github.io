// Builds the static site into the repository root.
//   node _src/build.mjs
// The output files are committed, so GitHub Pages serves them as they are.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, work, tools } from './content.mjs';
import { homePage, workPage, toolsIndexPage, toolPage, notFoundPage } from './templates.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const pages = [
  ['index.html', homePage()],
  ...work.map((w, i) => [`work/${w.slug}.html`, workPage(w, i)]),
  ['tools/index.html', toolsIndexPage()],
  ...tools.map((t, i) => [`tools/${t.slug}.html`, toolPage(t, i)]),
  ['404.html', notFoundPage()],
];

const urls = pages
  .map(([path]) => path)
  .filter((path) => path !== '404.html')
  .map((path) => `${site.url}/${path.replace(/index\.html$/, '')}`);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

const files = [...pages, ['sitemap.xml', sitemap], ['robots.txt', robots]];

for (const [path, content] of files) {
  const target = join(root, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content, 'utf8');
  console.log(`${path}  ${(Buffer.byteLength(content) / 1024).toFixed(1)} KB`);
}
