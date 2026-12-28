# Spesifikasi: Gambar (18 tools)

Di 100tools.live kategori ini berisi 22 tools. Filter (3 tools), Putar & Cermin (2), dan Base64 gambar (2) sudah digabung jadi masing-masing satu tool.

Dasar semua tools: **Canvas API** (`drawImage`, `getImageData`, `toBlob`). Proses banyak file di Web Worker dengan `OffscreenCanvas` dan `createImageBitmap`.

Komponen bersama:

- `ImageDropzone`: terima JPG, PNG, WebP, GIF, BMP, AVIF, HEIC (HEIC didecode dengan heic2any dulu).
- `ImageEditorCanvas`: pratinjau dengan zoom, dipakai potong, blur, watermark.
- `ExportOptions`: format keluaran (asli/JPG/PNG/WebP), kualitas, nama file.
- `BatchResult`: daftar hasil, ukuran sebelum/sesudah, unduh satu-satu atau ZIP.
- Selalu perhatikan orientasi EXIF (`createImageBitmap(file, { imageOrientation: 'from-image' })`) supaya foto HP tidak miring.

---

### Kompres Gambar (`compress-image`)
- **Input:** banyak JPG/PNG/WebP.
- **Opsi:** kualitas (slider), ukuran maksimal sisi panjang, ubah ke WebP.
- **Output:** gambar lebih kecil, tabel penghematan.
- **Implementasi:** JPG/WebP lewat `canvas.toBlob(type, quality)`. PNG lewat UPNG.js (kuantisasi warna). Kalau hasil lebih besar dari aslinya, simpan aslinya.
- **Tambahan untuk Indonesia:** mode "target ukuran" (misalnya ≤ 200 KB) dengan pencarian kualitas otomatis.
- **Kesulitan:** Sedang.

### Ubah Ukuran Gambar (`resize-image`)
- **Opsi:** lebar, tinggi, persen, kunci rasio, ukuran siap pakai (Instagram, WhatsApp, dll.).
- **Implementasi:** canvas dengan `imageSmoothingQuality = 'high'`; untuk pengecilan besar, kecilkan bertahap supaya tajam.
- **Kesulitan:** Mudah.

### Hapus Latar (`remove-background`)
- **Input:** satu foto dengan satu objek utama.
- **Output:** PNG transparan, pratinjau di atas pola kotak-kotak, opsi latar warna solid.
- **Implementasi:** onnxruntime-web (WebGPU kalau ada, kalau tidak WASM). Model segmentasi kecil seperti U²-Net / turunannya. Ubah gambar ke ukuran input model, jalankan, perbesar masker, terapkan ke kanal alfa, haluskan tepi.
- **Catatan:** model sekitar 50 MB, unduh sekali lalu simpan di cache. Tampilkan progres unduh. Pastikan lisensi model boleh dipakai komersial.
- **Kesulitan:** Sulit.

### Potong Gambar (`crop-image`), Potong Lingkaran (`circle-crop`), Sudut Gambar Bulat (`rounded-corners`)
Satu mesin `image-crop` (grup J).
- **Opsi potong:** bebas, 1:1, 4:3, 16:9, 9:16, 4:5, atau angka sendiri.
- **Lingkaran:** potong 1:1 lalu `ctx.arc` sebagai masker, simpan PNG.
- **Sudut bulat:** `roundRect` sebagai masker dengan radius (px atau %), simpan PNG.
- **Kesulitan:** Sedang (UI pegangan potong) / Mudah.

### Blur / Pixelate Area (`blur-image`)
- **Opsi:** gambar kotak di area, mode blur atau pixelate, kekuatan.
- **Implementasi:** blur dengan `ctx.filter = 'blur(px)'` pada area terpotong; pixelate dengan mengecilkan lalu membesarkan area tanpa smoothing.
- **Kesulitan:** Sedang.

### Hapus Data EXIF (`remove-exif`)
- **Output:** gambar tanpa GPS dan info kamera. Tampilkan data yang dihapus (lokasi, model kamera, tanggal).
- **Implementasi:** untuk JPEG, buang segmen APP1 langsung dari byte (tanpa encode ulang, kualitas tetap). Format lain: gambar ulang lewat canvas.
- **Kesulitan:** Mudah.

### Ambil Warna & Palet (`color-picker`)
- **Fungsi:** klik gambar untuk membaca warna, tampilkan HEX/RGB/HSL, buat palet 5-8 warna dominan.
- **Implementasi:** `getImageData` untuk satu titik, kuantisasi warna (median cut / k-means kecil) untuk palet. Berbagi kode konversi dengan Konverter Warna (grup V).
- **Kesulitan:** Mudah.

