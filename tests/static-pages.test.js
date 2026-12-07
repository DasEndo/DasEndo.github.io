import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rmdir } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createPreviewServer } from '../tools/preview.mjs';
import { render } from '../.prerender/entry-server.js';

const origin_ = 'https://jamiescheer.de';
const sections = [
  ['/de/', '/en/', 'Game Developer aus Hamburg.', 'Game developer based in Hamburg.'],
  ['/de/projekte/', '/en/projects/', 'Projekte.', 'Projects.'],
  ['/de/ueber-mich/', '/en/about/', 'Hi, ich bin Jamie Scheer.', 'Hi, I&#39;m Jamie Scheer.'],
  ['/de/faehigkeiten/', '/en/skills/', 'Viel Erfahrung', 'Experienced'],
  ['/de/kontakt/', '/en/contact/', 'contact@jamiescheer.de', 'contact@jamiescheer.de'],
  ['/de/impressum/', '/en/legal-notice/', 'Diensteanbieter', 'Website provider'],
];

let server;
let origin;
before(async () => {
  server = createPreviewServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  origin = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
});
const page = async path => (await fetch(origin + path)).text();

test('every section is prerendered in both languages before JavaScript runs', async () => {
  for (const [de, en, deText, enText] of sections) {
    for (const [path, locale, expected] of [[de, 'de', deText], [en, 'en', enText]]) {
      const response = await fetch(origin + path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert(html.includes(expected), `Missing prerendered content at ${path}`);
      assert(html.includes(`<html lang="${locale}">`), `Wrong document language at ${path}`);
      assert(!html.includes('<!--ssr-outlet-->'));
      assert(!/class="[^"]*\bis-ready\b/.test(html), 'Animation must wait until JavaScript is interactive');
      assert(!html.includes('href="#'), `Hash navigation at ${path}`);
      assert(html.includes(`rel="canonical" href="${origin_}${path}"`), `Canonical at ${path}`);
      assert(html.includes(`hreflang="de" href="${origin_}${de}"`) && html.includes(`hreflang="en" href="${origin_}${en}"`), `Alternates at ${path}`);
    }
  }
});

test('the language switch links to the same page in the other language', async () => {
  const html = await page('/de/ueber-mich/');
  assert.match(html, /href="\/en\/about\/"[^>]*hreflang="en"/);
  assert.match(html, /<a aria-current="true" href="\/de\/ueber-mich\/"/);
  assert(html.includes('href="/de/impressum/"'));
});

test('language-neutral and previous URLs pick the visitor language and work without JavaScript', async () => {
  for (const [path, de, en] of [['/', '/de/', '/en/'], ['/about/', '/de/ueber-mich/', '/en/about/'], ['/imprint/', '/de/impressum/', '/en/legal-notice/'], ['/legal-notice/', '/de/impressum/', '/en/legal-notice/'], ['/toolbox/', '/de/faehigkeiten/', '/en/skills/'], ['/de/toolbox/', '/de/faehigkeiten/', '/de/faehigkeiten/'], ['/en/toolbox/', '/en/skills/', '/en/skills/']]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert(html.includes(`"de":"${de}"`) && html.includes(`"en":"${en}"`), `Locale targets at ${path}`);
    assert(html.includes(`<noscript><meta http-equiv="refresh" content="0;url=${de}"></noscript>`), path);
    assert(html.includes('name="robots" content="noindex"'), path);
  }
});

test('unknown and deeply nested paths return the bilingual page with HTTP 404', async () => {
  for (const path of ['/missing/', '/en/missing/deep/page', '/404.html']) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 404, path);
    const html = await response.text();
    assert(html.includes('Seite nicht gefunden · Page not found'));
    assert(html.includes('href="/de/"') && html.includes('href="/en/"'));
    assert(html.includes('name="robots" content="noindex"'));
    assert(html.includes('src="/assets/'));
  }
});

