# Komparasi: 95 tools rencana vs. tools yang sudah ada di situs

Dokumen ini membandingkan **95 tools** di `tools-inventory.md` dengan tools/mini-app
yang **sudah ada** di `rebornian48.my.id` (per 28 Desember 2026). Tujuannya: sebelum
membangun, tandai mana yang sudah ada supaya tidak membuat duplikat (situs ini memang
sengaja dirawat bebas-duplikat — lihat `CHANGELOG.md`), dan catat **beda**-nya.

Dibuat dengan mempelajari langsung isi tiap folder/suite di repo:
`studio`, `wellness`, `asetku`, `basajawatools`, `calc`, `waktu`, `choropleth`,
`sejarah-indonesia`, `devformat` (+`codevault`), `devkit`, `islamic`, `notepad`,
`randomizer`, `support`.

## Legenda status

| Tanda | Arti |
|---|---|
| 🟢 **ADA** | Fungsi inti sudah ada di suite yang jalan sekarang. Jangan dibangun ulang. |
| 🟡 **SEBAGIAN** | Ada yang mirip, tapi beda cakupan/fokus. Perlu keputusan: pakai ulang, tautkan, atau lengkapi. |
| ⚪ **BARU** | Belum ada di situs. Perlu dibangun. |

## Ringkasan angka

| Kategori | Jumlah | 🟢 ADA | 🟡 SEBAGIAN | ⚪ BARU |
|---|---|---|---|---|
| PDF | 15 | 0 | 0 | 15 |
| Gambar | 18 | 0 | 3 | 15 |
| Video & Audio | 17 | 0 | 0 | 17 |
| Konverter | 6 | 0 | 1 | 5 |
| Teks & Data | 22 | 4 | 1 | 17 |
| Sehari-hari | 17 | 4 | 4 | 9 |
| **Total** | **95** | **8** | **9** | **78** |

- **8 sudah ada penuh** → jangan duplikat.
- **9 sebagian** → butuh keputusan de-duplikasi (lihat bagian akhir).
- **78 benar-benar baru** → inti pekerjaan membangun.

---

## Peta tool yang SUDAH ADA (8 penuh + 9 sebagian)

### 🟢 Sudah ada penuh (8)

| Tool rencana | Sudah ada di | Beda / catatan |
|---|---|---|
| `json-formatter` (Rapikan JSON) | **devformat → tab JSON** | devformat sudah rapikan/minify/validasi JSON. Spec baru menambah "tampilan pohon" opsional — itu peningkatan, bukan tool baru. |
| `base64-text` (Base64 Teks) | **devformat → tab Base64** | Sudah encode/decode Base64. Spec minta varian URL-safe + aman non-Latin — peningkatan kecil. |
| `url-encode` (Encode/Decode URL) | **devformat → tab URL** | Sudah ada. Spec minta tambahan "urai query jadi tabel" — peningkatan. |
| `diff-checker` (Cek Perbedaan Teks) | **devformat → tab Diff** (+ `/diff` redirect) | Sudah bandingkan teks (LCS). Spec minta mode per-kata & berdampingan — peningkatan. |
| `password-generator` (Pembuat Kata Sandi) | **randomizer → Password** | Sudah ada. Spec minta mode frasa-sandi + ukuran entropi — peningkatan. |
| `random-picker` (Pengacak) | **randomizer** (Coin, Dice, Random Number, Seat Picker, Cards) | Fungsi inti acak sudah lengkap. Spec minta "roda putar" nama + bagi kelompok — peningkatan. |
| `unit-converter` (Konverter Satuan) | **calc → Unit Converter** (termasuk Data digital) | Sudah ada. Spec minta satuan lokal (ons, kuintal, are, tumbak) — peningkatan. |
| `age-calculator` (Kalkulator Umur) | **waktu → Kalkulator Usia** (agecalc) | Sudah ada penuh. |

### 🟡 Sebagian — mirip tapi beda fokus (9)

