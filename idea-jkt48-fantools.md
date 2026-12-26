# Ide: Tools Fan JKT48 (disimpan untuk nanti)

> **Catatan:** Tools fan JKT48 **tidak dibangun di repo ini** — rencananya digabung jadi satu
> di repo lain. File ini cuma menyimpan idenya biar nggak hilang.
>
> **Update:** katalog root (`index.html`) kini punya kartu **"Data & Tools JKT48"** yang
> menautkan keluar ke subdomain `https://jkt48.rebornian48.my.id` (tempat tools-nya nanti di-host).

## Kenapa menarik
Identitas situs (`rebornian48`, domain fan 48) condong ke fandom JKT48/48-group.
Tools fan idol adalah celah paling membedakan dibanding kumpulan tools generik.
Teknisnya ringan — cukup HTML/JS + data statik, nempel langsung ke design system `waktukita`.

## Daftar ide
- **Jadwal Theater / Setlist tracker** — countdown show, siapa yang perform, filter setlist.
- **Oshi & Member Birthday Countdown** — pilih oshi, hitung mundur ultah member (data statik).
- **Gacha / VC event simulator** — seru-seruan, probabilitas, histori roll.
- **Tradelist / Photopack organizer** — kelola koleksi PC, LocalStorage (mirip `asetku`/`notepad`).
- **Member profile / generasi explorer** — kartu member, filter generasi, cari.
- **Setlist lyrics viewer** — lirik + MIX call, mode gelap buat nonton.

## Catatan integrasi (kalau nanti dibangun)
- Ikut design system `waktukita`: token `assets/theme.css`, font Plus Jakarta Sans + JetBrains Mono,
  aksen pink-red, radius 20px, neo-brutalist shadow.
- Data member/jadwal sebaiknya file JSON statik (hindari API live kalau hosting static).
- LocalStorage key pola `rebornian.*` biar konsisten lintas app.

_Dibuat sebagai placeholder ide. Bukan bagian aktif repo rebornian48.my.id._
