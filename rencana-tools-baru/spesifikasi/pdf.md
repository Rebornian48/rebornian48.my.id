# Spesifikasi: PDF (15 tools)

Library dasar: **pdf-lib** (membuat dan mengubah PDF), **pdfjs-dist** (membaca dan merender halaman jadi gambar/thumbnail), **JSZip** (hasil banyak file), **@pdf-lib/fontkit** (font Unicode untuk teks berbahasa Indonesia atau beraksara lain).

Komponen bersama:

- `PdfDropzone`: terima satu atau banyak PDF, tampilkan nama, jumlah halaman, ukuran.
- `PageThumbs`: grid thumbnail halaman dari pdf.js, bisa dipilih, diseret, diputar.
- `RangeInput`: input rentang halaman seperti `1-3, 5, 8-10`, dengan validasi.
- PDF terkunci kata sandi: tampilkan pesan jelas bahwa file harus dibuka kuncinya dulu.

---

### Gabung PDF (`merge-pdf`)
- **Input:** 2 PDF atau lebih.
- **Opsi:** urutan file (seret), urutan halaman opsional.
- **Output:** satu PDF.
- **Implementasi:** `PDFDocument.create()`, lalu `copyPages` dari setiap file dan `addPage` sesuai urutan.
- **Kesulitan:** Sedang (UI urutan).

### Kompres PDF (`compress-pdf`)
- **Input:** satu PDF.
- **Opsi:** tingkat kompresi (ringan, sedang, kuat).
- **Output:** PDF lebih kecil, teks tetap bisa dipilih.
- **Implementasi:** cari objek gambar di dalam PDF, decode, kecilkan resolusi dan kompres ulang sebagai JPEG lewat canvas, lalu ganti objeknya. Hapus objek tak terpakai dan simpan dengan `useObjectStreams`. Cara cadangan: render tiap halaman jadi JPEG lalu buat PDF baru (lebih kecil tapi teks jadi gambar, beri peringatan).
- **Kesulitan:** Sulit. Opsional: versi server dengan Ghostscript untuk hasil terbaik.

### Tanda Tangan PDF (`sign-pdf`)
- **Input:** PDF + tanda tangan (digambar di canvas, diketik dengan font tulisan tangan, atau gambar PNG).
- **Opsi:** halaman, posisi, ukuran (seret dan ubah ukuran di pratinjau).
- **Output:** PDF dengan gambar tanda tangan.
- **Implementasi:** pratinjau halaman pakai pdf.js, tanda tangan jadi PNG transparan, `page.drawImage` di koordinat yang dikonversi dari piksel layar ke titik PDF.
- **Catatan:** ini tanda tangan visual, bukan tanda tangan digital bersertifikat. Tulis itu di halaman.
- **Kesulitan:** Sedang.

### Pisah & Ambil Halaman PDF (`split-pdf`) ★
Gabungan Pisah PDF dan Ambil Halaman PDF (grup G1). Satu tool dengan dua mode.
- **Input:** satu PDF, ditampilkan sebagai thumbnail.
- **Mode Pisah:** setiap halaman jadi file, setiap N halaman, atau beberapa rentang khusus (setiap rentang jadi satu file).
- **Mode Ambil:** pilih halaman lewat thumbnail atau rentang, hasilnya satu PDF.
- **Output:** PDF, atau ZIP berisi beberapa PDF.
- **Implementasi:** `copyPages` ke dokumen baru per kelompok; JSZip untuk banyak file.
- **Halaman SEO opsional:** `/extract-pdf-pages` membuka tool ini dengan mode Ambil terpilih.
- **Kesulitan:** Sedang.

### Atur & Putar Halaman PDF (`organize-pdf`)
Gabungan Atur Halaman PDF dan Putar PDF (grup G2).
- **Input:** satu PDF, ditampilkan sebagai thumbnail.
- **Opsi:** seret untuk mengubah urutan, putar per halaman (90°/180°/270°), tombol "putar semua" dan "putar halaman terpilih", hapus halaman, sisipkan halaman kosong.
- **Output:** PDF baru.
- **Implementasi:** thumbnail pdf.js, lalu `copyPages` sesuai urutan dan `setRotation(degrees(x))` (tambahkan ke rotasi yang sudah ada).
- **Halaman SEO opsional:** `/rotate-pdf` membuka tool ini dengan tombol putar semua di depan.
- **Kesulitan:** Sedang.

