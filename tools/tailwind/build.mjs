#!/usr/bin/env node
/* Rebuild the per-page Tailwind CSS files used across the site.
 *
 * Each page that used the Tailwind Play CDN (cdn.tailwindcss.com) now links a
 * small pre-compiled CSS file instead. This script regenerates those files.
 *
 * Usage:
 *   cd tools/tailwind
 *   npm install          # installs tailwindcss v3 locally (dev only)
 *   npm run build
 *
 * After editing Tailwind utility classes in any page below, re-run this so the
 * corresponding <page>/tw*.css is updated. (node_modules stays out of git.)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '..', '..');
const BIN  = join(HERE, 'node_modules', '.bin', 'tailwindcss');
const tmp  = mkdtempSync(join(tmpdir(), 'twbuild-'));
const INPUT = join(tmp, 'input.css');
writeFileSync(INPUT, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');

// page content files (repo-relative) -> output css (repo-relative) + theme/config extras
const PAGES = [
  ['music-instruments/index.php', 'music-instruments/tw.css',
    `theme:{extend:{fontFamily:{display:['Playfair Display','serif'],mono:['JetBrains Mono','monospace'],body:['Outfit','sans-serif']}}}`],
  ['randomizer/index.php', 'randomizer/tw.css', `theme:{extend:{}}`],
  ['notepad/index.php', 'notepad/tw.css', `theme:{extend:{}}`],
  ['calc/index.php', 'calc/tw.css', `theme:{extend:{}}`],
  ['asetku/index.php', 'asetku/tw.css',
    `darkMode:'class',theme:{extend:{fontFamily:{display:['Syne','sans-serif'],body:['DM Sans','sans-serif']},colors:{brand:{50:'#ecfdf5',100:'#d1fae5',200:'#a7f3d0',300:'#6ee7b7',400:'#34d399',500:'#10b981',600:'#059669',700:'#047857',800:'#065f46',900:'#064e3b'},gold:{300:'#fcd34d',400:'#fbbf24',500:'#f59e0b'},surface:{900:'#0a0f0d',800:'#111812',700:'#182119',600:'#1e2b20',500:'#253328'}}}}`],
  [['choropleth/index.html', 'assets/choropleth.js'], 'choropleth/tw.css',
    `theme:{extend:{fontFamily:{jakarta:['Plus Jakarta Sans','sans-serif'],mono:['JetBrains Mono','monospace']}}}`],
  ['support/index.php', 'support/tw.css',
    `corePlugins:{preflight:false},theme:{extend:{fontFamily:{display:['"Plus Jakarta Sans"','system-ui','sans-serif'],mono:['"JetBrains Mono"','monospace']}}}`],
  ['codevault/index.html', 'codevault/tw.css',
    `corePlugins:{preflight:false},theme:{extend:{fontFamily:{mono:['JetBrains Mono','monospace'],display:['Plus Jakarta Sans','sans-serif']},animation:{'fade-in':'cvFadeIn 0.25s ease-out'},keyframes:{cvFadeIn:{from:{opacity:0,transform:'translateY(4px)'},to:{opacity:1,transform:'translateY(0)'}}}}}`],
  ['geocalc/index.html', 'geocalc/tw.css', `theme:{extend:{}}`],
  ['islamic/index.php', 'islamic/tw-index.css',
    `theme:{extend:{colors:{bg:'#07111e',bg2:'#0d1a2a',bg3:'#132135',card:'#0f1e30',gold:'#c8993e',gold2:'#e2b96a',gold3:'#f5d9a0',emerald:'#1b5e42',emerald2:'#237a57',muted:'#8fa1b5',dim:'#4d6075'},fontFamily:{cinzel:['Cinzel','serif'],amiri:['Amiri','serif'],lora:['Lora','Georgia','serif']}}}`],
  ['islamic/waktu-shalat.php', 'islamic/tw-waktu-shalat.css', `theme:{extend:{}}`],
  ['islamic/imsakiyah.php', 'islamic/tw-imsakiyah.css', `theme:{extend:{}}`],
  ['calendar/index.php', 'calendar/tw-index.css',
    `theme:{extend:{colors:{batik:{50:'#f0faf5',100:'#d6f2e4',200:'#aae3c8',300:'#72ccab',400:'#3fb08b',500:'#1e9470',600:'#127558',700:'#0e5d46',800:'#0d4a38',900:'#0b3d2e'},kraton:{50:'#fdf8ee',100:'#f9efd3',200:'#f2dba5',300:'#e9c06e',400:'#dfa040',500:'#d4852a',600:'#ba6720',700:'#994e1e',800:'#7c3f1e',900:'#66341c'},parang:{dark:'#0a2818',mid:'#0f3d26',light:'#164d30'}},fontFamily:{display:['"Cinzel Decorative"','serif'],serif:['"Noto Serif"','serif'],sans:['"Noto Sans"','sans-serif']}}}`],
];

if (!existsSync(BIN)) {
  console.error('tailwindcss not installed. Run `npm install` in tools/tailwind first.');
  process.exit(1);
}

let ok = 0;
for (const [content, out, extra] of PAGES) {
  const files = (Array.isArray(content) ? content : [content]).map(f => `'${join(REPO, f)}'`).join(',');
  const cfg = join(tmp, out.replace(/[/.]/g, '_') + '.config.js');
  writeFileSync(cfg, `module.exports={content:[${files}],${extra}}`);
  const outPath = join(REPO, out);
  execFileSync(BIN, ['-c', cfg, '-i', INPUT, '-o', outPath, '--minify'], { stdio: 'pipe' });
  const kb = (statSync(outPath).size / 1024).toFixed(1);
  console.log(`  ${kb.padStart(6)} KB  ${out}`);
  ok++;
}
console.log(`\nBuilt ${ok}/${PAGES.length} Tailwind CSS files.`);
