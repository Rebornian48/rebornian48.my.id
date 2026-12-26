# rebornian48

Monorepo static site untuk `rebornian48.my.id` di Hostinger shared hosting.

```
├── index.html               # landing rebornian48.my.id/
├── sitemap.xml              # 32 URL kanonik (regen: node tools/sitemap/generate.mjs)
├── robots.txt               # allow all + pointer ke sitemap.xml
├── assets/
│   ├── theme.css            # DESIGN TOKENS SHARED (light + dark + view transition)
│   ├── favicon.svg          # favicon situs (mark petir brand) — dipakai semua halaman
│   ├── og-default.png       # gambar share Open Graph/Twitter 1200×630 (default se-situs)
│   ├── brand.css            # brand-nav (rebornian48 / app · Live · toggle · Semua Tools)
│   ├── brand.js             # auto-inject brand-nav + sync theme lintas app
│   ├── miniapp-restyle.css  # shim: font unify + legacy token aliases (untuk 11 miniapps PHP)
│   ├── waktukita.css        # style app-specific waktukita
│   ├── waktukita.js         # logic app-specific waktukita (jam, cuaca, adzan, peta)
│   ├── choropleth.js        # logic app-specific choropleth (peta + parsing data)
│   └── json/                # geojson besar (exclude dari git, upload manual ke server)
├── waktukita/               # jam lokal · cuaca · adzan · peta  → tab di /waktu/
├── studio/                  # Creative Studio (shell tab iframe: imgtool · meme · ascii · palette · paint · music)
├── wellness/                # Wellness (shell tab iframe: sehat · habit · pomodoro)
├── waktu/                   # Waktu & Kalender (shell tab iframe: waktukita · calendar · agecalc)
├── choropleth/              # peta 38 provinsi · upload CSV/Excel
│   ├── index.html
│   └── styles.css
├── sejarah-indonesia/       # peta linimasa sejarah Indonesia (D3) — index.html + peta/peristiwa/tambahan/wikipedia-id .js
├── geocalc/                 # redirect → /calc/?mode=geometri (geometri 2D & 3D kini native di calc)
├── basajawatools/           # Ngalam · Dagadu · Aksara Jawa
├── codevault/               # backend api.php + data snippet (frontend kini native tab "Vault" di /devformat/; index.html = redirect)
├── support/index.php        # donation hub (Saweria, Trakteer, dll)
├── devkit/index.php         # hub tools ID — Cek NIK + GenderSense
├── islamic/                 # Al-Quran · Doa · Jadwal Shalat
│   ├── index.php
│   ├── imsakiyah.php        # multi-metode kiblat + puasa
│   └── waktu-shalat.php     # 500+ kota worldwide
├── calendar/                # Kalender Nusantara  → tab di /waktu/
│   ├── index.php
│   └── agecalc.php          # kalkulator usia (shio, windu, Maya Long Count)
├── calc/index.php           # Calculator Suite — standard/scientific/graphing/programmer/date/geometri/converter/currency
├── asetku/index.php         # personal finance tracker
├── notepad/index.php        # LocalStorage editor
├── paint/index.php          # Pixel Studio  → tab di /studio/
├── music-instruments/index.php  # 5 virtual instrument  → tab di /studio/
├── randomizer/index.php     # 10-in-1 game/tools suite
├── tuang-sadayana/index.php # widget rehat sejenak (cangkir teh)
├── qr/                      # QR generator + reader (teks/URL/WiFi/vCard)
├── konverter/               # redirect → /calc/ (konverter satuan kini mode Unit Converter di calc)
├── zakat/                   # redirect → /islamic/zakat.php (kalkulator zakat kini tab Zakat di islamic)
├── devformat/               # Dev tools — JSON · Base64 · URL · JWT decoder · Diff · Vault (codevault native)
├── palette/                 # color palette + gradient builder  → tab di /studio/
├── pomodoro/                # focus timer Pomodoro  → tab di /wellness/
├── imgtool/                 # kompres/resize/konversi gambar  → tab di /studio/
├── diff/                    # redirect → /devformat/ (diff kini tab di devformat)
├── sehat/                   # BMI · kalori (TDEE) · kebutuhan air  → tab di /wellness/
├── habit/                   # habit tracker (LocalStorage)  → tab di /wellness/
├── meme/                    # meme generator (canvas)  → tab di /studio/
├── ascii/                   # gambar → ASCII art  → tab di /studio/
├── tools/tailwind/          # build Tailwind kecil (tw.css) untuk halaman PHP — committed, tidak di-serve
├── DEPLOY.md                # panduan deploy Hostinger
├── CHANGELOG.md             # riwayat rilis
└── .gitignore
```

