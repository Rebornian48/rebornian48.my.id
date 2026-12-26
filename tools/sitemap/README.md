# Sitemap generator

Regenerasi `/sitemap.xml` dari isi repo. Tidak butuh dependency (Node murni).

```bash
node tools/sitemap/generate.mjs          # tulis ulang sitemap.xml
node tools/sitemap/generate.mjs --check   # cek saja; exit 1 bila sitemap basi
```

## Cara kerja

Men-scan semua `*.html` / `*.php` (lewati `.git`, `node_modules`, `tools`,
`tailadmin-template`) lalu memasukkan halaman yang:

- **bukan** stub redirect — file dengan `<meta http-equiv="refresh">`
  (geocalc, konverter, diff, zakat, codevault) dikecualikan otomatis;
- punya `<html>` — jadi file backend seperti `codevault/api.php` di-skip.

URL dinormalkan: `index.html` / `index.php` → path folder dengan trailing
slash; halaman lain → path penuh. `landing` (`index.html`) dapat
`priority` 1.0, sisanya 0.7; `changefreq` monthly; `lastmod` = tanggal run.

## Kapan dijalankan

Setiap kali **menambah atau menghapus app**, atau mengubah sebuah halaman
jadi/ dari stub redirect. Mode `--check` mengabaikan beda `lastmod` saja,
jadi aman dipakai untuk memastikan daftar URL masih sinkron.
