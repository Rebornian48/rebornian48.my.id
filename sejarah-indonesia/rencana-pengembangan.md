# Rencana Pengembangan — Sejarah Indonesia

Dokumen ide & rancangan untuk fitur **sejarah-indonesia** (peta + linimasa interaktif)
yang belum dikerjakan. Dipakai untuk menampung gagasan yang belum memungkinkan
dikerjakan sekarang (butuh riset data, atau cakupannya besar), lengkap dengan
rancangan teknis supaya tinggal diangkat ke implementasi. Setiap item yang
akhirnya dikerjakan dipindah catatannya ke `CHANGELOG.md` (root).

Acuan kode saat ini:
- `index.html` — UI + semua logika render (D3), fungsi kunci: `tunjuk()`, `keTitik()`, `tata()`, `saring()`, `langkah()`, `henti()`, dan tombol `#putar`/`#laju`.
- Data peristiwa: `peristiwa.js` (`PERISTIWA`, `TEMPAT`, `KUASA`, `SESUAI`, `DOK`), `tambahan.js` (`TAMBAHAN`), `blog-sejarah.js` (`BLOGEV`), `wikipedia-id.js`.
- Peta/geometri: `peta.js` (`DARAT`, `TETANGGA`).
- Format peristiwa: `[tahun, tgl, judul, idTempat, tema, uraian, sumber, perkiraan?]`.
- Format tempat: `TEMPAT = { id:[nama, lintang, bujur, perkiraan?] }` → dipetakan jadi `{x:(lo-94)*20, y:(8-la)*20}`.
- Tema (`TEMA`): `k` Kerajaan · `c` Kolonial · `p` Politik · `v` Konflik · `b` Bencana · `a` Budaya dan ilmu.

---

## 1. Peta Pahlawan Nasional (berbasis geografi)

**Tujuan.** Memetakan pahlawan nasional Indonesia berdasarkan geografi (tempat
lahir dan/atau wilayah perjuangan), sebagai lapisan tersendiri di peta yang bisa
dinyalakan, disaring, dan diklik untuk melihat biografi singkat + sumber.

**Kondisi saat ini.** Pahlawan hanya muncul tak langsung di dalam teks uraian
peristiwa (mis. Teuku Umar & Cut Nyak Dhien di "Perang Aceh 1873", Arung Palakka,
Gocah Pahlawan). Belum ada entitas "pahlawan" tersendiri, belum ada titik peta
untuk tempat lahir tokoh, dan belum ada cara menyaring menurut tokoh.

### 1.1 Rancangan data
Tambah file baru **`pahlawan.js`** dengan array `PAHLAWAN`, konsisten dengan gaya
data yang sudah ada (array posisi, ringkas, bisa divalidasi `node`):

```
// [nama, lahir?, wafat?, idTempatLahir, idWilayahJuang?, bidang, ringkas, sumber, gelarTahun?]
const PAHLAWAN = [
  ["Teuku Umar", 1854, 1899, "meulaboh", "aceh", "mil", "Panglima Perang Aceh ...", "W", 1973],
  ["Cut Nyak Dhien", 1848, 1908, "lampadang", "aceh", "mil", "...", "W", 1964],
  ...
];
```

Catatan desain data:
- **Pakai ulang `TEMPAT`** sebisa mungkin; tambah `TEMPAT` baru hanya untuk tempat
  lahir yang belum ada (banyak tokoh lahir di desa kecil → butuh koordinat baru,
  tandai `perkiraan?` bila ragu, sama seperti peristiwa `ap`).
- `bidang`: kategori ringkas untuk warna/filter, mis. `mil` (militer/perlawanan),
  `pol` (politik/kenegaraan), `pem` (pendidikan/pers/pemikiran), `agama`, `perempuan`
  (atau jadikan atribut lintas-kategori, bukan bidang).
- `sumber`: pakai mesin `sumber()` yang sudah ada (kode `W`/`I`/URL). Idealnya
  bertaut ke SK Presiden penetapan gelar + halaman Wikipedia tokoh.
- `gelarTahun`: tahun penetapan gelar Pahlawan Nasional (berguna untuk urut/saring).

### 1.2 Rancangan UI
- **Tombol lapisan "Pahlawan"** di sebelah kontrol peta (dekat `#lapis`), toggle
  `aria-pressed`, hemat ruang di mobile.
- **Marker tersendiri** (grup D3 baru, mis. `gh = svg.append('g')`) dengan bentuk
  beda dari titik peristiwa (titik peristiwa = lingkaran) — mis. belah ketupat /
  bintang kecil / pin — supaya tak tertukar. Warna per `bidang`.
