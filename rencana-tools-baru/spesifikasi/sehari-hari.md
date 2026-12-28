# Spesifikasi: Sehari-hari (17 tools)

Kebanyakan kalkulator dan alat kecil berbasis JavaScript murni. Sesuaikan format angka dan uang ke Indonesia: `Intl.NumberFormat('id-ID')`, mata uang default Rupiah, pemisah ribuan titik.

---

### Pembuat Kode QR (`qr-code-generator`) ★
- **Isi:** teks/URL, Wi-Fi (SSID, sandi, jenis enkripsi), kontak (vCard), email, SMS, WhatsApp.
- **Opsi:** warna depan/latar, ukuran, margin, tingkat koreksi error, logo di tengah (opsional, naikkan koreksi error ke H).
- **Output:** PNG atau SVG.
- **Implementasi:** library `qrcode` (`toCanvas`, `toString({ type: 'svg' })`).
- **Kesulitan:** Mudah.

### Pembaca Kode QR (`qr-code-reader`)
- **Input:** unggah gambar, tempel dari clipboard, atau kamera (opsional).
- **Implementasi:** `jsQR` pada `ImageData`. Kalau tersedia, `BarcodeDetector` bawaan browser lebih cepat.
- **Keamanan:** tampilkan isi sebagai teks, jangan buka link otomatis.
- **Kesulitan:** Mudah. Pasangan dengan pembuat QR (grup W).

### Pembuat Kata Sandi (`password-generator`) ★
- **Opsi:** panjang (8-128), huruf besar/kecil, angka, simbol, hindari karakter mirip (0/O, l/1), mode frasa sandi (kata acak).
- **Tampilkan:** kekuatan (entropi dalam bit).
- **Implementasi:** `crypto.getRandomValues` (jangan `Math.random`). Tidak ada yang dikirim atau disimpan.
- **Kesulitan:** Mudah.

### Pembuat Invoice (`invoice-generator`)
- **Isi:** data penjual dan pembeli, nomor dan tanggal, daftar barang (jumlah × harga), diskon, pajak (PPN), catatan, logo.
- **Output:** PDF.
- **Implementasi:** formulir React; simpan draf di localStorage; PDF dengan pdf-lib (tata letak manual) atau halaman cetak + `window.print()`.
- **Ide tambahan:** angka terbilang dalam Rupiah, template kwitansi.
- **Kesulitan:** Sedang.

### Kompres ke ZIP (`zip-files`) dan Buka ZIP (`unzip-files`)
Pasangan (grup W).
- **ZIP:** banyak file atau folder (lewat `webkitdirectory`), tingkat kompresi, nama file ZIP.
- **Buka ZIP:** daftar isi dengan ukuran, unduh satu file atau semua, pratinjau gambar/teks.
- **Implementasi:** JSZip (`generateAsync({ type: 'blob', compression: 'DEFLATE' })`). ZIP berkata sandi tidak didukung JSZip; tampilkan pesan.
- **Kesulitan:** Mudah.

### Konverter Satuan (`unit-converter`)
- **Kelompok:** panjang, berat, suhu, luas, volume, kecepatan, waktu, data (KB/MB/GB), tekanan, energi.
- **Ide tambahan:** satuan lokal seperti ons, kuintal, are, hektare, tumbak (perlu sumber nilai yang jelas).
- **Kesulitan:** Mudah.

### Kalkulator Persen (`percentage-calculator`) dan Bagi Tagihan (`tip-calculator`)
Grup U.
- **Persen:** X% dari Y, X adalah berapa persen dari Y, perubahan dari X ke Y, harga setelah diskon (bertingkat, misalnya 50% + 20%).
- **Bagi tagihan:** total, tip/service charge, pajak, jumlah orang, bagi rata atau per pesanan, pembulatan.
- **Kesulitan:** Mudah.

### Kalkulator Cicilan (`loan-calculator`)
- **Opsi:** pokok, bunga per tahun, tenor (bulan/tahun), metode anuitas atau flat (umum di leasing Indonesia).
- **Output:** cicilan per bulan, total bunga, tabel angsuran (bisa unduh CSV).
- **Catatan:** tulis bahwa hasil hanya perkiraan.
- **Kesulitan:** Mudah.

### Konverter Zona Waktu (`timezone-converter`)
- **Fungsi:** satu waktu ditampilkan di banyak kota; default WIB, WITA, WIT; tambah kota lain.
- **Implementasi:** `Intl.DateTimeFormat` dengan `timeZone`, daftar dari `Intl.supportedValuesOf('timeZone')`.
- **Kesulitan:** Mudah.

### Kalkulator Rasio (`aspect-ratio-calculator`)
- **Fungsi:** isi 3 dari 4 angka (W1, H1, W2, H2) lalu cari yang hilang; tampilkan rasio sederhana (FPB); preset 16:9, 4:3, 1:1, 9:16, 4:5.
- **Kesulitan:** Mudah.

### Konverter Warna (`color-converter`)
- **Fungsi:** HEX, RGB, HSL (tambahan: HSV, CMYK, nama warna CSS), pemilih warna, cek kontras teks (WCAG).
- **Kesulitan:** Mudah. Grup V dengan Ambil Warna.

### Kalkulator Umur (`age-calculator`) dan Selisih Tanggal (`date-difference`)
Grup T, satu modul `dateDiff`.
- **Umur:** tahun, bulan, hari; ulang tahun berikutnya; jumlah hari hidup.
- **Selisih:** jumlah hari, minggu, bulan; hari kerja (Senin-Jumat), opsi kecualikan libur nasional Indonesia (perlu data libur per tahun yang kita rawat sendiri).
- **Kesulitan:** Mudah.

### Timer & Stopwatch (`countdown-timer`)
- **Fungsi:** hitung mundur dengan bunyi saat selesai, stopwatch dengan putaran (lap), tetap jalan saat pindah tab (hitung dari `Date.now()`, bukan menjumlah interval).
- **Implementasi:** bunyi lewat Web Audio; judul tab menampilkan sisa waktu; notifikasi opsional.
- **Kesulitan:** Mudah.

### Pengacak (`random-picker`)
- **Mode:** pilih nama dari daftar (dengan roda putar), angka acak dalam rentang, lempar dadu, lempar koin, bagi kelompok.
- **Implementasi:** `crypto.getRandomValues`.
- **Kesulitan:** Mudah.
