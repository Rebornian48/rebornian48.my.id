# Spesifikasi: Video & Audio (17 tools)

Library dasar: **ffmpeg.wasm** (`@ffmpeg/ffmpeg` + `@ffmpeg/core`), **Web Audio API**, **MediaRecorder**.

## Mesin ffmpeg bersama

Semua tool video/audio memakai satu modul `ffmpegRunner`:

```ts
await runFfmpeg({
  input: file,                 // ditulis ke FS virtual sebagai input.ext
  args: ['-i', 'input.mp4', '-vn', '-b:a', '192k', 'output.mp3'],
  output: 'output.mp3',
  onProgress: p => setProgress(p)   // dari event 'progress'
})
```

- Muat core hanya saat tool pertama dipakai, tampilkan progres unduh (core ±30 MB), simpan di cache.
- Jalankan di Web Worker. Sediakan tombol Batal (`ffmpeg.terminate()`).
- Pakai core multi-thread kalau halaman *cross-origin isolated* (header COOP/COEP), kalau tidak pakai single-thread.
- Utamakan `-c copy` (tanpa encode ulang) kalau bisa, misalnya potong di keyframe atau bisukan video. Jauh lebih cepat.
- Peringatkan pengguna HP untuk file di atas ±200 MB. Memori WASM terbatas.
- Pratinjau sebelum dan sesudah dengan elemen `<video>`/`<audio>` biasa.

---

### Kompres Video (`compress-video`)
- **Opsi:** target ukuran (misalnya 16 MB untuk WhatsApp, 25 MB untuk email) atau tingkat kualitas, resolusi maksimal (1080p/720p/480p).
- **Implementasi:** hitung bitrate dari target ukuran ÷ durasi, encode H.264 (`libx264 -preset veryfast`) + AAC.
- **Kesulitan:** Sulit (lambat di browser; perlu estimasi waktu dan pembatalan). Grup O.

### Potong Video (`trim-video`)
- **Opsi:** titik mulai dan akhir lewat slider di atas pratinjau, mode cepat (copy) atau presisi (encode ulang).
- **Implementasi:** `-ss start -to end -c copy` atau dengan encode.
- **Kesulitan:** Sedang. Berbagi UI slider dengan Potong Audio (grup X).

### Ambil Audio dari Video (`extract-audio`) ★
Gabungan Extract Audio, MP4 ke MP3, dan MP4 ke WAV (grup B).
- **Input:** video apa saja (MP4, MOV, WebM, MKV, AVI).
- **Opsi:** format keluaran (MP3, WAV, M4A), bitrate, potong bagian tertentu (opsional).
- **Implementasi:** `-vn`, lalu `libmp3lame`, `pcm_s16le`, atau `-c:a copy` ke M4A kalau audionya sudah AAC (cepat, tanpa encode).
- **Halaman SEO opsional:** `/mp4-to-mp3` (keluaran MP3) dan `/mp4-to-wav` (keluaran WAV).
- **Kesulitan:** Sedang.

### Bisukan Video (`mute-video`)
- **Implementasi:** `-an -c:v copy`. Cepat.
- **Kesulitan:** Mudah.

### Ubah Rasio Video (`resize-video`)
- **Opsi:** 9:16, 1:1, 4:5, 16:9; mode isi (crop) atau muat (tambah bar dengan warna/blur).
- **Implementasi:** filter `scale` + `crop` atau `pad`.
- **Kesulitan:** Sedang. Grup O.

### Ubah Kecepatan Video (`video-speed`)
- **Opsi:** 0,25x sampai 4x, ikut ubah audio atau bisukan.
- **Implementasi:** `setpts=PTS/x` untuk video, rangkaian `atempo` untuk audio (atempo hanya 0,5 sampai 2 per filter, jadi rangkai).
- **Kesulitan:** Sedang.

### Putar Video (`rotate-video`)
- **Opsi:** 90°, 180°, 270°.
- **Implementasi:** cepat dengan metadata rotasi (`-display_rotation` / `-metadata:s:v rotate`), cadangan `transpose` dengan encode ulang.
- **Kesulitan:** Mudah.

### Video ke Gambar (`video-frames`)
- **Opsi:** setiap N detik, jumlah frame, atau frame saat ini.
- **Implementasi:** tanpa ffmpeg: `<video>` + `currentTime` + canvas, simpan JPG, unduh ZIP.
- **Kesulitan:** Sedang.

### Putar Mundur Video (`reverse-video`)
- **Implementasi:** filter `reverse` dan `areverse`. Butuh banyak memori, batasi ke klip pendek (misalnya ≤ 30 detik).
- **Kesulitan:** Sedang.

### Potong Audio (`trim-audio`)
- **Opsi:** pilih bagian di gambar gelombang, fade in/out, ekspor MP3/M4R (nada dering iPhone).
- **Implementasi:** gelombang lewat Web Audio `decodeAudioData`, potong lewat ffmpeg.
- **Kesulitan:** Sedang.

### Gabung Audio (`join-audio`)
- **Opsi:** urutan trek, jeda antar trek, crossfade opsional.
- **Implementasi:** ffmpeg `concat` (filter) dengan encode ulang ke MP3.
- **Kesulitan:** Sedang.

### Ubah Volume Audio (`audio-volume`)
- **Opsi:** naik/turun dB atau persen, mode ratakan (normalisasi).
- **Implementasi:** `volume=1.5` atau `loudnorm`.
- **Kesulitan:** Sedang.

### Ubah Kecepatan Audio (`audio-speed`)
- **Opsi:** 0,5x sampai 2x (atau lebih dengan rangkaian), nada tetap.
- **Implementasi:** `atempo`.
- **Kesulitan:** Sedang.

### Kompres Audio (`compress-audio`)
- **Opsi:** bitrate (64/96/128/192 kbps), mono/stereo.
- **Implementasi:** sama dengan Konverter Audio dengan bitrate rendah (grup P).
- **Kesulitan:** Mudah.

### Audio ke Gambar Gelombang (`audio-waveform`)
- **Opsi:** warna, gaya (batang/garis), ukuran gambar, latar transparan.
- **Implementasi:** `decodeAudioData`, hitung puncak per kolom, gambar di canvas, simpan PNG.
- **Kesulitan:** Sedang.

### Perekam Suara (`voice-recorder`)
- **Fungsi:** rekam mikrofon, jeda/lanjut, dengar ulang, simpan.
- **Implementasi:** `getUserMedia({ audio: true })` + `MediaRecorder` (WebM/Opus di Chrome, MP4/AAC di Safari). Opsi ubah ke MP3 lewat ffmpeg.
- **Kesulitan:** Mudah.

### Perekam Layar (`screen-recorder`)
- **Fungsi:** rekam tab, jendela, atau seluruh layar, opsional dengan suara mikrofon.
- **Implementasi:** `getDisplayMedia` + `MediaRecorder`, gabung trek audio lewat Web Audio. Opsi ubah ke MP4 lewat ffmpeg.
- **Catatan:** tidak tersedia di kebanyakan browser HP. Tampilkan pesan kalau tidak didukung.
- **Kesulitan:** Sedang.

---

Konverter Audio, Video ke MP4, dan Video ke GIF ada di `konverter.md`.