- **Klik marker → kartu tokoh**: nama, rentang hidup, tempat lahir, bidang,
  ringkas, sumber (pola sama dengan blok `.urai`/`.smb` pada daftar peristiwa).
- **Garis ke wilayah juang** (opsional): bila `idWilayahJuang` beda dari tempat
  lahir, tarik garis tipis lahir→juang saat marker aktif.
- **Saring**: kotak cari `#cari` yang sudah ada diperluas agar mencakup nama tokoh;
  tambah filter bidang mirip `#tema`.
- **Sinkron linimasa** (opsional): saat linimasa berada di rentang hidup tokoh,
  marker-nya ditonjolkan; saat di luar, diredupkan (pola mirip `KUASA`/`aktif()`).

### 1.3 Integrasi ke kode saat ini
- Render ikut siklus `tata()` (dipanggil tiap zoom/resize/tunjuk) — transform titik
  pakai `tr.applyX/applyY`, sama seperti `kk`/`gz`.
- Hindari tabrakan label dengan sistem `kena[]` yang sudah dipakai di `tata()`.
- Hormati `prefers-reduced-motion` (`tenang.matches`) untuk animasi apa pun.
- Muat `pahlawan.js` via `<script>` sebelum blok logika (urutan seperti data lain).

### 1.4 Sumber data
Daftar resmi Pahlawan Nasional (±200+ orang, bertambah tiap tahun) dari
Kemensos/SK Presiden; silang-periksa Wikipedia untuk tempat/tanggal lahir &
koordinat. **Ini bagian yang membuat fitur belum bisa langsung jalan**: perlu
pengumpulan + verifikasi koordinat tempat lahir satu per satu (banyak desa kecil),
penandaan `perkiraan?`, dan kehati-hatian karena sumber penggemar belum terverifikasi
(sama seperti peringatan blog alanqasaharica).

### 1.5 Tahapan
1. Rintis dengan ~15–20 tokoh paling dikenal (sudah tersirat di peristiwa) + koordinat → buktikan lapisan & kartu.
2. Lengkapi bertahap per pulau/daerah (seimbangkan sebaran geografis, jangan Jawa-sentris).
3. Filter bidang + sinkron rentang hidup dengan linimasa.
4. Validasi `node`: 0 `idTempat` tak dikenal, 0 nama ganda; uji Playwright marker + kartu.

---

## 2. Linimasa yang lebih hidup — titik berjalan + narasi

**Tujuan.** Mengganti kesan "berkedip" dari satu waktu ke waktu lain dengan
**animasi titik yang berjalan** dari satu lokasi ke lokasi berikutnya, dan membuat
pengalaman membaca narasi lebih menarik.

> **Status:** Rancangan **2.1 (titik berjalan + jejak) sudah diimplementasikan** —
> lihat `CHANGELOG.md`. Yang **masih di rencana**: penghalusan kamera-mengikuti
> saat putar (sekarang kamera hanya bergeser bila titik keluar layar lewat
> `keTitik()`), opsi jejak menumpuk sepanjang sesi, dan seluruh **Rancangan 2.2
> (narasi lebih menarik / mode baca + TTS)**.

**Kondisi saat ini (kenapa terasa "berkedip").**
- `#putar` menjalankan `setInterval(... langkah(1), 2600/laju)`.
- `langkah(d)` → `tunjuk(e)` yang: ganti sorotan daftar, perbarui `#kini`, gambar
  kuasa, lalu `tata()` + `keTitik()`.
- `keTitik()` hanya menggeser peta **jika titik di luar layar**; kalau masih terlihat,
  peta diam dan hanya `#denyut` (cincin `@keyframes d`) + `#balon` (gelembung judul)
  yang pindah seketika ke titik baru → inilah "kedip" antar titik.
- Belum ada marker yang bergerak mulus antar titik, belum ada jejak lintasan.

### 2.1 Rancangan A — animasi titik berjalan (saat "Putar")
Saat berpindah dari peristiwa `A` ke `B`, gerakkan sebuah **marker perjalanan**
(bisa `#denyut` itu sendiri, atau marker khusus baru) dari `tp[A.t]` ke `tp[B.t]`:

- Interpolasi posisi memakai transisi D3 pada koordinat SVG tempat
  (`tr.applyX(tp[t].x)`), atau `requestAnimationFrame` manual, dengan easing
  (`d3.easeCubicInOut`) berdurasi ± sebagian dari interval putar (mis. 900ms dari 2600ms).
