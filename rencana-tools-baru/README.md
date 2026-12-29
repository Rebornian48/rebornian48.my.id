# Rencana website kumpulan tools (dipelajari dari 100tools.live)

Dokumen ini adalah dasar untuk membangun website kumpulan tools versi kita sendiri. Isinya hasil mempelajari 100tools.live pada 28 Desember 2026, lalu disusun ulang dengan desain dan teks kita sendiri. Jangan menyalin teks, logo, ikon, atau tampilan situs itu.

## Isi folder

| File | Isi |
|---|---|
| `README.md` | Ringkasan, stack, struktur situs, urutan pengerjaan |
| `tools-inventory.md` | Tabel 95 tools kita, 43 halaman SEO opsional, dan pemetaan 132 tools asli |
| `duplicates.md` | Grup duplikat yang sudah digabung, dan kandidat yang masih terpisah |
| `spesifikasi/pdf.md` | Spesifikasi tools PDF (15) |
| `spesifikasi/gambar.md` | Spesifikasi tools gambar (18) |
| `spesifikasi/video-audio.md` | Spesifikasi tools video dan audio (17) |
| `spesifikasi/konverter.md` | Spesifikasi konverter format (6) dan halaman SEO opsional |
| `spesifikasi/teks-data.md` | Spesifikasi tools teks dan data (22) |
| `spesifikasi/sehari-hari.md` | Spesifikasi tools sehari-hari (17) |

## Ringkasan temuan

- 100tools.live punya **132 tools** di 6 kategori: PDF (17), Gambar (22), Video & Audio (17), Konverter (37), Teks & Data (22), Sehari-hari (17).
- **Semua tools jalan di browser.** File pengguna tidak pernah diunggah. Tidak ada tool yang wajib pakai server.
- Library yang dipakai situs itu (dari halaman lisensinya): React, pdf-lib, pdf.js, JSZip, ffmpeg.wasm, heic2any (libheif), onnxruntime-web dengan model hapus latar dari proyek rembg, qrcode, jsQR, marked, DOMPurify, diff, UPNG.js. Semuanya open source, jadi kita bisa memakai yang sama.
- Banyak tools sebenarnya satu fungsi dengan preset format berbeda. **Duplikat dan tiga grup yang mirip (filter gambar, putar & cermin gambar, Base64 gambar) sudah digabung: situs kita punya 95 tools**, yaitu PDF (15), Gambar (18), Video & Audio (17), Konverter (6), Teks & Data (22), Sehari-hari (17). Alamat lama tools yang digabung (misalnya HEIC ke JPG) jadi 43 halaman SEO opsional yang membuka tool gabungan. Detail di `duplicates.md`.
- Situs itu mengunci tools di balik syarat "salin link postingan X dan follow akun pembuat". Kita tidak perlu meniru itu.
- Tingkat kesulitan 95 tools kita: **60 mudah, 30 sedang, 5 sulit**. Yang sulit: Kompres PDF, Hapus Latar, Ambil Gambar dari PDF, Kompres Video, Video ke MP4.

## Jawaban singkat: bisakah kita membuatnya?

Bisa, semuanya. Tidak ada yang butuh server berbayar atau API pihak ketiga. Yang menentukan hanya waktu kerja:

- Teks, data, kalkulator, dan gambar dasar bisa selesai cepat karena hanya JavaScript dan canvas.
- PDF butuh pdf-lib dan pdf.js. Sedang.
- Video dan audio butuh ffmpeg.wasm (sekitar 30 MB, dimuat hanya saat dipakai). Sedang sampai sulit, dan lambat di HP untuk file besar.
- Hapus latar butuh model AI sekitar 50 MB yang diunduh sekali. Paling berat.

## Stack yang disarankan

| Bagian | Pilihan | Alasan |
|---|---|---|
| Kerangka situs | **Astro** dengan komponen React (atau Vite + React + pre-render) | Setiap tool jadi halaman HTML statis yang bagus untuk SEO; UI tool dimuat sebagai "island" |
| Bahasa | TypeScript | Registry tools dan preset lebih aman |
| Gaya | Tailwind CSS | Cepat, konsisten |
| PDF | pdf-lib (tulis/ubah), pdfjs-dist (baca/render), @pdf-lib/fontkit (font Unicode) | |
| Gambar | Canvas API, OffscreenCanvas di Web Worker, UPNG.js untuk kompres PNG, heic2any untuk HEIC | |
| Video & audio | @ffmpeg/ffmpeg + @ffmpeg/core, Web Audio API, MediaRecorder | |
| AI hapus latar | onnxruntime-web + model segmentasi berlisensi bebas (cek lisensi model) | |
| Lain-lain | JSZip, qrcode, jsQR, marked + DOMPurify, diff, papaparse | |
| Hosting | Hosting statis mana saja (Hostinger, Cloudflare Pages, Netlify) | Tidak butuh database |

### Catatan teknis penting

- **Muat library berat hanya saat dibutuhkan** (dynamic import). Halaman Hitung Kata tidak boleh ikut mengunduh ffmpeg.
- **Proses berat di Web Worker** supaya halaman tidak macet.
- **ffmpeg.wasm versi multi-thread butuh header COOP/COEP** (`Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Embedder-Policy: require-corp`). Di Hostinger bisa lewat `.htaccess`. Versi single-thread jalan tanpa header itu tapi lebih lambat.
- **Lisensi:** ffmpeg core berlisensi GPL dan libheif LGPL. Sediakan halaman lisensi seperti situs itu.
- **Batas ukuran file:** tampilkan peringatan untuk video besar di HP.
- **Simpan model AI dan ffmpeg di cache** (Cache Storage / service worker) supaya kunjungan kedua cepat.

