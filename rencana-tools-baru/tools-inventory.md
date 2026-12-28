# Inventaris tools (versi digabung)

Dasar: 132 tools di 100tools.live (didata 28 Desember 2026). Tools yang sama persis, ditambah tiga grup yang mirip (filter gambar, putar & cermin gambar, Base64 gambar), sudah digabung, jadi situs kita punya **95 tools**. Semua jalan di browser, tidak ada yang wajib pakai server.

Isi file ini:

1. Daftar 95 tools kita per kategori.
2. Halaman SEO opsional: 43 alamat untuk kata kunci per format, semuanya membuka tool gabungan dengan pilihan format sudah terisi.
3. Pemetaan 132 tools asli ke tools kita.

Keterangan kolom:

- **Unggulan**: ★ = tool ini (atau salah satu tool asli yang digabung ke dalamnya) tampil di deretan atas 100tools.live.
- **Kesulitan**: Mudah = JS murni atau canvas sederhana; Sedang = butuh library dengan UI biasa; Sulit = model AI, kompresi khusus, atau proses berat.
- **Kandidat**: kode grup tools yang mirip tapi tetap terpisah, lihat `duplicates.md`.
- **Gabungan**: berapa tools asli yang digabung jadi tool ini.

## PDF (15)

| # | Slug | Nama kita | Asal | Fungsi | Library | Kesulitan | Gabungan | Kandidat | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `merge-pdf` | ★ Gabung PDF | Merge PDF | Gabungkan beberapa PDF jadi satu, urutan bisa diatur | pdf-lib | Sedang |  |  |  |
| 2 | `compress-pdf` | ★ Kompres PDF | Compress PDF | Perkecil ukuran PDF dengan mengompres ulang gambar di dalamnya, teks tetap tajam | pdf-lib + pdf.js + canvas | Sulit |  |  | Opsional: server Ghostscript untuk hasil lebih kecil |
| 3 | `sign-pdf` | ★ Tanda Tangan PDF | Sign PDF | Gambar tanda tangan lalu tempel di halaman PDF | pdf-lib + pdf.js + canvas | Sedang |  |  |  |
| 4 | `split-pdf` | ★ Pisah & Ambil Halaman PDF | Split PDF + Extract PDF Pages | Pecah PDF per halaman/rentang, atau simpan halaman pilihan jadi satu PDF | pdf-lib + pdf.js + jszip | Sedang | 2 tools asli |  |  |
| 5 | `organize-pdf` | Atur & Putar Halaman PDF | Reorder & Delete Pages + Rotate PDF | Urutkan, putar (semua atau sebagian), dan hapus halaman lewat thumbnail | pdf-lib + pdf.js | Sedang | 2 tools asli |  |  |
| 6 | `watermark-pdf` | Watermark PDF | Add Watermark to PDF | Tambah teks watermark di setiap halaman | pdf-lib | Mudah |  | M |  |
| 7 | `number-pdf-pages` | Nomor Halaman PDF | Add Page Numbers | Tambah nomor halaman, pilih posisi dan format | pdf-lib | Mudah |  |  |  |
| 8 | `pdf-to-text` | Ambil Teks dari PDF | Extract Text from PDF | Ambil teks dari PDF dan simpan sebagai TXT | pdf.js | Mudah |  |  | PDF hasil scan butuh OCR (tesseract.js), tidak termasuk |
| 9 | `flatten-pdf` | Ratakan PDF | Flatten PDF | Kunci isian formulir supaya jadi bagian halaman | pdf-lib | Mudah |  |  |  |
| 10 | `grayscale-pdf` | PDF Hitam Putih | Grayscale PDF | Ubah PDF jadi hitam putih untuk cetak hemat | pdf.js + canvas + pdf-lib | Sedang |  | N | Hasil berupa gambar per halaman (teks tidak bisa dipilih lagi) |
| 11 | `remove-pdf-metadata` | Hapus Metadata PDF | Remove PDF Metadata | Hapus info penulis, judul, aplikasi pembuat | pdf-lib | Mudah |  | L |  |
| 12 | `pdf-2-up` | 2 Halaman per Lembar | 2 Pages per Sheet | Taruh dua halaman berdampingan dalam satu lembar | pdf-lib (embedPage) | Sedang |  |  |  |
| 13 | `crop-pdf` | Potong Margin PDF | Trim PDF Margins | Buang ruang putih di tepi setiap halaman | pdf-lib + pdf.js (deteksi tepi) | Sedang |  |  |  |
| 14 | `pdf-images` | Ambil Gambar dari PDF | Extract Images from PDF | Simpan foto yang ada di dalam PDF | pdf.js (operator list) + jszip | Sulit |  |  |  |
| 15 | `text-to-pdf` | Teks ke PDF | Text to PDF | Ubah teks biasa jadi PDF rapi | pdf-lib + fontkit | Mudah |  | Q |  |