### Watermark PDF (`watermark-pdf`)
- **Input:** PDF.
- **Opsi:** teks, ukuran, warna, transparansi, sudut, posisi (tengah / berulang), halaman mana.
- **Output:** PDF.
- **Implementasi:** `page.drawText` dengan `opacity` dan `rotate`. Komponen opsi dipakai bersama Watermark Gambar.
- **Kesulitan:** Mudah.

### Nomor Halaman PDF (`number-pdf-pages`)
- **Opsi:** posisi (6 titik), format (`1`, `1/10`, `Halaman 1 dari 10`), mulai dari nomor berapa, lewati halaman pertama.
- **Implementasi:** `drawText` di tiap halaman dengan font standar.
- **Kesulitan:** Mudah.

### Ambil Teks dari PDF (`pdf-to-text`)
- **Output:** file TXT dan teks yang bisa disalin.
- **Implementasi:** `page.getTextContent()` dari pdf.js, gabungkan item dengan baris baru berdasarkan posisi Y.
- **Catatan:** PDF hasil scan tidak punya teks. Tawarkan OCR (tesseract.js) sebagai tool tambahan.
- **Kesulitan:** Mudah.

### Ratakan PDF (`flatten-pdf`)
- **Fungsi:** isian formulir dikunci jadi bagian halaman.
- **Implementasi:** `pdfDoc.getForm().flatten()`.
- **Kesulitan:** Mudah.

### PDF Hitam Putih (`grayscale-pdf`)
- **Implementasi:** render tiap halaman dengan pdf.js ke canvas, ubah ke grayscale, susun jadi PDF baru. Beri tahu pengguna bahwa teks tidak bisa dipilih lagi. Opsi resolusi (150/200/300 dpi).
- **Kesulitan:** Sedang.

### Hapus Metadata PDF (`remove-pdf-metadata`)
- **Implementasi:** `setTitle('')`, `setAuthor('')`, `setSubject('')`, `setKeywords([])`, `setProducer('')`, `setCreator('')`, hapus juga metadata XMP. Tampilkan metadata sebelum dan sesudah.
- **Kesulitan:** Mudah.

### 2 Halaman per Lembar (`pdf-2-up`)
- **Opsi:** ukuran kertas (A4/Letter), orientasi lanskap, jarak tengah.
- **Implementasi:** `embedPages` lalu `drawPage` dua halaman berdampingan dengan skala pas.
- **Kesulitan:** Sedang.

### Potong Margin PDF (`crop-pdf`)
- **Opsi:** otomatis (deteksi tepi isi) atau manual (mm per sisi).
- **Implementasi:** render halaman kecil dengan pdf.js, cari batas piksel non-putih, lalu `setCropBox` / `setMediaBox`.
- **Kesulitan:** Sedang.

### Ambil Gambar dari PDF (`pdf-images`)
- **Output:** ZIP berisi gambar.
- **Implementasi:** telusuri operator list pdf.js (`paintImageXObject`), ambil data gambar dari `page.objs`, tulis ke canvas, simpan PNG/JPG.
- **Kesulitan:** Sulit (banyak variasi format gambar di PDF).

### Teks ke PDF (`text-to-pdf`)
- **Opsi:** ukuran kertas, margin, ukuran font, font.
- **Implementasi:** pdf-lib + fontkit dengan font Noto Sans, bungkus baris sesuai lebar halaman, tambah halaman otomatis.
- **Kesulitan:** Mudah. Berbagi kode dengan Markdown ke PDF (grup Q).

---

PDF ke Gambar dan Gambar ke PDF ada di `konverter.md`. Di 100tools.live kategori PDF berisi 17 tools; Ambil Halaman PDF dan Putar PDF sudah digabung ke dua tool di atas.