## Struktur situs

```
/                       Beranda: pencarian, tools populer, daftar per kategori, tools yang di-pin
/kategori/pdf           Halaman kategori (juga gambar, video-audio, konverter, teks-data, sehari-hari)
/<slug>                 Halaman tool, misalnya /image-converter atau /merge-pdf
/<slug-format>          Halaman SEO opsional, misalnya /heic-to-jpg (membuka Konverter Gambar)
/tentang                Tentang dan cara kerja (privasi: file tidak diunggah)
/privasi                Kebijakan privasi
/lisensi                Daftar library open source
```

Setiap halaman tool berisi: judul, satu kalimat fungsi, area seret-lepas file, opsi, tombol proses, hasil + tombol unduh, FAQ singkat, dan tools terkait dari kategori yang sama.

### Registry tools

Semua tools didaftarkan di satu file, misalnya `src/data/tools.ts`. Halaman, menu, pencarian, dan sitemap dibuat dari sini. Ada dua jenis entri: **tool** (95, punya komponen sendiri) dan **pendarat** (43 halaman SEO opsional, tanpa kode sendiri).

```ts
// tool: muncul di beranda, kategori, dan pencarian
{
  slug: "image-converter",
  jenis: "tool",
  nama: "Konverter Gambar",
  kategori: "konverter",
  komponen: "ImageConverter",
  ringkas: "Ubah HEIC, WebP, AVIF, PNG, JPG, SVG ke JPG, PNG, atau WebP",
  kataKunci: ["heic", "webp", "avif", "png", "jpg", "svg", "iphone"],
  unggulan: true
}

// pendarat: halaman SEO opsional yang membuka tool di atas dengan preset
{
  slug: "heic-to-jpg",
  jenis: "pendarat",
  tool: "image-converter",
  preset: { from: "heic", to: "jpg" },
  judul: "HEIC ke JPG",
  ringkas: "Foto iPhone jadi JPG yang bisa dibuka di mana saja"
}
```

Pencarian situs tetap menemukan "heic" lewat `kataKunci`, lalu membuka Konverter Gambar. Daftar 43 pendarat ada di `tools-inventory.md`. Kalau tidak ingin halaman pendarat, hapus saja entrinya; preset tetap bisa lewat URL, misalnya `/image-converter?from=heic&to=jpg`.

## Fitur umum di semua tools

- Seret-lepas banyak file sekaligus, atau ketuk untuk memilih.
- Proses di perangkat, tanpa unggah. Tulis ini dengan jelas di setiap halaman.
- Hasil banyak file diunduh sebagai ZIP.
- Pin tools favorit (disimpan di localStorage).
- Pencarian tools di header.
- Mode gelap dan terang.
- Bahasa Indonesia dulu, bahasa Inggris menyusul.
- Analitik tanpa cookie dan tanpa data pribadi (misalnya Cloudflare Web Analytics atau Plausible).

## Desain (versi kita sendiri)

Situs itu memakai tema gelap, kartu dengan ilustrasi, dan font Host Grotesk. Kita buat identitas sendiri:

- Nama, logo, warna, dan ikon sendiri. Ikon bisa dari set open source (Lucide, Tabler).
- Warna penanda per kategori supaya mudah dibedakan.
- Kartu tool sederhana: ikon, nama, satu baris fungsi.
- Teks deskripsi ditulis ulang dengan kata-kata kita.

## Urutan pengerjaan yang disarankan

| Fase | Isi | Tools | Halaman SEO opsional |
|---|---|---|---|
| 1. Fondasi | Kerangka Astro, registry (tool + pendarat), beranda, halaman kategori, komponen seret-lepas, unduh ZIP, pencarian, pin | - | - |
| 2. Tools cepat | Semua Teks & Data (22), Sehari-hari (17), dan tools gambar berbasis canvas (17) | 56 | 7 |
| 3. Konverter gambar | Konverter Gambar, Gambar ke PDF | 2 | 18 |
| 4. PDF | pdf-lib/pdf.js: gabung, pisah & ambil, atur & putar, watermark, nomor, tanda tangan, PDF ke gambar, dll. | 14 | 5 |
| 5. Video & audio | ffmpeg.wasm di worker: potong, bisukan, ambil audio, konverter audio, video ke MP4, GIF, recorder, dll. | 19 | 13 |
| 6. Tools sulit | Hapus latar, kompres PDF, ambil gambar dari PDF, kompres video | 4 | - |
| | **Total** | **95** | **43** |

Setelah fase 2 situs sudah layak dirilis, lalu tools baru ditambahkan bertahap.

## Ide tambahan di luar 132 tools itu

Tools yang tidak ada di 100tools.live dan cocok untuk pengguna Indonesia:

- OCR gambar/PDF ke teks (tesseract.js, mendukung bahasa Indonesia).
- Terbilang angka ke kata (misalnya 1.250.000 → "satu juta dua ratus lima puluh ribu rupiah") untuk kwitansi.
- Kalkulator PPN/PPh dan konverter tanggal Hijriah.
- Kompres gambar ke ukuran target (misalnya maksimal 200 KB untuk formulir pendaftaran online).
- Ubah ukuran pas foto (3x4, 4x6) dengan latar merah/biru.
