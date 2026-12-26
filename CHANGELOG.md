# Changelog

Format ikut [Keep a Changelog](https://keepachangelog.com/id/1.1.0/). Versi tanpa tag rilis — anchor per tanggal + PR.

## [Unreleased]

### Added
- **Hardening produksi — `.htaccess` + halaman 404 kustom (Grup C)**: `.htaccess` root defensif (tiap blok dibungkus `<IfModule>` → modul yang tak ada jadi no-op, bukan 500): security headers aman (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-XSS-Protection: 0`), `Options -Indexes`, kompresi `mod_deflate`, dan cache terukur (media/font 30 hari; CSS/JS 1 jam + `must-revalidate` karena proyek tanpa cache-busting; HTML selalu revalidate agar deploy langsung terlihat). **Sengaja tanpa CSP/HSTS/Permissions-Policy** — app mengandalkan skrip inline, aset CDN, geolokasi (waktukita/islamic) & iframe same-origin (shell studio/wellness/waktu) yang akan rusak olehnya. Plus `404.html` bermerk (theme-aware terang/gelap, logo kilat, chip tool populer, dukung fokus-keyboard + reduced-motion). **Catatan: `.htaccess` tak bisa diuji runtime di sini (butuh Apache); struktur & keseimbangan tag sudah divalidasi — pantau deploy pertama, dan bila 500, hapus `Options -Indexes` lebih dulu.**
- **Reduced-motion global — `prefers-reduced-motion` (Grup B)**: satu catch-all `@media (prefers-reduced-motion: reduce)` di `brand.css` (dimuat ke-12 app beranimasi, dan semua halaman brand-bar) menetralkan animasi/transisi non-esensial: durasi → 0.01ms, loop tak-hingga → 1 siklus, smooth-scroll → auto. Menangani mis. ambient `drift 12s infinite` devkit, konfeti `particleFall` + `coinFlip` randomizer, `pulse`/`spin` infinite islamic & devkit, `fadeUp`/`fadeSlideIn` asetku/music-instruments. Sepenuhnya di dalam media query → mode normal tak berubah sama sekali (WCAG 2.3.3). Diverifikasi emulasi `reducedMotion:reduce` Playwright (normal 7 animasi → reduced 0 berdurasi-nyata, infinite ikut terhenti).
- **Aksesibilitas keyboard — ring fokus + skip-link global (Grup A, bagian 1)**: ring fokus keyboard terlihat (`:focus-visible`, WCAG 2.4.7 AA) kini global via `brand.css` → menjangkau 29 halaman berbrand-bar sekaligus. Warna `#d6336c` lolos kontras non-teks 3:1 (WCAG 1.4.11) di tiap latar app, terang & gelap; `!important` sengaja dipakai agar menang atas ~40 reset `outline:none` per-input yang tersebar. Hanya tampil untuk pengguna keyboard/AT, tak pada klik mouse. Plus skip-link "Lewati ke konten" (WCAG 2.4.1 A) dissuntik `brand.js` sebagai elemen fokus pertama + landmark `#r48-main`. **Bagian 2**: 8 halaman tanpa brand-bar ditangani — beranda (`index.html`) dapat ring fokus + skip-link `#main`; `choropleth` & `waktukita` (yang `:focus-visible`-nya hanya scoped ke tombol toggle) dapat ring global; 5 sisanya hanya stub redirect 0 detik (tak perlu). Kini seluruh 37 halaman punya fokus keyboard terlihat. Diverifikasi uji fokus-keyboard Playwright + screenshot.

### Changed
- **Performa render — defer/lazy/preconnect (Grup lanjutan)**: `choropleth` yang memuat 4 pustaka besar (jQuery, Leaflet, PapaParse, XLSX) di `<head>` secara sinkron kini `defer` semua — tak lagi memblokir render; aman karena seluruh kode app ada di `/assets/choropleth.js` (sudah `defer`, pakai `$(document).ready`) & dua blok inline-nya cuma DOM biasa tanpa `$`. Diverifikasi Playwright (semua lib termuat, peta Leaflet init, 0 error JS). Plus lazy-load 7 ikon platform eksternal di `support` + thumbnail QR dinamis `randomizer` (`loading="lazy" decoding="async"`), dan `preconnect` CDN+Google Fonts ke 7 halaman yang belum punya (calc, calendar/agecalc, islamic imsakiyah/waktu-shalat, notepad, paint, randomizer). Catatan: `defer` tak diterapkan massal — pola umum app (jQuery `<head>` + `$(function(){})` di akhir body) tak aman di-defer; hanya app ber-JS-eksternal penuh yang disentuh (waktukita sudah `defer` sebelumnya).
- **Kontras WCAG AA — app dark-only yang tema terangnya rusak (Tahap 6 audit kontras)**: `devkit` & `randomizer` adalah desain gelap (neon/glass) tapi memuat `theme.css` bersama → token terang bocor (teks `#14213d` gelap di atas kartu gelap hardcoded = tak terbaca 1.15:1; neon di atas latar terang 1.2:1). Keduanya kini menegaskan palet gelapnya sendiri via `:root, :root[data-theme]` (spesifisitas lebih tinggi dari `:root` theme.css) sehingga konsisten gelap di kedua mode (sesuai desain). Plus `devkit --muted #6b6b9a → #8686b5` (5.1:1) & `randomizer --muted #5a5a7a → #8484a8` (5.0:1, gagal bahkan di gelap sebelumnya) & tag kategori `--accent3 #ff2d78 → #ff4d8e` (4.8:1). Keduanya 0 kegagalan di kedua tema, estetika terjaga.
- **Kontras WCAG AA — badge/label mode terang (Tahap 5 audit kontras)**: `calendar` footer "Hijriah via" `text-batik-700 (#0e5d46, 2.01:1)` + sumber `text-batik-500` → `text-batik-400 (#3fb08b, 5.9:1)`; `agecalc` `--gold #c8973a → #8a6214` (teks emas di kertas krem 2.16→4.5:1 & putih-di-emas 2.64→5.5:1, estetika vintage terjaga); `notepad` `--gold #c9a84c → #806410` (terang) + token baru `--ok` (terang `#166534` / gelap `#3fb950`) untuk status hijau — **theme-aware** (menggantikan `#16a34a`); `waktukita` badge `.tag-cool` gold terang `#b08508 → #8a6600`, gelap `#f2c268` (theme-aware); `choropleth` teks error pakai token `var(--crit)` yang theme-aware (terang `#a63b2a` / gelap `#ef7a7a`, menggantikan `#fca5a5`); `sehat` label kategori BMI `.cat` 18px→19px bold (jadi "teks besar", ambang 3.0 → "Normal" hijau 4.15 lolos). Rebuild `calendar/tw-index.css`. **Catatan residual**: label kode-pasaran merah/biru `calendar` pada sel *today/selected* berwarna (3.5–3.8:1) tak bisa lolos tanpa mengorbankan legenda warna (mid-tone di atas mid-tone) — lolos di semua sel normal; label peta `sejarah-indonesia` adalah false-positive (punya `paint-order:stroke` halo krem 3.5px → terbaca).
- **Kontras WCAG AA — palet app dark-only (Tahap 4 audit kontras)**: `asetku` teks hijau `text-brand-700 (#047857, 3.33:1)` → `text-brand-500 (#10b981, 7.2:1)` (semua pemakaian adalah teks di permukaan gelap, tak ada badge terang); `calc` `--text-dim #757575 → #8c8c8c` (4.9:1) & label tombol clear `#ff6b6b → #ffa3a3` (4.65:1 di `--bg-op #4a4a4a`); `music-instruments` teks petunjuk `text-white/15–/40 (1.48–3.77:1)` → `text-white/55` (6.3:1). Rebuild `asetku/tw.css` + `music-instruments/tw.css`. Semua lolos AA, estetika gelap terjaga.
- **Kontras WCAG AA — tema islamic navy/gold (Tahap 3 audit kontras)**: teks emas berlapis-opacity khas tema islamic (`rgba(245,230,184,.28–.5)`, dsb.) & slate `dim #4d6075` di bawah AA (2.0–3.8:1). Opacity emas yang gagal (<0.51) dinaikkan ke `.55` — tetap "emas redup" (hierarki terjaga) tapi lolos AA; token Tailwind `dim #4d6075 → #6b7f99` (via `tools/tailwind/build.mjs` + rebuild `islamic/tw-index.css`), `.z-hint` zakat di atas kartu → `#7d90aa`, bismillah `rgba(201,168,76,.4)→.7`, dan toast error `rgba(239,68,68/224,92,92)→rgba(190,45,45,.97)` (teks putih 3.6→~5.7). Estetika ornate terjaga (diverifikasi screenshot); sisa flag "CARI"/"Mal" adalah false-positive tombol gradient emas (auditor warna-solid tak bisa baca gradient).
- **Kontras WCAG AA — token muted/aksen mode gelap (Tahap 2 audit kontras)**: teks muted footer `--muted #8a97b3` di permukaan gelap (4.43:1) dan aksen-sebagai-teks `--accent #ff5c85` (4.41:1) sedikit di bawah AA. Di `assets/theme.css` (kedua blok gelap): `--muted → #929eb9` (4.83), `--accent → #ff6b90` (4.80) — nyaris tak terlihat, memperbaiki footer/muted di landing, basajawatools, habit, studio, support, wellness. Di `assets/waktukita.css` (permukaan kartu lebih gelap `#3b3e48`/`#4a3a10`): `--muted → #a0abc6`, `--accent → #ff85a3` (≥4.64). `--accent-ink` gelap tidak diubah → tombol aksen tetap kontras tinggi. Diverifikasi: semua kegagalan muted/aksen mode gelap hilang.
- **Kontras WCAG AA — aksen brand (Tahap 1 audit kontras)**: warna aksen light-mode `--accent` digelapkan dari `#ff3b6b` → `#c2185b` agar lolos WCAG AA di semua konteks terang (teks putih di atas aksen 3.45→5.87, aksen sebagai teks di putih/krem/chip 2.82–3.45 → 4.81–5.26). Diterapkan di tiga file token yang menyalin nilai ini (`assets/theme.css`, `assets/waktukita.css`, `choropleth/styles.css`) + gradient logo brand-bar (`assets/brand.css`, `choropleth/styles.css`), `assets/favicon.svg`, dan `assets/og-default.png` (di-regenerate) supaya identitas tetap konsisten. Mode gelap tidak diubah (aksennya memakai tinta gelap di atas pink → sudah lolos). Warna data-viz (preset peta choropleth, marker waktukita, default color-picker palette) sengaja dibiarkan — bukan chrome brand/teks. Diverifikasi ulang via auditor kontras: semua kegagalan brand-pink light-mode hilang.
- **Konsolidasi mini-app (pola "suite" ala `randomizer`)** — menyatukan tool sejenis ke satu platform, mengurangi duplikasi:
  - **`calc` → Calculator Suite**: `geocalc` ditambahkan sebagai mode **Geometri**; mode **Unit Converter** diberi kategori **Data (Digital)** (Bit→Petabyte). `konverter` jadi redundan (calc sudah punya Unit Converter + Currency) → di-redirect ke `/calc/`.
  - **`geocalc` → integrasi penuh ke `calc` (native, bukan iframe lagi)**: seluruh kode GeoCalc (10 bangun 2D + 10 bangun 3D, rumus, input, preview SVG) dilebur ke mode **Geometri** di `/calc/`, memakai design token calc sendiri (gelap, menyatu dengan mode lain), JS dibungkus IIFE dengan ID ber-prefiks `geo` + event delegation (anti-bentrok), ikon Font Awesome ditambahkan ke calc. `calc` kini mendukung deep-link `?mode=<mode>` (mis. `/calc/?mode=geometri`). `/geocalc/` jadi stub redirect ke `/calc/?mode=geometri` (pola `konverter`/`diff`); `geocalc/tw.css` + entri build Tailwind dihapus. Rumus tidak berubah (diverifikasi identik lama vs baru untuk tiap bangun).
  - **`devformat` → Dev tools**: `diff` (bandingkan teks, LCS) ditambahkan sebagai tab ke-5 (JSON · Base64 · URL · JWT · **Diff**). `/diff/` di-redirect ke `/devformat/`.
  - **`devkit` tetap berdiri sendiri** — isinya alat kependudukan ID (Cek NIK + GenderSense), bukan dev tools, jadi tidak digabung ke `devformat` meski namanya mirip.
  - `/konverter/` dan `/diff/` kini stub redirect (`meta refresh` + canonical) agar bookmark lama tidak rusak. Katalog root diperbarui.
  - **`studio` (Image Studio) baru** — shell bertab menyatukan `imgtool` · `meme` · `ascii` · `palette` (tiap alat dimuat lazy via iframe). App aslinya tetap bisa diakses langsung.
  - **`wellness` baru** — shell bertab menyatukan `sehat` · `habit` · `pomodoro` (lazy iframe).
  - **`islamic` + Zakat**: kalkulator zakat di-port jadi `islamic/zakat.php` bertema Islamic (navy/gold, Cinzel) dan ditambahkan sebagai tab di nav islamic. `/zakat/` standalone kini **di-redirect** ke `/islamic/zakat.php` (menghentikan duplikasi agar tidak drift — logika & field kedua salinan sudah identik; `islamic/zakat.php` jadi kanonik, tidak diubah).
  - **`brand.js`**: brand-bar otomatis disembunyikan saat halaman dimuat di dalam iframe (deteksi `self !== top`) agar tidak ada bar ganda di suite shell (studio/wellness); sinkronisasi tema tetap jalan lewat `localStorage`.
  - **`studio` → Creative Studio**: `paint` (pixel art) &amp; `music-instruments` (studio musik) ditambahkan sebagai tab (lazy iframe). Jadi: gambar · meme · ASCII · warna · lukis · musik.
  - **`devformat` + Vault**: `codevault` (snippet manager, backend PHP) ditambahkan sebagai tab "Vault" (lazy iframe).
  - **`codevault` → integrasi penuh ke `devformat` (native, bukan iframe lagi)**: seluruh frontend CodeVault (grid snippet, modal tambah/edit/view, hapus, search, toast, auth token) dilebur ke tab **Vault** di `/devformat/`, memakai design token theme.css yang sama (menyatu dengan tab lain); jQuery 3.7.1 ditambahkan ke devformat (dibutuhkan CodeVault). **Backend tidak diubah**: endpoint tetap `/codevault/api.php`, autentikasi tetap header `X-Auth-Token` (token di `localStorage` `codevault.token`), data tetap `codevault/snippets_data.json` yang dilayani `api.php` (request `/devformat/` → `/codevault/api.php` = same-origin). `devformat` kini mendukung deep-link `?tab=<json|b64|url|jwt|diff|vault>`. `/codevault/index.html` jadi stub redirect ke `/devformat/?tab=vault`; `codevault/tw.css` + entri build Tailwind dihapus. Folder `codevault/` tetap menyimpan `api.php` + `.htaccess` + `snippets_data.json` + `config.sample.php` (tidak disentuh).
  - **`waktu` baru (Waktu & Kalender)**: shell bertab menyatukan `waktukita` (dashboard jam/cuaca/adzan) · `calendar` (kalender Nusantara) · `calendar/agecalc.php` (kalkulator usia), tiap alat via lazy iframe.
  - App asli (`paint`, `music-instruments`, `waktukita`, `calendar`) tetap bisa diakses langsung; katalog root dirapikan. (`codevault` kini redirect — frontend-nya native di `/devformat/`.)

### Fixed
- **Aksesibilitas — nama untuk kontrol ikon + alt gambar**: dari audit a11y/keamanan/performa se-situs, 5 perbaikan aman: `aria-label="Tutup"` pada tombol-X modal `asetku` (`#btn-close-modal`) dan `devformat` (`#modal-close`, `#view-close`), serta `alt` pada dua `<img>` pratinjau `imgtool` (`#pv-src`, `#pv-out`). Audit juga memastikan **tak ada** celah keamanan dari pola ini (0 `target="_blank"` tanpa `noopener`, 0 link `http://`, semua subresource CDN sudah ber-SRI); script jQuery sinkron di `<head>` sengaja dibiarkan (men-`defer` akan memecah script inline yang memakai `$`).
- **calc (Programmer)**: tombol digit `0` tidak berfungsi. Click handler membaca `data-action` via jQuery `.data()` yang meng-coerce string `"0"` jadi angka `0`, lalu guard `if (!action) return;` menganggapnya falsy dan langsung keluar — jadi `0` serta angka seperti `10`, `100`, `200` tak bisa diketik. Guard diganti cek absen eksplisit (`undefined` / `null` / `''`), selaras dengan `handleStdAction` dan handler base-update. ([#23](https://github.com/Rebornian48/rebornian48.my.id/pull/23))

### Added
- **Metadata `<head>` se-situs (SEO + social) + favicon** — tiap halaman entry (32 halaman) kini punya `<meta name="description">` unik (Bahasa Indonesia, sesuai fungsi app), tag **Open Graph** (`og:type/site_name/title/description/url/image`) + **Twitter Card** (`summary_large_image`), dan `<link rel="icon">` SVG. Aset baru: `assets/favicon.svg` (mark petir brand, gradient pink→ungu) + `assets/og-default.png` (kartu share 1200×630). Semuanya aditif (hanya tag `<head>`) — tidak mengubah tampilan/logika app. Dari audit kualitas: tak ada link internal rusak, 11/11 `tw.css` segar, tak ada aset orphan.
- **`sitemap.xml` + `robots.txt`** — melengkapi fondasi SEO: `sitemap.xml` mendaftar 32 URL kanonik (stub redirect geocalc/konverter/diff/zakat/codevault & file backend dikecualikan; `lastmod` + `changefreq` + `priority`), `robots.txt` mengizinkan semua crawler dan menunjuk ke sitemap. Keduanya file baru di root. Ditambah generator `tools/sitemap/generate.mjs` (Node murni, tanpa dependency; mode `--check`) biar `sitemap.xml` gampang diregen tiap nambah/hapus app — output diverifikasi identik dengan yang di-commit.
- **SRI untuk script CDN `qr/`** — `qrcode-generator@1.4.4` + `jsqr@1.4.0` (jsDelivr) kini pakai `integrity` (sha384) + `crossorigin="anonymous"`, selaras dengan script CDN lain yang sudah ber-SRI. Hash diverifikasi lolos di browser (qrcode & jsQR tetap termuat).
- **`sejarah-indonesia` baru (Peta linimasa sejarah Indonesia)** — mini-app peta interaktif berbasis D3 (prasejarah → Desember 2026): geser/putar timeline, filter per zaman/tema/kota/kata kunci, ikuti kronologi satu kerajaan. Diangkat dari artifact Claude jadi halaman repo; di-wire ke brand-bar (`/assets/brand.js` `data-app="sejarah-indonesia"`) + theme `rebornian.theme` (via `light-dark()` + `[data-theme]`), layout `body{display:flex;flex-direction:column}` + `#app{flex:1}` agar pas di bawah brand-bar. D3 dari cdnjs diberi SRI. Data statik: `peta.js` (geometri Natural Earth) · `peristiwa.js` · `tambahan.js` · `wikipedia-id.js`. Ditambahkan sebagai kartu **Sejarah** di katalog root.
- **Kartu "Data & Tools JKT48" di katalog root** — menautkan keluar ke subdomain `https://jkt48.rebornian48.my.id` (tools fan JKT48 ada di repo terpisah; lihat `idea-jkt48-fantools.md`).
- **12 mini-app baru** (client-side, ikut design system waktukita: token `theme.css`, brand-bar `/assets/brand.js`, theme toggle `rebornian.theme`). Semua diproses di browser — aman untuk static hosting.
  - `qr` — QR Studio: buat QR dari teks/URL/WiFi/vCard/email/telp (warna + koreksi error, export PNG/SVG) & baca balik dari gambar/kamera (qrcode-generator + jsQR via jsDelivr).
  - `konverter` — konversi satuan (panjang, massa, suhu, luas, volume, kecepatan, waktu, data) + mata uang dengan kurs editable (offline, basis IDR).
  - `zakat` — kalkulator zakat mal, penghasilan, emas/perak, perdagangan & fitrah (nisab 85g emas, kadar 2,5%, harga emas/beras editable).
  - `devformat` — JSON pretty/minify/sort-key + validasi, encode/decode Base64 (unicode-safe) & URL, decoder JWT (header/payload + cek exp).
  - `palette` — color builder: shade/tint, skema harmoni (komplementer/analog/triadik/split), generator gradient CSS, klik-salin.
  - `pomodoro` — timer fokus dengan ring countdown, siklus fokus/istirahat (panjang tiap 4 sesi), auto-lanjut, bunyi WebAudio + Notification.
  - `imgtool` — Image Tool: kompres, resize (lebar/tinggi maks) & konversi JPG/WEBP/PNG dengan slider kualitas + indikator hemat ukuran.
  - `diff` — bandingkan dua teks via LCS: baris ditambah/dihapus, opsi abaikan spasi & kapital, tukar A↔B, statistik.
  - `sehat` — BMI + berat ideal, kebutuhan kalori (BMR/TDEE Mifflin-St Jeor + target diet), target minum air harian.
  - `habit` — habit tracker LocalStorage: centang harian, streak 🔥, rekap 7 hari, import/export JSON.
  - `meme` — meme generator: unggah gambar, teks atas/bawah (wrap + outline), atur font & warna, unduh PNG.
  - `ascii` — konverter gambar → ASCII art: atur lebar, set karakter, invert, salin / unduh .txt / PNG.
- **landing**: 12 tile baru di tools grid (urut A–Z, `support` tetap terakhir) — total 28 tile.
- **idea-jkt48-fantools.md**: catatan ide tools fan JKT48 (dibangun terpisah di repo lain, disimpan untuk referensi).

## 2026-08-19

### Added
- **11 mini-app baru** dari `miniapps.zip` diintegrasikan dengan brand-bar shared (`/assets/brand.js`) supaya cross-app theme toggle sync ke `rebornian.theme`. ([#12](https://github.com/Rebornian48/rebornian48.my.id/pull/12))
  - `devkit` — hub tools ID (Cek NIK + GenderSense sudah include, sekaligus menggantikan `cek_nik` + `cek_gender` yang di-skip dari zip)
  - `islamic` — Al-Quran (EQuran.id) + Doa & Dzikir + Jadwal Shalat, plus sub-routes `islamic/imsakiyah.php` (dari `ismakiyah`) dan `islamic/waktu-shalat.php` (dari `clock2` — multi-metode kiblat MWL/Gulf/Egyptian + cari 500+ kota worldwide)
  - `calendar` — Kalender Nusantara (Masehi × Hijriah × Cina × Jawa, pancawara, neptu, pranata mangsa)
  - `calc` — Kalkulator programmer (DEC/BIN/HEX/OCT) + scientific
  - `asetku` — Personal finance tracker (net worth, distribusi, import/export)
  - `notepad` — LocalStorage editor (undo/redo, find/replace, autosave, export .TXT/.MD/.HTML)
  - `paint` — Pixel Studio (brush, layer, zoom, palette)
  - `music-instruments` — 5 virtual instrument (piano, guitar, drum, violin, trumpet)
  - `randomizer` — 10-in-1 game/tools suite (Coin Flip, Dice, Random Number, Password, Cards, Seat Picker, dll)
  - `tuang-sadayana` — Widget rehat sejenak (cangkir teh + quote)
- **landing**: 11 tile baru di tools grid (16 total setelah agecalc di-merge ke calendar).
- **support**: mini-app baru `/support/` — donation hub (Saweria, Trakteer, Karyakarsa, Sociabuzz, Tako, Nih Buat Jajan) + slot ad banner + thanks card. Footer year via PHP. ([#8](https://github.com/Rebornian48/rebornian48.my.id/pull/8))
- **landing**: card `support` (tag "Dukungan") tambah di tools grid. ([#9](https://github.com/Rebornian48/rebornian48.my.id/pull/9))

### Changed
- **waktukita**: swap nav ke pattern brand-nav choropleth-style — `rebornian48 / waktukita` + Live chip + theme toggle + Semua Tools. Hilangkan anchor Waktu/Cuaca/Adzan/Lokasi + CTA Perbarui. Padding horizontal pindah ke `.shell`. ([#6](https://github.com/Rebornian48/rebornian48.my.id/pull/6))
- **geocalc, basajawatools, codevault**: unify design ke waktukita/choropleth family — pakai `/assets/theme.css` tokens (pink `#ff3b6b` accent, cream `#f5f2ec` bg), font Plus Jakarta Sans + JetBrains Mono, cards + tabs pakai offset "pop" shadow style, buang palette lokal (Syne/orange, gold/cream, tailwind dark). Fungsi + IDs tidak berubah. ([#5](https://github.com/Rebornian48/rebornian48.my.id/pull/5))
- **choropleth**: align tema ke waktukita sebagai source of truth. ([#4](https://github.com/Rebornian48/rebornian48.my.id/pull/4))
- **11 miniapps**: pulled toward waktukita palette via shared shim `/assets/miniapp-restyle.css` (v2 non-aggressive — cuma unify font + alias legacy tokens; body paint per app tidak diganggu). ([#13](https://github.com/Rebornian48/rebornian48.my.id/pull/13), softened di [#14](https://github.com/Rebornian48/rebornian48.my.id/pull/14))
- **agecalc + calendar merged**: `agecalc/index.php` → `calendar/agecalc.php` dengan pill nav switcher (Kalender ↔ Kalkulator Usia). Folder `/agecalc/` dihapus, tile landing dikonsolidasi. ([#14](https://github.com/Rebornian48/rebornian48.my.id/pull/14))
- **refactor**: pindahkan per-app CSS/JS ke `/assets/` — `waktukita/styles.css` → `assets/waktukita.css`, `waktukita/dashboard.js` → `assets/waktukita.js`, `choropleth/choropleth.js` → `assets/choropleth.js`. ([#11](https://github.com/Rebornian48/rebornian48.my.id/pull/11))

### Fixed
- **waktukita**: cache-bust `styles.css?v=2` supaya browser/CDN fetch ulang selector brand-nav baru — sebelumnya render vertikal stacking karena CSS stale. ([#7](https://github.com/Rebornian48/rebornian48.my.id/pull/7))
- **rehat + agecalc blank di production**: PHP `require_once $_SERVER['DOCUMENT_ROOT'] . '/assets/theme.php'` fatal error karena file tidak ada di repo → output halted setelah brand-bar. Removed the two require_once lines.
- **brand-bar shrink di flex parent**: `.r48-bar` sebelumnya shrink jadi pill kecil di app yang pakai `body{display:flex;align-items:center}` (rehat, agecalc). Tambah `width:100% + align-self:stretch + flex-shrink:0`. ([#15](https://github.com/Rebornian48/rebornian48.my.id/pull/15))
- **shim v1 broke dark-native apps**: awal shim force `body{background;color !important}` bikin randomizer + devkit invisible (cards dark + text light dipaksa ke cream bg). v2 drop body override, cuma unify font + token aliases. ([#14](https://github.com/Rebornian48/rebornian48.my.id/pull/14))

### Skipped (redundan)
- `clock` (jam analog+digital) — sudah tercakup di `waktukita` (jam lokal) dan `islamic/waktu-shalat` (jam analog + shalat)
- `year_progress` — sudah ada di `waktukita` (section Year Progress penuh) dan `islamic/waktu-shalat`
- `cek_gender` (GenderSense standalone) — sudah include di `devkit`
- `cek_nik` (Cek NIK standalone) — sudah include di `devkit`
- `ismakiyah` (standalone) & `clock2` (standalone) — di-merge sebagai sub-route di `/islamic/` supaya semua urusan Islami satu pintu

## 2026-08-18

### Added
- **basajawatools**: mini-app baru — Walikan Ngalam, Dagadu Jogja, transliterasi Aksara Jawa. ([#2](https://github.com/Rebornian48/rebornian48.my.id/pull/2))
- **codevault**: mini-app baru — snippet manager dengan PHP API backend. ([#2](https://github.com/Rebornian48/rebornian48.my.id/pull/2))
- **geocalc**: mini-app baru — kalkulator geometri 2D & 3D dengan preview SVG. ([#2](https://github.com/Rebornian48/rebornian48.my.id/pull/2))
- **assets**: `brand.css` + `brand.js` shared brand bar (auto-inject r48 bar lintas app). ([#2](https://github.com/Rebornian48/rebornian48.my.id/pull/2))

## 2026-08-17

### Added
- **waktukita**: initial mini-app — jam lokal, cuaca real-time (Open-Meteo), jadwal adzan (Kemenag RI via Aladhan), peta lokasi Leaflet.
- **choropleth**: initial mini-app — peta 38 provinsi Indonesia + upload CSV/Excel + neraca produksi + export SVG/PNG.
- **landing**: `index.html` root sebagai gallery mini-apps.
- **assets/theme.css**: shared design tokens (light + dark + view transition).
- **DEPLOY.md**: panduan Hostinger shared hosting.

### Changed
- **all**: unify design system across apps — waktukita jadi standard. ([#1](https://github.com/Rebornian48/rebornian48.my.id/pull/1))

### Removed
- **git**: exclude `assets/json/` dari git (geojson besar upload manual ke Hostinger).

[Unreleased]: https://github.com/Rebornian48/rebornian48.my.id/compare/main...HEAD
