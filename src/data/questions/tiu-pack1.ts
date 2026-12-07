import { Question } from "../../types/cat";

export const TIU_PACK1_QUESTIONS: Question[] = [
  // 1-4: Silogisme
  {
    id: "p1-tiu-01",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "reguler",
    prompt:
      "Semua peserta ujian CAT wajib membawa kartu identitas asli. Sebagian mahasiswa tingkat akhir mendaftar sebagai peserta ujian CAT. Simpulan yang paling tepat adalah ...",
    options: [
      { key: "A", text: "Semua mahasiswa tingkat akhir wajib membawa kartu identitas asli." },
      { key: "B", text: "Sebagian mahasiswa tingkat akhir wajib membawa kartu identitas asli." },
      { key: "C", text: "Semua peserta ujian CAT adalah mahasiswa tingkat akhir." },
      { key: "D", text: "Mahasiswa yang bukan tingkat akhir tidak wajib membawa kartu identitas asli." },
      { key: "E", text: "Tidak ada mahasiswa tingkat akhir yang mengikuti ujian CAT." },
    ],
    correctOption: "B",
    explanation:
      "Premis 1 berlaku umum (Semua peserta CAT -> wajib bawa kartu identitas). Premis 2 partikular (Sebagian mahasiswa tingkat akhir = peserta CAT). Dengan menggabungkan keduanya, simpulan yang sah hanya mencakup 'sebagian mahasiswa tingkat akhir' yang wajib membawa kartu identitas asli.",
    quickTip: "Jika satu premis berkuantor 'semua' dan satu premis 'sebagian', simpulan sah wajib memakai kata 'sebagian'.",
    source: "builtin",
  },
  {
    id: "p1-tiu-02",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "reguler",
    prompt:
      "Jika berkas lamaran dinyatakan lengkap oleh sistem, maka peserta berhak mengunduh kartu ujian. Rina tidak berhak mengunduh kartu ujian. Kesimpulan yang sah adalah ...",
    options: [
      { key: "A", text: "Berkas lamaran Rina sudah lengkap tetapi sistem mengalami gangguan." },
      { key: "B", text: "Berkas lamaran Rina belum dinyatakan lengkap oleh sistem." },
      { key: "C", text: "Rina lupa mengunggah foto pada kartu ujian." },
      { key: "D", text: "Semua peserta lain juga tidak dapat mengunduh kartu ujian." },
      { key: "E", text: "Jika Rina melengkapi berkas besok, kartu ujian tidak perlu diunduh." },
    ],
    correctOption: "B",
    explanation:
      "Bentuk logika modus tollens: Premis 1 (P -> Q), Premis 2 (~Q). Kesimpulan pasti benar adalah ~P, yakni berkas lamaran Rina belum dinyatakan lengkap oleh sistem.",
    quickTip: "Modus tollens: (P -> Q) dan (~Q) selalu menghasilkan (~P). Jangan menambah alasan di luar teks.",
    source: "builtin",
  },
  {
    id: "p1-tiu-03",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "reguler",
    prompt:
      "Jika kantor cabang mencapai target layanan triwulan, seluruh pegawai menerima piagam penghargaan atau tambahan cuti bersama. Ternyata pegawai kantor cabang tidak menerima piagam penghargaan dan tidak mendapat tambahan cuti bersama. Simpulan yang tepat adalah ...",
    options: [
      { key: "A", text: "Kantor cabang mencapai sebagian target layanan triwulan." },
      { key: "B", text: "Kantor cabang tidak mencapai target layanan triwulan." },
      { key: "C", text: "Pegawai menolak menerima piagam penghargaan." },
      { key: "D", text: "Target layanan triwulan diubah di akhir bulan." },
      { key: "E", text: "Kantor cabang tetap mendapat tambahan cuti tahun depan." },
    ],
    correctOption: "B",
    explanation:
      "Negasi dari (A atau B) menurut hukum De Morgan adalah (~A dan ~B). Karena konsekuennya salah (~A dan ~B), dengan modus tollens disimpulkan antesedennya salah: kantor cabang tidak mencapai target layanan triwulan.",
    quickTip: "Negasi dari 'X atau Y' adalah 'bukan X dan bukan Y'.",
    source: "builtin",
  },
  {
    id: "p1-tiu-04",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "reguler",
    prompt:
      "Jika rapat evaluasi selesai sebelum pukul 15.00, tim langsung menyusun notulensi. Jika tim langsung menyusun notulensi, laporan dikirim ke pimpinan hari itu juga. Hari ini rapat evaluasi selesai pukul 14.30. Kesimpulannya adalah ...",
    options: [
      { key: "A", text: "Laporan belum dapat dikirim ke pimpinan hari ini." },
      { key: "B", text: "Tim menunda penyusunan notulensi keesokan harinya." },
      { key: "C", text: "Laporan dikirim ke pimpinan hari ini." },
      { key: "D", text: "Pimpinan meminta rapat diulang pukul 15.00." },
      { key: "E", text: "Notulensi disusun tanpa rapat evaluasi." },
    ],
    correctOption: "C",
    explanation:
      "Silogisme hipotetis: P -> Q dan Q -> R menghasilkan P -> R. Karena P terpenuhi (selesai 14.30, sebelum 15.00), maka R pasti terjadi: laporan dikirim ke pimpinan hari ini.",
    quickTip: "Rantai implikasi P -> Q -> R dapat diringkas langsung menjadi P -> R.",
    source: "builtin",
  },

  // 5-7: Penalaran Induktif (Baru 2026)
  {
    id: "p1-tiu-05",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-induktif",
    topicName: "Verbal: Penalaran Induktif",
    difficulty: "reguler",
    prompt:
      "Selama enam bulan terakhir, Dinas Kependudukan di Kota A, Kota B, dan Kota C membuka loket antrean daring sejak pukul 06.00. Rata-rata waktu tunggu pemohon di loket fisik ketiga kota tersebut turun dari 75 menit menjadi 22 menit, serta keluhan antrean panjang berkurang lebih dari separuh. Generalisasi induktif yang paling didukung fakta tersebut adalah ...",
    options: [
      { key: "A", text: "Seluruh instansi pemerintah di Indonesia pasti tidak memiliki antrean fisik lagi." },
      { key: "B", text: "Penerapan sistem antrean daring cenderung efektif memangkas waktu tunggu dan keluhan pemohon di loket fisik." },
      { key: "C", text: "Pemohon layanan kependudukan tidak lagi membutuhkan petugas loket." },
      { key: "D", text: "Waktu tunggu di setiap kota dijamin turun tepat menjadi 22 menit." },
      { key: "E", text: "Kota yang tidak membuka loket pukul 06.00 selalu gagal melayani warga." },
    ],
    correctOption: "B",
    explanation:
      "Penalaran induktif menarik kecenderungan umum dari pengamatan beberapa sampel (Kota A, B, C) tanpa melompat ke klaim absolut ('pasti seluruhnya', 'dijamin tepat'). Opsi B tepat merangkum pola pengamatan.",
    quickTip: "Pada Penalaran Induktif, hindari opsi dengan kata mutlak ('pasti semua', 'selalu', 'tidak mungkin') yang melampaui sampel data.",
    source: "builtin",
  },
  {
    id: "p1-tiu-06",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-induktif",
    topicName: "Verbal: Penalaran Induktif",
    difficulty: "sulit",
    prompt:
      "Data internal menunjukkan peserta tryout yang rutin mengerjakan latihan soal numerik dengan timer 15 menit setiap pagi memperoleh rata-rata kenaikan skor TIU 25 poin dalam tiga minggu. Sementara itu, kelompok yang membaca ringkasan rumus tanpa timer hanya naik rata-rata 5 poin. Pernyataan manakah yang PALING MEMPERKUAT kesimpulan bahwa latihan bertimer meningkatkan kesiapan TIU?",
    options: [
      { key: "A", text: "Kedua kelompok memiliki nilai tes awal dan tingkat kesulitan materi latihan yang setara sebelum program dimulai." },
      { key: "B", text: "Kelompok yang berlatih dengan timer lebih sering membeli buku catatan baru." },
      { key: "C", text: "Peserta tryout pada umumnya lebih menyukai soal TWK dibandingkan TIU." },
      { key: "D", text: "Mayoritas peserta ujian mengerjakan tes di ruang berpendingin udara." },
      { key: "E", text: "Jumlah soal TIU resmi berjumlah 35 butir." },
    ],
    correctOption: "A",
    explanation:
      "Argumen induktif menjadi jauh lebih kuat apabila faktor perancu dikendalikan (baseline kemampuan awal dan tingkat kesulitan materi setara di kedua kelompok), sehingga selisih +25 vs +5 poin lebih meyakinkan berasal dari metode latihan bertimer.",
    quickTip: "Cara tercepat memperkuat kesimpulan studi komparasi: pastikan kondisi awal kelompok pembanding setara.",
    source: "builtin",
  },
  {
    id: "p1-tiu-07",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-induktif",
    topicName: "Verbal: Penalaran Induktif",
    difficulty: "sulit",
    prompt:
      "Seorang peneliti mencatat bahwa setiap bulan dengan curah hujan di atas 300 mm di wilayah hilir, jumlah pengaduan jalan berlubang meningkat dua kali lipat. Peneliti menyimpulkan tingginya curah hujan merupakan penyebab utama kerusakan aspal di kota tersebut. Fakta manakah yang PALING MELEMAHKAN kesimpulan peneliti?",
    options: [
      { key: "A", text: "Pada bulan-bulan bercurah hujan tinggi tersebut, rute pengalihan truk tambang bertonase lebih juga melintasi ruas jalan kota yang sama." },
      { key: "B", text: "Warga kota melaporkan jalan berlubang melalui aplikasi resmi pemerintah daerah." },
      { key: "C", text: "Curah hujan di wilayah pegunungan lebih rendah daripada wilayah hilir." },
      { key: "D", text: "Petugas dinas pekerjaan umum melakukan tambal sulam setiap akhir pekan." },
      { key: "E", text: "Aspal berwarna gelap menyerap panas matahari di siang hari." },
    ],
    correctOption: "A",
    explanation:
      "Melemahkan argumen sebab-akibat induktif dilakukan dengan menunjukkan adanya variabel penyebab alternatif yang bekerja pada waktu bersamaan (truk bertonase berlebih dialihkan melintasi ruas yang sama).",
    quickTip: "Untuk melemahkan kesimpulan sebab-akibat, cari faktor penyebab lain yang muncul bersamaan.",
    source: "builtin",
  },

  // 8-10: Analitis
  {
    id: "p1-tiu-08",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-analitis",
    topicName: "Verbal: Analitis",
    difficulty: "reguler",
    prompt:
      "Lima peserta seleksi wawancara (Andi, Bima, Citra, Dika, Eka) dijadwalkan masuk bergantian nomor urut 1 sampai 5. Citra masuk tepat setelah Andi. Eka tidak mau mendapat nomor urut pertama ataupun terakhir. Bima mendapat nomor urut 5. Jika Dika mendapat nomor urut 4, siapakah yang mendapat nomor urut 1?",
    options: [
      { key: "A", text: "Andi" },
      { key: "B", text: "Bima" },
      { key: "C", text: "Citra" },
      { key: "D", text: "Dika" },
      { key: "E", text: "Eka" },
    ],
    correctOption: "A",
    explanation:
      "Diketahui posisi [4]=Dika dan [5]=Bima, sehingga tersisa slot 1, 2, dan 3 untuk Andi, Citra, dan Eka. Pasangan berurutan Andi-Citra hanya dapat menempati [1,2] atau [2,3]. Bila Andi-Citra menempati [2,3], maka Eka terpaksa mendapat nomor 1 yang melanggar syarat. Oleh sebab itu, susunan satu-satunya yang sah adalah [1] Andi, [2] Citra, [3] Eka, [4] Dika, [5] Bima.",
    quickTip: "Letakkan posisi pasti [4] dan [5] terlebih dahulu, lalu uji sisa slot dengan syarat Eka bukan di ujung.",
    source: "builtin",
  },
  {
    id: "p1-tiu-09",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-analitis",
    topicName: "Verbal: Analitis",
    difficulty: "reguler",
    prompt:
      "Enam pejabat duduk mengelilingi meja rapat bundar: Fajar, Gita, Hadi, Indra, Joko, dan Lina. Fajar duduk berhadapan langsung dengan Indra. Gita duduk tepat di sebelah kiri Fajar, dan Joko duduk berhadapan langsung dengan Gita. Hadi duduk di sebelah Indra serta tidak bersebelahan dengan Joko. Siapakah yang duduk tepat di antara Fajar dan Joko?",
    options: [
      { key: "A", text: "Gita" },
      { key: "B", text: "Hadi" },
      { key: "C", text: "Indra" },
      { key: "D", text: "Joko" },
      { key: "E", text: "Lina" },
    ],
    correctOption: "E",
    explanation:
      "Tetapkan kursi 1=Fajar sehingga berhadapan kursi 4=Indra. Misal kursi 2=Gita (sebelah kiri Fajar) sehingga berhadapan kursi 5=Joko. Kursi tersisa adalah 3 dan 6. Karena Hadi tidak duduk di sebelah Joko (kursi 5) melainkan di sebelah Indra (kursi 4), maka Hadi berada di kursi 3. Dengan demikian kursi 6 yang tepat diapit Fajar (1) dan Joko (5) diisi oleh Lina.",
    quickTip: "Gambarkan lingkaran 6 titik lalu letakkan pasangan yang saling berhadapan lebih dulu (1-4 dan 2-5).",
    source: "builtin",
  },
  {
    id: "p1-tiu-10",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-analitis",
    topicName: "Verbal: Analitis",
    difficulty: "sulit",
    prompt:
      "Sebuah panitia memilih 3 anggota dari 5 kandidat: K, L, M, N, dan O. Syaratnya: (1) Jika K dipilih, L harus dipilih; (2) M dan N tidak boleh dipilih bersama; (3) O hanya dipilih jika N dipilih. Jika M dipilih dalam tim, kombinasi tiga anggota yang paling mungkin adalah ...",
    options: [
      { key: "A", text: "K, L, M" },
      { key: "B", text: "K, M, O" },
      { key: "C", text: "L, M, N" },
      { key: "D", text: "M, N, O" },
      { key: "E", text: "K, M, N" },
    ],
    correctOption: "A",
    explanation:
      "Jika M dipilih, berdasarkan syarat (2), N tidak boleh dipilih. Karena N tidak dipilih, berdasarkan syarat (3), O juga tidak boleh dipilih. Tersisa kandidat {K, L, M}, yang memenuhi syarat (1) bahwa jika K dipilih maka L ikut dipilih.",
    quickTip: "Gunakan eliminasi berantai: M dipilih -> N gugur -> O gugur -> hanya tersisa K, L, M.",
    source: "builtin",
  },

  // 11-14: Berhitung Cepat
  {
    id: "p1-tiu-11",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-berhitung",
    topicName: "Numerik: Berhitung Cepat",
    difficulty: "reguler",
    prompt: "Nilai dari 75² - 25² adalah ...",
    options: [
      { key: "A", text: "2.500" },
      { key: "B", text: "4.000" },
      { key: "C", text: "4.500" },
      { key: "D", text: "5.000" },
      { key: "E", text: "5.500" },
    ],
    correctOption: "D",
    explanation:
      "Gunakan identitas a² - b² = (a - b)(a + b): (75 - 25) x (75 + 25) = 50 x 100 = 5.000.",
    quickTip: "Selisih kuadrat a² - b² langsung dihitung sebagai (a - b)(a + b).",
    source: "builtin",
  },
  {
    id: "p1-tiu-12",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-berhitung",
    topicName: "Numerik: Berhitung Cepat",
    difficulty: "reguler",
    prompt: "Hasil dari (12,5% x 640) + (3/4 x 120) adalah ...",
    options: [
      { key: "A", text: "150" },
      { key: "B", text: "160" },
      { key: "C", text: "170" },
      { key: "D", text: "180" },
      { key: "E", text: "190" },
    ],
    correctOption: "C",
    explanation:
      "Ubah 12,5% menjadi pecahan istimewa 1/8. Maka (1/8 x 640) + (3/4 x 120) = 80 + 90 = 170.",
    quickTip: "Hafal pecahan istimewa: 12,5% = 1/8; 37,5% = 3/8; 62,5% = 5/8.",
    source: "builtin",
  },
  {
    id: "p1-tiu-13",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-berhitung",
    topicName: "Numerik: Berhitung Cepat",
    difficulty: "reguler",
    prompt: "Nilai dari (35 x 18) + (35 x 12) - (35 x 10) adalah ...",
    options: [
      { key: "A", text: "650" },
      { key: "B", text: "700" },
      { key: "C", text: "750" },
      { key: "D", text: "800" },
      { key: "E", text: "1.050" },
    ],
    correctOption: "B",
    explanation:
      "Keluarkan faktor persekutuan 35 menggunakan sifat distributif: 35 x (18 + 12 - 10) = 35 x 20 = 700.",
    quickTip: "Jangan kalikan satu per satu bila ada faktor angka yang berulang; faktorkan terlebih dahulu.",
    source: "builtin",
  },
  {
    id: "p1-tiu-14",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-berhitung",
    topicName: "Numerik: Berhitung Cepat",
    difficulty: "reguler",
    prompt: "Hasil dari (2/3 : 4/9) + 0,5 adalah ...",
    options: [
      { key: "A", text: "1,25" },
      { key: "B", text: "1,50" },
      { key: "C", text: "1,75" },
      { key: "D", text: "2,00" },
      { key: "E", text: "2,50" },
    ],
    correctOption: "D",
    explanation:
      "Pembagian pecahan dibalik menjadi perkalian: (2/3 x 9/4) = 18/12 = 1,5. Lalu 1,5 + 0,5 = 2,00.",
    quickTip: "Pembagian a/b : c/d sama dengan a/b x d/c.",
    source: "builtin",
  },

  // 15-18: Deret Angka
  {
    id: "p1-tiu-15",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-deret-angka",
    topicName: "Numerik: Deret Angka",
    difficulty: "reguler",
    prompt: "Lanjutkan barisan bilangan berikut: 5, 8, 14, 23, 35, ...",
    options: [
      { key: "A", text: "46" },
      { key: "B", text: "48" },
      { key: "C", text: "50" },
      { key: "D", text: "52" },
      { key: "E", text: "54" },
    ],
    correctOption: "C",
    explanation:
      "Selisih antar suku adalah +3, +6, +9, +12 (kelipatan 3 yang bertambah +3 tiap langkah). Maka selisih berikutnya +15, sehingga 35 + 15 = 50.",
    quickTip: "Catat selisih tingkat 1 di antara tiap dua angka berurutan.",
    source: "builtin",
  },
  {
    id: "p1-tiu-16",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-deret-angka",
    topicName: "Numerik: Deret Angka",
    difficulty: "reguler",
    prompt: "Tentukan bilangan berikutnya: 4, 24, 7, 21, 10, 18, ...",
    options: [
      { key: "A", text: "12" },
      { key: "B", text: "13" },
      { key: "C", text: "14" },
      { key: "D", text: "15" },
      { key: "E", text: "16" },
    ],
    correctOption: "B",
    explanation:
      "Deret terdiri dari dua larik selang-seling. Larik posisi ganjil bertambah +3 (4, 7, 10, ...), sedangkan larik genap berkurang -3 (24, 21, 18). Angka ketujuh mengikuti larik ganjil: 10 + 3 = 13.",
    quickTip: "Jika barisan naik-turun bergantian, periksa pola lompat 1 suku.",
    source: "builtin",
  },
  {
    id: "p1-tiu-17",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-deret-angka",
    topicName: "Numerik: Deret Angka",
    difficulty: "reguler",
    prompt: "Tentukan angka selanjutnya pada deret: 3, 7, 15, 31, 63, ...",
    options: [
      { key: "A", text: "95" },
      { key: "B", text: "111" },
      { key: "C", text: "125" },
      { key: "D", text: "127" },
      { key: "E", text: "129" },
    ],
    correctOption: "D",
    explanation:
      "Pola suku berikutnya adalah (suku sebelumnya x 2) + 1. Maka (63 x 2) + 1 = 126 + 1 = 127. Alternatif lain: selisihnya +4, +8, +16, +32, sehingga +64 (63 + 64 = 127).",
    quickTip: "Selisih yang berlipat dua (+4, +8, +16, +32) setara dengan pola x2 + konstanta.",
    source: "builtin",
  },
  {
    id: "p1-tiu-18",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-deret-angka",
    topicName: "Numerik: Deret Angka",
    difficulty: "reguler",
    prompt: "Lengkapi deret berikut: 2, 3, 5, 8, 13, 21, ...",
    options: [
      { key: "A", text: "29" },
      { key: "B", text: "32" },
      { key: "C", text: "34" },
      { key: "D", text: "36" },
      { key: "E", text: "39" },
    ],
    correctOption: "C",
    explanation:
      "Ini adalah pola Fibonacci di mana setiap suku adalah jumlah dua suku tepat di depannya: 13 + 21 = 34.",
    quickTip: "Jika selisih suku terlihat mengulang suku sebelumnya, segera cek penjumlahan dua suku terakhir (Fibonacci).",
    source: "builtin",
  },

  // 19-21: Perbandingan Kuantitatif
  {
    id: "p1-tiu-19",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-perbandingan-kuantitatif",
    topicName: "Numerik: Perbandingan Kuantitatif",
    difficulty: "reguler",
    prompt:
      "Mobil dinas menempuh jarak 180 km dalam waktu 2,5 jam. Jika X adalah kecepatan rata-rata mobil tersebut (dalam km/jam) dan Y = 68 km/jam, hubungan yang tepat antara X dan Y adalah ...",
    options: [
      { key: "A", text: "X > Y" },
      { key: "B", text: "X < Y" },
      { key: "C", text: "X = Y" },
      { key: "D", text: "2X = Y" },
      { key: "E", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correctOption: "A",
    explanation:
      "Kecepatan rata-rata X = jarak / waktu = 180 / 2,5 = 360 / 5 = 72 km/jam. Karena 72 > 68, maka X > Y.",
    quickTip: "Membagi dengan 2,5 lebih cepat dilakukan dengan mengalikan pembilang dan penyebut dengan 2 (180/2,5 = 360/5 = 72).",
    source: "builtin",
  },
  {
    id: "p1-tiu-20",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-perbandingan-kuantitatif",
    topicName: "Numerik: Perbandingan Kuantitatif",
    difficulty: "reguler",
    prompt:
      "Suatu proyek pemeliharaan selesai dalam 15 hari oleh 8 pekerja. Diketahui X adalah jumlah pekerja yang dibutuhkan agar proyek selesai dalam 10 hari, dan Y = 12 pekerja. Pernyataan yang benar adalah ...",
    options: [
      { key: "A", text: "X > Y" },
      { key: "B", text: "X < Y" },
      { key: "C", text: "X = Y" },
      { key: "D", text: "X - Y = 4" },
      { key: "E", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correctOption: "C",
    explanation:
      "Hubungan jumlah pekerja dan waktu pengerjaan adalah berbalik nilai: P1 x H1 = P2 x H2. Maka 8 x 15 = X x 10, sehingga X = 120 / 10 = 12 pekerja. Jadi X = Y.",
    quickTip: "Pekerja vs waktu = berbalik nilai (kalikan lurus: P1 x H1 = P2 x H2).",
    source: "builtin",
  },
  {
    id: "p1-tiu-21",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-perbandingan-kuantitatif",
    topicName: "Numerik: Perbandingan Kuantitatif",
    difficulty: "sulit",
    prompt:
      "Sebuah printer kantor berharga normal Rp2.000.000 mendapat diskon 20%, kemudian didiskon lagi 10% dari harga setelah diskon pertama. Jika X adalah harga akhir printer dan Y = Rp1.400.000, hubungan X dan Y adalah ...",
    options: [
      { key: "A", text: "X > Y" },
      { key: "B", text: "X < Y" },
      { key: "C", text: "X = Y" },
      { key: "D", text: "X = 2Y" },
      { key: "E", text: "Hubungan X dan Y tidak dapat ditentukan" },
    ],
    correctOption: "A",
    explanation:
      "Setelah diskon 20%, harga menjadi 80% x Rp2.000.000 = Rp1.600.000. Setelah diskon kedua 10%, harga akhir X = 90% x Rp1.600.000 = Rp1.440.000. Karena Rp1.440.000 > Rp1.400.000, maka X > Y.",
    quickTip: "Diskon 20% + 10% bukan 30%, melainkan (1 - 0,8 x 0,9) = 28% total potongan.",
    source: "builtin",
  },

  // 22-25: Soal Cerita & Tabel
  {
    id: "p1-tiu-22",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-soal-cerita",
    topicName: "Numerik: Soal Cerita & Tabel",
    difficulty: "reguler",
    prompt:
      "Tabel berikut menunjukkan jumlah pemohon layanan KTP di Kecamatan X. Berapa persen kenaikan pemohon dari 2025 ke 2026?",
    table: {
      caption: "Jumlah pemohon layanan KTP di Kecamatan X per tahun",
      headers: ["Tahun", "Jumlah pemohon"],
      rows: [
        ["2024", "1.200"],
        ["2025", "1.500"],
        ["2026", "1.800"],
      ],
    },
    options: [
      { key: "A", text: "15%" },
      { key: "B", text: "18%" },
      { key: "C", text: "20%" },
      { key: "D", text: "25%" },
      { key: "E", text: "30%" },
    ],
    correctOption: "C",
    explanation:
      "Kenaikan jumlah pemohon dari 2025 ke 2026 adalah 1.800 - 1.500 = 300. Persentase kenaikan dihitung terhadap angka tahun 2025: (300 / 1.500) x 100% = 20%. Opsi D (25%) adalah jebakan bila membagi terhadap tahun 2024 (1.200).",
    quickTip: "Pembagi persen kenaikan selalu angka periode awal yang dibandingkan (di sini tahun 2025 = 1.500).",
    source: "builtin",
  },
  {
    id: "p1-tiu-23",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-soal-cerita",
    topicName: "Numerik: Soal Cerita & Tabel",
    difficulty: "sulit",
    prompt:
      "Tabel di bawah menyajikan jumlah dokumen yang berhasil didigitalisasi oleh tiga unit kerja pada tahun 2025 dan 2026. Unit manakah yang mengalami persentase kenaikan kinerja tertinggi?",
    table: {
      caption: "Volume digitalisasi dokumen per unit kerja",
      headers: ["Unit Kerja", "2025", "2026"],
      rows: [
        ["Unit Arsip", "80", "100"],
        ["Unit Layanan", "60", "90"],
        ["Unit Umum", "120", "144"],
      ],
    },
    options: [
      { key: "A", text: "Unit Arsip (25%)" },
      { key: "B", text: "Unit Layanan (50%)" },
      { key: "C", text: "Unit Umum (20%)" },
      { key: "D", text: "Unit Arsip dan Unit Umum sama tinggi" },
      { key: "E", text: "Semua unit memiliki persentase kenaikan sama" },
    ],
    correctOption: "B",
    explanation:
      "Unit Arsip naik (100 - 80)/80 = 20/80 = 25%. Unit Layanan naik (90 - 60)/60 = 30/60 = 50%. Unit Umum naik (144 - 120)/120 = 24/120 = 20%. Kenaikan tertinggi dicapai oleh Unit Layanan sebesar 50%.",
    quickTip: "Selisih mutlak terbesar (30 pada Unit Layanan) dengan basis terkecil (60) pasti menghasilkan persen terbesar.",
    source: "builtin",
  },
  {
    id: "p1-tiu-24",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-soal-cerita",
    topicName: "Numerik: Soal Cerita & Tabel",
    difficulty: "reguler",
    prompt:
      "Andi dapat menyusun rekapitulasi berkas selesai dalam 12 hari, sedangkan Budi dapat menyelesaikan pekerjaan yang sama dalam 4 hari. Jika mereka bekerja sama sejak awal, berapa hari pekerjaan itu selesai?",
    options: [
      { key: "A", text: "2 hari" },
      { key: "B", text: "3 hari" },
      { key: "C", text: "4 hari" },
      { key: "D", text: "6 hari" },
      { key: "E", text: "8 hari" },
    ],
    correctOption: "B",
    explanation:
      "Waktu kerja bersama = (t1 x t2) / (t1 + t2) = (12 x 4) / (12 + 4) = 48 / 16 = 3 hari.",
    quickTip: "Rumus kerja bersama dua orang: kali bagi jumlah -> (A x B) / (A + B).",
    source: "builtin",
  },
  {
    id: "p1-tiu-25",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-soal-cerita",
    topicName: "Numerik: Soal Cerita & Tabel",
    difficulty: "sulit",
    prompt:
      "Nilai rata-rata latihan 9 peserta bimbingan belajar adalah 78. Setelah seorang peserta susulan bergabung dan mengerjakan tes, rata-rata kelas menjadi 80. Berapakah nilai peserta susulan tersebut?",
    options: [
      { key: "A", text: "88" },
      { key: "B", text: "90" },
      { key: "C", text: "94" },
      { key: "D", text: "96" },
      { key: "E", text: "98" },
    ],
    correctOption: "E",
    explanation:
      "Total nilai 9 peserta = 9 x 78 = 702. Setelah menjadi 10 peserta dengan rata-rata 80, total nilai baru = 10 x 80 = 800. Nilai peserta susulan = 800 - 702 = 98. Cara cepat: 80 + (9 x (80 - 78)) = 80 + 18 = 98.",
    quickTip: "Nilai baru = rata-rata baru + (jumlah orang awal x kenaikan rata-rata).",
    source: "builtin",
  },

  // 26-28: Figural Serial
  {
    id: "p1-tiu-26",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-serial",
    topicName: "Figural: Serial",
    difficulty: "reguler",
    prompt:
      "Perhatikan deretan perubahan gambar berikut dari kiri ke kanan. Gambar manakah yang melanjutkan pola pada kotak terakhir (?)",
    figural: {
      mode: "serial",
      cells: [
        { elements: [{ shape: "arrow", rotation: 0, fill: "solid", dots: 1 }] },
        { elements: [{ shape: "arrow", rotation: 90, fill: "outline", dots: 2 }] },
        { elements: [{ shape: "arrow", rotation: 180, fill: "solid", dots: 3 }] },
        { elements: [{ shape: "arrow", rotation: 270, fill: "outline", dots: 1 }] },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: { elements: [{ shape: "arrow", rotation: 0, fill: "solid", dots: 2 }] },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: { elements: [{ shape: "arrow", rotation: 0, fill: "outline", dots: 2 }] },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: { elements: [{ shape: "arrow", rotation: 90, fill: "solid", dots: 2 }] },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: { elements: [{ shape: "arrow", rotation: 0, fill: "solid", dots: 3 }] },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: { elements: [{ shape: "arrow", rotation: 180, fill: "solid", dots: 2 }] },
      },
    ],
    correctOption: "A",
    explanation:
      "Tiga pola bekerja bersamaan: (1) Panah berputar 90 derajat searah jarum jam tiap langkah (0 -> 90 -> 180 -> 270 -> kembali ke 0/atas); (2) Isi panah bergantian solid-outline-solid-outline -> solid; (3) Titik berulang 1, 2, 3, 1 -> 2 titik.",
    quickTip: "Pisahkan pemeriksaan: arah rotasi dulu, lalu isi bentuk, lalu jumlah titik.",
    source: "builtin",
  },
  {
    id: "p1-tiu-27",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-serial",
    topicName: "Figural: Serial",
    difficulty: "reguler",
    prompt:
      "Tentukan gambar kelima yang melanjutkan urutan perubahan posisi lingkaran kecil dan isi bentuk berikut:",
    figural: {
      mode: "serial",
      cells: [
        {
          elements: [
            { shape: "square", fill: "outline", scale: 1 },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.45 },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "striped", scale: 1 },
            { shape: "circle", fill: "solid", position: "tr", scale: 0.45 },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline", scale: 1 },
            { shape: "circle", fill: "solid", position: "br", scale: 0.45 },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "striped", scale: 1 },
            { shape: "circle", fill: "solid", position: "bl", scale: 0.45 },
          ],
        },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: {
          elements: [
            { shape: "square", fill: "striped", scale: 1 },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.45 },
          ],
        },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: {
          elements: [
            { shape: "square", fill: "outline", scale: 1 },
            { shape: "circle", fill: "solid", position: "tr", scale: 0.45 },
          ],
        },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: {
          elements: [
            { shape: "square", fill: "outline", scale: 1 },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.45 },
          ],
        },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: {
          elements: [
            { shape: "square", fill: "solid", scale: 1 },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.45 },
          ],
        },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: {
          elements: [
            { shape: "square", fill: "outline", scale: 1 },
            { shape: "circle", fill: "solid", position: "br", scale: 0.45 },
          ],
        },
      },
    ],
    correctOption: "C",
    explanation:
      "Lingkaran kecil bergerak searah jarum jam di empat sudut kotak: kiri atas -> kanan atas -> kanan bawah -> kiri bawah -> kembali ke kiri atas. Sementara persegi besar bergantian polos (outline) dan bergaris (striped) -> kembali ke polos.",
    quickTip: "Pergerakan sudut searah jarum jam berulang tiap 4 langkah.",
    source: "builtin",
  },
  {
    id: "p1-tiu-28",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-serial",
    topicName: "Figural: Serial",
    difficulty: "sulit",
    prompt:
      "Amati deretan gambar berikut dan pilih satu gambar yang paling tepat mengisi kotak tanda tanya (?):",
    figural: {
      mode: "serial",
      cells: [
        { elements: [{ shape: "triangle", rotation: 0, fill: "outline", dots: 1 }] },
        { elements: [{ shape: "square", rotation: 0, fill: "striped", dots: 2 }] },
        { elements: [{ shape: "pentagon", rotation: 0, fill: "solid", dots: 3 }] },
        { elements: [{ shape: "triangle", rotation: 180, fill: "outline", dots: 1 }] },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: { elements: [{ shape: "square", rotation: 45, fill: "solid", dots: 2 }] },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: { elements: [{ shape: "square", rotation: 0, fill: "striped", dots: 2 }] },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: { elements: [{ shape: "pentagon", rotation: 180, fill: "striped", dots: 2 }] },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: { elements: [{ shape: "square", rotation: 0, fill: "outline", dots: 3 }] },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: { elements: [{ shape: "circle", rotation: 0, fill: "striped", dots: 2 }] },
      },
    ],
    correctOption: "B",
    explanation:
      "Bentuk bangun datar berulang 3 siklus: segitiga -> persegi -> segilima -> segitiga -> persegi. Isinya pun mengikuti siklus bentuk: polos -> arsir -> solid -> polos -> arsir. Titik berulang 1, 2, 3, 1 -> 2.",
    quickTip: "Perhatikan siklus berulang tiga langkah pada bentuk, arsiran, dan titik.",
    source: "builtin",
  },

  // 29-31: Figural Analogi
  {
    id: "p1-tiu-29",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-analogi",
    topicName: "Figural: Analogi Gambar",
    difficulty: "reguler",
    prompt:
      "Gambar pertama berubah menjadi gambar kedua mengikuti aturan tertentu. Terapkan aturan yang sama pada gambar ketiga untuk menemukan gambar keempat (?):",
    figural: {
      mode: "analogy",
      cells: [
        { elements: [{ shape: "triangle", rotation: 0, fill: "outline", dots: 1 }] },
        { elements: [{ shape: "triangle", rotation: 180, fill: "solid", dots: 2 }] },
        { elements: [{ shape: "arrow", rotation: 90, fill: "outline", dots: 1 }] },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: { elements: [{ shape: "arrow", rotation: 270, fill: "solid", dots: 2 }] },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: { elements: [{ shape: "arrow", rotation: 270, fill: "outline", dots: 2 }] },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: { elements: [{ shape: "arrow", rotation: 180, fill: "solid", dots: 2 }] },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: { elements: [{ shape: "arrow", rotation: 270, fill: "solid", dots: 1 }] },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: { elements: [{ shape: "arrow", rotation: 0, fill: "solid", dots: 2 }] },
      },
    ],
    correctOption: "A",
    explanation:
      "Transformasi dari kotak 1 ke kotak 2: berputar 180 derajat, isi berubah dari outline menjadi solid, dan jumlah titik bertambah 1 (dari 1 menjadi 2). Terapkan ke kotak 3 (panah 90 derajat): diputar 180 derajat menjadi 270 derajat (menghadap kiri), isi menjadi solid, titik menjadi 2.",
    quickTip: "Nyatakan perubahan A -> B dalam 3 kata kunci: rotasi + isi + jumlah titik.",
    source: "builtin",
  },
  {
    id: "p1-tiu-30",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-analogi",
    topicName: "Figural: Analogi Gambar",
    difficulty: "reguler",
    prompt:
      "Tentukan gambar yang memiliki hubungan analogi yang sama terhadap gambar ketiga sebagaimana hubungan gambar pertama dengan kedua:",
    figural: {
      mode: "analogy",
      cells: [
        {
          elements: [
            { shape: "square", fill: "outline", scale: 1, innerShape: "circle" },
          ],
        },
        {
          elements: [
            { shape: "circle", fill: "striped", scale: 1, innerShape: "square" },
          ],
        },
        {
          elements: [
            { shape: "diamond", fill: "outline", scale: 1, innerShape: "triangle" },
          ],
        },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: {
          elements: [{ shape: "triangle", fill: "outline", scale: 1, innerShape: "diamond" }],
        },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: {
          elements: [{ shape: "triangle", fill: "striped", scale: 1, innerShape: "diamond" }],
        },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: {
          elements: [{ shape: "diamond", fill: "striped", scale: 1, innerShape: "triangle" }],
        },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: {
          elements: [{ shape: "triangle", fill: "striped", scale: 1, innerShape: "circle" }],
        },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: {
          elements: [{ shape: "square", fill: "striped", scale: 1, innerShape: "triangle" }],
        },
      },
    ],
    correctOption: "B",
    explanation:
      "Aturan A -> B: bangun luar dan bangun dalam bertukar tempat, serta bangun luar berubah dari polos (outline) menjadi bergaris (striped). Maka belah ketupat luar + segitiga dalam berubah menjadi segitiga luar bergaris + belah ketupat dalam.",
    quickTip: "Cek pertukaran bangun luar-dalam serta perubahan arsirannya.",
    source: "builtin",
  },
  {
    id: "p1-tiu-31",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-analogi",
    topicName: "Figural: Analogi Gambar",
    difficulty: "sulit",
    prompt:
      "Analogi gambar berikut menghubungkan pasangan kiri. Gambar manakah yang tepat menggantikan tanda tanya (?) di sebelah kanan?",
    figural: {
      mode: "analogy",
      cells: [
        {
          elements: [
            { shape: "cross", rotation: 0, fill: "outline" },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.45 },
          ],
        },
        {
          elements: [
            { shape: "cross", rotation: 45, fill: "solid" },
            { shape: "circle", fill: "solid", position: "br", scale: 0.45 },
          ],
        },
        {
          elements: [
            { shape: "square", rotation: 0, fill: "outline" },
            { shape: "circle", fill: "solid", position: "tr", scale: 0.45 },
          ],
        },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: {
          elements: [
            { shape: "square", rotation: 45, fill: "solid" },
            { shape: "circle", fill: "solid", position: "bl", scale: 0.45 },
          ],
        },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: {
          elements: [
            { shape: "square", rotation: 45, fill: "outline" },
            { shape: "circle", fill: "solid", position: "bl", scale: 0.45 },
          ],
        },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: {
          elements: [
            { shape: "square", rotation: 0, fill: "solid" },
            { shape: "circle", fill: "solid", position: "bl", scale: 0.45 },
          ],
        },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: {
          elements: [
            { shape: "square", rotation: 45, fill: "solid" },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.45 },
          ],
        },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: {
          elements: [
            { shape: "diamond", rotation: 0, fill: "solid" },
            { shape: "circle", fill: "solid", position: "tr", scale: 0.45 },
          ],
        },
      },
    ],
    correctOption: "A",
    explanation:
      "Aturan transformasi: bangun utama berputar 45 derajat dan berubah dari outline menjadi solid, sedangkan lingkaran kecil berpindah secara diagonal ke sudut berlawanan (kiri atas -> kanan bawah; maka kanan atas -> kiri bawah).",
    quickTip: "Lacak pergerakan sudut secara diagonal: kiri-atas <-> kanan-bawah, dan kanan-atas <-> kiri-bawah.",
    source: "builtin",
  },

  // 32-35: Figural Penalaran Matriks 3x3 (Baru 2026)
  {
    id: "p1-tiu-32",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-matriks",
    topicName: "Figural: Penalaran Matriks",
    difficulty: "reguler",
    prompt:
      "Perhatikan matriks gambar 3x3 berikut. Tentukan gambar yang paling tepat melengkapi sel kanan bawah (?):",
    figural: {
      mode: "matrix",
      cells: [
        { elements: [{ shape: "circle", fill: "outline", dots: 1 }] },
        { elements: [{ shape: "circle", fill: "striped", dots: 2 }] },
        { elements: [{ shape: "circle", fill: "solid", dots: 3 }] },
        { elements: [{ shape: "square", fill: "outline", dots: 1 }] },
        { elements: [{ shape: "square", fill: "striped", dots: 2 }] },
        { elements: [{ shape: "square", fill: "solid", dots: 3 }] },
        { elements: [{ shape: "triangle", fill: "outline", dots: 1 }] },
        { elements: [{ shape: "triangle", fill: "striped", dots: 2 }] },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: { elements: [{ shape: "triangle", fill: "solid", dots: 2 }] },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: { elements: [{ shape: "triangle", fill: "outline", dots: 3 }] },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: { elements: [{ shape: "triangle", fill: "solid", dots: 3 }] },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: { elements: [{ shape: "square", fill: "solid", dots: 3 }] },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: { elements: [{ shape: "triangle", fill: "striped", dots: 3 }] },
      },
    ],
    correctOption: "C",
    explanation:
      "Setiap baris memakai satu jenis bentuk (Baris 1: lingkaran, Baris 2: persegi, Baris 3: segitiga). Setiap kolom memiliki isi dan jumlah titik seragam (Kolom 1: outline 1 titik, Kolom 2: striped 2 titik, Kolom 3: solid 3 titik). Maka sel (3,3) adalah segitiga solid dengan 3 titik.",
    quickTip: "Baca matriks baris per baris untuk bentuk dan kolom per kolom untuk isi serta jumlah elemen.",
    source: "builtin",
  },
  {
    id: "p1-tiu-33",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-matriks",
    topicName: "Figural: Penalaran Matriks",
    difficulty: "sulit",
    prompt:
      "Temukan satu gambar yang tepat untuk melengkapi bagian tanda tanya (?) pada matriks 3x3 berikut:",
    figural: {
      mode: "matrix",
      cells: [
        { elements: [{ shape: "arrow", rotation: 0, fill: "outline" }] },
        { elements: [{ shape: "arrow", rotation: 90, fill: "outline" }] },
        { elements: [{ shape: "arrow", rotation: 180, fill: "outline" }] },
        { elements: [{ shape: "arrow", rotation: 90, fill: "striped" }] },
        { elements: [{ shape: "arrow", rotation: 180, fill: "striped" }] },
        { elements: [{ shape: "arrow", rotation: 270, fill: "striped" }] },
        { elements: [{ shape: "arrow", rotation: 180, fill: "solid" }] },
        { elements: [{ shape: "arrow", rotation: 270, fill: "solid" }] },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: { elements: [{ shape: "arrow", rotation: 0, fill: "solid" }] },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: { elements: [{ shape: "arrow", rotation: 90, fill: "solid" }] },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: { elements: [{ shape: "arrow", rotation: 0, fill: "striped" }] },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: { elements: [{ shape: "arrow", rotation: 180, fill: "solid" }] },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: { elements: [{ shape: "arrow", rotation: 270, fill: "solid" }] },
      },
    ],
    correctOption: "A",
    explanation:
      "Isi panah ditentukan oleh baris (baris 1 outline, baris 2 striped, baris 3 solid). Arah panah berputar +90 derajat searah jarum jam setiap pindah satu kolom ke kanan maupun satu baris ke bawah: di baris 3, kolom 1 = 180 derajat, kolom 2 = 270 derajat, maka kolom 3 = 0 derajat (menghadap atas) dengan isi solid.",
    quickTip: "Periksa perubahan arah baik ke kanan (kolom) maupun ke bawah (baris) untuk memastikan rotasi tidak tertukar.",
    source: "builtin",
  },
  {
    id: "p1-tiu-34",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-matriks",
    topicName: "Figural: Penalaran Matriks",
    difficulty: "sulit",
    prompt:
      "Dalam setiap baris dan kolom matriks 3x3 berikut terdapat tiga jenis bangun dan tiga variasi arsiran. Pilihlah gambar yang tepat mengisi kotak (?):",
    figural: {
      mode: "matrix",
      cells: [
        { elements: [{ shape: "circle", fill: "outline", dots: 1 }] },
        { elements: [{ shape: "square", fill: "striped", dots: 2 }] },
        { elements: [{ shape: "diamond", fill: "solid", dots: 3 }] },
        { elements: [{ shape: "square", fill: "solid", dots: 2 }] },
        { elements: [{ shape: "diamond", fill: "outline", dots: 3 }] },
        { elements: [{ shape: "circle", fill: "striped", dots: 1 }] },
        { elements: [{ shape: "diamond", fill: "striped", dots: 3 }] },
        { elements: [{ shape: "circle", fill: "solid", dots: 1 }] },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: { elements: [{ shape: "square", fill: "solid", dots: 2 }] },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: { elements: [{ shape: "square", fill: "outline", dots: 2 }] },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: { elements: [{ shape: "square", fill: "outline", dots: 3 }] },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: { elements: [{ shape: "circle", fill: "outline", dots: 2 }] },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: { elements: [{ shape: "diamond", fill: "outline", dots: 2 }] },
      },
    ],
    correctOption: "B",
    explanation:
      "Aturan Latin-square pada baris ke-3: bangun yang sudah muncul adalah belah ketupat dan lingkaran, sehingga bentuk yang tersisa adalah persegi (square). Isi yang sudah muncul pada baris 3 adalah striped dan solid, sehingga yang tersisa adalah outline. Setiap persegi membawa 2 titik. Jadi jawabannya persegi outline dengan 2 titik.",
    quickTip: "Pada matriks distribusi (setiap baris memuat 3 variasi unik), cukup cari satu bentuk, satu isi, dan satu jumlah yang belum muncul di baris ke-3.",
    source: "builtin",
  },
  {
    id: "p1-tiu-35",
    packId: "pack-1-skd-2026",
    subtest: "TIU",
    topicId: "tiu-figural-matriks",
    topicName: "Figural: Penalaran Matriks",
    difficulty: "sangat_sulit",
    prompt:
      "Amati perubahan posisi titik sudut serta jenis bangun pada matriks 3x3 berikut, lalu pilih gambar yang melengkapi sel (?):",
    figural: {
      mode: "matrix",
      cells: [
        {
          elements: [
            { shape: "square", fill: "outline" },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.4 },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "outline" },
            { shape: "circle", fill: "solid", position: "tr", scale: 0.4 },
          ],
        },
        {
          elements: [
            { shape: "square", fill: "solid" },
            { shape: "circle", fill: "outline", position: "br", scale: 0.4 },
          ],
        },
        {
          elements: [
            { shape: "pentagon", fill: "outline" },
            { shape: "circle", fill: "solid", position: "tr", scale: 0.4 },
          ],
        },
        {
          elements: [
            { shape: "pentagon", fill: "outline" },
            { shape: "circle", fill: "solid", position: "br", scale: 0.4 },
          ],
        },
        {
          elements: [
            { shape: "pentagon", fill: "solid" },
            { shape: "circle", fill: "outline", position: "bl", scale: 0.4 },
          ],
        },
        {
          elements: [
            { shape: "diamond", fill: "outline" },
            { shape: "circle", fill: "solid", position: "br", scale: 0.4 },
          ],
        },
        {
          elements: [
            { shape: "diamond", fill: "outline" },
            { shape: "circle", fill: "solid", position: "bl", scale: 0.4 },
          ],
        },
      ],
    },
    options: [
      {
        key: "A",
        text: "Pilihan A",
        figuralCell: {
          elements: [
            { shape: "diamond", fill: "solid" },
            { shape: "circle", fill: "outline", position: "tl", scale: 0.4 },
          ],
        },
      },
      {
        key: "B",
        text: "Pilihan B",
        figuralCell: {
          elements: [
            { shape: "diamond", fill: "outline" },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.4 },
          ],
        },
      },
      {
        key: "C",
        text: "Pilihan C",
        figuralCell: {
          elements: [
            { shape: "diamond", fill: "solid" },
            { shape: "circle", fill: "outline", position: "tr", scale: 0.4 },
          ],
        },
      },
      {
        key: "D",
        text: "Pilihan D",
        figuralCell: {
          elements: [
            { shape: "pentagon", fill: "solid" },
            { shape: "circle", fill: "outline", position: "tl", scale: 0.4 },
          ],
        },
      },
      {
        key: "E",
        text: "Pilihan E",
        figuralCell: {
          elements: [
            { shape: "diamond", fill: "solid" },
            { shape: "circle", fill: "solid", position: "tl", scale: 0.4 },
          ],
        },
      },
    ],
    correctOption: "A",
    explanation:
      "Baris 3 memakai belah ketupat. Kolom 3 selalu membalik warna: bangun utama menjadi solid sedangkan lingkaran kecil menjadi outline. Posisi lingkaran kecil bergeser searah jarum jam di tiap kolom (baris 3: kanan bawah -> kiri bawah -> kiri atas). Jadi hasilnya belah ketupat solid dengan lingkaran outline di kiri atas.",
    quickTip: "Perhatikan inversi warna khusus pada kolom ke-3 (bangun besar jadi solid, titik kecil jadi polos).",
    source: "builtin",
  },
];