## Gambar (18)

| # | Slug | Nama kita | Asal | Fungsi | Library | Kesulitan | Gabungan | Kandidat | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 16 | `compress-image` | ★ Kompres Gambar | Compress Image | Perkecil JPG, PNG, WebP sekaligus banyak | canvas + upng-js | Sedang |  |  |  |
| 17 | `resize-image` | ★ Ubah Ukuran Gambar | Resize Image | Ubah ukuran berdasar lebar, tinggi, atau persen | canvas | Mudah |  |  |  |
| 18 | `remove-background` | ★ Hapus Latar | Remove Background | Pisahkan objek utama jadi PNG transparan | onnxruntime-web + model segmentasi | Sulit |  |  | Model ~50 MB diunduh sekali; opsional versi server |
| 19 | `crop-image` | Potong Gambar | Crop Image | Potong bebas atau rasio tetap | canvas | Sedang |  | J |  |
| 20 | `blur-image` | Blur / Pixelate Area | Blur or Pixelate Area | Sensor wajah, nama, plat nomor | canvas | Sedang |  |  |  |
| 21 | `remove-exif` | Hapus Data EXIF | Remove EXIF Metadata | Buang lokasi GPS dan data kamera | canvas re-encode / parser JPEG | Mudah |  | L |  |
| 22 | `color-picker` | Ambil Warna & Palet | Color Picker & Palette | Baca warna dari foto dan buat palet | canvas | Mudah |  | V |  |
| 23 | `make-favicon` | Buat Favicon | Make Favicon | Buat ICO dan semua ukuran PNG favicon | canvas + penulis ICO + jszip | Sedang |  |  |  |
| 24 | `rounded-corners` | Sudut Gambar Bulat | Round Image Corners | Bulatkan sudut gambar, simpan PNG | canvas | Mudah |  | J |  |
| 25 | `mockup-frame` | Bingkai Mockup | Mockup Frame | Taruh screenshot di latar yang rapi | canvas | Sedang |  |  |  |
| 26 | `image-base64` | Gambar ⇄ Base64 | Image to Base64 + Base64 to Image | Ubah gambar jadi data URI, atau data URI jadi file gambar, dalam satu halaman | FileReader + Blob | Mudah | 2 tools asli | K |  |
| 27 | `rotate-flip-image` | Putar & Cermin Gambar | Rotate + Flip Image | Putar 90/180/270 atau sudut bebas, dan cermin kiri-kanan atau atas-bawah | canvas | Mudah | 2 tools asli |  |  |
| 28 | `image-filter` | Filter Gambar | Grayscale + Invert + Adjust Image | Atur kecerahan, kontras, saturasi; tombol cepat hitam putih dan balik warna | canvas filter | Mudah | 3 tools asli | N |  |
| 29 | `watermark-image` | Watermark Gambar | Add Watermark to Image | Tempel nama/logo di banyak foto | canvas | Mudah |  | M |  |
| 30 | `circle-crop` | Potong Lingkaran | Circle Crop | Potong jadi avatar bulat, tepi transparan | canvas | Mudah |  | J |  |
| 31 | `add-border` | Tambah Bingkai Gambar | Add Image Border | Tambah tepi dengan tebal dan warna bebas | canvas | Mudah |  |  |  |
| 32 | `join-images` | Gabung Gambar | Join Images | Gabung gambar berdampingan atau bertumpuk | canvas | Mudah |  | X |  |
| 33 | `split-image` | Pecah Gambar jadi Grid | Split Image into Grid | Pecah gambar jadi petak untuk carousel | canvas + jszip | Mudah |  |  |  |

## Video & Audio (17)