| Tool rencana | Mirip dengan | Beda utama | Usul |
|---|---|---|---|
| `compress-image` (Kompres Gambar) | **studio → imgtool** (kompres/konversi) | Spec: batch banyak file + **mode target ukuran (≤200 KB)** + UPNG utk PNG. imgtool belum tentu punya target-size & batch. | Lengkapi di studio, atau bangun di suite Gambar lalu tautkan. |
| `image-converter` (Konverter Gambar) | **studio → imgtool** (konversi) | Spec: 1 tool banyak format termasuk **HEIC (heic2any)**, AVIF, SVG→raster, deteksi format otomatis. imgtool lebih terbatas. | Lengkapi/ganti mesin imgtool, hindari 2 konverter gambar. |
| `image-filter` (Filter Gambar) | **studio** (kreatif gambar) | studio belum punya filter kecerahan/kontras/saturasi/HP/invert sebagai 1 tool. | BARU, taruh di studio atau suite Gambar. |
| `color-picker` (Ambil Warna & Palet) | **studio → palette** | palette = palet & gradient. Spec: klik foto ambil warna + palet dominan dari gambar. Tumpang tindih sebagian. | Satukan ke palette biar tak dobel alat warna. |
| `color-converter` (Konverter Warna) | **studio → palette** | HEX/RGB/HSL/HSV/CMYK + cek kontras WCAG. palette lebih ke palet visual. | Bisa jadi mode di palette, atau tool kecil di Sehari-hari. |
| `find-and-replace` (Cari & Ganti) | **notepad** (find/replace) | notepad = editor; spec = tool cari-ganti teks + regex + hitung pengganti. | Pakai ulang modul; atau tool kecil di Teks & Data. |
| `countdown-timer` (Timer & Stopwatch) | **wellness → pomodoro** | pomodoro = fokus 25/5. Spec: timer bebas + bunyi + stopwatch lap + jalan lintas-tab. | BARU (beda tujuan), taruh di Sehari-hari. |
| `timezone-converter` (Konverter Zona Waktu) | **waktu → waktukita** (jam/peta) | waktukita = dashboard jam lokal. Spec: 1 waktu di banyak kota (WIB/WITA/WIT + kota lain). | BARU, taruh di Sehari-hari/Waktu. |
| `date-difference` (Selisih Tanggal) | **waktu → agecalc** (umur) | agecalc = umur dari 1 tanggal. Spec: selisih 2 tanggal + hari kerja + libur nasional. | Satu modul `dateDiff` dipakai bareng agecalc. |

> Catatan QR: dulu ada folder `qr/` tapi **sudah dihapus** (lihat `CHANGELOG.md`/`README.md`).
> Jadi `qr-code-generator` & `qr-code-reader` sekarang dihitung **BARU**.

---

## Rincian per kategori (status tiap tool)

### PDF (15) — semuanya ⚪ BARU
`merge-pdf`, `compress-pdf`, `sign-pdf`, `split-pdf`, `organize-pdf`, `watermark-pdf`,
`number-pdf-pages`, `pdf-to-text`, `flatten-pdf`, `grayscale-pdf`, `remove-pdf-metadata`,
`pdf-2-up`, `crop-pdf`, `pdf-images`, `text-to-pdf`.
Tidak ada tool PDF di situs saat ini. Butuh pdf-lib + pdf.js + JSZip + fontkit.

### Gambar (18) — ✅ DIBANGUN (suite `/gambar/`, 15/18; 1 ditunda, 2 di Konverter)
> **Status:** Fase 4 selesai. **15 alat dibangun native** di `/gambar/` (shell bersama
> `assets/suite.*`, semua Canvas tanpa unggah; orientasi EXIF dijaga via
> `createImageBitmap({imageOrientation:'from-image'})`, HEIC via `heic2any`): **Kompres**
> (JPG/WebP, kualitas atau **target KB** via pencarian biner, batas sisi, ZIP), **Ubah Ukuran**
> (px/persen, kunci rasio, preset IG/Story/YouTube/WA, downscale bertahap), **Potong & Bentuk**
> (persegi/**lingkaran**/**sudut bulat**, seret-pilih area + rasio preset — menggabung
> `crop-image`+`circle-crop`+`rounded-corners`), **Putar & Cermin**, **Filter** (kecerahan/
> kontras/saturasi/rona/kabur + hitam-putih/balik, pratinjau), **Blur/Pixelate Area**,
> **Watermark** (teks/logo, 9 posisi/tile), **Tambah Bingkai**, **Gabung Gambar**, **Pecah jadi
> Grid** (→ZIP), **Bingkai Mockup** (gradasi/bayangan/browser-HP), **Hapus Data EXIF** (buang
> APP1/APP13/APP14 dari byte JPEG tanpa encode ulang + tampilkan GPS/kamera/tanggal yang dihapus),
> **Ambil Warna & Palet** (klik → HEX/RGB + palet dominan — menyatukan niat `color-picker`),
> **Buat Favicon** (`.ico` 16/32/48 ditulis sendiri + PNG 180/192/512 + `site.webmanifest` +
> snippet HTML, ZIP), **Gambar ⇄ Base64** (dua arah; beda dari devformat yang Base64 **teks**).
> **Tanpa library vendor baru** (pakai ulang `heic2any` + `JSZip`). `compress-image`/`image-filter`
> yang tadinya 🟡 dibangun di sini; `studio/imgtool` tetap kompres cepat 1 gambar (tak dobel).
>
> **Ditunda:** `remove-background` (hapus latar otomatis) — butuh model AI (onnxruntime-web +
> bobot U²-Net/RMBG ~50 MB; host model bukan allowlist) & pertimbangan lisensi. Akan diajukan
> sebagai keputusan tersendiri (pola seperti ffmpeg). **Di kategori lain:** `image-converter`
> sudah dibangun di `/konverter/` (bukan diduplikasi di Gambar).
> Diverifikasi Playwright (fixture nyata PNG/JPG + JPEG ber-EXIF buatan): 15 kartu; kompres 2/2,
> resize→100×75, putar, filter, bingkai, gabung, pecah-grid (ZIP), hapus-EXIF mendeteksi &
> menghapus `TESTCAM`, ambil-warna HEX+8 chip, favicon ZIP, Base64, potong (persegi+lingkaran) &
> blur (blur+pixelate) via drag, mockup; pencarian "watermark"→1; **0 error konsol**.

