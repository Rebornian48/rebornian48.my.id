# Spesifikasi: Konverter (6 tools)

Di 100tools.live kategori ini berisi 37 halaman. Setelah duplikat digabung, tinggal **6 tools**. Konversi audio dari video (MP4 ke MP3/WAV) pindah ke tool Ambil Audio dari Video di `video-audio.md`.

| Tool | Menggantikan | Halaman SEO opsional |
|---|---|---|
| Konverter Gambar (`image-converter`) | 14 tools | 14 |
| Gambar ke PDF (`image-to-pdf`) | 4 tools | 4 |
| PDF ke Gambar (`pdf-to-image`) | 3 tools | 3 |
| Video ke MP4 (`video-to-mp4`) | 6 tools | 5 |
| Konverter Audio (`audio-converter`) | 7 tools | 6 |
| Video ke GIF (`video-to-gif`) | 1 tool | - |

## Cara kerja halaman SEO opsional

Halaman seperti `/heic-to-jpg` tidak punya kode sendiri. Isinya judul, satu paragraf, FAQ singkat, lalu tool gabungan yang dimuat dengan preset:

```ts
// registry
{ slug: "heic-to-jpg", jenis: "pendarat", tool: "image-converter", preset: { from: "heic", to: "jpg" } }
```

- Halaman tool utama tetap jadi tujuan utama di menu dan pencarian situs. Halaman pendarat tidak tampil sebagai kartu terpisah di beranda.
- Halaman pendarat punya judul dan teks sendiri untuk kata kunci itu, dan tautan "Lihat semua format" ke tool utama.
- Kalau nanti tidak ingin halaman pendarat, cukup hapus entri `pendarat` dari registry. Tool tetap bisa dibuka dengan preset lewat parameter URL, misalnya `/image-converter?from=heic&to=jpg`.

---

## Konverter Gambar (`image-converter`) ★

- **Input:** banyak file sekaligus: HEIC, HEIF, WebP, AVIF, PNG, JPG, GIF, BMP, SVG. Format awal dideteksi otomatis dari isi file, tidak perlu dipilih.
- **Opsi:** format tujuan (JPG, PNG, WebP), kualitas (JPG/WebP), warna latar untuk area transparan saat ke JPG, ukuran keluaran untuk SVG (skala 1x-8x atau lebar px).
- **Output:** satu file atau ZIP.
- **Implementasi:**
  - HEIC/HEIF: heic2any (libheif WASM), dimuat hanya kalau ada file HEIC.
  - AVIF, WebP, BMP, GIF, PNG, JPG: `createImageBitmap` → canvas → `toBlob`. AVIF butuh browser yang mendukung; tampilkan pesan kalau gagal.
  - GIF: hanya frame pertama; beri tahu pengguna.
  - SVG: muat sebagai `Image` dari Blob URL dengan ukuran tertentu, lalu gambar ke canvas. Hati-hati SVG yang memuat font/gambar eksternal.
  - Transparansi dipertahankan untuk PNG dan WebP.
- **Kesulitan:** Sedang (karena HEIC; format lain mudah).
- **Halaman SEO opsional:** heic-to-jpg, heic-to-png, webp-to-png, webp-to-jpg, png-to-jpg, jpg-to-png, jpg-to-webp, png-to-webp, avif-to-jpg, avif-to-png, gif-to-png, bmp-to-jpg, svg-to-png, svg-to-jpg.

## Gambar ke PDF (`image-to-pdf`)

- **Input:** banyak gambar JPG, PNG, HEIC, WebP (format apa pun yang bisa dibaca Konverter Gambar).
- **Opsi:** urutan gambar (seret), ukuran halaman (sesuai gambar, A4, Letter), orientasi, margin, satu gambar per halaman.
- **Implementasi:** JPG dan PNG langsung `embedJpg` / `embedPng` di pdf-lib. Format lain diubah ke JPG/PNG lewat mesin Konverter Gambar dulu.
- **Kesulitan:** Sedang.
- **Halaman SEO opsional:** jpg-to-pdf, png-to-pdf, heic-to-pdf, webp-to-pdf.

## PDF ke Gambar (`pdf-to-image`) ★

- **Opsi:** format (JPG, PNG, WebP), resolusi (72/150/300 dpi), halaman tertentu, kualitas.
- **Implementasi:** pdf.js `page.render` ke canvas dengan skala dpi/72, `toBlob`, ZIP untuk banyak halaman.
- **Kesulitan:** Mudah.
- **Halaman SEO opsional:** pdf-to-jpg, pdf-to-png, pdf-to-webp.

## Video ke MP4 (`video-to-mp4`)

- **Input:** MOV, WebM, MKV, AVI, GIF, dan format lain yang dibaca ffmpeg.
- **Opsi:** kualitas, resolusi maksimal.
- **Implementasi:**
  - Coba dulu ganti wadah tanpa encode (`-c copy`) kalau codec sudah H.264/AAC (sering untuk MOV dan MKV). Cepat sekali.
  - Kalau tidak bisa, encode `libx264` + `aac`, dengan `-movflags +faststart` dan `-pix_fmt yuv420p` supaya bisa diputar di semua perangkat.
  - GIF: `-pix_fmt yuv420p`, pastikan lebar/tinggi genap, tanpa audio.
- **Kesulitan:** Sulit (harus menangani banyak codec; lambat di HP).
- **Halaman SEO opsional:** mov-to-mp4, webm-to-mp4, mkv-to-mp4, avi-to-mp4, gif-to-mp4.

## Konverter Audio (`audio-converter`)

- **Input:** MP3, WAV, OGG, M4A, FLAC, AAC, Opus, dll. Format awal dideteksi otomatis.
- **Opsi:** format tujuan (MP3, WAV, OGG, M4A, FLAC), bitrate, sample rate, mono/stereo.
- **Implementasi:** ffmpeg dengan `libmp3lame`, `libvorbis`, `aac`, `flac`, `pcm_s16le`. Cek dulu codec yang tersedia di build ffmpeg.wasm yang dipakai. Banyak file diproses berurutan. Ke WAV bisa juga tanpa ffmpeg (Web Audio decode + tulis WAV manual).
- **Dipakai juga oleh:** Kompres Audio (preset bitrate rendah).
- **Kesulitan:** Sedang.
- **Halaman SEO opsional:** wav-to-mp3, m4a-to-mp3, ogg-to-mp3, flac-to-mp3, mp3-to-wav, mp3-to-ogg.

## Video ke GIF (`video-to-gif`) ★

- **Opsi:** mulai/akhir, lebar, fps (10/15/20), ulang terus.
- **Implementasi:** dua langkah ffmpeg: `palettegen` lalu `paletteuse` supaya warna bagus dan ukuran kecil. Batasi durasi (misalnya ≤ 15 detik).
- **Kesulitan:** Sedang.