| # | Slug | Nama kita | Asal | Fungsi | Library | Kesulitan | Gabungan | Kandidat | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 34 | `compress-video` | ★ Kompres Video | Compress Video | Perkecil video agar muat batas chat/email | ffmpeg.wasm | Sulit |  | O | Video besar lambat di HP; opsional server ffmpeg |
| 35 | `trim-video` | ★ Potong Video | Trim Video | Simpan hanya bagian yang dibutuhkan | ffmpeg.wasm | Sedang |  | X |  |
| 36 | `extract-audio` | ★ Ambil Audio dari Video | Extract Audio from Video | Simpan suara video jadi MP3 atau WAV | ffmpeg.wasm | Sedang | 3 tools asli |  |  |
| 37 | `mute-video` | Bisukan Video | Mute Video | Hapus trek suara | ffmpeg.wasm | Mudah |  |  |  |
| 38 | `resize-video` | Ubah Rasio Video | Resize Video | Ubah ke 9:16, 1:1, 4:5, 16:9 | ffmpeg.wasm | Sedang |  | O |  |
| 39 | `video-speed` | Ubah Kecepatan Video | Change Video Speed | Percepat/perlambat 0,25x sampai 4x | ffmpeg.wasm | Sedang |  | X |  |
| 40 | `rotate-video` | Putar Video | Rotate Video | Perbaiki video yang miring | ffmpeg.wasm | Mudah |  |  |  |
| 41 | `video-frames` | Video ke Gambar | Video to Images | Simpan frame video sebagai JPG | video + canvas + jszip | Sedang |  |  |  |
| 42 | `reverse-video` | Putar Mundur Video | Reverse Video | Putar klip pendek dari belakang | ffmpeg.wasm | Sedang |  |  | Hanya untuk klip pendek (memori) |
| 43 | `trim-audio` | Potong Audio | Trim Audio | Potong klip atau buat nada dering | Web Audio / ffmpeg.wasm | Sedang |  | X |  |
| 44 | `join-audio` | Gabung Audio | Join Audio | Gabung beberapa trek jadi satu MP3 | ffmpeg.wasm | Sedang |  | X |  |
| 45 | `audio-volume` | Ubah Volume Audio | Change Audio Volume | Keraskan, pelankan, atau ratakan volume | ffmpeg.wasm | Sedang |  |  |  |
| 46 | `audio-speed` | Ubah Kecepatan Audio | Change Audio Speed | Percepat/perlambat tanpa ubah nada | ffmpeg.wasm (atempo) | Sedang |  | X |  |
| 47 | `compress-audio` | Kompres Audio | Compress Audio | Turunkan bitrate agar hemat ruang | ffmpeg.wasm | Mudah |  | P |  |
| 48 | `audio-waveform` | Audio ke Gambar Gelombang | Audio to Waveform Image | Gambar bentuk gelombang suara sebagai PNG | Web Audio + canvas | Sedang |  |  |  |
| 49 | `voice-recorder` | Perekam Suara | Voice Recorder | Rekam mikrofon lalu simpan | MediaRecorder | Mudah |  | Y |  |
| 50 | `screen-recorder` | Perekam Layar | Screen Recorder | Rekam tab, jendela, atau layar | getDisplayMedia + MediaRecorder | Sedang |  | Y | Tidak jalan di kebanyakan HP |

## Konverter (6)

| # | Slug | Nama kita | Asal | Fungsi | Library | Kesulitan | Gabungan | Kandidat | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 51 | `image-converter` | ★ Konverter Gambar | (gabungan 14 konverter gambar) | Ubah gambar HEIC, WebP, AVIF, PNG, JPG, GIF, BMP, SVG ke JPG, PNG, atau WebP | canvas + heic2any | Sedang | 14 tools asli |  |  |
| 52 | `video-to-gif` | ★ Video ke GIF | Video to GIF | Klip pendek jadi GIF berulang | ffmpeg.wasm (palettegen) | Sedang |  |  |  |
| 53 | `pdf-to-image` | ★ PDF ke Gambar | (gabungan PDF to JPG/PNG/WebP) | Ubah setiap halaman PDF jadi JPG, PNG, atau WebP | pdf.js + canvas + jszip | Mudah | 3 tools asli |  |  |
| 54 | `image-to-pdf` | Gambar ke PDF | (gabungan JPG/PNG/HEIC/WebP to PDF) | Satukan gambar JPG, PNG, HEIC, WebP jadi satu PDF | pdf-lib + canvas + heic2any | Sedang | 4 tools asli |  |  |
| 55 | `video-to-mp4` | Video ke MP4 | Video to MP4 | Video MOV, WebM, MKV, AVI, GIF, dll. jadi MP4 yang bisa diputar di mana saja | ffmpeg.wasm | Sulit | 6 tools asli | O |  |
| 56 | `audio-converter` | Konverter Audio | Audio Converter | Ubah audio antar MP3, WAV, OGG, M4A, FLAC; format awal dan tujuan dipilih di halaman | ffmpeg.wasm | Sedang | 7 tools asli | P |  |

## Teks & Data (22)

