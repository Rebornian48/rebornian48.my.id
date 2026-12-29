# Tools yang sama atau mirip

**Status (28 Desember 2026): duplikat dan tiga grup yang mirip sudah digabung.** Dari 132 tools di 100tools.live, situs kita punya **95 tools**. Tools mirip lainnya tetap terpisah dan dicatat di bawah sebagai kandidat.

## Sudah digabung: sama persis, beda format

Setiap grup jadi satu tool dengan satu mesin. Pilihan format ada di dalam tool. Halaman per format (misalnya `/heic-to-jpg`) hanya halaman SEO opsional yang membuka tool gabungan dengan format sudah terisi. Daftar lengkapnya ada di `tools-inventory.md`.

| Grup | Tool kita | Tools asli yang digabung | Jumlah |
|---|---|---|---|
| A | **Konverter Audio** (`audio-converter`) | Audio Converter, WAV ke MP3, M4A ke MP3, OGG ke MP3, FLAC ke MP3, MP3 ke WAV, MP3 ke OGG | 7 → 1 |
| B | **Ambil Audio dari Video** (`extract-audio`) | Extract Audio, MP4 ke MP3, MP4 ke WAV | 3 → 1 |
| C | **Video ke MP4** (`video-to-mp4`) | Video ke MP4, MOV ke MP4, WebM ke MP4, MKV ke MP4, AVI ke MP4, GIF ke MP4 | 6 → 1 |
| D | **Konverter Gambar** (`image-converter`) | HEIC ke JPG/PNG, WebP ke PNG/JPG, PNG ke JPG, JPG ke PNG, JPG/PNG ke WebP, AVIF ke JPG/PNG, GIF ke PNG, BMP ke JPG, SVG ke PNG/JPG | 14 → 1 |
| E | **Gambar ke PDF** (`image-to-pdf`) | JPG, PNG, HEIC, WebP ke PDF | 4 → 1 |
| F | **PDF ke Gambar** (`pdf-to-image`) | PDF ke JPG, PNG, WebP | 3 → 1 |
| G1 | **Pisah & Ambil Halaman PDF** (`split-pdf`) | Pisah PDF, Ambil Halaman PDF | 2 → 1 |
| G2 | **Atur & Putar Halaman PDF** (`organize-pdf`) | Atur Halaman PDF, Putar PDF | 2 → 1 |
| | | **Subtotal** | **41 → 8** |

## Sudah digabung: mirip, digabung atas pilihanmu

| Grup | Tool kita | Tools asli yang digabung | Jumlah |
|---|---|---|---|
| H | **Filter Gambar** (`image-filter`) | Atur Gambar, Gambar Hitam Putih, Balik Warna Gambar | 3 → 1 |
| I | **Putar & Cermin Gambar** (`rotate-flip-image`) | Putar Gambar, Cermin Gambar | 2 → 1 |
| K | **Gambar ⇄ Base64** (`image-base64`) | Gambar ke Base64, Base64 ke Gambar | 2 → 1 |
| | | **Subtotal** | **7 → 3** |

132 − 41 + 8 − 7 + 3 = **95 tools**. Alamat lama setiap tool yang digabung bisa tetap dipakai sebagai halaman SEO opsional (43 alamat, lihat `tools-inventory.md`).

## Kandidat: mirip, tetap terpisah

Tools ini berbagi kode (komponen atau mesin yang sama), tapi halamannya tetap terpisah karena orang mencarinya dengan nama berbeda dan fungsinya tidak benar-benar sama.

| Grup | Tools | Kenapa mirip | Saran |
|---|---|---|---|
| J | Potong Gambar, Potong Lingkaran, Sudut Gambar Bulat | Satu mesin potong + masker | Pisah saja; bagi komponen `image-crop`. |
| K | Gambar ⇄ Base64, Base64 Teks | Semua Base64 | Pisah; teks dan gambar dipakai untuk keperluan berbeda. Berbagi fungsi encode/decode. |
| L | Hapus Data EXIF, Hapus Metadata PDF | Privasi, format beda | Pisah. |
| M | Watermark PDF, Watermark Gambar | Ide sama, format beda | Pisah; satu komponen opsi watermark. |
| N | PDF Hitam Putih, Filter Gambar (preset Hitam Putih) | Ide sama, format beda | Pisah. |
| O | Kompres Video, Ubah Rasio Video, Video ke MP4 | Semua transcode ffmpeg | Pisah; satu mesin ffmpeg dengan preset. |
| P | Kompres Audio, Konverter Audio | Kompres = konversi bitrate rendah | Pisah; Kompres Audio memanggil mesin Konverter Audio. |
| Q | Markdown ke HTML, Markdown ke PDF, Teks ke PDF | Parser dan pembuat PDF sama | Pisah. |
| R | Urutkan Baris, Hapus Baris Ganda, Bersihkan Teks, Cari & Ganti | Olah teks per baris | Pisah; modul `lineTools`. Bisa juga dibuat "Kotak Alat Teks" berisi tab, sambil tetap punya alamat masing-masing. |
| S | Ubah Huruf Besar/Kecil, Teks ke Slug URL | Slug = kebab-case | Pisah. |
| T | Kalkulator Umur, Selisih Tanggal | Selisih dua tanggal | Pisah; modul `dateDiff`. |
| U | Kalkulator Persen, Bagi Tagihan | Tip = persen | Pisah. |
| V | Ambil Warna & Palet, Konverter Warna | Konversi warna sama | Pisah. |


## Berpasangan atau sejenis beda media (bukan duplikat)

- **Bolak-balik (W):** CSV ke JSON / JSON ke CSV, ZIP / Buka ZIP, Pembuat QR / Pembaca QR.
- **Operasi sama beda media (X):** Potong Video / Potong Audio, Kecepatan Video / Kecepatan Audio, Gabung Gambar / Gabung Audio.
- **Perekam (Y):** Perekam Suara dan Perekam Layar memakai MediaRecorder yang sama.
- Putar & Cermin Gambar dan Putar Video namanya mirip tapi mesinnya beda.