### Buat Favicon (`make-favicon`)
- **Output:** ZIP berisi `favicon.ico` (16, 32, 48), PNG 180 (apple-touch-icon), 192, 512, dan potongan HTML `<link>` untuk ditempel.
- **Implementasi:** resize di canvas; file ICO ditulis manual (header ICO + PNG di dalamnya).
- **Kesulitan:** Sedang.

### Bingkai Mockup (`mockup-frame`)
- **Opsi:** latar gradasi atau warna, padding, sudut bulat, bayangan, bingkai jendela browser/HP sederhana buatan sendiri.
- **Implementasi:** canvas berlapis. Desain bingkai kita buat sendiri.
- **Kesulitan:** Sedang.

### Gambar ⇄ Base64 (`image-base64`)
Gabungan Gambar ke Base64 dan Base64 ke Gambar (grup K). Satu halaman, dua arah, dengan tombol tukar arah.
- **Gambar ke Base64:** `FileReader.readAsDataURL`, tampilkan data URI, potongan `<img>` dan CSS `background-image`, tombol salin. Peringatan kalau gambar besar (data URI ±33% lebih besar dari file).
- **Base64 ke Gambar:** terima data URI atau Base64 polos, tebak tipe dari byte awal, tampilkan pratinjau, unduh.
- **Deteksi otomatis:** kalau yang ditempel teks Base64, langsung pindah ke arah Base64 ke Gambar; kalau yang dijatuhkan file, ke arah sebaliknya.
- **Halaman SEO opsional:** `/image-to-base64` dan `/base64-to-image`, masing-masing membuka arah yang sesuai.
- **Kesulitan:** Mudah. Fungsi encode/decode dipakai juga oleh Base64 Teks.

### Putar & Cermin Gambar (`rotate-flip-image`)
Gabungan Putar Gambar dan Cermin Gambar (grup I).
- **Opsi:** putar 90°, 180°, 270°, sudut bebas (dengan latar transparan atau warna); cermin kiri-kanan atau atas-bawah. Semua bisa dikombinasikan dalam satu langkah, untuk banyak gambar sekaligus.
- **Implementasi:** `ctx.translate` + `ctx.rotate` / `ctx.scale(-1, 1)`; ukuran canvas dihitung ulang untuk sudut bebas.
- **Halaman SEO opsional:** `/rotate-image` (mode Putar di depan) dan `/flip-image` (mode Cermin di depan).
- **Kesulitan:** Mudah.

### Filter Gambar (`image-filter`)
Gabungan Atur Gambar, Gambar Hitam Putih, dan Balik Warna Gambar (grup H).
- **Opsi:** slider kecerahan, kontras, saturasi (tambahan: suhu warna, ketajaman); tombol cepat **Hitam Putih** (`grayscale(1)`), **Balik Warna** (`invert(1)`), dan Reset. Pratinjau sebelum/sesudah, berlaku untuk banyak gambar.
- **Implementasi:** `ctx.filter` berantai. `ctx.filter` belum didukung di semua browser (Safari lama), jadi siapkan cadangan manipulasi piksel lewat `getImageData`.
- **Halaman SEO opsional:** `/adjust-image` (tanpa preset), `/grayscale-image` (preset Hitam Putih), `/invert-image` (preset Balik Warna).
- **Kesulitan:** Mudah.

### Watermark Gambar (`watermark-image`)
- **Opsi:** teks atau logo, posisi (9 titik atau berulang), ukuran relatif, transparansi, sudut. Berlaku ke banyak foto sekaligus.
- **Implementasi:** canvas, komponen opsi sama dengan Watermark PDF (grup M).
- **Kesulitan:** Mudah.

### Tambah Bingkai (`add-border`)
- **Opsi:** tebal (px atau %), warna, sudut bulat opsional.
- **Kesulitan:** Mudah.

### Gabung Gambar (`join-images`)
- **Opsi:** berdampingan atau bertumpuk, jarak, warna latar, samakan tinggi/lebar.
- **Kesulitan:** Mudah.

### Pecah Gambar jadi Grid (`split-image`)
- **Opsi:** jumlah baris dan kolom (contoh 1x3 untuk carousel Instagram, 3x3 untuk grid profil).
- **Output:** ZIP berisi potongan bernomor urut.
- **Kesulitan:** Mudah.

---

Konversi format gambar (HEIC, WebP, AVIF, SVG, dll.) ada di `konverter.md`.
