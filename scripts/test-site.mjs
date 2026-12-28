// Run after a production build in a clean copy without .env files.
// Only reads pages on the temporary loopback server. Never follows external links.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
const require = createRequire(import.meta.url);
const { parse } = require('next/dist/compiled/node-html-parser');
const dir = mkdtempSync(join(tmpdir(), 'jcl-readonly-'));
const port = '41878';
const origin = 'http://127.0.0.1:' + port;
const env = { ...process.env, TONEFO_DATA_DIR: dir };
for (const name of Object.keys(env)) {
  if (/^(SUPABASE_|R2_|VERCEL)/.test(name)) delete env[name];
}
const server = spawn(process.execPath, [
  require.resolve('next/dist/bin/next'), 'start', '-H', '127.0.0.1', '-p', port,
], { env, stdio: 'inherit' });
const failures = new Set();
const check = (test, message) => { if (!test) failures.add(message); };
const pages = new Map();
const assets = new Set();
let links = 0;
let choices = 0;

async function read(path) {
  if (pages.has(path)) return pages.get(path);
  const response = await fetch(origin + path, { redirect: 'manual' });
  check(response.status === 200, path + ' status ' + response.status);
  const doc = parse(await response.text());
  pages.set(path, doc);
  return doc;
}

try {
  for (let n = 0; n < 60; n++) {
    if (server.exitCode !== null) throw Error('Test server exited');
    try {
      await fetch(origin + '/robots.txt');
      break;
    } catch {
      await delay(250);
    }
  }
  const xml = await (await fetch(origin + '/sitemap.xml')).text();
  const site = 'https://www.jclroyalgh.com';
  const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => {
    const url = new URL(m[1]);
    check(url.href === site + url.pathname, 'Unexpected sitemap URL ' + url.href);
    return url.pathname;
  });
  check(new Set(routes).size >= 18 && routes.includes('/partnerships'), 'Incomplete sitemap');
  const robots = await (await fetch(origin + '/robots.txt')).text();
  check(robots.includes('Sitemap: ' + site + '/sitemap.xml') && robots.includes('User-Agent: *') && robots.includes('Allow: /'), 'Search bot access');
  check(routes.includes('/properties') && routes.filter(path => path.startsWith('/services/')).length === 6, 'Property and service coverage');
  const titles = new Set();
  const descriptions = new Set();
  const linked = new Set();
  for (const path of routes) {
    const doc = await read(path);
    check(doc.querySelectorAll('h1').length === 1, path + ' heading count');
    check(doc.querySelector('title') && doc.querySelector('meta[name=description]'), path + ' metadata');
    const title = doc.querySelector('title')?.text;
    const description = doc.querySelector('meta[name=description]')?.getAttribute('content');
    check(!titles.has(title) && !descriptions.has(description), path + ' duplicate metadata');
    titles.add(title);
    descriptions.add(description);
    const matchesPage = value => URL.canParse(value) && new URL(value).href === site + path;
    check(matchesPage(doc.querySelector('link[rel=canonical]')?.getAttribute('href')), path + ' canonical URL');
    check(matchesPage(doc.querySelector('meta[property="og:url"]')?.getAttribute('content')), path + ' social URL');
    check(!doc.querySelector('meta[name=robots]')?.getAttribute('content').includes('noindex'), path + ' indexing disabled');
    const schema = doc.querySelectorAll('script[type="application/ld+json"]').flatMap(script => {
      const data = JSON.parse(script.rawText);
      return data['@graph'] || [data];
    });
    for (const type of ['Organization', 'WebSite', 'GeneralContractor']) {
      check(schema.some(node => node['@type'] === type), path + ' missing ' + type);
    }
    if (path.startsWith('/services/') || path === '/properties') {
      check(schema.some(node => node['@type'] === 'BreadcrumbList'), path + ' breadcrumbs');
      check(schema.some(node => node['@type'] === (path === '/properties' ? 'CollectionPage' : 'Service') && node.url === site + path), path + ' page entity');
    }
    const ids = doc.querySelectorAll('[id]').map(el => el.id);
    check(new Set(ids).size === ids.length, path + ' duplicate IDs ' + ids.filter((id,i) => ids.indexOf(id) !== i));
    for (const el of doc.querySelectorAll('img, video, source')) {
      if (el.tagName === 'IMG') check(el.hasAttribute('alt'), path + ' missing image alt');
      for (const prop of ['src','poster']) {
        const src = el.getAttribute(prop);
        if (!src) continue;
        const url = new URL(src, origin);
        const asset = url.pathname === '/_next/image' ? url.searchParams.get('url') : url.pathname;
        if (url.origin === origin && asset?.startsWith('/')) assets.add(asset);
      }
    }
    for (const el of doc.querySelectorAll('a[href]')) {
      const url = new URL(el.getAttribute('href'), origin + path);
      if (url.origin !== origin) continue;
      links++;
      if (url.pathname !== path) linked.add(url.pathname);
      const target = await read(url.pathname + url.search);
      if (url.hash) check(target.getElementById(decodeURIComponent(url.hash.slice(1))), path + ' missing anchor ' + url.pathname + url.hash);
      if (url.pathname === '/contact' && url.searchParams.has('service')) {
        const choice = url.searchParams.get('package') || url.searchParams.get('service');
        check(target.querySelector('select[name=service] option[selected]')?.getAttribute('value') === choice, path + ' lost ' + choice);
        choices++;
      }
    }
  }
  for (const path of routes) check(linked.has(path), path + ' no incoming internal links');
  for (const path of assets) {
    const response = await fetch(origin + path, { method: 'HEAD', redirect: 'manual' });
    check(response.ok && /^(image|video)\//.test(response.headers.get('content-type')), 'Missing media ' + path);
  }
  for (const path of ['/land']) {
    const res = await fetch(origin + path, { redirect: 'manual' });
    const to = res.headers.get('location') || '';
    check([307,308].includes(res.status) && to.startsWith('/services#') && (await read('/services')).getElementById(to.split('#')[1]), 'Legacy route ' + path);
  }
  check((await read('/admin')).querySelector('meta[name=robots]')?.getAttribute('content').includes('noindex'), 'Staff indexing');
  check(choices >= 9, 'Expected service and package choices');
  check((await read('/partnerships')).querySelectorAll('.partner-grid article').length === 12, 'Partnership areas');
  console.log({ routes: routes.length, links, assets: assets.size, choices, failures: [...failures] });
  if (failures.size) process.exitCode = 1;
} finally {
  if (server.exitCode === null) {
    server.kill();
    await once(server, 'exit');
  }
  rmSync(dir, { recursive: true, force: true });
}
