# Laporan Temuan Reverse Engineering (REA) - `www.skorasn.id`

Dokumen ini mencatat bukti pengamatan langsung memakai `rea@6.8.0` terhadap `https://www.skorasn.id`, pemisahan antara fakta observasi dan keputusan rekonstruksi lokal pada aplikasi **SkorCAT**, serta batasan ruang lingkup observasi.

## 1. Sumber Bukti REA (Evidence Records)

1. **`ev_d9c532deb62a389a0774fae5f6bfe44feae23aed8f9dcd229334f546cf80ede0`**
   - Operasi: `capture_browser_scenario` (Chrome headless, `https://www.skorasn.id/`, `completeness: complete`, cleanup `terminated-owned-process`).
   - Temuan: Struktur lengkap halaman utama (DOM 42.735 byte, Accessibility tree, Screenshot 1440x900, 13 respons jaringan).
2. **`ev_9b0b25113d4b7a43a5c38fd2a61aea12cdc8c4794c4273f1f46975c85b344494`**
   - Operasi: `capture_browser_scenario` (`/`, `/formasi`, `/panduan`, network response bodies aktif).
   - Temuan: Stylesheet lengkap `site-BbFNMAkM.css` (41.044 byte) berisi token `:root` OKLCH, skala tipografi, layout `.hero`, `.info-card`, `.level-card`, `.cat`, `.numbers`, `.options`, `.legend`, `.explain`, `.result`, `.weak`, `.badge`; serta struktur `/formasi` dan `/panduan`.
3. **`ev_0b4e06af52ebbefd232a038c567701279e33d292684b6cad36923e1868bc0d99`**
   - Operasi: `analyze_javascript_application` terhadap `combobox-voOF4zi8.js` (3.084 byte).
   - Temuan: Satu-satunya bundel JS klien pada halaman publik digunakan untuk widget combobox pencarian formasi. Situs publik dirender di sisi server (`data-navigate-track="reload"`).
4. **`ev_79ae08960d70aca086834d8abf8ee6b213c51a1a50f53251c60277ac0f77fd7e`**
   - Operasi: `capture_browser_scenario` (`/panduan/passing-grade-skd-cpns` dan `/panduan/kisi-kisi-skd-cpns`).
   - Temuan: Aturan resmi **KepmenPANRB Nomor 674 Tahun 2026** (CPNS) dan **KepmenPANRB Nomor 406 Tahun 2026** (Sekolah Kedinasan), beserta daftar 21 topik resmi SKD 2026 termasuk pembaruan TIU (Penalaran Induktif dan Penalaran Matriks).

## 2. Fakta Observasi vs Keputusan Rekonstruksi

| Komponen / Aturan | Fakta Teramati di `www.skorasn.id` | Rekonstruksi di SkorCAT (Lokal) |
| :--- | :--- | :--- |
| Palet & Tipografi | OKLCH Navy `#1b3566`, Gold `#f0be46`, Paper `#f6f8fb`, font `Plus Jakarta Sans` 400-800 | Diterapkan pada `tokens.css` & `global.css` + tambahan Dark Mode teraudit WCAG AA |
| Widget CAT (`.cat`) | `.cat__bar`, `.cat__timer` emas, tabel data, `.options` A-E bulat, `.numbers` 4 status (dijawab/ragu/aktif/kosong), `.explain` | Dikembangkan menjadi ruang ujian penuh `/exam/:sessionId` dengan autosave `localStorage`, timer tahan refresh, keyboard shortcut, dan mode belajar |
| Hasil & Kelemahan (`.result`) | Skor total, tabel Nilai vs Passing Grade + badge Lolos/Belum lolos, bar `.weak__meter` 3 topik terlemah | Direkonstruksi menjadi `/hasil/:attemptId` dengan kalkulasi riil 7 profil formasi, 5 soal paling boros waktu, dan filter pembahasan |
| Katalog Paket & Formasi | 13 paket simulasi SKD bertingkat (5 Reguler, 4 Level Sulit, 4 Sangat Sulit) serta halaman `/formasi` pencarian lowongan | Direkonstruksi penuh menjadi 13 paket tryout standar (1.430 soal orisinal) + 1 bonus mini tryout HOTS (45 soal) = 1.475 soal bawaan serta halaman referensi `/formasi` + impor JSON lokal |
| Fitur Terdaftar di Paket | Tryout 110 soal, Level Sulit/Sangat Sulit, Sprint Soal, Bank Soal Salah, Analisis Waktu, Modul 21 Topik, Cheat Sheet PDF, Study Plan | Seluruhnya diimplementasikan lokal tanpa paywall melalui `/tryout`, `/latihan`, `/analitik`, `/materi`, `/panduan`, `/formasi`, `/bank-soal` |
| Autentikasi & Harga | Login/Register Google, QRIS Rp0-Rp69.000, klaim "6.900+ peserta" | Dihilangkan sengaja agar jujur sebagai alat belajar pribadi lokal tanpa klaim fiktif dan tanpa login |

## 3. Batas Observasi (Residual Unknowns)

- Halaman di balik autentikasi (`/dashboard`, endpoint submission jawaban server-side, generator PDF server-side, serta database live formasi SSCASN di balik API privat) tidak diinspeksi untuk menghormati batasan akses kontrol.
- Bank soal berbayar SkorASN tidak diambil; seluruh 13 paket tryout penuh (1.430 soal), 45 soal bonus HOTS (total 1.475 soal bawaan), serta generator TIU dinamis pada SkorCAT ditulis orisinal mengacu kisi-kisi resmi KepmenPANRB 674/2026.
