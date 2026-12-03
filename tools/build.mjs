import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const vite = resolve('node_modules/vite/bin/vite.js');
for (const args of [['build'], ['build', '--ssr', 'src/entry-server.js', '--outDir', '.prerender']]) {
  const result = spawnSync(process.execPath, [vite, ...args], { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}

const { render, staticPages, staticRedirects, headTags, renderHeadTags, escapeHtml: escape, defaultLocale } = await import(pathToFileURL(resolve('.prerender/entry-server.js')).href);
const template = await readFile('dist/index.html', 'utf8');
if (!template.includes('<!--ssr-outlet-->')) throw new Error('Missing static rendering outlet.');
const renderedPages = new Map();
const outputRoot = resolve('dist') + sep;
const claimedOutputs = new Set();

function outputFile(path) {
  const output = path.endsWith('.html') ? `dist${path}` : `dist${path}index.html`;
  const absolute = resolve(output);
  if (!absolute.startsWith(outputRoot)) throw new Error(`Page outside dist: ${path}`);
  if (claimedOutputs.has(absolute)) throw new Error(`Pages write the same output file: ${path}`);
  claimedOutputs.add(absolute);
  return output;
}

for (const page of staticPages) {
  const output = outputFile(page.path);
  await mkdir(resolve(output, '..'), { recursive: true });
  const markup = await render(page.path);
  const html = template.replace('<!--ssr-outlet-->', markup)
    .replace(/<html lang="[^"]*">/, `<html lang="${page.locale}">`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace('</head>', `  ${renderHeadTags(headTags(page))}\n  </head>`);
  await writeFile(output, html);
  renderedPages.set(page.path, html);
  console.log(`Generated ${output}`);
}

// Language-neutral URLs pick the visitor's language before the page renders.
// Mirrors detectLocale() in src/i18n.js. Without JavaScript, they forward to the default language.
const localeScript = targets => `<script>(function(){var t=${JSON.stringify(targets).replaceAll('<', '\u003c')},l=null;try{l=localStorage.getItem('locale')}catch(e){}if(!t[l]){var n=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];l='en';for(var i=0;i<n.length;i++){var b=String(n[i]).slice(0,2).toLowerCase();if(t[b]){l=b;break}}}location.replace(t[l]+location.search+location.hash)})()</script>`;

for (const { from, targets } of staticRedirects) {
  const fallback = targets[defaultLocale];
  const target = renderedPages.get(fallback);
  if (!target) throw new Error(`Missing redirect destination: ${fallback}`);
  const output = outputFile(from);
  await mkdir(resolve(output, '..'), { recursive: true });
  // Real destination content remains readable even if automatic forwarding is disabled.
  const html = target
    .replace(/<head>/, `<head>\n    ${localeScript(targets)}\n    <noscript><meta http-equiv="refresh" content="0;url=${escape(fallback)}"></noscript>`)
    .replace('</head>', `  <meta name="robots" content="noindex">\n  </head>`);
  await writeFile(output, html);
  console.log(`Generated redirect ${from} → ${Object.values(targets).join(' | ')}`);
}
