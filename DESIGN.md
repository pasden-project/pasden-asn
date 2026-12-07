# DESIGN.md - Arah Visual SkorCAT

## Design Read
Reading this as: aplikasi simulasi CAT SKD CPNS dan ruang belajar mandiri (rekonstruksi pribadi berbasis hasil REA `www.skorasn.id`), dengan bahasa visual instansional modern tenang, dial `ENERGY 1 / RHYTHM 2 / MOTION 1`.

## Identitas & Dial Liveliness
- **ENERGY 1 (Calm)**: Prioritas ketenangan baca saat mengerjakan 110 soal dalam 100 menit. Permukaan utama cerah berlatar kertas (`#f6f8fb`), kartu putih bersih (`#fdfefe`), dan aksen navy instansional (`#1b3566`).
- **RHYTHM 2 (Consistent with intentional breaks)**: Bagian hero berlatar navy berbatas garis emas 4px memecah kontras terhadap seksi konten berlatar kertas dan tint biru muda (`#eef28` / `#eef2f8`).
- **MOTION 1 (Hover & focus feedback only)**: Tidak ada animasi loop, bounce, atau parallax. Transisi dibatasi pada respons tekan tombol (`translateY(1px)`), perubahan warna hover/focus cepat (`0.16s`), dan pembukaan drawer/dialog.

## Palet Warna (Core 3 + 1 Accent, Light & Dark Mode)
1. **Core 1 (Navy Instansional)**: `#1b3566` (utama), `#13274c` (dalam), `#264887` (hover). Alasan: memberi karakter resmi ujian ASN sekaligus kontras tinggi pada header dan bilah atas CAT.
2. **Core 2 (Permukaan Kertas & Tinta)**: `#f6f8fb` (latar halaman), `#fdfefe` (permukaan kartu), `#172033` (tinta utama), `#525d70` (tinta sekunder). Alasan: menjaga keterbacaan teks soal panjang dan tabel data tanpa silau berlebih.
3. **Core 3 (Status Evaluasi)**: `#1c7443` (hijau lolos/terjawab) dan `#b62b23` (merah gagal/boros waktu). Alasan: membedakan status passing grade, indikator terjawab, dan kelemahan topik secara langsung.
4. **1 Accent (Gold)**: `#f0be46` dengan teks `#172033`. Alasan: dipakai terbatas pada border bawah hero/info-card, CTA utama, timer CAT, dan penanda soal ragu-ragu agar fokus mata tetap terarah.

Mode gelap (`[data-theme="dark"]`) mengadaptasi seluruh permukaan menjadi biru malam (`#0d1424` / `#141e33`) dengan teks `#f1f5fb`, status lolos `#3cd07d`, status gagal `#ff8a80`, dan link `#80b4ff` yang seluruhnya diverifikasi minimal 4.5:1 (WCAG AA).

## Tipografi, Spacing, & Radii
- **Tipografi**: `Plus Jakarta Sans` (bobot 400, 600, 700, 800) melalui `@fontsource/plus-jakarta-sans` lokal agar konsisten offline dan memiliki `tabular-nums` rapi untuk timer serta tabel skor.
- **Spacing & Skala**: Skala konsisten `0.25rem` hingga `6rem`, lebar maksimum konten `72rem` (`1152px`), ukuran heading fluida `clamp()`.
- **Radii**: `0.375rem` (tombol, kotak nomor soal, badge), `0.625rem` (kartu utama, panel ujian CAT), `999px` (huruf opsi A-E dan bar meter topik). Alasan: membedakan secara jelas mana elemen kontrol kecil dan mana wadah konten utama.
- **Motif Identitas**: Bilah atas biru navy dengan penanda emas (`4px` garis batas atau kapsul timer emas) menjadi motif berulang dari Hero hingga ruang ujian CAT.