## Standar tampilan (design system)

**waktukita = referensi.** Tiap mini-app baru wajib ikut token yang sama biar konsisten lintas app.

**Sumber token:** `assets/theme.css` — import di `<head>`:

```html
<link rel="stylesheet" href="/assets/theme.css">
<link rel="stylesheet" href="/assets/brand.css">
<script src="/assets/brand.js" data-app="nama-app" defer></script>
```

Isi `theme.css`: variabel CSS `--bg`, `--bg-2`, `--surface`, `--surface-2`, `--text`, `--text-soft`, `--muted`, `--accent`, `--border`, `--border-strong`, `--highlight`, `--pop`, `--shadow`, dsb — otomatis swap saat `data-theme="dark"` di `<html>`.

**Font:**
- Body/heading: **Plus Jakarta Sans** (400, 500, 600, 700, 800)
- Angka/mono: **JetBrains Mono** (400, 500, 600)

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

**Palet aksen:** cuma `--accent` (pink-red `#ff3b6b` di light, `#ff5c85` di dark). Jangan hardcode warna baru — pakai token.

**Radius:** 20px card, 12–14px input, 999px pill.

**Shadow neo-brutalist:** `box-shadow: 3px 3px 0 var(--border-strong)` buat tombol/chip yang mau nonjol; `6px 6px 0` (`--pop`) buat card hero.

**Brand nav:** pattern grid 3-col — `rebornian48 / <app>` (kiri) · Live chip (tengah) · theme toggle + Semua Tools (kanan). Auto-inject via `brand.js`, atau markup manual (lihat `choropleth/`, `waktukita/`).

**Theme toggle:** wajib ada sun/moon button — key localStorage `rebornian.theme` (lintas app, sekali toggle apply ke semua). Init script minimum di `<head>` sebelum render:

```html
<script>
(function(){
  const s = localStorage.getItem('rebornian.theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', s || (dark ? 'dark' : 'light'));
})();
</script>
```

**View transition circle-wipe** saat toggle — pola di `assets/waktukita.js` `switchTheme()` / `choropleth/index.html` bagian bawah.

## Mini-apps

