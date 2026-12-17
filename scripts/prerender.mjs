import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const templatePath = path.resolve(distDir, 'index.html');
const serverEntryPath = path.resolve(distDir, 'server', 'entry-server.js');

async function main() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template not found at ${templatePath}. Run vite build first.`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Server entry not found at ${serverEntryPath}. Run vite build --ssr first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const rawBase = process.env.VITE_BASE_PATH || '/';
  const basePrefix = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');
  const serverModule = await import(pathToFileURL(serverEntryPath).href);
  const { getAllStaticRoutes, renderRoute, getSitemapEntries } = serverModule;

  const routes = getAllStaticRoutes();

  function applyBaseToHeadLinks(htmlStr) {
    if (!basePrefix) return htmlStr;
    return htmlStr
      .replace('href="/manifest.webmanifest"', `href="${basePrefix}/manifest.webmanifest"`)
      .replace('href="/images/whey-isolate.jpg"', `href="${basePrefix}/images/whey-isolate.jpg"`);
  }

  for (const route of routes) {
    const { html, headTags } = renderRoute(route);
    const pageHtml = applyBaseToHeadLinks(template)
      .replace('<!--SEO_HEAD-->', () => headTags)
      .replace('<!--SSR_ROUTE-->', () => route)
      .replace('<!--APP_HTML-->', () => html);

    if (route === '/') {
      fs.writeFileSync(templatePath, pageHtml, 'utf-8');
    } else {
      const rel = route.replace(/^\//, '');
      const targetDir = path.resolve(distDir, rel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
      fs.writeFileSync(path.resolve(distDir, `${rel}.html`), pageHtml, 'utf-8');
    }
  }

  // Generate 404.html for GitHub Pages fallback
  const notFound = renderRoute('/404');
  const notFoundHtml = applyBaseToHeadLinks(template)
    .replace('<!--SEO_HEAD-->', () => notFound.headTags)
    .replace('<!--SSR_ROUTE-->', () => '/404')
    .replace('<!--APP_HTML-->', () => notFound.html);
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Generate dynamic sitemap.xml
  const { today, entries, siteUrl } = getSitemapEntries();
  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  for (const entry of entries) {
    xmlLines.push('  <url>');
    xmlLines.push(`    <loc>${entry.loc}</loc>`);
    xmlLines.push(`    <lastmod>${today}</lastmod>`);
    xmlLines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    xmlLines.push(`    <priority>${entry.priority}</priority>`);
    if (entry.image) {
      xmlLines.push('    <image:image>');
      xmlLines.push(`      <image:loc>${entry.image}</image:loc>`);
      xmlLines.push('    </image:image>');
    }
    xmlLines.push('  </url>');
  }

  xmlLines.push('</urlset>');
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), xmlLines.join('\n'), 'utf-8');

  // Generate robots.txt
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
  ].join('\n');
  fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');

  // Remove temporary SSR bundle from dist/server
  fs.rmSync(path.resolve(distDir, 'server'), { recursive: true, force: true });

  console.log(`Prerendered ${routes.length} static SEO routes + 404.html + sitemap.xml + robots.txt`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