| # | Slug | Nama kita | Asal | Fungsi | Library | Kesulitan | Gabungan | Kandidat | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 57 | `word-counter` | ★ Hitung Kata & Karakter | Word & Character Counter | Hitung kata, karakter, waktu baca | JS murni | Mudah |  |  |  |
| 58 | `json-formatter` | ★ Rapikan JSON | JSON Formatter | Rapikan, perkecil, cari error JSON | JSON.parse | Mudah |  |  |  |
| 59 | `diff-checker` | Cek Perbedaan Teks | Diff Checker | Lihat apa yang berubah di dua teks | diff | Mudah |  |  |  |
| 60 | `csv-to-json` | CSV ke JSON | CSV to JSON | Baris CSV jadi objek JSON | parser CSV (mis. papaparse) | Mudah |  | W |  |
| 61 | `json-to-csv` | JSON ke CSV | JSON to CSV | JSON jadi CSV untuk Excel/Sheets | JS murni | Mudah |  | W |  |
| 62 | `case-converter` | Ubah Huruf Besar/Kecil | Case Converter | UPPER, lower, Title, camelCase, dll. | JS murni | Mudah |  | S |  |
| 63 | `remove-duplicate-lines` | Hapus Baris Ganda | Remove Duplicate Lines | Sisakan satu dari setiap baris yang sama | JS murni | Mudah |  | R |  |
| 64 | `markdown-to-html` | Markdown ke HTML | Markdown to HTML | Markdown jadi HTML dengan pratinjau | marked + dompurify | Mudah |  | Q |  |
| 65 | `markdown-to-pdf` | Markdown ke PDF | Markdown to PDF | Catatan Markdown jadi dokumen PDF | marked + print CSS / pdf-lib | Sedang |  | Q |  |
| 66 | `base64-text` | Base64 Teks | Base64 Encode & Decode | Encode/decode Base64, aman untuk semua bahasa | TextEncoder + btoa | Mudah |  | K |  |
| 67 | `url-encode` | Encode/Decode URL | URL Encode & Decode | Perbaiki link dan parameter | encodeURIComponent | Mudah |  |  |  |
| 68 | `regex-tester` | Uji Regex | Regex Tester | Lihat hasil cocok dan grup secara langsung | RegExp | Mudah |  |  |  |
| 69 | `text-to-speech` | Teks ke Suara | Text to Speech | Dengarkan teks dengan suara bawaan perangkat | Web Speech API | Mudah |  |  | Simpan ke file butuh layanan TTS server |
| 70 | `find-and-replace` | Cari & Ganti | Find & Replace | Cari-ganti teks biasa atau regex | JS murni | Mudah |  | R |  |
| 71 | `sort-lines` | Urutkan Baris | Sort Lines | Urutkan A-Z, panjang, atau acak | JS murni | Mudah |  | R |  |
| 72 | `clean-text` | Bersihkan Teks | Clean Up Text | Hapus spasi berlebih dan baris kosong | JS murni | Mudah |  | R |  |
| 73 | `text-to-slug` | Teks ke Slug URL | Text to URL Slug | Ubah teks jadi slug untuk link/nama file | JS murni | Mudah |  | S |  |
| 74 | `lorem-ipsum` | Pembuat Lorem Ipsum | Lorem Ipsum Generator | Teks pengisi untuk layout | JS murni | Mudah |  |  |  |
| 75 | `html-entities` | Entitas HTML | HTML Entities | Escape dan unescape markup | JS murni | Mudah |  |  |  |
| 76 | `hash-generator` | Pembuat Hash | Hash Generator | SHA-1, SHA-256, SHA-512 | Web Crypto | Mudah |  |  | MD5 tidak ada di Web Crypto, perlu library kecil |
| 77 | `uuid-generator` | Pembuat UUID | UUID Generator | Buat sampai ratusan UUID sekaligus | crypto.randomUUID | Mudah |  |  |  |
| 78 | `unix-timestamp` | Konverter Waktu Unix | Unix Time Converter | Timestamp ke tanggal dan sebaliknya | Date / Intl | Mudah |  |  |  |

## Sehari-hari (17)