| App | Path | Tag | Fungsi |
|---|---|---|---|
| waktu | `/waktu/` | Waktu | **Waktu & Kalender** — shell bertab: dashboard jam/cuaca/adzan (waktukita) · kalender Nusantara (calendar) · kalkulator usia (agecalc), via iframe |
| waktukita | `/waktukita/` | Utility | Jam lokal · cuaca real-time · jadwal adzan Kemenag RI · peta Leaflet — **tab di `/waktu/`** |
| choropleth | `/choropleth/` | Data Viz | Peta 38 provinsi Indonesia · upload CSV/Excel · neraca produksi · export SVG/PNG |
| sejarah-indonesia | `/sejarah-indonesia/` | Sejarah | Peta linimasa sejarah Indonesia (prasejarah → kini) — D3, geser/putar timeline, filter per zaman/tema/kota, kronologi kerajaan |
| Data & Tools JKT48 | `https://jkt48.rebornian48.my.id` ↗ | JKT48 | Kartu katalog di root menautkan ke subdomain fan JKT48 (tools di repo terpisah) |
| basajawatools | `/basajawatools/` | Bahasa | Walikan Ngalam · Dagadu Jogja · transliterasi Aksara Jawa |
| codevault | `/codevault/` | Dev | **Redirect → `/devformat/?tab=vault`** — frontend snippet manager kini native tab **Vault** di devformat; folder tetap menyimpan backend `api.php` + `snippets_data.json` |
| geocalc | `/geocalc/` | Kalkulator | **Redirect → `/calc/?mode=geometri`** — geometri 2D & 3D (luas, keliling, volume + preview SVG) kini native sebagai mode **Geometri** di `/calc/` |
| support | `/support/` | Dukungan | Donation hub — Saweria, Trakteer, Karyakarsa, Sociabuzz, Tako, Nih Buat Jajan |
| devkit | `/devkit/` | Utility | Hub tools ID — Cek NIK (parsing 16 digit) + GenderSense (deteksi gender dari nama) |
| islamic | `/islamic/` | Islami | Al-Quran (EQuran.id) + Doa & Dzikir + Jadwal Shalat + Imsakiyah worldwide + Cari Kota multi-metode |
| calendar | `/calendar/` | Kalender | Kalender Nusantara (Masehi × Hijriah × Cina × Jawa, neptu, pranata mangsa) + Kalkulator Usia via `/calendar/agecalc.php` — **tab di `/waktu/`** |
| calc | `/calc/` | Kalkulator | **Calculator Suite** — standard · scientific · graphing · programmer (DEC/BIN/HEX/OCT) · date · geometri 2D/3D (native, eks-GeoCalc) · unit converter (termasuk Data digital) · currency |
| studio | `/studio/` | Kreatif | **Creative Studio** — shell bertab: kompres/konversi (imgtool) · meme · ASCII · palet/gradient (palette) · pixel paint · alat musik, tiap alat via iframe |
| wellness | `/wellness/` | Kesehatan | **Wellness** — shell bertab: BMI/kalori/air (sehat) · habit tracker · Pomodoro, tiap alat via iframe |
| asetku | `/asetku/` | Finansial | Personal finance tracker — net worth, distribusi aset, import/export |
| notepad | `/notepad/` | Produktivitas | LocalStorage editor — undo/redo, find/replace, autosave, export .TXT/.MD/.HTML |
| paint | `/paint/` | Kreatif | Pixel Studio — brush, layer, zoom, palette — **tab di `/studio/`** |
| music-instruments | `/music-instruments/` | Musik | Virtual instrument — piano, guitar, drum, violin, trumpet — **tab di `/studio/`** |
| randomizer | `/randomizer/` | Game | 10-in-1 suite — Coin Flip, Dice, Random Number, Password Gen, Draw Cards, Seat Picker, dll |
| tuang-sadayana | `/tuang-sadayana/` | Rehat | Widget rehat sejenak — cangkir teh + quote |
| qr | `/qr/` | Utility | QR Studio — generate QR (teks/URL/WiFi/vCard, PNG/SVG) + reader dari gambar/kamera |
| konverter | `/konverter/` | Konverter | **Redirect → `/calc/`** (mode Unit Converter + Currency) |
| zakat | `/zakat/` | Islami | **Redirect → `/islamic/zakat.php`** — kalkulator zakat mal, penghasilan, emas/perak, perdagangan, fitrah (nisab 85g emas) kini tab **Zakat** di `/islamic/` |
| devformat | `/devformat/` | Dev | **Dev tools** — JSON · Base64 · URL · JWT decoder · Diff teks (LCS) · **Vault** (codevault snippet manager, native; backend `/codevault/api.php`). Deep-link `?tab=<json\|b64\|url\|jwt\|diff\|vault>` |
| palette | `/palette/` | Kreatif | Color builder — shade/tint, harmoni, generator gradient CSS — **tab di `/studio/`** |
| pomodoro | `/pomodoro/` | Fokus | Timer Pomodoro — ring countdown, siklus fokus/istirahat, bunyi + notifikasi — **tab di `/wellness/`** |
| imgtool | `/imgtool/` | Gambar | Kompres/resize/konversi gambar JPG/WEBP/PNG — tanpa upload — **tab di `/studio/`** |
| diff | `/diff/` | Dev | **Redirect → `/devformat/`** (tab Diff) |
| sehat | `/sehat/` | Kesehatan | BMI + berat ideal · kalori TDEE (Mifflin-St Jeor) · kebutuhan air — **tab di `/wellness/`** |
| habit | `/habit/` | Produktivitas | Habit tracker — centang harian, streak, rekap 7 hari, import/export — **tab di `/wellness/`** |
| meme | `/meme/` | Kreatif | Meme generator — teks atas/bawah ala klasik, atur font/outline, unduh PNG — **tab di `/studio/`** |
| ascii | `/ascii/` | Kreatif | Gambar → ASCII art — atur lebar/karakter/invert, salin / unduh .txt / PNG — **tab di `/studio/`** |

