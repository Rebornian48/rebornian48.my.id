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
│   ├── choropleth.js        # logic app-specific choropleth (peta + parsing data)
│   └── json/                # geojson besar (exclude dari git, upload manual ke server)
├── studio/                  # Creative Studio — 1 halaman inline, 6 tab: kompres · meme · ascii · palet · paint · musik
├── wellness/                # Wellness — 1 halaman inline, 3 tab: sehat · habit · pomodoro
├── waktu/                   # Waktu & Kalender — 1 halaman inline, 3 tab: waktukita · calendar · agecalc
├── choropleth/              # peta 38 provinsi · upload CSV/Excel
│   ├── index.html
│   └── styles.css
├── sejarah-indonesia/       # peta linimasa sejarah Indonesia (D3) — index.html + peta/peristiwa/tambahan/wikipedia-id .js
├── basajawatools/           # Ngalam · Dagadu · Aksara Jawa
├── codevault/               # backend api.php + data snippet (frontend kini native tab "Vault" di /devformat/; index.html = redirect)
├── support/index.php        # donation hub (Saweria, Trakteer, dll)
├── devkit/index.php         # hub tools ID — Cek NIK + GenderSense
├── islamic/                 # Islami — 1 halaman inline, 6 tab: Quran · Doa · Shalat · Imsakiyah · Cari Kota · Zakat
│   ├── index.php            # semua konten 6 tab inline di sini (scope per #isl-*, ID sub di-prefix, deep-link #<tab>)
│   └── tw-index.css         # Tailwind build (mencakup seluruh 6 tab)
├── calc/index.php           # Calculator Suite — standard/scientific/graphing/programmer/date/geometri/converter/currency
├── asetku/index.php         # personal finance tracker
├── notepad/index.php        # LocalStorage editor
├── randomizer/index.php     # 10-in-1 game/tools suite
├── zakat/                   # redirect → /islamic/#zakat (kalkulator zakat kini tab Zakat di islamic)
├── devformat/               # Dev tools — JSON · Base64 · URL · JWT decoder · Diff · Vault (codevault native)
├── diff/                    # redirect → /devformat/ (diff kini tab di devformat)
├── teks/                    # Teks & Data suite — index.html + tools.js, 27 alat, pakai assets/suite.*
├── sehari-hari/             # Sehari-hari suite — index.html + tools.js, 19 alat (QR/kalkulator/ZIP/invoice)
├── konverter/               # Konverter suite — index.html + tools.js, 6 alat (gambar↔PDF, video/audio ffmpeg)
├── gambar/                  # Gambar suite — index.html + tools.js, 15 alat Canvas (kompres/resize/crop/filter/…)
├── dev/                     # Developer & Keamanan suite — index.html + tools.js, 25 alat (kripto/web-API/format/referensi) + 3 taut-silang
├── jaringan/                # Jaringan suite — index.html + tools.js, 5 alat (subnet/IP/MAC/port)
├── rencana-tools-baru/      # rencana 95 tools (studi 100tools.live) + KOMPARASI.md — dokumen, bukan kode serve
├── assets/suite.css         # shell suite bersama (launcher + panel + io) untuk teks/sehari-hari/konverter/gambar/dev/jaringan
├── assets/suite.js          # engine suite bersama (window.Suite) — scaffold, router #slug, helper DOM
├── assets/ffmpeg.js         # pemuat ffmpeg.wasm bersama (window.RFFmpeg) — core dari CDN, loader self-host
├── assets/vendor/           # library self-host (marked, DOMPurify, qrcode-generator, jsQR, JSZip, pdf-lib, pdf.js, heic2any,
│                            #   js-yaml, sql-formatter, cronstrue-i18n, bcryptjs, zxcvbn, smol-toml, fast-xml-parser,
│                            #   figlet, libphonenumber, ibantools, hash-wasm, jsondiffpatch, ua-parser-js, composerize,
│                            #   emoji-data (emojibase ms), oui-data (OUI IEEE ~39rb vendor))
│                            #   + vendor/ffmpeg/ = @ffmpeg/ffmpeg UMD loader + worker (814.ffmpeg.js) + @ffmpeg/util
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
| waktu | `/waktu/` | Waktu | **Waktu & Kalender** — satu halaman, 3 tab inline (tanpa iframe): dashboard jam/cuaca/adzan (waktukita) · kalender Nusantara (calendar) · kalkulator usia (agecalc) |
| choropleth | `/choropleth/` | Data Viz | Peta 38 provinsi Indonesia · upload CSV/Excel · neraca produksi · export SVG/PNG |
| sejarah-indonesia | `/sejarah-indonesia/` | Sejarah | Peta linimasa sejarah Indonesia (prasejarah → kini) — D3, geser/putar timeline, filter per zaman/tema/kota, kronologi kerajaan |
| Data & Tools JKT48 | `https://jkt48.rebornian48.my.id` ↗ | JKT48 | Kartu katalog di root menautkan ke subdomain fan JKT48 (tools di repo terpisah) |
| basajawatools | `/basajawatools/` | Bahasa | Walikan Ngalam · Dagadu Jogja · transliterasi Aksara Jawa |
| codevault | `/codevault/` | Dev | **Redirect → `/devformat/?tab=vault`** — frontend snippet manager kini native tab **Vault** di devformat; folder tetap menyimpan backend `api.php` + `snippets_data.json` |
| support | `/support/` | Dukungan | Donation hub — Saweria, Trakteer, Karyakarsa, Sociabuzz, Tako, Nih Buat Jajan |
| devkit | `/devkit/` | Utility | Hub tools ID — Cek NIK (parsing 16 digit) + GenderSense (deteksi gender dari nama) |
| islamic | `/islamic/` | Islami | **Satu halaman, 6 tab inline** (tanpa iframe, tanpa pindah halaman): Al-Quran (EQuran.id) · Doa & Dzikir · Jadwal Shalat · Imsakiyah · Cari Kota (500+ kota multi-metode) · Zakat |
| calc | `/calc/` | Kalkulator | **Calculator Suite** — standard · scientific · graphing · programmer (DEC/BIN/HEX/OCT) · date · geometri 2D/3D (native, eks-GeoCalc) · unit converter (termasuk Data digital & **suhu lengkap**: Celsius/Fahrenheit/Kelvin/Rankine/Réaumur/Delisle/Newton/Rømer) · currency |
| studio | `/studio/` | Kreatif | **Creative Studio** — satu halaman, 6 tab inline (tanpa iframe, tanpa folder terpisah): kompres & konversi gambar · meme · ASCII art · palet/gradient · pixel paint · alat musik virtual. Semua 100% di browser |
| wellness | `/wellness/` | Kesehatan | **Wellness** — satu halaman, 3 tab inline (tanpa iframe): BMI/kalori/air (sehat) · habit tracker · Pomodoro |
| asetku | `/asetku/` | Finansial | Personal finance tracker — net worth, distribusi aset, import/export |
| notepad | `/notepad/` | Produktivitas | LocalStorage editor — undo/redo, find/replace, autosave, export .TXT/.MD/.HTML |
| randomizer | `/randomizer/` | Game | 10-in-1 suite — Coin Flip, Dice, Random Number, Password Gen (+**mode Token**: hex/Base64 URL-safe/alfanumerik/angka via `crypto.getRandomValues`), Draw Cards, Seat Picker, dll |
| zakat | `/zakat/` | Islami | **Redirect → `/islamic/#zakat`** — kalkulator zakat mal, penghasilan, emas/perak, perdagangan, fitrah (nisab 85g emas) kini tab **Zakat** di `/islamic/` |
| devformat | `/devformat/` | Dev | **Dev tools** — JSON · Base64 · URL · JWT decoder · Diff teks (LCS) · **Vault** (codevault snippet manager, native; backend `/codevault/api.php`). Deep-link `?tab=<json\|b64\|url\|jwt\|diff\|vault>` |
| diff | `/diff/` | Dev | **Redirect → `/devformat/`** (tab Diff) |
| teks | `/teks/` | Teks & Data | **Teks & Data suite** — peluncur grid 31 alat (deep-link `#<slug>`): hitung kata (+ukuran byte) · uji regex · ubah huruf · slug URL · cari & ganti · bersihkan teks · urutkan/hapus baris ganda · Lorem Ipsum · **pemilih emoji (`emojibase`, label ID/Melayu, 1900+)** · UUID (v4/v7/**ULID**) · hash (SHA via Web Crypto + **MD5/SHA3/RIPEMD** via `hash-wasm`) · waktu Unix (+ISO 8601/RFC 2822/relatif) · entitas HTML · CSV↔JSON · Markdown→HTML/PDF · teks ke suara · konverter basis bilangan (BigInt) · angka Romawi · teks↔biner/hex/Unicode · alfabet NATO · numeronim · **ASCII art (`figlet`, 14 font)** · **cek & format nomor telepon (`libphonenumber-js`)** · **cek IBAN (`ibantools`)**. 4 alat (JSON/Base64/URL/Diff) menautkan ke devformat (tanpa duplikat). Pakai shell bersama `assets/suite.*` + `marked`/`DOMPurify`/`figlet`/`libphonenumber`/`ibantools`/`hash-wasm`/`emoji-data` self-host di `/assets/vendor/`. Fase 1 + tambahan developer (`rencana-tools-baru/rencana-dev-jaringan.md`) |
| sehari-hari | `/sehari-hari/` | Sehari-hari | **Sehari-hari suite** — peluncur grid 19 alat (deep-link `#<slug>`): pembuat kode QR (teks/URL · Wi-Fi · vCard · email · SMS · WhatsApp, warna + logo, PNG/SVG) · pembaca QR · kalkulator persen · bagi tagihan & tip · cicilan (anuitas/flat + tabel CSV) · rasio · **kalkulator ekspresi (evaluator aman, tanpa eval)** · **perkiraan selesai (ETA)** · selisih tanggal (+ hari kerja) · konverter zona waktu (WIB/WITA/WIT) · timer & stopwatch · konverter warna (HEX/RGB/HSL/HSV/CMYK + kontras WCAG) · kompres/buka ZIP · pembuat invoice (PPN, diskon, terbilang → PDF). 4 alat (password/pengacak/satuan/umur) menautkan ke Randomizer/Calc/Waktu (tanpa duplikat). Pakai `assets/suite.*` + `qrcode-generator`/`jsQR`/`JSZip` self-host. Fase 2 + tambahan (`rencana-tools-baru/`) |
| konverter | `/konverter/` | Konverter | **Konverter suite** — peluncur grid 6 alat (deep-link `#<slug>`): Konverter Gambar (HEIC/HEIF/WebP/AVIF/PNG/JPG/GIF/BMP/SVG → JPG/PNG/WebP, banyak file, kualitas, latar transparan→JPG, skala SVG, ZIP; HEIC via `heic2any`) · Gambar ke PDF (`pdf-lib`, A4/Letter/sesuai gambar, orientasi, margin, urutan) · PDF ke Gambar (`pdf.js`, JPG/PNG/WebP, 72/150/300 dpi, rentang halaman, ZIP) · **Video ke MP4** (H.264/AAC, kualitas CRF, batas resolusi) · **Konverter Audio** (MP3/WAV/OGG/M4A/FLAC, bitrate/sample-rate/channel, batch + ZIP) · **Video ke GIF** (palet optimal, mulai/durasi/lebar/fps/loop) — 3 terakhir via **`ffmpeg.wasm` single-thread**. Semua di browser tanpa unggah. Pakai `assets/suite.*` + `pdf-lib`/`pdf.js`/`heic2any` self-host; ffmpeg loader+worker self-host di `assets/vendor/ffmpeg/` + core ~31 MB dari CDN jsDelivr via `toBlobURL` (tanpa header COEP, via `assets/ffmpeg.js`). **Fase 3 dari rencana 95 tools (lengkap 6/6).** Catatan: `/konverter/` dulu stub redirect ke `/calc/` (sudah dihapus); kini jadi suite konverter berkas |
| gambar | `/gambar/` | Gambar | **Gambar suite** — peluncur grid 15 alat Canvas (deep-link `#<slug>`): kompres (JPG/WebP, kualitas atau **target KB**, batas sisi, ZIP) · ubah ukuran (px/persen, kunci rasio, preset IG/Story/YouTube/WA) · potong & bentuk (persegi/lingkaran/sudut bulat, seret-pilih) · putar & cermin (90/180/270/bebas, batch) · filter (kecerahan/kontras/saturasi/rona/kabur + hitam-putih/balik, pratinjau) · blur/pixelate area · watermark (teks/logo, 9 posisi/tile) · tambah bingkai · gabung gambar · pecah jadi grid (→ZIP) · bingkai mockup (gradasi/bayangan/browser-HP) · **hapus data EXIF/GPS** (buang APP1 dari byte JPEG + tampilkan data terhapus) · ambil warna & palet dominan · **buat favicon** (`.ico` 16/32/48 + PNG + manifest + snippet, ZIP) · Gambar ⇄ Base64. Semua di browser tanpa unggah; orientasi EXIF dijaga via `createImageBitmap`, HEIC via `heic2any`. Pakai `assets/suite.*` + `heic2any`/`JSZip` self-host (tanpa library baru). **Fase 4 dari rencana 95 tools (15/18; `remove-background` ditunda — perlu model AI ~50 MB).** |
| dev | `/dev/` | Dev & Keamanan | **Developer & Keamanan suite** — peluncur grid 30 alat (deep-link `#<slug>`): enkripsi/dekripsi teks (AES-256-GCM + PBKDF2) · pembuat kunci RSA (PEM, Web Crypto) · HMAC (SHA-1/256/384/512) · OTP/TOTP (kode berjalan + QR otpauth) · header Basic Auth · samarkan teks · **bcrypt hash & cek** (`bcryptjs`, pilih cost) · **cek kekuatan kata sandi** (`zxcvbn`, bar + perkiraan waktu bobol) · bedah URL · pembuat meta Open Graph · info perangkat · kode status HTTP (ID) · info tombol keyboard · buka Outlook SafeLink · normalisasi email · tipe MIME · **bedah User-Agent** (`ua-parser-js`) · kalkulator chmod · placeholder SVG · olah daftar · Base64 berkas (dua arah) · **konverter format data** (JSON/YAML/TOML/XML) · **rapikan kode** (SQL/JSON/XML/YAML) · **pembuat crontab** (penjelasan ID via `cronstrue`) · **bandingkan JSON** (`jsondiffpatch`) · **Docker run → Compose** (`composerize`) · **uji kecepatan kode** (benchmark di Web Worker) · **editor HTML visual** (contenteditable → HTML bersih via `DOMPurify`) · contekan Git · contekan Regex. 3 alat (JWT/hash/password) menautkan ke devformat/teks/randomizer (tanpa duplikat). Semua **100% di perangkat, tanpa server**; pustaka berat di-self-host & dimuat lazy. Pakai `assets/suite.*` (reuse `qrcode-generator`; + `js-yaml`/`smol-toml`/`fast-xml-parser`/`sql-formatter`/`cronstrue`/`bcryptjs`/`zxcvbn`/`jsondiffpatch`/`ua-parser-js`/`composerize` self-host). Fase 5 Developer & Jaringan (`rencana-tools-baru/rencana-dev-jaringan.md`). **Ditunda**: cek tanda tangan PDF (pkijs, kompleks) |
| jaringan | `/jaringan/` | Jaringan | **Jaringan suite** — peluncur grid 6 alat (deep-link `#<slug>`): kalkulator subnet IPv4 (network/broadcast/netmask/wildcard/jumlah host/kelas/privat + tab rentang→blok CIDR minimal) · konverter alamat IPv4 (titik ⇄ integer ⇄ hex ⇄ biner ⇄ IPv6 mapped) · pembuat IPv6 ULA (fd00::/8, RFC 4193) · pembuat alamat MAC (pemisah `:`/`-`/Cisco, bit LAA/multicast) · **cari vendor MAC (OUI IEEE, ~39rb vendor, data ~1 MB lazy)** · pembuat port acak (rentang, hindari port umum). Semua JS murni, di browser tanpa unggah. Pakai `assets/suite.*` + `oui-data` self-host. Fase 5 (`rencana-dev-jaringan.md`) |
| tentang | `/tentang/` | Info | Halaman statis **Tentang** — apa itu rebornian48, prinsip (gratis/di browser/terbuka/ringan), daftar alat, kontak. Pakai `assets/legal.css` |
| privasi | `/privasi/` | Info | Halaman statis **Kebijakan Privasi** — data di perangkat, tanpa akun/cookie pelacak/analitik; pemberitahuan Google Fonts, cdnjs, API pihak ketiga & hosting. Pakai `assets/legal.css` |
| lisensi | `/lisensi/` | Info | Halaman statis **Lisensi & Atribusi** — konten & kode asli situs di bawah **CC BY-NC 4.0** + tabel ~23 pustaka open-source self-host (MIT/Apache-2.0/MPL-2.0), data emoji/OUI, font & ikon. Pakai `assets/legal.css` |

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
- `http://localhost:8765/calc/?mode=geometri` — mode Geometri (native, eks-geocalc)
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

- **JANGAN pakai `require_once /assets/theme.php`** — file itu ga ada, PHP fatal error → page blank setelah brand-bar. Kalau app asalnya punya baris itu (misal `agecalc`, `cek_nik`), hapus.
- **`body { display: flex; align-items: center; }`** — bikin brand-bar shrink ke pill kecil. Sudah di-fix di `brand.css` v3 (width:100% + align-self:stretch).
- **App yang dark-native** (randomizer, devkit, calc) — jangan force `body{background !important}` ke cream. Kartu + text mereka didesain untuk dark surface. Shim `miniapp-restyle.css` v2 sudah tidak force body paint.
- **Pola inline multi-tab** (menggantikan sub-route pill-nav lama): app sejenis dilebur ke SATU halaman bertab (`studio`, `wellness`, `waktu`, `islamic`) — tiap modul di-scope ke root sendiri (`#tool-*` / `#isl-*`): CSS di-prefix via scoper, JS dibungkus per-root. Kalau ID antar-modul bentrok (mis. `imsakiyah` ↔ `waktu-shalat` berbagi `#clock-display`, `#city-search`, dll.), ID sub-halaman diberi prefix unik (`im-`/`ws-`/`zk-`) di markup+CSS+JS supaya jQuery/`getElementById` global tetap benar. Init API/geolokasi di-**lazy** per tab (hanya jalan saat tab pertama dibuka → tak ada prompt lokasi ganda saat load). Pustaka bersama (jQuery/Leaflet/Tone.js/dll.) dimuat sekali. File standalone modul tetap ada tapi tak ditautkan.

## Riwayat perubahan

Lihat [CHANGELOG.md](CHANGELOG.md).

## Aset berat (opsional)

Aset >5 MB (geojson, video, dataset) jangan di-git. Upload direct ke Hostinger via File Manager ke `public_html/assets/`, akses via URL `/assets/...`. Ini kenapa `.gitignore` exclude `assets/json/`.