| # | Slug | Nama kita | Asal | Fungsi | Library | Kesulitan | Gabungan | Kandidat | Catatan |
|---|---|---|---|---|---|---|---|---|---|
| 79 | `qr-code-generator` | ★ Pembuat Kode QR | QR Code Generator | Buat QR PNG atau SVG dengan warna sendiri | qrcode | Mudah |  |  |  |
| 80 | `password-generator` | ★ Pembuat Kata Sandi | Password Generator | Buat kata sandi kuat, tidak dikirim ke mana pun | crypto.getRandomValues | Mudah |  |  |  |
| 81 | `invoice-generator` | Pembuat Invoice | Invoice Generator | Isi invoice lalu simpan PDF | form + pdf-lib | Sedang |  |  |  |
| 82 | `zip-files` | Kompres ke ZIP | Zip Files | Kemas banyak file jadi satu ZIP | jszip | Mudah |  | W |  |
| 83 | `unzip-files` | Buka ZIP | Unzip Files | Buka ZIP dan ambil isinya | jszip | Mudah |  | W |  |
| 84 | `unit-converter` | Konverter Satuan | Unit Converter | Panjang, berat, suhu, dll. | JS murni | Mudah |  |  |  |
| 85 | `percentage-calculator` | Kalkulator Persen | Percentage Calculator | Diskon, tip, perubahan persen | JS murni | Mudah |  | U |  |
| 86 | `loan-calculator` | Kalkulator Cicilan | Loan Calculator | Cicilan bulanan dan total biaya | JS murni | Mudah |  |  |  |
| 87 | `timezone-converter` | Konverter Zona Waktu | Time Zone Converter | Satu waktu di banyak kota | Intl.DateTimeFormat | Mudah |  |  |  |
| 88 | `aspect-ratio-calculator` | Kalkulator Rasio | Aspect Ratio Calculator | Cari sisi yang belum diketahui | JS murni | Mudah |  |  |  |
| 89 | `color-converter` | Konverter Warna | Color Converter | HEX, RGB, HSL | JS murni | Mudah |  | V |  |
| 90 | `qr-code-reader` | Pembaca Kode QR | QR Code Reader | Baca QR dari gambar | jsqr | Mudah |  | W |  |
| 91 | `age-calculator` | Kalkulator Umur | Age Calculator | Umur dalam tahun, bulan, hari | JS murni | Mudah |  | T |  |
| 92 | `date-difference` | Selisih Tanggal | Days Between Dates | Hitung hari dan hari kerja di antara dua tanggal | JS murni | Mudah |  | T | Hari libur nasional perlu data sendiri |
| 93 | `countdown-timer` | Timer & Stopwatch | Timer & Stopwatch | Hitung mundur dengan bunyi, dan stopwatch | JS + Web Audio | Mudah |  |  |  |
| 94 | `random-picker` | Pengacak | Random Picker | Acak nama, angka, dadu | crypto.getRandomValues | Mudah |  |  |  |
| 95 | `tip-calculator` | Bagi Tagihan | Tip & Bill Splitter | Hitung bagian tiap orang | JS murni | Mudah |  | U |  |

## Ringkasan

- Total: **95 tools** (dari 132 tools asli)
- Per kategori: PDF 15, Gambar 18, Video & Audio 17, Konverter 6, Teks & Data 22, Sehari-hari 17
- Mudah: 60, Sedang: 30, Sulit: 5
- Sulit: Kompres PDF, Ambil Gambar dari PDF, Hapus Latar, Kompres Video, Video ke MP4
- Wajib server: 0

## Halaman SEO opsional (43)

Tidak wajib dibuat. Setiap alamat hanya halaman pendarat untuk kata kunci pencarian (judul, satu paragraf, FAQ singkat) yang memuat tool gabungan dengan preset format. Tidak ada kode tool tambahan.