## Dev lokal

```bash
npx http-server . -p 8765 -c-1
```

Atau via `preview_start` (config di `.claude/launch.json`).

Buka:
- `http://localhost:8765/` — landing
- `http://localhost:8765/waktukita/`
- `http://localhost:8765/choropleth/`
- `http://localhost:8765/sejarah-indonesia/`
- `http://localhost:8765/calc/?mode=geometri` — mode Geometri (native, eks-geocalc); `/geocalc/` kini redirect ke sini
- `http://localhost:8765/basajawatools/`
- `http://localhost:8765/devformat/?tab=vault` — tab Vault (snippet manager); butuh PHP backend `codevault/api.php` untuk load/simpan data (`/codevault/` sendiri kini redirect ke sini)
- `http://localhost:8765/support/` — butuh PHP untuk render `<?php date('Y') ?>`, layout static tetap render

## Deploy

Lihat [DEPLOY.md](DEPLOY.md). Push ke `main` → Hostinger auto-pull.

## Nambah mini-app baru

1. Copy struktur `waktukita/` sebagai template
2. Bikin folder di root: `nama-app/`
3. Import `/assets/theme.css` + `/assets/brand.css` + font Google
4. Load `<script src="/assets/brand.js" data-app="nama-app" defer></script>` supaya brand-nav auto-inject
5. Cache-bust local `styles.css?v=N` saat swap CSS besar
6. Tambah tile di landing `index.html`
7. Update [CHANGELOG.md](CHANGELOG.md) — Unreleased → Added
8. Buat PR, merge → auto live di `rebornian48.my.id/nama-app/`

## PHP miniapps — gotchas

Sebelas app dari `miniapps.zip` di-integrate as-is (styling asli dipertahankan) dengan brand-bar overlay via `/assets/brand.js`. Catatan penting:

- **JANGAN pakai `require_once /assets/theme.php`** — file itu ga ada, PHP fatal error → page blank setelah brand-bar. Kalau app asalnya punya baris itu (misal `agecalc`, `tuang-sadayana`, `cek_nik`), hapus.
- **`body { display: flex; align-items: center; }`** — bikin brand-bar shrink ke pill kecil. Sudah di-fix di `brand.css` v3 (width:100% + align-self:stretch).
- **App yang dark-native** (randomizer, devkit, calc) — jangan force `body{background !important}` ke cream. Kartu + text mereka didesain untuk dark surface. Shim `miniapp-restyle.css` v2 sudah tidak force body paint.
- **Sub-route pattern**: kalau 2 app punya domain sama, merge as `parent/child.php` dengan pill nav switcher (lihat `islamic/imsakiyah.php`, `islamic/waktu-shalat.php`, `calendar/agecalc.php`).

## Riwayat perubahan

Lihat [CHANGELOG.md](CHANGELOG.md).

## Aset berat (opsional)

Aset >5 MB (geojson, video, dataset) jangan di-git. Upload direct ke Hostinger via File Manager ke `public_html/assets/`, akses via URL `/assets/...`. Ini kenapa `.gitignore` exclude `assets/json/`.