test('slashless page URLs redirect to their static directory', async () => {
  const response = await fetch(origin + '/de/ueber-mich?source=profile', { redirect: 'manual' });
  assert.equal(response.status, 301);
  assert.equal(response.headers.get('location'), '/de/ueber-mich/?source=profile');
});

test('skills page shows the main areas and keeps the others behind a toggle', async () => {
  const html = await page('/en/skills/');
  const [main, more] = html.split('<details');
  assert(more, 'Missing toggle for the other areas');
  assert(main.includes('Game Development') && main.includes('Workflow'));
  assert(more.includes('Photoshop') && more.includes('Basics') && !/<details[^>]*open/.test(html));
});

test('contact page exposes email and Discord without JavaScript', async () => {
  const html = await page('/en/contact/');
  assert(html.includes('href="mailto:contact@jamiescheer.de"'));
  assert(html.includes('Copy email'));
  assert(html.includes('>dasendo</code>'));
  assert((await page('/de/kontakt/')).includes('E-Mail kopieren'));
});

test('draft projects never reach the published site', async () => {
  const html = await page('/de/projekte/');
  assert(!html.includes('Example Project'));
  assert.equal((await fetch(origin + '/de/projekte/example-project/')).status, 404);
});

test('privacy policy is linked everywhere and readable in both languages', async () => {
  for (const [path, locale, expected] of [['/de/datenschutz/', 'de', 'Datenschutzerklärung.'], ['/en/privacy/', 'en', 'The binding privacy policy is available in German']]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert(html.includes(expected), path);
    assert(html.includes(`<html lang="${locale}">`), path);
    assert(html.includes('GitHub Pages') && html.includes('youtube-nocookie.com'), path);
    assert(html.includes('Datenschutz-Generator.de'), 'The free generator requires its credit link');
  }
  assert((await page('/de/')).includes('href="/de/datenschutz/"'));
  assert((await page('/en/about/')).includes('href="/en/privacy/"'));
});

test('production scripts, styles, and icons resolve from nested pages', async () => {
  const html = await page('/en/about/');
  const urls = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+|\/favicon.svg)"/g)].map(match => match[1]);
  assert(urls.length >= 3);
  for (const url of urls) assert.equal((await fetch(origin + url)).status, 200, url);
});

test('physical index.html URLs resolve to the same Vue views as clean URLs', async () => {
  for (const path of sections.flatMap(([de, en]) => [de, en])) {
    assert.equal(await render(`${path}index.html`), await render(path), path);
  }
});

test('preview handles HEAD, malformed paths, traversal, and unsupported methods', async () => {
  const head = await fetch(origin + '/missing/', { method: 'HEAD' });
  assert.equal(head.status, 404);
  assert.equal(await head.text(), '');
  assert.equal(head.headers.get('cache-control'), 'no-store');
  assert.equal((await fetch(origin + '/%ZZ')).status, 400);
  assert.equal((await fetch(origin + '/%00')).status, 400);
  assert.equal((await fetch(origin + '/%2e%2e%2foutside.txt')).status, 403);
  const post = await fetch(origin + '/', { method: 'POST' });
  assert.equal(post.status, 405);
  assert.equal(post.headers.get('allow'), 'GET, HEAD');
});

test('preview keeps serving when a custom 404 file is missing', async context => {
  const directory = await mkdtemp(join(tmpdir(), 'portfolio-preview-test-'));
  const fallbackServer = createPreviewServer(directory);
  context.after(async () => {
    await new Promise(resolve => fallbackServer.close(resolve));
    await rmdir(directory);
  });
  await new Promise((resolve, reject) => {
    fallbackServer.once('error', reject);
    fallbackServer.listen(0, '127.0.0.1', resolve);
  });
  const response = await fetch(`http://127.0.0.1:${fallbackServer.address().port}/missing/`);
  assert.equal(response.status, 404);
  assert.equal(await response.text(), 'Page not found');
});