| Alamat | Membuka tool | Preset |
|---|---|---|
| `/wav-to-mp3` | `audio-converter` (Konverter Audio) | dari WAV ke MP3 |
| `/m4a-to-mp3` | `audio-converter` (Konverter Audio) | dari M4A ke MP3 |
| `/ogg-to-mp3` | `audio-converter` (Konverter Audio) | dari OGG ke MP3 |
| `/flac-to-mp3` | `audio-converter` (Konverter Audio) | dari FLAC ke MP3 |
| `/mp3-to-wav` | `audio-converter` (Konverter Audio) | dari MP3 ke WAV |
| `/mp3-to-ogg` | `audio-converter` (Konverter Audio) | dari MP3 ke OGG |
| `/mp4-to-mp3` | `extract-audio` (Ambil Audio dari Video) | keluaran MP3 |
| `/mp4-to-wav` | `extract-audio` (Ambil Audio dari Video) | keluaran WAV |
| `/mov-to-mp4` | `video-to-mp4` (Video ke MP4) | masukan MOV |
| `/webm-to-mp4` | `video-to-mp4` (Video ke MP4) | masukan WebM |
| `/mkv-to-mp4` | `video-to-mp4` (Video ke MP4) | masukan MKV |
| `/avi-to-mp4` | `video-to-mp4` (Video ke MP4) | masukan AVI |
| `/gif-to-mp4` | `video-to-mp4` (Video ke MP4) | masukan GIF |
| `/heic-to-jpg` | `image-converter` (Konverter Gambar) | dari HEIC ke JPG |
| `/heic-to-png` | `image-converter` (Konverter Gambar) | dari HEIC ke PNG |
| `/webp-to-png` | `image-converter` (Konverter Gambar) | dari WebP ke PNG |
| `/webp-to-jpg` | `image-converter` (Konverter Gambar) | dari WebP ke JPG |
| `/png-to-jpg` | `image-converter` (Konverter Gambar) | dari PNG ke JPG |
| `/jpg-to-png` | `image-converter` (Konverter Gambar) | dari JPG ke PNG |
| `/jpg-to-webp` | `image-converter` (Konverter Gambar) | dari JPG ke WebP |
| `/png-to-webp` | `image-converter` (Konverter Gambar) | dari PNG ke WebP |
| `/avif-to-jpg` | `image-converter` (Konverter Gambar) | dari AVIF ke JPG |
| `/avif-to-png` | `image-converter` (Konverter Gambar) | dari AVIF ke PNG |
| `/gif-to-png` | `image-converter` (Konverter Gambar) | dari GIF ke PNG |
| `/bmp-to-jpg` | `image-converter` (Konverter Gambar) | dari BMP ke JPG |
| `/svg-to-png` | `image-converter` (Konverter Gambar) | dari SVG ke PNG |
| `/svg-to-jpg` | `image-converter` (Konverter Gambar) | dari SVG ke JPG |
| `/jpg-to-pdf` | `image-to-pdf` (Gambar ke PDF) | dari JPG ke PDF |
| `/png-to-pdf` | `image-to-pdf` (Gambar ke PDF) | dari PNG ke PDF |
| `/heic-to-pdf` | `image-to-pdf` (Gambar ke PDF) | dari HEIC ke PDF |
| `/webp-to-pdf` | `image-to-pdf` (Gambar ke PDF) | dari WebP ke PDF |
| `/pdf-to-jpg` | `pdf-to-image` (PDF ke Gambar) | dari PDF ke JPG |
| `/pdf-to-png` | `pdf-to-image` (PDF ke Gambar) | dari PDF ke PNG |
| `/pdf-to-webp` | `pdf-to-image` (PDF ke Gambar) | dari PDF ke WebP |
| `/extract-pdf-pages` | `split-pdf` (Pisah & Ambil Halaman PDF) | mode Ambil Halaman |
| `/rotate-pdf` | `organize-pdf` (Atur & Putar Halaman PDF) | mode Putar Semua |
| `/adjust-image` | `image-filter` (Filter Gambar) | tanpa preset |
| `/grayscale-image` | `image-filter` (Filter Gambar) | preset Hitam Putih |
| `/invert-image` | `image-filter` (Filter Gambar) | preset Balik Warna |
| `/rotate-image` | `rotate-flip-image` (Putar & Cermin Gambar) | mode Putar |
| `/flip-image` | `rotate-flip-image` (Putar & Cermin Gambar) | mode Cermin |
| `/image-to-base64` | `image-base64` (Gambar ⇄ Base64) | arah Gambar ke Base64 |
| `/base64-to-image` | `image-base64` (Gambar ⇄ Base64) | arah Base64 ke Gambar |

## Pemetaan 132 tools asli