Rincian status asal:
🟡→✅ `compress-image`, `image-filter`, `color-picker` — dibangun native di `/gambar/`.
🟡→✅ `image-converter` — dibangun di `/konverter/` (tak diduplikasi di Gambar).
⚪→✅ `resize-image`, `crop-image`+`circle-crop`+`rounded-corners` (1 alat Potong & Bentuk),
`blur-image`, `remove-exif`, `make-favicon`, `mockup-frame`, `image-base64`, `rotate-flip-image`,
`watermark-image`, `add-border`, `join-images`, `split-image`.
⚪ ditunda: `remove-background` (model AI ~50 MB + lisensi).

### Video & Audio (17) — semuanya ⚪ BARU
`compress-video`, `trim-video`, `extract-audio`, `mute-video`, `resize-video`,
`video-speed`, `rotate-video`, `video-frames`, `reverse-video`, `trim-audio`,
`join-audio`, `audio-volume`, `audio-speed`, `compress-audio`, `audio-waveform`,
`voice-recorder`, `screen-recorder`.
Butuh ffmpeg.wasm (~30 MB, lazy) + Web Audio + MediaRecorder. Berat di HP.

### Konverter (6) — ✅ DIBANGUN LENGKAP (suite `/konverter/`, 6/6)
> **Status:** Fase 3 selesai. 6 alat dibangun native di `/konverter/` (shell bersama
> `assets/suite.*`): **Konverter Gambar** (HEIC via `heic2any` + WebP/AVIF/PNG/JPG/GIF/BMP/
> SVG → JPG/PNG/WebP, batch + ZIP), **Gambar ke PDF** (`pdf-lib`), **PDF ke Gambar** (`pdf.js`,
> 72/150/300 dpi + ZIP), **Video ke MP4** (H.264/AAC), **Konverter Audio** (MP3/WAV/OGG/M4A/
> FLAC, batch + ZIP), **Video ke GIF** (palet 1-lintasan). `image-converter` dibuat native di
> sini (bukan di imgtool) sebagai konverter format banyak-file + HEIC; `studio/imgtool` tetap
> kompres/resize cepat 1 gambar (tak ada 2 konverter sama fungsi).
>
> **Infrastruktur ffmpeg (keputusan: CDN single-thread):** 3 alat media pakai pemuat bersama
> `assets/ffmpeg.js` (`window.RFFmpeg`). Core `@ffmpeg/core` 0.12.10 single-thread (~31 MB)
> diambil dari **CDN jsDelivr via `toBlobURL`** (blob same-origin → bypass CORS, **tanpa header
> COOP/COEP**, tanpa 31 MB di git); loader kecil `@ffmpeg/ffmpeg` UMD + worker + `@ffmpeg/util`
> di-self-host di `assets/vendor/ffmpeg/` (worker wajib same-origin). Pemuat ini akan dipakai
> ulang oleh kategori **Video & Audio (17)**.
> Diverifikasi Playwright end-to-end (fixture nyata 2 PNG + PDF 3 hal + MP4/MP3 ffmpeg): 6 kartu;
> gambar 2/2, gambar→PDF, PDF→3 gambar, video→MP4, audio→OGG/FLAC, video→GIF semua benar; 0 error konsol.

Rincian status asal:
🟡→✅ `image-converter` — dibangun native di `/konverter/` (bukan imgtool).
⚪→✅ `pdf-to-image`, `image-to-pdf`, `video-to-mp4`, `audio-converter`, `video-to-gif` — dibangun native (3 terakhir via ffmpeg.wasm).

