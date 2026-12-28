# Tambahan tools developer ala IT-Tools

Dec 29, 2026 · @rebornian48

## Ringkasan

Dari 86 tools IT-Tools yang kamu tempel, **49 layak jadi tools baru**, sehingga situs kita naik dari 95 ke **144 tools**. Sisanya sudah ada di rencana (18), cukup memperluas tool yang ada (7), digabung ke tool baru yang sama (11), atau tidak disarankan (1).

- Hampir semua tambahan adalah tools developer: kripto, format data, web, dan jaringan. Semuanya tetap jalan di browser, tanpa server.
- 43 dari 49 tergolong mudah, 5 sedang, 1 sulit (Cek Tanda Tangan PDF).
- Prinsip gabung yang sama dengan rencana awal tetap dipakai: 8 konverter JSON/YAML/TOML/XML jadi satu Konverter Format Data, dan alamat lamanya jadi halaman SEO opsional (21 halaman baru).
- Diusulkan dua kategori baru: **Developer & Keamanan** dan **Jaringan**.
- IT-Tools berlisensi GPL-3.0 (lihat [repositorinya](https://github.com/CorentinTh/it-tools)). Kita pelajari idenya saja, pakai library npm aslinya langsung, dan tulis kode, teks, serta desain sendiri.

## Yang sudah ada di rencana 95 tools

18 tools IT-Tools sudah tercakup penuh, jadi tidak perlu dibuat lagi. 7 lainnya cukup ditambah opsi pada tool kita.

| Tool IT-Tools | Tool kita | Tindakan |
| --- | --- | --- |
| UUIDs generator | Pembuat UUID (#77) | Sudah ada |
| Base64 string encoder/decoder | Base64 Teks (#66) | Sudah ada |
| Color converter | Konverter Warna (#89) | Sudah ada |
| Case converter | Ubah Huruf Besar/Kecil (#62) | Sudah ada |
| Markdown to HTML | Markdown ke HTML (#64) | Sudah ada |
| Encode/decode URL | Encode/Decode URL (#67) | Sudah ada |
| Escape HTML entities | Entitas HTML (#75) | Sudah ada |
| Slugify string | Teks ke Slug URL (#73) | Sudah ada |
| QR Code generator | Pembuat Kode QR (#79) | Sudah ada |
| JSON prettify, JSON minify | Rapikan JSON (#58) | Sudah ada; `/json-minify` jadi halaman SEO |
| JSON to CSV | JSON ke CSV (#61) | Sudah ada |
| Regex Tester | Uji Regex (#68) | Sudah ada |
| Percentage calculator | Kalkulator Persen (#85) | Sudah ada |
| Chronometer | Timer & Stopwatch (#93) | Sudah ada |
| Lorem ipsum generator | Pembuat Lorem Ipsum (#74) | Sudah ada |
| Text statistics | Hitung Kata & Karakter (#57) | Sudah ada; tambah ukuran dalam byte |
| Text diff | Cek Perbedaan Teks (#59) | Sudah ada |
| Token generator | Pembuat Kata Sandi (#80) | Perluas: mode token (panjang bebas, pilih jenis karakter) |
| Hash text | Pembuat Hash (#76) | Perluas: MD5, SHA-224, SHA-384, SHA3, RIPEMD-160 lewat library hash-wasm |
| ULID generator | Pembuat UUID (#77) | Perluas: pilihan UUID v4, v7, atau ULID |
| Date-time converter | Konverter Waktu Unix (#78) | Perluas: ISO 8601, RFC 2822, format lokal Indonesia |
| Base64 file converter | Gambar ⇄ Base64 (#26) | Perluas: terima semua jenis file, bukan hanya gambar |
| WiFi QR Code generator | Pembuat Kode QR (#79) | Perluas: mode WiFi (nama jaringan, sandi, enkripsi) |
| Temperature converter | Konverter Satuan (#84) | Perluas: Rankine, Réaumur, Delisle, Newton, Rømer |

Satu tool tidak disarankan: **BIP39 passphrase generator**. Orang bisa mengetik frasa pemulihan dompet kripto asli di situ, dan risikonya tidak sebanding dengan manfaatnya untuk pengguna umum.

## Daftar 49 tools baru

Nomor melanjutkan `tools-inventory.md` (#96 sampai #144). Semua jalan di browser; library berat dimuat hanya saat tool dibuka.

### Developer & Keamanan (kategori baru, 10 tools)

| # | Slug | Nama kita | Fungsi | Library | Kesulitan |
| --- | --- | --- | --- | --- | --- |
| 96 | `bcrypt` | Bcrypt Hash & Cek | Buat hash bcrypt dan cocokkan dengan teks | bcryptjs | Mudah |
| 97 | `encrypt-text` | Enkripsi & Dekripsi Teks | Kunci teks dengan kata sandi (AES), buka lagi | Web Crypto (AES-GCM) | Mudah |
| 98 | `hmac-generator` | Pembuat HMAC | Hash dengan kunci rahasia, pilih fungsi hash | Web Crypto + hash-wasm | Mudah |
| 99 | `rsa-key-generator` | Pembuat Kunci RSA | Pasangan kunci publik/privat format PEM | Web Crypto | Mudah |
| 100 | `password-strength` | Cek Kekuatan Kata Sandi | Skor kekuatan dan perkiraan waktu dibobol | zxcvbn-ts | Mudah |
| 101 | `otp-generator` | Pembuat Kode OTP | Kode TOTP 2FA dari secret, plus QR untuk aplikasi authenticator | otpauth + qrcode | Mudah |
| 102 | `jwt-parser` | Baca JWT | Tampilkan header, isi, dan masa berlaku token | JS murni | Mudah |
| 103 | `basic-auth-generator` | Pembuat Header Basic Auth | Header Authorization dari nama pengguna dan sandi | btoa | Mudah |
| 104 | `string-obfuscator` | Samarkan Teks | Tampilkan awal dan akhir saja, misalnya `sk-1••••9f` | JS murni | Mudah |
| 105 | `pdf-signature-checker` | Cek Tanda Tangan PDF | Periksa apakah PDF bertanda tangan digital sudah diubah | pkijs + asn1js | Sulit |

### Developer: web, kode, dan format data (21 tools)

| # | Slug | Nama kita | Fungsi | Library | Kesulitan |
| --- | --- | --- | --- | --- | --- |
| 106 | `data-format-converter` | Konverter Format Data | JSON, YAML, TOML, XML saling ubah (8 tools asli digabung) | yaml + smol-toml + fast-xml-parser | Mudah |
| 107 | `code-formatter` | Rapikan Kode | Rapikan SQL (banyak dialek), XML, YAML (3 tools asli digabung) | sql-formatter + yaml | Mudah |
| 108 | `url-parser` | Bedah URL | Pecah URL jadi protokol, host, port, path, parameter | URL API | Mudah |
| 109 | `json-diff` | Bandingkan JSON | Beda dua objek JSON per kunci | jsondiffpatch | Mudah |
| 110 | `crontab-generator` | Pembuat Crontab | Susun jadwal cron dan baca artinya dalam kalimat | cronstrue + cron-parser | Mudah |
| 111 | `chmod-calculator` | Kalkulator Chmod | Centang izin, dapat angka (755) dan perintahnya | JS murni | Mudah |
| 112 | `docker-compose-converter` | Docker Run ke Compose | Ubah perintah `docker run` jadi file docker-compose | composerize | Sedang |
| 113 | `og-meta-generator` | Pembuat Meta Open Graph | Tag meta untuk pratinjau link di WhatsApp, X, Facebook | JS murni | Mudah |
| 114 | `user-agent-parser` | Bedah User-Agent | Browser, mesin, OS, dan jenis perangkat dari teks user-agent | ua-parser-js | Mudah |
| 115 | `device-information` | Info Perangkat | Ukuran layar, pixel ratio, user-agent perangkat sendiri | Navigator + Screen API | Mudah |
| 116 | `http-status-codes` | Kode Status HTTP | Daftar semua kode dan artinya, bisa dicari | data statis | Mudah |
| 117 | `mime-types` | Tipe MIME | Cari tipe MIME dari ekstensi dan sebaliknya | mime-db | Mudah |
| 118 | `keycode-info` | Info Tombol Keyboard | Tekan tombol, lihat key, code, location, modifier | KeyboardEvent | Mudah |
| 119 | `safelink-decoder` | Buka Outlook Safelink | Ambil link asli dari link SafeLinks Outlook | URL API | Mudah |
| 120 | `svg-placeholder` | Pembuat Placeholder SVG | Gambar pengganti dengan ukuran, warna, teks bebas | JS murni | Mudah |
| 121 | `html-wysiwyg-editor` | Editor HTML Visual | Ketik seperti di Word, kode HTML muncul langsung | Tiptap + DOMPurify | Sedang |
| 122 | `email-normalizer` | Normalisasi Email | Samakan format alamat email untuk bersihkan data ganda | JS murni | Mudah |
| 123 | `list-converter` | Olah Daftar | Transpose, beri awalan/akhiran, balik, urutkan per baris | JS murni | Mudah |
| 124 | `git-cheatsheet` | Contekan Git | Perintah Git yang sering dipakai, bisa disalin | konten statis | Mudah |
| 125 | `regex-cheatsheet` | Contekan Regex | Ringkasan sintaks regex JavaScript, terhubung ke Uji Regex | konten statis | Mudah |
| 126 | `benchmark-builder` | Uji Kecepatan Kode | Bandingkan waktu jalan beberapa potongan JavaScript | performance.now + Web Worker | Sedang |

### Jaringan (kategori baru, 6 tools)

| # | Slug | Nama kita | Fungsi | Library | Kesulitan |
| --- | --- | --- | --- | --- | --- |
| 127 | `ipv4-subnet-calculator` | Kalkulator Subnet IPv4 | Info subnet dari CIDR, plus tab rentang IP ke CIDR (2 tools asli digabung) | JS murni | Mudah |
| 128 | `ipv4-address-converter` | Konverter Alamat IPv4 | IP ke desimal, biner, heksadesimal, IPv6 | JS murni | Mudah |
| 129 | `mac-address-lookup` | Cari Vendor MAC | Nama pabrikan dari alamat MAC | data OUI IEEE (sekitar 1 MB, dimuat saat dipakai) | Sedang |
| 130 | `mac-address-generator` | Pembuat Alamat MAC | Alamat MAC acak dengan awalan dan huruf pilihan | crypto.getRandomValues | Mudah |
| 131 | `ipv6-ula-generator` | Pembuat IPv6 ULA | Alamat lokal sesuai RFC 4193 | Web Crypto | Mudah |
| 132 | `random-port-generator` | Pembuat Port Acak | Nomor port di luar rentang 0 sampai 1023 | JS murni | Mudah |

### Teks & Data (kategori lama, +9 tools)

| # | Slug | Nama kita | Fungsi | Library | Kesulitan |
| --- | --- | --- | --- | --- | --- |
| 133 | `base-converter` | Konverter Basis Bilangan | Desimal, biner, oktal, heksadesimal, basis bebas | BigInt | Mudah |
| 134 | `roman-numeral` | Konverter Angka Romawi | Angka ke Romawi dan sebaliknya | JS murni | Mudah |
| 135 | `text-to-nato` | Teks ke Alfabet NATO | Alfa, Bravo, Charlie untuk mengeja lewat telepon | JS murni | Mudah |
| 136 | `text-encoding` | Teks ⇄ Biner & Unicode | Teks ke biner ASCII atau kode Unicode, dan sebaliknya (2 tools asli digabung) | TextEncoder | Mudah |
| 137 | `emoji-picker` | Pemilih Emoji | Cari dan salin emoji beserta kode Unicode-nya | emojibase-data | Mudah |
| 138 | `numeronym` | Pembuat Numeronim | Singkatan seperti i18n dari internationalization | JS murni | Mudah |
| 139 | `ascii-art` | Teks ASCII Art | Teks besar dari huruf ASCII, banyak font | figlet | Mudah |
| 140 | `phone-parser` | Cek & Format Nomor Telepon | Validasi, negara, jenis nomor, format +62 | libphonenumber-js | Mudah |
| 141 | `iban-validator` | Cek IBAN | Validasi nomor rekening internasional IBAN | ibantools | Mudah |

### Sehari-hari (+2) dan Video & Audio (+1)

| # | Slug | Nama kita | Fungsi | Library | Kesulitan |
| --- | --- | --- | --- | --- | --- |
| 142 | `math-evaluator` | Kalkulator Ekspresi | Hitung rumus dengan sqrt, sin, cos, abs, dan lain-lain | mathjs | Mudah |
| 143 | `eta-calculator` | Kalkulator Perkiraan Selesai | Jam selesai dan sisa waktu dari laju kerja, misalnya unduhan | JS murni | Mudah |
| 144 | `camera-recorder` | Kamera & Perekam Video | Foto atau rekam video dari webcam/kamera HP | getUserMedia + MediaRecorder | Sedang |

### Halaman SEO opsional baru (21)

Sama seperti rencana awal, alamat tools yang digabung atau diperluas dibuat jadi halaman pendarat yang membuka tool kita dengan preset:

- Konverter Format Data: `/yaml-to-json`, `/yaml-to-toml`, `/json-to-yaml`, `/json-to-toml`, `/toml-to-json`, `/toml-to-yaml`, `/xml-to-json`, `/json-to-xml`
- Rapikan Kode: `/sql-prettify`, `/xml-formatter`, `/yaml-prettify`
- Teks ⇄ Biner & Unicode: `/text-to-binary`, `/text-to-unicode`
- Tool lama yang diperluas: `/token-generator`, `/ulid-generator`, `/date-converter`, `/base64-file-converter`, `/wifi-qrcode-generator`, `/temperature-converter`, `/json-minify`
- Kalkulator Subnet IPv4: `/ipv4-range-expander`

## Urutan pembangunan

Tambahan ini masuk setelah fase 2 rencana awal (tools cepat), karena hampir semuanya JavaScript murni dan bisa dibangun paralel dengan fase PDF dan video.

1. **Gelombang A, perluasan (7 tools lama):** mode token, hash tambahan, ULID, format tanggal, Base64 semua file, QR WiFi, satuan suhu. Murah karena komponennya sudah ada, dan langsung menambah 7 halaman SEO.
2. **Gelombang B, developer paling dicari (14 tools):** Konverter Format Data, Rapikan Kode, Baca JWT, Bedah URL, Konverter Basis Bilangan, Pembuat Crontab, Kalkulator Chmod, Kalkulator Subnet IPv4, Bcrypt, Enkripsi Teks, Pembuat HMAC, Cek Kekuatan Kata Sandi, Pembuat Kode OTP, Pembuat Kunci RSA.
3. **Gelombang C, sisa yang mudah (29 tools):** semua tools Mudah lain di daftar, termasuk kategori Jaringan, teks, dan kalkulator. Cek IBAN ditaruh paling akhir karena IBAN tidak dipakai bank di Indonesia.
4. **Gelombang D, sedang dan sulit (6 tools):** Docker Run ke Compose, Editor HTML Visual, Cari Vendor MAC, Uji Kecepatan Kode, Kamera & Perekam Video, lalu Cek Tanda Tangan PDF.

Setelah gelombang B, situs sudah punya isi developer yang cukup untuk dipromosikan ke komunitas programmer.

## Catatan teknis

Stack tetap sama (Astro + React + TypeScript); tambahan ini tidak butuh server.

- **Lisensi:** IT-Tools GPL-3.0. Jangan salin kode, teks, atau ikon dari repositorinya. Library di tabel di atas berlisensi MIT, BSD, atau Apache; cantumkan di halaman `/lisensi`.
- **Registry:** tambahkan 49 entri `tool` dan 21 entri `pendarat` di `src/data/tools.ts`, plus dua kategori baru `developer` dan `jaringan` dengan warna penandanya.
- **Muat saat dipakai:** mathjs, libphonenumber-js, data OUI, emojibase, figlet, dan Tiptap cukup besar. Pakai dynamic import supaya halaman lain tetap ringan.
- **Kripto:** pakai Web Crypto bila tersedia. Mode enkripsi lama (TripleDES, Rabbit, RC4) cukup untuk membuka data lama dan diberi label tidak aman. Jangan simpan sandi, kunci, atau secret OTP di localStorage.
- **Privasi:** tulis di halaman JWT, OTP, Bcrypt, dan Enkripsi bahwa semua diproses di perangkat dan tidak ada yang dikirim.
- **Mesin bersama:** Pembuat HMAC memakai modul hash yang sama dengan Pembuat Hash; Bandingkan JSON memakai tampilan beda dari Cek Perbedaan Teks; Kamera & Perekam Video berbagi kode dengan Perekam Suara dan Perekam Layar (grup Y).
- **Konten statis:** Kode Status HTTP, Contekan Git, dan Contekan Regex ditulis ulang dalam bahasa Indonesia. Ini bagus untuk SEO karena jarang ada versi Indonesianya.
- **Bahasa:** tabel ini memakai nama Indonesia; slug tetap bahasa Inggris supaya cocok dengan kata kunci pencarian.
