# Spesifikasi: Teks & Data (22 tools)

Semua tools di sini cukup JavaScript murni. Tidak ada file besar, jadi tidak perlu Web Worker kecuali teks sangat panjang.

Komponen bersama:

- `TextIO`: kotak masukan dan keluaran berdampingan (atas-bawah di HP), tombol salin, tempel, kosongkan, unggah .txt, unduh hasil.
- Proses otomatis saat mengetik (dengan debounce 150-300 ms).
- Simpan teks terakhir di localStorage (opsional, dengan tombol hapus) supaya tidak hilang saat halaman ditutup.

---

### Hitung Kata & Karakter (`word-counter`) ★
- **Tampilkan:** kata, karakter (dengan dan tanpa spasi), kalimat, paragraf, waktu baca (±200 kata/menit), waktu bicara, kata yang paling sering muncul.
- **Implementasi:** `Intl.Segmenter` untuk memecah kata (lebih akurat untuk banyak bahasa).
- **Kesulitan:** Mudah.

### Rapikan JSON (`json-formatter`) ★
- **Fungsi:** rapikan (indent 2/4/tab), perkecil, validasi dengan pesan error berisi baris dan kolom, tampilan pohon opsional.
- **Implementasi:** `JSON.parse` + `JSON.stringify`; hitung baris/kolom dari posisi error.
- **Kesulitan:** Mudah.

### Cek Perbedaan Teks (`diff-checker`)
- **Fungsi:** bandingkan dua teks, tampilkan per baris atau per kata, berdampingan atau gabung.
- **Implementasi:** library `diff` (`diffLines`, `diffWords`).
- **Kesulitan:** Mudah.

### CSV ke JSON (`csv-to-json`) dan JSON ke CSV (`json-to-csv`)
Pasangan (grup W).
- **Opsi:** pemisah (koma, titik koma, tab), baris pertama sebagai judul, tebak tipe angka/boolean.
- **Catatan:** Excel di Indonesia sering memakai titik koma, jadi deteksi pemisah otomatis. Tambah BOM UTF-8 saat ekspor CSV supaya Excel membaca huruf dengan benar.
- **Implementasi:** papaparse atau parser sendiri; JSON ke CSV meratakan objek bertingkat (`a.b.c`).
- **Kesulitan:** Mudah.

### Ubah Huruf Besar/Kecil (`case-converter`) dan Teks ke Slug URL (`text-to-slug`)
Grup S.
- **Mode:** HURUF BESAR, huruf kecil, Huruf Judul, Huruf kalimat, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, aLtErNaTiNg.
- **Slug:** huruf kecil, buang tanda baca dan aksen (`normalize('NFD')`), spasi jadi `-`, opsi pemisah `_`.
- **Kesulitan:** Mudah.

### Hapus Baris Ganda, Urutkan Baris, Bersihkan Teks, Cari & Ganti
Grup R, bisa berbagi satu modul `lineTools`.
- **Hapus Baris Ganda** (`remove-duplicate-lines`): opsi abaikan huruf besar/kecil, abaikan spasi di tepi, tampilkan jumlah yang dihapus.
- **Urutkan Baris** (`sort-lines`): A-Z, Z-A, angka, panjang, acak (Fisher-Yates), balik urutan. Pakai `Intl.Collator('id')`.
- **Bersihkan Teks** (`clean-text`): hapus spasi ganda, spasi di tepi, baris kosong, jeda baris di tengah paragraf, karakter tak terlihat.
- **Cari & Ganti** (`find-and-replace`): teks biasa atau regex, beda huruf besar/kecil, ganti semua, sorot hasil, jumlah pengganti.
- **Kesulitan:** Mudah.

### Markdown ke HTML (`markdown-to-html`) dan Markdown ke PDF (`markdown-to-pdf`)
Grup Q.
- **Markdown ke HTML:** marked + DOMPurify, pratinjau langsung, salin HTML.
- **Markdown ke PDF:** render HTML dengan CSS cetak, lalu `window.print()` ke PDF (paling sederhana dan rapi) atau buat PDF langsung dengan pdf-lib (lebih sulit karena tata letak). Mulai dengan cara cetak.
- **Kesulitan:** Mudah / Sedang.

### Base64 Teks (`base64-text`)
- **Fungsi:** encode dan decode, aman untuk huruf non-Latin (lewat `TextEncoder`/`TextDecoder`), opsi varian URL-safe.
- **Kesulitan:** Mudah. Grup K.

### Encode/Decode URL (`url-encode`)
- **Fungsi:** `encodeURIComponent` / `decodeURIComponent`, mode seluruh URL (`encodeURI`), urai parameter query jadi tabel.
- **Kesulitan:** Mudah.

### Uji Regex (`regex-tester`)
- **Fungsi:** pola + flag (g, i, m, s, u), sorot hasil di teks, daftar grup, mode ganti.
- **Implementasi:** `RegExp` + `matchAll`. Batasi waktu eksekusi di Worker supaya pola yang lambat tidak membekukan halaman.
- **Kesulitan:** Mudah.

### Teks ke Suara (`text-to-speech`)
- **Fungsi:** pilih suara bawaan perangkat (termasuk Bahasa Indonesia kalau ada), kecepatan, nada, putar/jeda.
- **Implementasi:** `speechSynthesis` (Web Speech API).
- **Catatan:** API ini tidak bisa menyimpan ke file MP3. Kalau ingin fitur unduh, perlu layanan TTS di server (berbayar), jadi tidak dimasukkan dulu.
- **Kesulitan:** Mudah.

### Pembuat Lorem Ipsum (`lorem-ipsum`)
- **Opsi:** jumlah paragraf/kalimat/kata, awali dengan "Lorem ipsum", bungkus `<p>`.
- **Ide tambahan:** varian teks pengisi berbahasa Indonesia.
- **Kesulitan:** Mudah.

### Entitas HTML (`html-entities`)
- **Fungsi:** escape (`& < > " '`) dan unescape semua entitas bernama/angka (lewat `DOMParser`/`textarea`).
- **Kesulitan:** Mudah.

### Pembuat Hash (`hash-generator`)
- **Fungsi:** SHA-1, SHA-256, SHA-384, SHA-512 untuk teks atau file.
- **Implementasi:** `crypto.subtle.digest`. MD5 tidak ada di Web Crypto, pakai library kecil kalau ingin MD5.
- **Kesulitan:** Mudah.

### Pembuat UUID (`uuid-generator`)
- **Opsi:** jumlah (1-500), huruf besar, tanpa tanda hubung.
- **Implementasi:** `crypto.randomUUID()` (v4). Opsi tambahan v7 (berbasis waktu).
- **Kesulitan:** Mudah.

### Konverter Waktu Unix (`unix-timestamp`)
- **Fungsi:** timestamp (detik/milidetik) ke tanggal di zona waktu lokal dan UTC, dan sebaliknya; tampilkan waktu sekarang yang berjalan.
- **Kesulitan:** Mudah.

---

Pembuat Kata Sandi dan Pembuat Kode QR saya taruh di `sehari-hari.md`. Di situs aslinya keduanya tampil di deretan unggulan, jadi kategori pastinya tidak terlihat.