| Tool asli | Jadi tool kita |
|---|---|
| `merge-pdf` (Merge PDF) | `merge-pdf` |
| `compress-pdf` (Compress PDF) | `compress-pdf` |
| `sign-pdf` (Sign PDF) | `sign-pdf` |
| `split-pdf` (Split PDF) | `split-pdf` |
| `organize-pdf` (Reorder & Delete Pages) | `organize-pdf` |
| `rotate-pdf` (Rotate PDF) | `organize-pdf` (digabung) |
| `extract-pdf-pages` (Extract PDF Pages) | `split-pdf` (digabung) |
| `watermark-pdf` (Add Watermark to PDF) | `watermark-pdf` |
| `number-pdf-pages` (Add Page Numbers) | `number-pdf-pages` |
| `pdf-to-text` (Extract Text from PDF) | `pdf-to-text` |
| `flatten-pdf` (Flatten PDF) | `flatten-pdf` |
| `grayscale-pdf` (Grayscale PDF) | `grayscale-pdf` |
| `remove-pdf-metadata` (Remove PDF Metadata) | `remove-pdf-metadata` |
| `pdf-2-up` (2 Pages per Sheet) | `pdf-2-up` |
| `crop-pdf` (Trim PDF Margins) | `crop-pdf` |
| `pdf-images` (Extract Images from PDF) | `pdf-images` |
| `text-to-pdf` (Text to PDF) | `text-to-pdf` |
| `compress-image` (Compress Image) | `compress-image` |
| `resize-image` (Resize Image) | `resize-image` |
| `remove-background` (Remove Background) | `remove-background` |
| `crop-image` (Crop Image) | `crop-image` |
| `blur-image` (Blur or Pixelate Area) | `blur-image` |
| `remove-exif` (Remove EXIF Metadata) | `remove-exif` |
| `color-picker` (Color Picker & Palette) | `color-picker` |
| `make-favicon` (Make Favicon) | `make-favicon` |
| `rounded-corners` (Round Image Corners) | `rounded-corners` |
| `mockup-frame` (Mockup Frame) | `mockup-frame` |
| `image-to-base64` (Image to Base64) | `image-base64` (digabung) |
| `base64-to-image` (Base64 to Image) | `image-base64` (digabung) |
| `rotate-image` (Rotate Image) | `rotate-flip-image` (digabung) |
| `flip-image` (Flip Image) | `rotate-flip-image` (digabung) |
| `grayscale-image` (Grayscale Image) | `image-filter` (digabung) |
| `adjust-image` (Adjust Image) | `image-filter` (digabung) |
| `watermark-image` (Add Watermark to Image) | `watermark-image` |
| `circle-crop` (Circle Crop) | `circle-crop` |
| `add-border` (Add Image Border) | `add-border` |
| `join-images` (Join Images) | `join-images` |
| `split-image` (Split Image into Grid) | `split-image` |
| `invert-image` (Invert Image Colors) | `image-filter` (digabung) |
| `compress-video` (Compress Video) | `compress-video` |
| `trim-video` (Trim Video) | `trim-video` |
| `extract-audio` (Extract Audio from Video) | `extract-audio` |
| `mute-video` (Mute Video) | `mute-video` |
| `resize-video` (Resize Video) | `resize-video` |
| `video-speed` (Change Video Speed) | `video-speed` |
| `rotate-video` (Rotate Video) | `rotate-video` |
| `video-frames` (Video to Images) | `video-frames` |
| `reverse-video` (Reverse Video) | `reverse-video` |
| `trim-audio` (Trim Audio) | `trim-audio` |
| `join-audio` (Join Audio) | `join-audio` |
| `audio-volume` (Change Audio Volume) | `audio-volume` |
| `audio-speed` (Change Audio Speed) | `audio-speed` |
| `compress-audio` (Compress Audio) | `compress-audio` |
| `audio-waveform` (Audio to Waveform Image) | `audio-waveform` |
| `voice-recorder` (Voice Recorder) | `voice-recorder` |
| `screen-recorder` (Screen Recorder) | `screen-recorder` |
| `heic-to-jpg` (HEIC to JPG) | `image-converter` (digabung) |
| `mp4-to-mp3` (MP4 to MP3) | `extract-audio` (digabung) |
| `video-to-gif` (Video to GIF) | `video-to-gif` |
| `pdf-to-jpg` (PDF to JPG) | `pdf-to-image` (digabung) |
| `webp-to-png` (WebP to PNG) | `image-converter` (digabung) |
| `jpg-to-pdf` (JPG to PDF) | `image-to-pdf` (digabung) |
| `video-to-mp4` (Video to MP4) | `video-to-mp4` |
| `heic-to-png` (HEIC to PNG) | `image-converter` (digabung) |
| `webp-to-jpg` (WebP to JPG) | `image-converter` (digabung) |
| `png-to-jpg` (PNG to JPG) | `image-converter` (digabung) |
| `jpg-to-png` (JPG to PNG) | `image-converter` (digabung) |
| `pdf-to-png` (PDF to PNG) | `pdf-to-image` (digabung) |
| `png-to-pdf` (PNG to PDF) | `image-to-pdf` (digabung) |
| `svg-to-png` (SVG to PNG) | `image-converter` (digabung) |
| `svg-to-jpg` (SVG to JPG) | `image-converter` (digabung) |
| `jpg-to-webp` (JPG to WebP) | `image-converter` (digabung) |
| `png-to-webp` (PNG to WebP) | `image-converter` (digabung) |
| `heic-to-pdf` (HEIC to PDF) | `image-to-pdf` (digabung) |
| `webp-to-pdf` (WebP to PDF) | `image-to-pdf` (digabung) |
| `avif-to-jpg` (AVIF to JPG) | `image-converter` (digabung) |
| `avif-to-png` (AVIF to PNG) | `image-converter` (digabung) |
| `gif-to-png` (GIF to PNG) | `image-converter` (digabung) |
| `bmp-to-jpg` (BMP to JPG) | `image-converter` (digabung) |
| `pdf-to-webp` (PDF to WebP) | `pdf-to-image` (digabung) |
| `mov-to-mp4` (MOV to MP4) | `video-to-mp4` (digabung) |
| `webm-to-mp4` (WebM to MP4) | `video-to-mp4` (digabung) |
| `mkv-to-mp4` (MKV to MP4) | `video-to-mp4` (digabung) |
| `avi-to-mp4` (AVI to MP4) | `video-to-mp4` (digabung) |
| `gif-to-mp4` (GIF to MP4) | `video-to-mp4` (digabung) |
| `mp4-to-wav` (MP4 to WAV) | `extract-audio` (digabung) |
| `audio-converter` (Audio Converter) | `audio-converter` |
| `wav-to-mp3` (WAV to MP3) | `audio-converter` (digabung) |
| `m4a-to-mp3` (M4A to MP3) | `audio-converter` (digabung) |
| `ogg-to-mp3` (OGG to MP3) | `audio-converter` (digabung) |
| `flac-to-mp3` (FLAC to MP3) | `audio-converter` (digabung) |
| `mp3-to-wav` (MP3 to WAV) | `audio-converter` (digabung) |
| `mp3-to-ogg` (MP3 to OGG) | `audio-converter` (digabung) |
| `word-counter` (Word & Character Counter) | `word-counter` |
| `json-formatter` (JSON Formatter) | `json-formatter` |
| `diff-checker` (Diff Checker) | `diff-checker` |
| `csv-to-json` (CSV to JSON) | `csv-to-json` |
| `json-to-csv` (JSON to CSV) | `json-to-csv` |
| `case-converter` (Case Converter) | `case-converter` |
| `remove-duplicate-lines` (Remove Duplicate Lines) | `remove-duplicate-lines` |
| `markdown-to-html` (Markdown to HTML) | `markdown-to-html` |
| `markdown-to-pdf` (Markdown to PDF) | `markdown-to-pdf` |
| `base64-text` (Base64 Encode & Decode) | `base64-text` |
| `url-encode` (URL Encode & Decode) | `url-encode` |
| `regex-tester` (Regex Tester) | `regex-tester` |
| `text-to-speech` (Text to Speech) | `text-to-speech` |
| `find-and-replace` (Find & Replace) | `find-and-replace` |
| `sort-lines` (Sort Lines) | `sort-lines` |
| `clean-text` (Clean Up Text) | `clean-text` |
| `text-to-slug` (Text to URL Slug) | `text-to-slug` |
| `lorem-ipsum` (Lorem Ipsum Generator) | `lorem-ipsum` |
| `html-entities` (HTML Entities) | `html-entities` |
| `hash-generator` (Hash Generator) | `hash-generator` |
| `uuid-generator` (UUID Generator) | `uuid-generator` |
| `unix-timestamp` (Unix Time Converter) | `unix-timestamp` |
| `qr-code-generator` (QR Code Generator) | `qr-code-generator` |
| `password-generator` (Password Generator) | `password-generator` |
| `invoice-generator` (Invoice Generator) | `invoice-generator` |
| `zip-files` (Zip Files) | `zip-files` |
| `unzip-files` (Unzip Files) | `unzip-files` |
| `unit-converter` (Unit Converter) | `unit-converter` |
| `percentage-calculator` (Percentage Calculator) | `percentage-calculator` |
| `loan-calculator` (Loan Calculator) | `loan-calculator` |
| `timezone-converter` (Time Zone Converter) | `timezone-converter` |
| `aspect-ratio-calculator` (Aspect Ratio Calculator) | `aspect-ratio-calculator` |
| `color-converter` (Color Converter) | `color-converter` |
| `qr-code-reader` (QR Code Reader) | `qr-code-reader` |
| `age-calculator` (Age Calculator) | `age-calculator` |
| `date-difference` (Days Between Dates) | `date-difference` |
| `countdown-timer` (Timer & Stopwatch) | `countdown-timer` |
| `random-picker` (Random Picker) | `random-picker` |
| `tip-calculator` (Tip & Bill Splitter) | `tip-calculator` |
