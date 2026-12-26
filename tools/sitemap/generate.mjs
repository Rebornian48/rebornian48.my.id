#!/usr/bin/env node
/* Regenerate /sitemap.xml dari halaman situs.
 *
 * Mendaftar tiap halaman entry (.html/.php) yang:
 *   - BUKAN stub redirect (tak ada <meta http-equiv="refresh">)
 *   - punya <html> (meng-skip file backend seperti codevault/api.php)
 * URL dinormalkan: index.html/index.php -> path folder (trailing slash);
 * halaman lain -> path penuh. Stub redirect (geocalc/konverter/diff/zakat/
 * codevault) otomatis terkecualikan karena meta-refresh-nya.
 *
 * Pakai:
 *   node tools/sitemap/generate.mjs           # tulis sitemap.xml
 *   node tools/sitemap/generate.mjs --check    # cek saja, exit 1 bila beda
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://rebornian48.my.id';
const SKIP_DIRS = new Set(['.git', 'node_modules', 'tools', 'tailadmin-template']);
const TODAY = new Date().toISOString().slice(0, 10);

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(html|php)$/.test(e.name)) out.push(p);
  }
  return out;
}

const urls = [];
for (const f of walk(ROOT).sort()) {
  const s = readFileSync(f, 'utf8');
  if (/http-equiv=["']refresh["']/i.test(s)) continue; // skip redirect stubs
  if (!/<html/i.test(s)) continue;                     // skip backend-only php
  const rel = f.slice(ROOT.length + 1);
  const loc = /index\.(html|php)$/.test(rel)
    ? SITE + '/' + rel.replace(/index\.(html|php)$/, '')
    : SITE + '/' + rel;
  const priority = rel === 'index.html' ? '1.0' : '0.7';
  urls.push({ loc, priority });
}

const body = urls.map(u =>
  `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
).join('\n');
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

const outPath = join(ROOT, 'sitemap.xml');
if (process.argv.includes('--check')) {
  const cur = (() => { try { return readFileSync(outPath, 'utf8'); } catch { return ''; } })();
  // abaikan beda lastmod saja saat --check
  const norm = t => t.replace(/<lastmod>[^<]*<\/lastmod>/g, '<lastmod/>');
  if (norm(cur) === norm(xml)) { console.log(`sitemap.xml up to date (${urls.length} URL).`); process.exit(0); }
  console.error(`sitemap.xml STALE — jalankan: node tools/sitemap/generate.mjs (${urls.length} URL terdeteksi).`);
  process.exit(1);
}
writeFileSync(outPath, xml);
console.log(`sitemap.xml ditulis: ${urls.length} URL.`);
