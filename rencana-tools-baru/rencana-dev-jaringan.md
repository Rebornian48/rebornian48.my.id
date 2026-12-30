# Rencana pengembangan — tambahan tools Developer & Jaringan (ala IT-Tools)

Disusun 29 Des 2026 · lanjutan dari `tools-inventory.md` (#1–95) & `KOMPARASI.md`.
Sumber usulan: `sumber-it-tools.md` (file `Tambahan_tools_developer_ala_IT-Tools.md`, @rebornian48).

> **Baca ini dulu sebelum membangun.** File ini **bukan** salinan usulan mentah — ini
> hasil **cek + komparasi terhadap kode yang benar-benar ada di repo** (bukan hanya klaim
> di dokumen sumber) dan **penyesuaian ke arsitektur situs ini**. Dokumen sumber menulis
> untuk stack **Astro + React + TypeScript** dengan registry `src/data/tools.ts`; situs kita
> **bukan itu** (HTML/PHP statis + JS vanilla + shell suite bersama `assets/suite.*`, tanpa
> build step). Angka & langkah di sini sudah disesuaikan.

> **Status pembangunan (diperbarui 29 Des 2026).** Gelombang pertama sudah dibangun & lolos uji
> Playwright (18/18 fungsional, 0 error konsol) — **semua tool yang murni JS / Web Crypto**, tanpa
> menambah library di `assets/vendor/`:
> - ✅ Suite **`/dev/`** (20 alat): `encrypt-text`, `rsa-key-generator`, `hmac-generator`,
>   `otp-generator` (TOTP, reuse `qrcode-generator`), `basic-auth-generator`, `string-obfuscator`,
>   `url-parser`, `og-meta-generator`, `device-information`, `http-status-codes`, `keycode-info`,
>   `safelink-decoder`, `email-normalizer`, `mime-types`, `chmod-calculator`, `svg-placeholder`,
>   `list-converter`, `base64-file`, `git-cheatsheet`, `regex-cheatsheet`.
> - ✅ Suite **`/jaringan/`** (5 alat): `ipv4-subnet-calculator` (+tab rentang→CIDR),
>   `ipv4-address-converter`, `ipv6-ula-generator`, `mac-address-generator`, `random-port-generator`.
> - ✅ **`/teks/`** +5 baru (`base-converter`, `roman-numeral`, `text-encoding`, `text-to-nato`,
>   `numeronym`) + perluasan UUID ULID, Unix ISO/RFC2822/relatif, Hitung Kata byte.
> - ✅ **`/sehari-hari/`** +2 (`math-evaluator` evaluator aman tanpa `eval`, `eta-calculator`).
> - ✅ Katalog beranda (kartu + JSON-LD `ItemList` posisi 19/20, `numberOfItems` 18→20), `sitemap.xml`.
>
> **Gelombang kedua (Gelombang B) sudah dibangun & lolos uji Playwright (13/13, 0 error konsol)** —
> tool "paling dicari" yang butuh pustaka, kini **di-self-host** di `assets/vendor/` (dimuat lazy
> via `Suite.load()`):
> - ✅ Suite **`/dev/`** +5: `data-format-converter` (JSON/YAML/TOML/XML via `js-yaml`+`smol-toml`+`fast-xml-parser`),
>   `code-formatter` (SQL/JSON/XML/YAML via `sql-formatter`+`js-yaml`+`fast-xml-parser`),
>   `crontab-generator` (`cronstrue` i18n `id`), `bcrypt` (`bcryptjs`), `password-strength` (`zxcvbn`).
> - ✅ Perluasan **`devformat` JWT** → klaim `iat`/`nbf`/`exp` jadi waktu terbaca + selisih relatif + badge status.
> - Pustaka vendor baru: `js-yaml`, `sql-formatter`, `cronstrue-i18n`, `bcrypt(js)`, `zxcvbn` (UMD),
>   `smol-toml` & `fast-xml-parser` (bundle IIFE via esbuild).
>
> **Gelombang ketiga (Gelombang C `/teks/`) sudah dibangun & lolos uji Playwright (11/11, 0 error konsol):**
> - ✅ **`/teks/`** +3: `ascii-art` (`figlet` + 14 font self-host), `phone-parser` (`libphonenumber-js/max`),
>   `iban-validator` (`ibantools`) — grup baru "Validasi & data".
> - ✅ Perluasan **`teks` Hash** → +MD5, SHA3-256, SHA3-512, RIPEMD-160 (`hash-wasm`, lazy).
> - Pustaka vendor baru: `figlet`, `libphonenumber`, `ibantools`, `hash-wasm` (bundle IIFE via esbuild).
>
> **Gelombang keempat (Gelombang D `/dev/`) sudah dibangun & lolos uji Playwright (6/6, 0 error konsol):**
> - ✅ Suite **`/dev/`** +4: `json-diff` (`jsondiffpatch` + CSS formatter), `user-agent-parser` (`ua-parser-js` v1),
>   `docker-compose-converter` (`composerize`), `benchmark-builder` (JS murni di Web Worker, kalibrasi + timeout).
> - Pustaka vendor baru: `jsondiffpatch`, `ua-parser-js`, `composerize` (bundle/UMD self-host).
>
> **Gelombang kelima (data `/teks/` + `/jaringan/`) sudah dibangun & lolos uji Playwright (8/8, 0 error konsol):**
> - ✅ **`/teks/`** `emoji-picker` (emojibase `ms`, 1906 emoji, dataset self-host ~240 KB).
> - ✅ **`/jaringan/`** `mac-address-lookup` (OUI IEEE via nmap-mac-prefixes, ~39 rb vendor, ~1,1 MB; + deteksi LAA/multicast).
> - Suite `/teks/` & `/jaringan/` kini **lengkap**.
>
> **Gelombang keenam (`/dev/`) sudah dibangun & lolos uji Playwright (4/4, 0 error konsol):**
> - ✅ **`/dev/`** `html-wysiwyg-editor` — editor teks-kaya `contenteditable` + keluaran HTML dibersihkan `DOMPurify` (tanpa Tiptap).
>
> **Gelombang ketujuh (perluasan `randomizer` + `calc`) sudah dibangun & lolos uji Playwright (7/7, 0 error konsol):**
> - ✅ **`randomizer`** Password → +mode **Token** (hex / Base64 URL-safe / alfanumerik / angka, panjang 1–512, `crypto.getRandomValues`).
> - ✅ **`calc`** Konverter Suhu → +Rankine, Réaumur, Delisle, Newton, Rømer. **Kolom perluasan kini 7/7.**
>
> **Belum dibangun:** `/dev/` → `pdf-signature-checker` (pkijs, kompleks);
> `camera-recorder` (menunggu suite Video & Audio). Tidak ada perluasan tersisa.

---

## 0. Status repo saat ini (konteks)

Sudah dibangun sebagai **suite** (shell bersama `assets/suite.js` → `Suite.start({groups})`,
peluncur grid + pencarian + deep-link `#<slug>`):

| Suite | Path | Jml | Fase |
|---|---|---|---|
| Teks & Data | `/teks/` | 22 | 1 ✅ |
| Sehari-hari | `/sehari-hari/` | 17 | 2 ✅ |
| Konverter | `/konverter/` | 6 | 3 ✅ |
| Gambar | `/gambar/` | 15 (/18) | 4 ✅ |

Masih di rencana awal, **belum** dibangun: **PDF (15)** & **Video & Audio (17)**, plus
`remove-background` (ditunda — perlu model AI ~50 MB). Tool lama non-suite yang relevan untuk
komparasi: `devformat/` (JSON · Base64 · URL · **JWT** · Diff · Vault), `calc/` (konverter
satuan, dll.), `randomizer/` (password generator, dll.), `qr/`.

---

## 1. Komparasi terverifikasi (hasil cek repo, bukan hanya klaim sumber)

Dokumen sumber sudah memetakan 18 "sudah ada" + 7 "perluas" dengan benar. Di bawah ini
**temuan tambahan / koreksi** setelah memeriksa kode nyata — inilah yang membuat daftar
"baru" sedikit menyusut dan beberapa "perluas" ternyata **sudah selesai**:

### 1a. KOREKSI — sudah ada, jadi JANGAN dibangun sebagai tool baru
| Usulan | Status nyata di repo | Tindakan |
|---|---|---|
| **#102 `jwt-parser` (Baca JWT)** | **SUDAH ADA** — tab **JWT** di `devformat/` (decode header + payload base64url, peringatan "tidak verifikasi signature"). Dokumen sumber melewatkan ini. | **Turunkan jadi "perluas"**: tambah tampilan `exp`/`iat`/`nbf` sebagai waktu terbaca + sisa masa berlaku di tab JWT devformat. **Bukan** tool ke-49. |

→ Jadi **tool baru yang benar-benar baru = 48**, bukan 49.

### 1b. KOREKSI — "perluas" yang ternyata SUDAH SELESAI
| Usulan "perluas" di sumber | Status nyata | Tindakan |
|---|---|---|
| **#79 WiFi QR Code → perluas QR** | **SUDAH** — `sehari-hari` Pembuat Kode QR sudah punya mode **Wi-Fi, vCard, email, SMS, WhatsApp**. | Coret dari daftar perluas. |
| Hash → tambah SHA-family | `teks` Pembuat Hash sudah **SHA-1/256/384/512** (Web Crypto). | Sisakan **hanya** MD5 / SHA-224 / SHA3 / RIPEMD-160 (via `hash-wasm`). |
| ULID → UUID generator | `teks` Pembuat UUID sudah **v4 + v7**. | Tinggal **tambah opsi ULID** (inkremental). |
| Date-time → Unix converter | `teks` Konverter Waktu Unix sudah ts⇄tanggal lokal/UTC. | Tinggal **tambah ISO 8601 / RFC 2822 / format id-ID**. |

### 1c. BENAR — genuinely baru (dicek, tidak ada di repo)
Disapu seluruh repo untuk: `bcrypt, hmac, rsa, crontab, chmod, subnet, base-converter,
roman, nato, numeronym, ascii/figlet, mime, user-agent, http-status, otp/totp, iban,
libphonenumber, emoji, mathjs`. **Semua nihil** (yang "kena" hanya false-positive:
`switchMode`→"chmod", "Romania"→"roman", emoji game RPS, dsb.). Jadi 48 tool sisanya aman
sebagai tool baru.

### 1d. Catatan gabung yang tetap berlaku
- `image-base64` kita (di `/gambar/`) saat ini **khusus gambar**. Usulan "Base64 file
  converter" (#42 sumber) = **perluas** agar terima **semua jenis file** → data URI. Taruh
  di `/dev/` sebagai tool teks/berkas, atau perluas yang di gambar. (Rekomendasi: tool
  terpisah di `/dev/` supaya gambar tetap fokus visual.)
- Delapan konverter JSON/YAML/TOML/XML tetap **digabung** → satu **Konverter Format Data**.
- Tiga formatter (SQL/XML/YAML) tetap **digabung** → satu **Rapikan Kode**.
- Dua (teks→biner, teks→unicode) digabung → **Teks ⇄ Biner & Unicode**.
- Dua subnet (CIDR info + range→CIDR) digabung → **Kalkulator Subnet IPv4** (tab).

### 1e. Tetap TIDAK disarankan
- **BIP39 passphrase generator** — risiko orang mengetik seed phrase dompet asli. Lewati.

---

## 2. Penyesuaian arsitektur (WAJIB — beda dari dokumen sumber)

| Dokumen sumber (Astro/React) | Realita repo ini |
|---|---|
| `src/data/tools.ts` registry + 2 kategori `developer`/`jaringan` | **Tidak ada registry kode.** "Kategori" = **suite** (satu folder berisi `index.html` lean + `tools.js` yang memanggil `Suite.start`). Katalog = **kartu beranda + JSON-LD `ItemList` + `sitemap.xml`** yang disunting manual. |
| React components per tool | **Builder vanilla** per tool: `{slug,name,icon,desc,kw,build()}` di `tools.js`; `build()` kembalikan `Node`. Pakai helper `Suite.*` (`h`, `toast`, `download`, `copyText`, `load`, dll.). |
| `dynamic import()` lib besar | **`Suite.load('/assets/vendor/<lib>.js')`** (inject `<script>`, cache per-src) — lib **di-self-host** di `assets/vendor/`, **bukan CDN runtime** (kebijakan repo; satu-satunya pengecualian = core ffmpeg). |
| Tailwind / komponen | Design system sendiri: `theme.css` + `suite.css`, brand-bar `brand.js data-app="…"`, neo-brutalist, dark/light, `:focus-visible`, `prefers-reduced-motion`. |

**Dua kategori baru → dua suite baru:**
- **`/dev/`** — *Developer & Keamanan* (kripto, keamanan, web & API, format & kode, referensi).
- **`/jaringan/`** — *Jaringan* (IP, subnet, MAC, port).

**Penambahan ke suite yang sudah ada:** `/teks/` (+9 teks/data), `/sehari-hari/` (+2 kalkulator),
dan suite **Video & Audio** (+1 `camera-recorder`, dibangun saat Fase Video & Audio jalan).

> Catatan nama: sudah ada `devkit/` (NIK + GenderSense) & `devformat/` (format/decode).
> Suite baru pakai slug **`/dev/`** agar tak bentrok; `devformat` tetap berdiri (atau kelak
> deep-link dari `/dev/`). Jangan menata ulang tool lama tanpa perlu.

---

## 3. Peta penempatan 48 tool baru + perluasan (ke suite repo ini)

Penomoran meneruskan inventaris (#96–144). Kolom **"Taruh di"** = keputusan repo ini.

### Suite BARU `/dev/` — Developer & Keamanan

**Grup: Keamanan & kripto**
| Status | # | Slug | Nama | Lib (self-host) | Sulit |
|---|---|---|---|---|---|
| ✅ jadi | 96 | ~~`bcrypt`~~ | Bcrypt Hash & Cek | `bcryptjs` (self-host) | Mudah |
| ✅ jadi | 97 | ~~`encrypt-text`~~ | Enkripsi & Dekripsi Teks | Web Crypto (AES-GCM) | Mudah |
| ✅ jadi | 98 | ~~`hmac-generator`~~ | Pembuat HMAC | Web Crypto (HMAC-SHA, tanpa `hash-wasm`) | Mudah |
| ✅ jadi | 99 | ~~`rsa-key-generator`~~ | Pembuat Kunci RSA (PEM) | Web Crypto | Mudah |
| ✅ jadi | 100 | ~~`password-strength`~~ | Cek Kekuatan Kata Sandi | `zxcvbn` (self-host) | Mudah |
| ✅ jadi | 101 | ~~`otp-generator`~~ | Pembuat Kode OTP (TOTP) | Web Crypto HMAC-SHA-1 + Base32 (JS murni) + `qrcode-generator` (sudah ada) | Mudah |
| ✅ jadi | 103 | ~~`basic-auth-generator`~~ | Header Basic Auth | `btoa` (JS murni) | Mudah |
| ✅ jadi | 104 | ~~`string-obfuscator`~~ | Samarkan Teks | JS murni | Mudah |
| ⬜ belum | 105 | `pdf-signature-checker` | Cek Tanda Tangan PDF | `pkijs` + `asn1js` | **Sulit** |

**Grup: Web & API**
| Status | # | Slug | Nama | Lib | Sulit |
|---|---|---|---|---|---|
| ✅ jadi | 102★ | ~~`jwt` (perluas devformat)~~ | Baca JWT (+exp/iat/nbf terbaca + badge) | JS murni | Mudah |
| ✅ jadi | 108 | ~~`url-parser`~~ | Bedah URL | URL API | Mudah |
| ✅ jadi | 113 | ~~`og-meta-generator`~~ | Pembuat Meta Open Graph | JS murni | Mudah |
| ✅ jadi | 114 | ~~`user-agent-parser`~~ | Bedah User-Agent | `ua-parser-js` v1 (self-host) | Mudah |
| ✅ jadi | 115 | ~~`device-information`~~ | Info Perangkat | Navigator/Screen API | Mudah |
| ✅ jadi | 116 | ~~`http-status-codes`~~ | Kode Status HTTP (cari) | data statis (id) | Mudah |
| ✅ jadi | 117 | ~~`mime-types`~~ | Tipe MIME ⇄ ekstensi | peta statis (subset) | Mudah |
| ✅ jadi | 118 | ~~`keycode-info`~~ | Info Tombol Keyboard | KeyboardEvent | Mudah |
| ✅ jadi | 119 | ~~`safelink-decoder`~~ | Buka Outlook SafeLink | URL API | Mudah |
| ✅ jadi | 122 | ~~`email-normalizer`~~ | Normalisasi Email | JS murni | Mudah |

**Grup: Format & kode**
| Status | # | Slug | Nama | Lib | Sulit |
|---|---|---|---|---|---|
| ✅ jadi | 106 | ~~`data-format-converter`~~ | Konverter Format Data (JSON/YAML/TOML/XML) | `js-yaml` + `smol-toml` + `fast-xml-parser` | Mudah |
| ✅ jadi | 107 | ~~`code-formatter`~~ | Rapikan Kode (SQL/JSON/XML/YAML) | `sql-formatter` + `js-yaml` + `fast-xml-parser` | Mudah |
| ✅ jadi | 109 | ~~`json-diff`~~ | Bandingkan JSON | `jsondiffpatch` (self-host) | Mudah |
| ✅ jadi | 110 | ~~`crontab-generator`~~ | Pembuat Crontab | `cronstrue` (i18n `id`) | Mudah |
| ✅ jadi | 111 | ~~`chmod-calculator`~~ | Kalkulator Chmod | JS murni | Mudah |
| ✅ jadi | 120 | ~~`svg-placeholder`~~ | Pembuat Placeholder SVG | JS murni | Mudah |
| ✅ jadi | 123 | ~~`list-converter`~~ | Olah Daftar | JS murni | Mudah |
| ✅ jadi | 112 | ~~`docker-compose-converter`~~ | Docker Run → Compose | `composerize` (self-host) | Sedang |
| ✅ jadi | 121 | ~~`html-wysiwyg-editor`~~ | Editor HTML Visual | `contenteditable` + `DOMPurify` (tanpa Tiptap) | Sedang |
| ✅ jadi | 126 | ~~`benchmark-builder`~~ | Uji Kecepatan Kode | `performance.now` + Web Worker (JS murni) | Sedang |
| ✅ jadi | — | ~~`base64-file`~~ | Base64 Berkas (semua jenis) *(perluas dari sumber #42)* | FileReader/Blob | Mudah |

**Grup: Referensi (konten statis, bagus SEO Indonesia)**
| Status | # | Slug | Nama | Sulit |
|---|---|---|---|---|
| ✅ jadi | 124 | ~~`git-cheatsheet`~~ | Contekan Git | Mudah |
| ✅ jadi | 125 | ~~`regex-cheatsheet`~~ | Contekan Regex (taut ke Uji Regex) | Mudah |

### Suite BARU `/jaringan/` — Jaringan (6; **5 jadi**, 1 belum)
| Status | # | Slug | Nama | Lib | Sulit |
|---|---|---|---|---|---|
| ✅ jadi | 127 | ~~`ipv4-subnet-calculator`~~ | Kalkulator Subnet IPv4 (+tab range→CIDR) | JS murni | Mudah |
| ✅ jadi | 128 | ~~`ipv4-address-converter`~~ | Konverter Alamat IPv4 (dec/bin/hex/IPv6) | JS murni | Mudah |
| ✅ jadi | 129 | ~~`mac-address-lookup`~~ | Cari Vendor MAC | OUI IEEE (nmap-mac-prefixes, ~39rb, self-host) | Sedang |
| ✅ jadi | 130 | ~~`mac-address-generator`~~ | Pembuat Alamat MAC | `crypto.getRandomValues` | Mudah |
| ✅ jadi | 131 | ~~`ipv6-ula-generator`~~ | Pembuat IPv6 ULA (RFC 4193) | Web Crypto | Mudah |
| ✅ jadi | 132 | ~~`random-port-generator`~~ | Pembuat Port Acak | JS murni | Mudah |

### Tambah ke `/teks/` (+9; **5 jadi**, 4 belum)
| Status | # | Slug | Nama | Lib | Sulit |
|---|---|---|---|---|---|
| ✅ jadi | 133 | ~~`base-converter`~~ | Konverter Basis Bilangan | BigInt | Mudah |
| ✅ jadi | 134 | ~~`roman-numeral`~~ | Konverter Angka Romawi | JS murni | Mudah |
| ✅ jadi | 135 | ~~`text-to-nato`~~ | Teks ke Alfabet NATO | JS murni | Mudah |
| ✅ jadi | 136 | ~~`text-encoding`~~ | Teks ⇄ Biner & Unicode | TextEncoder | Mudah |
| ✅ jadi | 137 | ~~`emoji-picker`~~ | Pemilih Emoji | `emojibase-data` ms (self-host, 1906) | Mudah |
| ✅ jadi | 138 | ~~`numeronym`~~ | Pembuat Numeronim (i18n) | JS murni | Mudah |
| ✅ jadi | 139 | ~~`ascii-art`~~ | Teks ASCII Art | `figlet` + 14 font (self-host, lazy) | Mudah |
| ✅ jadi | 140 | ~~`phone-parser`~~ | Cek & Format Nomor Telepon | `libphonenumber-js/max` (self-host, lazy) | Mudah |
| ✅ jadi | 141 | ~~`iban-validator`~~ | Cek IBAN | `ibantools` (self-host, lazy) | Mudah |

### Tambah ke `/sehari-hari/` (+2; **2 jadi**)
| Status | # | Slug | Nama | Lib | Sulit |
|---|---|---|---|---|---|
| ✅ jadi | 142 | ~~`math-evaluator`~~ | Kalkulator Ekspresi | evaluator aman shunting-yard (JS murni, **tanpa** `mathjs`/`eval`) | Mudah |
| ✅ jadi | 143 | ~~`eta-calculator`~~ | Kalkulator Perkiraan Selesai | JS murni | Mudah |

### Tambah ke suite Video & Audio (saat fase itu, +1)
| Status | # | Slug | Nama | Lib | Sulit |
|---|---|---|---|---|---|
| ⬜ belum | 144 | `camera-recorder` | Kamera & Perekam Video | getUserMedia + MediaRecorder (berbagi kode grup Y: voice/screen recorder) | Sedang |

### Perluasan tool yang sudah ada (bukan tool baru)
- ✅ ~~**`devformat` JWT** → tampilkan `exp`/`iat`/`nbf` sebagai waktu + sisa berlaku.~~ (jadi + badge status)
- ✅ ~~**`teks` Hash** → +MD5, SHA3-256/512, RIPEMD-160 (`hash-wasm` self-host, lazy).~~ (jadi)
- ✅ ~~**`teks` UUID** → +opsi **ULID**.~~ (jadi)
- ✅ ~~**`teks` Unix** → +ISO 8601 / RFC 2822 / format id-ID.~~ (jadi)
- ✅ ~~**`teks` Hitung Kata** → +ukuran dalam **byte**.~~ (jadi)
- ✅ ~~**`randomizer` Password** → +mode **token**.~~ (jadi — toggle Password/Token; hex, Base64 URL-safe, alfanumerik, angka; panjang 1–512; `crypto.getRandomValues`)
- ✅ ~~**`calc` Konverter Satuan (suhu)** → +Rankine, Réaumur, Delisle, Newton, Rømer.~~ (jadi — konversi via basis Celsius)

---

## 4. Halaman SEO opsional (21) — cara di repo ini

Dokumen sumber mengusulkan 21 alamat pendarat. Di repo kita sudah ada polanya: **folder
kecil berisi `index.html`** dengan judul + 1 paragraf + FAQ singkat + `<link rel=canonical>`,
yang **deep-link** ke tool suite lewat `#<slug>` (shell sudah dukung `#slug`). Jika tool
butuh preset format (mis. `yaml-to-json`), tambahkan pembacaan parameter ringan di `tools.js`
(mis. `?from=yaml&to=json` → set nilai awal). Daftar alamat: lihat `sumber-it-tools.md` §
"Halaman SEO opsional baru" (8 format-data, 3 formatter, 2 teks-encoding, 7 perluasan lama,
1 subnet-range). **Tidak wajib** dan tidak menambah logika tool baru.

---

## 5. Urutan pembangunan (Fase 5 — Developer & Jaringan)

Hampir semua JS murni → bisa **paralel** dengan Fase PDF & Video yang belum jalan. Urutan
mengikuti dokumen sumber, disesuaikan (jwt dicoret dari "baru"; WiFi-QR dicoret dari "perluas"):

1. **Gelombang A — perluasan murah (komponen sudah ada): ✅ SELESAI.** ✅ ULID (teks), ✅ format tanggal
   ISO/RFC (teks), ✅ byte di hitung-kata (teks), ✅ Base64 semua berkas, ✅ JWT exp/iat/nbf (devformat),
   ✅ hash tambahan MD5/SHA3/RIPEMD (teks), ✅ mode token (randomizer), ✅ suhu tambahan (calc).
2. **Gelombang B — developer paling dicari (14): ✅ SELESAI.** ✅ Bedah URL, ✅ Konverter Basis Bilangan,
   ✅ Kalkulator Chmod, ✅ Kalkulator Subnet IPv4, ✅ Enkripsi Teks, ✅ Pembuat HMAC, ✅ Pembuat Kode
   OTP, ✅ Pembuat Kunci RSA, ✅ Konverter Format Data, ✅ Rapikan Kode, ✅ Pembuat Crontab,
   ✅ Bcrypt, ✅ Cek Kekuatan Kata Sandi, ✅ perapih tampilan JWT. *(Situs kini layak
   dipromosikan ke komunitas programmer.)*
3. **Gelombang C — sisa yang mudah (≈27):** ✅ seluruh Jaringan JS murni (subnet, konverter IPv4,
   MAC gen, ULA, port) + ✅ teks (NATO, Romawi, numeronym, teks⇄biner) + ✅ kalkulator (ekspresi,
   ETA) + ✅ referensi (Git/Regex cheatsheet, HTTP status, MIME, keycode, SafeLink, OG meta,
   SVG placeholder, info perangkat, normalisasi email, olah daftar) + ✅ ASCII art, ✅ cek nomor
   telepon, ✅ cek IBAN, ✅ pemilih emoji (emojibase `ms`), ✅ cari vendor MAC (OUI IEEE). **Semua selesai.**
4. **Gelombang D — sedang & sulit (6):** ✅ Docker→Compose, ✅ Uji Kecepatan Kode, ✅ Bandingkan JSON,
   ✅ Bedah User-Agent, ✅ Cari Vendor MAC (OUI IEEE ~39 rb), ✅ Pemilih Emoji (emojibase `ms`),
   ✅ Editor HTML Visual (contenteditable + DOMPurify, tanpa Tiptap).
   ⬜ **Belum:** Kamera & Perekam Video (menunggu suite Video & Audio), **Cek Tanda Tangan PDF** (sulit, pkijs).

**Rekomendasi membangun per suite:** buat `/dev/` dulu (Gelombang A perluasan + B inti),
lalu `/jaringan/`, lalu titipkan 9 teks + 2 kalkulator ke suite yang sudah ada, `camera-recorder`
menunggu suite Video & Audio.

---

## 6. Catatan teknis (kebijakan repo)

- **Lisensi:** IT-Tools berlisensi **GPL-3.0** — **pelajari idenya saja**; jangan salin kode,
  teks, atau ikonnya. Library di tabel (MIT/BSD/Apache) di-**self-host** di `assets/vendor/`
  (konsisten dgn `marked`/`DOMPurify`/`pdf-lib`/dll. yang sudah ada). Pertimbangkan halaman
  `/lisensi` yang mencantumkan tiap library + lisensinya.
- **Muat saat dipakai:** lib besar (`mathjs`, `libphonenumber-js`, data OUI, `emojibase`,
  `figlet`, Tiptap) dimuat **lazy** via `Suite.load()` hanya saat tool dibuka — halaman lain
  tetap ringan.
- **Kripto & privasi:** utamakan **Web Crypto**. Untuk JWT/OTP/Bcrypt/Enkripsi tulis jelas
  "semua diproses di perangkat, tidak dikirim ke mana pun". **Jangan** simpan sandi, kunci,
  atau secret OTP di `localStorage`.
- **Mesin bersama:** HMAC pakai modul hash yang sama dgn Pembuat Hash; `json-diff` boleh pakai
  tampilan beda dari Diff; `camera-recorder` berbagi kode dgn Perekam Suara/Layar (grup Y).
- **Konten statis** (HTTP status, Contekan Git/Regex) ditulis **ulang dalam Bahasa Indonesia**
  — jarang ada versi Indonesianya, bagus untuk SEO. Slug tetap Inggris (kata kunci pencarian).
- **Integrasi tiap suite baru** (checklist, sama seperti Fase 1–4):
  1. `/<suite>/index.html` lean + `brand.js data-app="…"` + `suite.js` + `tools.js`.
  2. `tools.js` → `Suite.start({app,title,lead,search,docTitle,groups})`.
  3. Lib baru → `assets/vendor/` (self-host), muat via `Suite.load()`.
  4. Kartu beranda + **JSON-LD `ItemList`** (posisi 19 `Developer`, 20 `Jaringan`;
     `numberOfItems` 18→20) + **`WebApplication`** JSON-LD di halaman suite.
  5. `sitemap.xml` + `/dev/`, `/jaringan/`.
  6. Verifikasi **Playwright** (render kartu + uji fungsional tiap tool + 0 error konsol),
     lalu update `README.md`, `CHANGELOG.md`, `KOMPARASI.md`.

---

## 7. Ringkasan angka (setelah komparasi)

- Usulan sumber: 49 tool baru. **Terverifikasi: 48 baru** (jwt sudah ada → jadi perluasan).
- Perluasan: 7 di sumber → **efektif ~6** (WiFi-QR sudah selesai; SHA-family sudah ada →
  tinggal MD5/SHA3/RIPEMD; ULID & format tanggal tinggal nambah opsi).
- Suite baru: **2** (`/dev/`, `/jaringan/`). Suite lama bertambah: `/teks/` +9,
  `/sehari-hari/` +2, Video & Audio +1 (nanti).
- Tidak disarankan: 1 (BIP39).
- Semua tetap **jalan di browser, tanpa server, tanpa build step.**

### Progres pembangunan (per 30 Des 2026)
- **Tool baru selesai: 45 / 48** — `/dev/` 28 (dari 30 kartu native + 3 taut-silang) +
  `/jaringan/` 6 + `/teks/` 9 + `/sehari-hari/` 2. *(Gelombang kedua: 5 `/dev/`; ketiga: 3 `/teks/`;
  keempat: 4 `/dev/`; kelima: `emoji-picker` + `mac-address-lookup`; keenam: `html-wysiwyg-editor`.)*
- **Perluasan selesai: 7 / 7** — UUID ULID, Unix ISO/RFC2822/id-ID, Hitung Kata byte, JWT exp/iat/nbf,
  Hash +MD5/SHA3/RIPEMD, **mode Token (randomizer)**, **suhu +5 satuan (calc)**. ✅ **Lengkap.**
- **Belum dibangun: `pdf-signature-checker` (pkijs, kompleks), `camera-recorder` (menunggu suite
  Video & Audio).** Suite `/teks/` & `/jaringan/` lengkap; `/dev/` tinggal cek tanda tangan PDF.
- Verifikasi terakhir gelombang ketujuh: **Playwright 7/7 fungsional lulus, 0 error konsol**
  (token hex/Base64 panjang benar + toggle UI; suhu 100 °C → 212 °F / 671,67 °R / 60 °Rø / 80 °Ré / 150 °De).
  Gelombang sebelumnya tetap hijau (dev 33 kartu, jaringan 6/6, teks 31 kartu, sehari-hari 15/15).