### Teks & Data (22) — ✅ DIBANGUN (suite `/teks/`)
> **Status:** Fase 1 selesai. 18 alat baru dibangun native di `/teks/` (peluncur grid +
> deep-link `#<slug>`); 4 alat 🟢 (JSON, Base64, URL, Diff) ditautkan ke devformat tanpa
> duplikat. `find-and-replace` dibuat sebagai alat mandiri (notepad hanya editor).
> Library Markdown (`marked`+`DOMPurify`) di-self-host di `/assets/vendor/`.
> Diverifikasi Playwright: 22 kartu, 6 grup, semua alat uji benar, 0 error konsol.

Rincian status asal:
🟢 `json-formatter`, `base64-text`, `url-encode`, `diff-checker` (semua di devformat).
🟡 `find-and-replace` (↔ notepad).
⚪ `word-counter`, `csv-to-json`, `json-to-csv`, `case-converter`,
`remove-duplicate-lines`, `markdown-to-html`, `markdown-to-pdf`, `regex-tester`,
`text-to-speech`, `sort-lines`, `clean-text`, `text-to-slug`, `lorem-ipsum`,
`html-entities`, `hash-generator`, `uuid-generator`, `unix-timestamp`.

### Sehari-hari (17) — ✅ DIBANGUN (suite `/sehari-hari/`)
> **Status:** Fase 2 selesai. 13 alat dibangun native di `/sehari-hari/` (peluncur grid +
> deep-link `#<slug>`, di atas shell bersama `assets/suite.*`); 4 alat 🟢
> (password/pengacak/satuan/umur) ditautkan ke Randomizer/Calc/Waktu tanpa duplikat.
> 4 alat yang tadinya 🟡 dibuat native karena beda tujuan: `countdown-timer` (timer bebas +
> stopwatch lap, bukan pomodoro 25/5), `timezone-converter` (1 waktu di banyak zona, bukan
> dashboard waktukita), `color-converter` (konverter nilai + kontras WCAG, bukan palet
> visual palette), `date-difference` (selisih + hari kerja, bukan agecalc umur).
> Library `qrcode-generator`/`jsQR`/`JSZip` di-self-host di `/assets/vendor/` (lazy).
> Diverifikasi Playwright: 17 kartu, 13 native build tanpa error, uji fungsional benar, 0 error konsol.

Rincian status asal:
🟢 `password-generator` (randomizer), `random-picker` (randomizer),
`unit-converter` (calc), `age-calculator` (waktu) — **ditautkan, tidak diduplikasi**.
🟡→✅ `countdown-timer`, `timezone-converter`, `color-converter`, `date-difference`
— dibangun native (beda fokus dari tool yang ada).
⚪→✅ `qr-code-generator`, `qr-code-reader`, `invoice-generator`, `zip-files`,
`unzip-files`, `percentage-calculator`, `loan-calculator`, `aspect-ratio-calculator`,
`tip-calculator` — dibangun native.

---

## Catatan arsitektur (agar "sesuai dengan desain")

Situs ini **statis** (HTML/PHP + `assets/theme.css` + brand-bar `assets/brand.js`),
di-host statis, **tanpa build step untuk halaman**. Rencana aslinya menyarankan Astro+React —
itu **tidak dipakai** karena bertabrakan dengan pola situs. Tools baru dibangun sebagai
halaman statis vanilla (Canvas/JS + library dari CDN ber-SRI), ikut:

- Token `assets/theme.css` (pink-red `#c2185b`, radius, shadow `4px 4px 0`, dark/light).
- Brand-bar otomatis: `<link rel="stylesheet" href="/assets/brand.css">` +
  `<script src="/assets/brand.js" data-app="…" defer>`.
- LocalStorage pola `rebornian.*`.
- Pola **suite** (seperti `studio`/`devformat`/`randomizer`): tool sejenis disatukan ke
  satu halaman dengan peluncur + tampilan per-tool, bukan 95 folder terpisah.
- Semua proses **di perangkat, tanpa unggah** (sudah jadi nilai jual situs).

## Keputusan de-duplikasi yang perlu diambil sebelum membangun

1. **8 tool 🟢** → jangan dibangun ulang; cukup tautkan dari katalog/kategori.
2. **9 tool 🟡** → pilih per tool: (a) pakai/tautkan yang ada, (b) lengkapi yang ada
   sesuai spec, atau (c) bangun baru di suite kategori.
3. **Konverter gambar & kompres gambar** sebaiknya satu mesin saja (jangan ada 2 di
   studio dan di suite Gambar/Konverter).

_Dokumen hidup. Diperbarui saat tiap kategori dibangun._