- **Jejak lintasan**: gambar garis tipis memudar dari A→B (arc/lengkung halus,
  atau garis lurus) yang ikut tergambar seiring marker berjalan; jejak lama
  memudar (opacity turun) agar alur geografis sejarah terlihat.
- **Kamera mengikuti**: perhalus `keTitik()` agar, saat putar, peta ikut
  `translateTo` titik tujuan dengan transisi sinkron, bukan hanya ketika titik
  keluar layar (buat perilaku khusus mode-putar vs klik-manual).
- **Bila tempat sama** (A.t === B.t): lewati perjalanan, cukup denyut ulang.
- **`prefers-reduced-motion`**: bila `tenang.matches`, pertahankan perilaku lama
  (pindah seketika, tanpa perjalanan) — konsisten dengan seluruh app.
- **Interaksi**: perjalanan hanya untuk mode putar/auto; klik manual di daftar
  tetap responsif (boleh perjalanan singkat atau langsung, uji mana yang enak).

Sentuhan kode (indikatif, bukan final):
```
function keTitik(ikut){ ... saat putar: svg.transition().duration(d).call(zoom.translateTo, t.x, t.y) }
function berjalan(a,b){ /* transisi cx/cy #denyut a→b + gambar jejak; hormati tenang */ }
// langkah()/#putar memanggil berjalan(prev, cur) sebelum/overlap dengan tunjuk()
```

### 2.2 Rancangan B — narasi lebih menarik (mode baca)
- **Panel narasi saat putar**: tampilkan uraian (`cur.ur`) lebih menonjol selama
  putar (sekarang uraian hanya muncul di `.urai` item daftar yang aktif). Bisa
  berupa kartu narasi di bawah `#kini` atau overlay ringkas.
- **Reveal bertahap**: munculkan teks perlahan (fade/line-by-line) agar enak dibaca,
  tempo selaras dengan `laju`. Nonaktif saat `prefers-reduced-motion`.
- **Durasi adaptif**: peristiwa dengan uraian panjang diberi waktu baca lebih lama
  (interval putar proporsional terhadap panjang teks, dalam batas wajar) alih-alih
  tetap 2600/laju untuk semua.
- **Narasi suara (opsional, bertahap paling akhir)**: `window.speechSynthesis`
  dengan `lang='id-ID'` membacakan judul + uraian; tombol nyala/mati; otomatis
  berhenti saat `henti()`. Harus menurunkan dengan anggun bila suara `id-ID` tak ada.
- **Auto-scroll halus** daftar peristiwa mengikuti narasi (sekarang `scrollIntoView`
  instan) — sinkron dengan tempo baca.

### 2.3 Tahapan
1. ~~Marker berjalan + easing untuk perpindahan sederhana, hormati `tenang`.~~ **Selesai.**
2. ~~Jejak lintasan yang memudar~~ **(selesai)** + kamera mengikuti penuh saat putar *(kamera masih sebatas geser bila titik keluar layar — belum)*.
3. Panel narasi + reveal bertahap + durasi adaptif.
4. (Opsional) narasi suara TTS.
5. ~~Uji Playwright: putar berjalan mulus, `prefers-reduced-motion` = perilaku lama, 0 error JS.~~ **Selesai untuk 2.1.**

---

## Catatan & prioritas
- **Prioritas jalan dulu:** Rancangan 2.1 (titik berjalan) **sudah dikerjakan**.
  Berikutnya yang mandiri & terasa: Rancangan 2.2 (narasi/mode baca). Fitur 1
  (pahlawan) menunggu pengumpulan data.
- **Konsisten dengan nilai app:** semua animasi harus patuh `prefers-reduced-motion`,
  kontras WCAG AA, dan titik perkiraan ditandai.
- **Jaga ukuran:** app ini satu halaman tanpa cache-busting; tambah file data baru
  seperti pola yang ada, jangan tarik pustaka besar untuk animasi (D3 sudah cukup).

### Pertanyaan terbuka
- Pahlawan dipetakan dari **tempat lahir**, **wilayah perjuangan**, atau keduanya (toggle)?
- Apakah lapisan pahlawan jadi tema baru di `TEMA`/`#tema`, atau lapisan terpisah sendiri?
- Perjalanan titik: garis lurus atau lengkung (arc)? Apakah jejak menumpuk sepanjang satu sesi putar atau hanya segmen terakhir?
