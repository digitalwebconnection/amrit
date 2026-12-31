import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, '.prerender-tmp');

if (typeof globalThis.window === 'undefined') {
  globalThis.window = {
    scrollTo: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    matchMedia: () => ({
      matches: false,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
    }),
  };
}

function getRoutesFromSitemap() {
  const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  const matches = [...xml.matchAll(/<loc>https:\/\/www\.amritelectricals\.com([^<]*)<\/loc>/g)];
  const routes = matches.map((m) => m[1] || '/');
  return [...new Set(routes)];
}

function extractHeadTagsFromBody(bodyHtml) {
  const extracted = [];
  let cleanedBody = bodyHtml;

  const patterns = [
    /<title>[\s\S]*?<\/title>/gi,
    /<meta\s+[^>]*?(?:name|property)=["'](?:title|description|keywords|robots|og:[^"']+|twitter:[^"']+)["'][^>]*?\/?>/gi,
    /<link\s+[^>]*?rel=["']canonical["'][^>]*?\/?>/gi,
    /<script\s+type=["']application\/ld\+json["'][^>]*?>[\s\S]*?<\/script>/gi,
  ];

  for (const re of patterns) {
    cleanedBody = cleanedBody.replace(re, (match) => {
      extracted.push(match);
      return '';
    });
  }

  return { headTags: extracted.join('\n  '), cleanedBody };
}

function injectHeadTags(template, helmet, bodyHtml) {
  let headParts = '';
  let cleanedBody = bodyHtml;

  if (helmet && helmet.title?.toString()) {
    headParts = [
      helmet.title?.toString() || '',
      helmet.meta?.toString() || '',
      helmet.link?.toString() || '',
      helmet.script?.toString() || '',
    ]
      .filter(Boolean)
      .join('\n  ');
  } else {
    const res = extractHeadTagsFromBody(bodyHtml);
    headParts = res.headTags;
    cleanedBody = res.cleanedBody;
  }

  if (!headParts) return { pageHtml: template, cleanedBody };

  const cleanedTemplate = template
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta name="title"[^>]*>/i, '')
    .replace(/<meta name="description"[^>]*>/i, '')
    .replace(/<meta name="keywords"[^>]*>/i, '')
    .replace(/<meta name="robots"[^>]*>/i, '')
    .replace(/<link rel="canonical"[^>]*>/i, '')
    .replace(/<meta property="og:[^>]*>/gi, '')
    .replace(/<meta name="twitter:[^>]*>/gi, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');

  return {
    pageHtml: cleanedTemplate.replace('</head>', `  ${headParts}\n</head>`),
    cleanedBody,
  };
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');
  const serverEntry = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(serverEntry);

  const routes = getRoutesFromSitemap();
  console.log(`Pre-rendering ${routes.length} routes...`);

  for (const route of routes) {
    const { html, helmet } = await render(route);
    const { pageHtml: withHead, cleanedBody } = injectHeadTags(template, helmet, html);
    const finalHtml = withHead.replace('<div id="root"></div>', `<div id="root">${cleanedBody}</div>`);

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, 'utf-8');
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${routes.length} routes successfully.`);
}

prerender().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
