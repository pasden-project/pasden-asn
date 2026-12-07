import { Subtest } from "../types/cat";

export interface StudyMaterial {
  topicId: string;
  subtest: Subtest;
  topicName: string;
  coreSummary: string;
  questionPatterns: string[];
  commonTraps: string[];
  quickFormula: string;
}

export const STUDY_MATERIALS: StudyMaterial[] = [
  {
    topicId: "twk-nasionalisme",
    subtest: "TWK",
    topicName: "Nasionalisme",
    coreSummary:
      "Nasionalisme mengukur kemampuan menempatkan kepentingan bangsa di atas kepentingan pribadi atau golongan serta menjaga jati diri bangsa di tengah arus globalisasi.",
    questionPatterns: [
      "Studi kasus pilihan sikap warga atau ASN terhadap produk dalam negeri, budaya lokal, atau penyebaran informasi di ruang digital.",
      "Konteks sejarah pergerakan nasional (Budi Utomo 1908, Sumpah Pemuda 1928) dan relevansinya dengan persatuan masa kini.",
    ],
    commonTraps: [
      "Memilih jawaban berbau chauvinisme atau sikap merendahkan bangsa lain (nasionalisme yang sehat tetap menghormati kerja sama antarbangsa).",
      "Mengira nasionalisme semata soal simbol fisik, padahal opsi terbaik biasanya berupa tindakan nyata memperkuat kemandirian dan persatuan.",
    ],
    quickFormula:
      "Pilih opsi yang mengutamakan kepentingan publik/bangsa, merangkul keberagaman, dan tetap terbuka secara kritis terhadap kemajuan global.",
  },
  {
    topicId: "twk-integritas",
    subtest: "TWK",
    topicName: "Integritas",
    coreSummary:
      "Integritas menilai konsistensi antara ucapan, nilai moral, dan tindakan sesuai aturan hukum, kode etik ASN, serta prinsip antikorupsi.",
    questionPatterns: [
      "Dilema gratifikasi dari mitra kerja atau pemohon layanan setelah proses administrasi selesai.",
      "Benturan kepentingan (conflict of interest) ketika kerabat dekat mengikuti tender atau seleksi di unit kerja sendiri.",
    ],
    commonTraps: [
      "Menganggap pemberian kecil sebagai tanda terima kasih pribadi bukan gratifikasi; dalam UU Tipikor, segala pemberian terkait jabatan wajib ditolak atau dilaporkan ke KPK/UPG.",
      "Diam saat mengetahui pelanggaran rekan kerja dengan dalih menjaga kekompakan tim.",
    ],
    quickFormula:
      "Tolak pemberian secara santun, laporkan potensi benturan kepentingan atau gratifikasi melalui mekanisme resmi (UPG/KPK dalam 30 hari kerja), dan jaga transparansi.",
  },
  {
    topicId: "twk-bela-negara",
    subtest: "TWK",
    topicName: "Bela Negara",
    coreSummary:
      "Bela negara bukan hanya kewajiban militer, melainkan tekad, sikap, dan tindakan warga negara yang dijiwai kecintaan kepada NKRI berdasarkan Pancasila dan UUD 1945.",
    questionPatterns: [
      "Penerapan lima nilai dasar bela negara: cinta tanah air, sadar berbangsa dan bernegara, setia pada Pancasila, rela berkorban, dan kemampuan awal bela negara.",
      "Ancaman nirmiliter seperti disinformasi digital, serangan siber, krisis pangan, atau penyelundupan.",
    ],
    commonTraps: [
      "Menyempitkan arti bela negara hanya pada wajib militer atau angkat senjata (Pasal 27 ayat 3 dan Pasal 30 UUD 1945 mencakup peran tiap profesi).",
    ],
    quickFormula:
      "Kaitkan langsung profesi atau peran warga dalam soal dengan lima nilai dasar bela negara dan ketahanan nasional.",
  },
  {
    topicId: "twk-konsensus",
    subtest: "TWK",
    topicName: "Empat Konsensus Kebangsaan",
    coreSummary:
      "Meliputi Pancasila sebagai dasar dan ideologi negara, UUD NRI Tahun 1945 sebagai konstitusi, NKRI sebagai bentuk negara final, dan Bhinneka Tunggal Ika sebagai semboyan pemersatu.",
    questionPatterns: [
      "Penerapan butir-butir sila Pancasila pada kasus sosial atau kebijakan pelayanan publik.",
      "Hubungan kewenangan lembaga negara dalam UUD 1945 pascaamandemen (MPR, DPR, DPD, Presiden, BPK, MA, MK, KY).",
      "Makna otonomi daerah dalam bingkai NKRI dan toleransi dalam Bhinneka Tunggal Ika.",
    ],
    commonTraps: [
      "Tertukar antara kewenangan Mahkamah Agung (menguji peraturan di bawah UU terhadap UU) dan Mahkamah Konstitusi (menguji UU terhadap UUD 1945).",
      "Tertukar sila ke-2 (kemanusiaan/martabat individu) dengan sila ke-5 (keadilan sosial dan pemerataan kesejahteraan publik).",
    ],
    quickFormula:
      "Peta cepat UUD 1945: MK = UU vs UUD + sengketa pemilu + bubar parpol; MA = peraturan di bawah UU; Pasal 28A-28J = HAM; Pasal 33-34 = ekonomi & kesra.",
  },
  {
    topicId: "twk-bahasa",
    subtest: "TWK",
    topicName: "Bahasa Indonesia",
    coreSummary:
      "Mengukur penguasaan EYD V (ejaan, tanda baca, huruf kapital, penulisan kata baku) serta penalaran wacana (ide pokok, kalimat efektif, kohesi paragraf).",
    questionPatterns: [
      "Menemukan kalimat efektif atau perbaikan kesalahan penulisan partikel, imbuhan, kata serapan, dan tanda baca.",
      "Menentukan gagasan utama atau simpulan tersirat dari teks kebijakan publik singkat.",
    ],
    commonTraps: [
      "Tertipu kata tidak baku yang sering dipakai sehari-hari (misal: aktifitas seharusnya aktivitas, analisa seharusnya analisis, praktek seharusnya praktik, resiko seharusnya risiko).",
      "Memilih kalimat panjang yang tidak memiliki subjek atau predikat jelas (kalimat bertele-tele diawali kata 'bagi', 'untuk', atau 'dalam' sebelum subjek).",
    ],
    quickFormula:
      "Cek struktur S-P (subjek tidak boleh didahului preposisi), lalu periksa kesesuaian kata baku KBBI dan tanda baca EYD V.",
  },
  {
    topicId: "tiu-silogisme",
    subtest: "TIU",
    topicName: "Verbal: Silogisme",
    coreSummary:
      "Penalaran deduktif untuk menarik kesimpulan pasti benar dari premis mayor dan premis minor tanpa menambah asumsi pribadi.",
    questionPatterns: [
      "Silogisme kategoris ('Semua A adalah B, sebagian C adalah A').",
      "Implikasi kondisional ('Jika P maka Q') beserta modus ponens, modus tollens, dan silogisme hipotetis.",
    ],
    commonTraps: [
      "Menganggap 'Jika P maka Q' setara dengan 'Jika bukan P maka bukan Q' (SALAH; yang ekuivalen adalah kontraposisi: 'Jika bukan Q maka bukan P').",
      "Menyimpulkan 'Semua' dari premis yang mengandung kata 'Sebagian'.",
    ],
    quickFormula:
      "Negasi dari (P -> Q) adalah (P dan bukan Q). Ekuivalen dari (P -> Q) adalah (~Q -> ~P) atau (~P atau Q). Jika ada kata 'sebagian', simpulan wajib memuat 'sebagian'.",
  },
  {
    topicId: "tiu-induktif",
    subtest: "TIU",
    topicName: "Verbal: Penalaran Induktif",
    coreSummary:
      "Materi baru SKD 2026 pengganti analogi kata. Menguji kemampuan membaca kecenderungan data atau kasus berulang untuk merumuskan generalisasi atau hipotesis paling masuk akal.",
    questionPatterns: [
      "Rangkaian pengamatan beberapa daerah/unit dalam kondisi tertentu lalu diminta simpulan umum yang paling didukung fakta.",
      "Menilai pernyataan mana yang paling melemahkan atau memperkuat argumen induktif dalam paragraf.",
    ],
    commonTraps: [
      "Memilih kesimpulan yang terlalu mutlak ('pasti seluruhnya', 'selamanya') padahal bukti induktif bersifat kecenderungan kuat atau bersyarat.",
      "Korelasi disamakan begitu saja dengan sebab-akibat tanpa melihat variabel pembanding.",
    ],
    quickFormula:
      "Cari pola yang konsisten di semua contoh kasus, hindari simpulan ekstrem di luar cakupan data, dan pilih generalisasi yang paling dekat dengan fakta.",
  },
  {
    topicId: "tiu-analitis",
    subtest: "TIU",
    topicName: "Verbal: Analitis",
    coreSummary:
      "Memetakan aturan posisi duduk, urutan peringkat, jadwal giliran, atau pembagian tim berdasarkan daftar syarat terbatas.",
    questionPatterns: [
      "Susunan antrean/meja bundar 5 hingga 6 orang.",
      "Syarat pemilihan anggota tim atau jadwal rapat dengan larangan bersebelahan atau wajib sebelum/sesudah.",
    ],
    commonTraps: [
      "Mengubah syarat 'A sebelum B' menjadi 'A tepat di sebelah B' padahal boleh ada jeda.",
      "Lupa bahwa meja bundar bersifat melingkar (ujung kanan bertemu ujung kiri).",
    ],
    quickFormula:
      "Tulis inisial huruf dan gambar slot posisi (1-2-3-4-5). Kunci syarat yang paling membatasi terlebih dahulu (misal 'tepat di tengah' atau 'tidak di ujung').",
  },
  {
    topicId: "tiu-berhitung",
    subtest: "TIU",
    topicName: "Numerik: Berhitung Cepat",
    coreSummary:
      "Menguji ketepatan dan kecepatan menyederhanakan operasi pecahan, persen, pangkat, akar, serta identitas aljabar.",
    questionPatterns: [
      "Operasi campuran pecahan biasa, desimal, dan persen.",
      "Perkalian angka besar yang dapat disederhanakan memakai sifat distributif atau selisih kuadrat.",
    ],
    commonTraps: [
      "Menjumlahkan persentase diskon berantai secara langsung (diskon 20% + 10% hasilnya 28% total potongan, bukan 30%).",
      "Salah urutan operasi (kali/bagi dikerjakan sebelum tambah/kurang).",
    ],
    quickFormula:
      "Hafal konversi cepat: 1/8 = 12,5%, 1/6 = 16,67%, 1/3 = 33,33%, 3/8 = 37,5%, 5/8 = 62,5%. Manfaatkan a² - b² = (a-b)(a+b).",
  },
  {
    topicId: "tiu-deret-angka",
    subtest: "TIU",
    topicName: "Numerik: Deret Angka",
    coreSummary:
      "Mengidentifikasi aturan perubahan antar suku pada barisan angka.",
    questionPatterns: [
      "Deret tingkat 1 dan tingkat 2 (selisih terus bertambah konstan).",
      "Deret larik ganda (lompat 1 atau lompat 2 suku) serta deret Fibonacci dan variasi operasi bergantian (x2 lalu +1).",
    ],
    commonTraps: [
      "Terpaku mencari satu selisih berdekatan padahal polanya melompat dua larik terpisah.",
    ],
    quickFormula:
      "Tulis selisih di atas tiap pasangan angka. Jika naik-turun, langsung cek lompat 1 angka (suku ke-1, 3, 5). Jika melonjak tajam, uji pola kali/pangkat.",
  },
  {
    topicId: "tiu-perbandingan-kuantitatif",
    subtest: "TIU",
    topicName: "Numerik: Perbandingan Kuantitatif",
    coreSummary:
      "Membandingkan nilai dua besaran X dan Y secara aljabar atau konsep perbandingan senilai dan berbalik nilai.",
    questionPatterns: [
      "Menentukan apakah X > Y, X < Y, X = Y, atau hubungan tidak dapat ditentukan.",
      "Perbandingan pekerja dan hari kerja (berbalik nilai) atau jarak, kecepatan, dan waktu.",
    ],
    commonTraps: [
      "Menggunakan konsep perbandingan senilai pada soal jumlah pekerja vs lama pengerjaan (seharusnya makin banyak pekerja, waktu makin singkat = berbalik nilai).",
      "Lupa menguji bilangan negatif atau nol ketika variabel tidak dibatasi positif.",
    ],
    quickFormula:
      "Senilai: A1/B1 = A2/B2. Berbalik nilai: A1 x B1 = A2 x B2. Pada perbandingan X vs Y bervariabel, uji angka positif, 0, dan negatif sebelum memilih jawaban.",
  },
  {
    topicId: "tiu-soal-cerita",
    subtest: "TIU",
    topicName: "Numerik: Soal Cerita & Tabel",
    coreSummary:
      "Mengubah informasi naratif atau tabel data multi-tahun menjadi perhitungan rasio, rata-rata gabungan, laju kerja sama, atau persentase perubahan.",
    questionPatterns: [
      "Tabel statistik layanan/produksi per tahun untuk mencari pertumbuhan terbesar atau selisih rata-rata.",
      "Kerja sama dua orang/mesin menyelesaikan pekerjaan bersama (1/t_gab = 1/t1 + 1/t2) dan jarak susul-menyusul.",
    ],
    commonTraps: [
      "Salah memilih angka dasar pembagi pada persentase kenaikan/penurunan (pembagi selalu kondisi awal/baseline, bukan kondisi akhir).",
    ],
    quickFormula:
      "Persen perubahan = (Baru - Lama) / Lama x 100%. Waktu kerja bersama dua pihak = (A x B) / (A + B). Waktu menyusul = Selisih Jarak / (v_cepat - v_lambat).",
  },
  {
    topicId: "tiu-figural-serial",
    subtest: "TIU",
    topicName: "Figural: Serial",
    coreSummary:
      "Melanjutkan pola transformasi gambar dari kotak 1 hingga kotak 4 untuk mengisi kotak ke-5.",
    questionPatterns: [
      "Rotasi searah atau berlawanan jarum jam (45, 90, 180 derajat).",
      "Penambahan atau pengurangan jumlah sisi, titik, atau pergantian isi polos-arsir-hitam.",
    ],
    commonTraps: [
      "Hanya melacak bentuk utama dan mengabaikan elemen kecil seperti posisi titik sudut atau arah panah.",
    ],
    quickFormula:
      "Lacak satu elemen dalam satu waktu (arah putaran dulu, lalu warna/isi, lalu jumlah titik) untuk mengeliminasi 3 opsi salah secara instan.",
  },
  {
    topicId: "tiu-figural-analogi",
    subtest: "TIU",
    topicName: "Figural: Analogi Gambar",
    coreSummary:
      "Membaca aturan transformasi dari Gambar A ke Gambar B, lalu menerapkan aturan identik pada Gambar C untuk memperoleh Gambar D.",
    questionPatterns: [
      "Pencerminan vertikal/horizontal, pertukaran posisi bentuk luar-dalam, atau inversi warna isi.",
    ],
    commonTraps: [
      "Tertukar antara rotasi 180 derajat dengan pencerminan horizontal (flip).",
    ],
    quickFormula:
      "Rumuskan transformasi A -> B dengan kalimat pendek (misal: 'putar 90 searah jarum jam dan tukar isi'), lalu terapkan persis ke C.",
  },
  {
    topicId: "tiu-figural-matriks",
    subtest: "TIU",
    topicName: "Figural: Penalaran Matriks",
    coreSummary:
      "Materi baru SKD 2026 pengganti ketidaksamaan gambar. Menyajikan kisi 3x3 di mana sel baris ke-3 kolom ke-3 kosong.",
    questionPatterns: [
      "Aturan baris (setiap baris memiliki 3 variasi lengkap bentuk atau isi) dipadukan dengan aturan kolom (rotasi atau jumlah elemen).",
    ],
    commonTraps: [
      "Hanya membaca pola ke samping (baris) dan lupa mengonfirmasi konsistensinya secara vertikal (kolom).",
    ],
    quickFormula:
      "Periksa baris 1 & 2 untuk menebak atribut yang hilang di baris 3, lalu validasi dengan membaca kolom 1 & 2 ke bawah.",
  },
  {
    topicId: "tkp-pelayanan-publik",
    subtest: "TKP",
    topicName: "Pelayanan Publik",
    coreSummary:
      "Menilai keramahtamahan, kecepatan, keadilan tanpa diskriminasi, dan inisiatif menyelesaikan kendala masyarakat.",
    questionPatterns: [
      "Pemohon datang dengan berkas kurang, antrean panjang, atau komplain karena kendala sistem.",
    ],
    commonTraps: [
      "Melempar pemohon ke meja lain atau menyuruh pulang padahal masih bisa dibantu atau diarahkan dengan jelas.",
    ],
    quickFormula:
      "Skor 5: selesaikan keluhan dengan ramah, cepat, tetap sesuai SOP, tanpa pilih kasih, dan beri solusi konkret.",
  },
  {
    topicId: "tkp-jejaring-kerja",
    subtest: "TKP",
    topicName: "Jejaring Kerja",
    coreSummary:
      "Mengukur kemampuan membangun hubungan kerja lintas tim, berkoordinasi, dan menyelesaikan perbedaan pendapat demi target organisasi.",
    questionPatterns: [
      "Konflik pembagian tugas antar divisi atau anggota tim baru yang belum memahami alur kerja.",
    ],
    commonTraps: [
      "Menyelesaikan seluruh pekerjaan sendirian tanpa komunikasi atau malah menyalahkan unit lain.",
    ],
    quickFormula:
      "Skor 5: buka komunikasi aktif, dengarkan masukan, bangun kesepakatan, dan dorong kolaborasi menuju sasaran bersama.",
  },
  {
    topicId: "tkp-sosial-budaya",
    subtest: "TKP",
    topicName: "Sosial Budaya",
    coreSummary:
      "Menilai kepekaan beradaptasi di lingkungan kerja dan masyarakat multikultural tanpa prasangka.",
    questionPatterns: [
      "Penempatan tugas di daerah baru dengan adat berbeda atau perbedaan kebiasaan rekan kerja.",
    ],
    commonTraps: [
      "Menarik diri dari pergaulan atau memaksakan kebiasaan pribadi kepada lingkungan baru.",
    ],
    quickFormula:
      "Skor 5: aktif menyesuaikan diri, menghormati adat setempat selama tidak melanggar aturan, dan menjaga kerukunan.",
  },
  {
    topicId: "tkp-tik",
    subtest: "TKP",
    topicName: "Adaptasi TIK",
    coreSummary:
      "Menilai kesiapan belajar sistem digital baru, menjaga keamanan data dinas, dan memakai teknologi secara etis.",
    questionPatterns: [
      "Penerapan aplikasi layanan baru yang belum dikuasai rekan kerja atau dugaan kebocoran kredensial/tautan phishing.",
    ],
    commonTraps: [
      "Tetap memakai cara manual karena malas belajar atau mengunggah dokumen rahasia dinas ke layanan publik tidak resmi.",
    ],
    quickFormula:
      "Skor 5: cepat mempelajari teknologi baru, membantu rekan beradaptasi, dan memprioritaskan keamanan data instansi.",
  },
  {
    topicId: "tkp-profesionalisme",
    subtest: "TKP",
    topicName: "Profesionalisme",
    coreSummary:
      "Mengukur integritas kerja, tanggung jawab menyelesaikan tugas tepat waktu, objektivitas, dan pengembangan kompetensi.",
    questionPatterns: [
      "Beban kerja mendadak di luar jam nyaman, kesalahan laporan sendiri, atau ajakan memanipulasi data capaian.",
    ],
    commonTraps: [
      "Mengorbankan akurasi demi cepat selesai atau menutupi kesalahan teknis.",
    ],
    quickFormula:
      "Skor 5: akui dan perbaiki kesalahan secara cepat, selesaikan amanah secara tuntas, dan jaga mutu serta objektivitas.",
  },
  {
    topicId: "tkp-anti-radikalisme",
    subtest: "TKP",
    topicName: "Anti Radikalisme",
    coreSummary:
      "Mengukur keteguhan menolak intoleransi, kekerasan, paham anti-Pancasila, dan penyebaran konten provokatif.",
    questionPatterns: [
      "Rekan kerja atau grup percakapan menyebarkan ajakan intoleran atau merendahkan dasar negara.",
    ],
    commonTraps: [
      "Bersikap apatis/diam saja, atau sebaliknya main hakim sendiri dengan kekerasan.",
    ],
    quickFormula:
      "Skor 5: tegas menolak paham intoleran/kekerasan dengan dialog sehat, tidak menyebarkan ulang, dan melapor lewat jalur pembinaan/keamanan resmi bila berpotensi membahayakan.",
  },
];

export const CHEATSHEET_SECTIONS = [
  {
    title: "1. Passing Grade Resmi 2026 (KepmenPANRB 674 & 406)",
    items: [
      "Umum CPNS: TWK >= 65 (min 13 benar), TIU >= 80 (min 16 benar), TKP >= 166 (rata-rata >= 3,69). Wajib lolos ketiganya.",
      "Cumlaude & Diaspora: Total >= 311 dan TIU >= 85.",
      "Disabilitas & Papua: Total >= 286 dan TIU >= 60 (Disabilitas Netra durasi 130 menit).",
      "Kedinasan 406/2026: TWK >= 65, TIU >= 80, TKP >= 156 (Afirmasi: Total >= 281, TIU >= 55).",
    ],
  },
  {
    title: "2. Hafalan Kilat Konstitusi & Pancasila (TWK)",
    items: [
      "Bab XV Atribut Negara: Pasal 35 (Bendera), Pasal 36 (Bahasa), Pasal 36A (Lambang Garuda), Pasal 36B (Lagu Kebangsaan).",
      "Pengujian Peraturan: MK menguji UU terhadap UUD 1945; MA menguji peraturan di bawah UU terhadap UU.",
      "Pancasila: Sila 1 (religius-toleran), Sila 2 (kemanusiaan/HAM individu), Sila 3 (persatuan bangsa), Sila 4 (musyawarah-demokrasi), Sila 5 (keadilan sosial-pemerataan).",
      "EYD V Baku: aktivitas, analisis, praktik, risiko, apotek, nasihat, sistem, jadwal, antre, ubah (bukan rubah).",
    ],
  },
  {
    title: "3. Rumus Cepat Numerik & Logika (TIU)",
    items: [
      "Pecahan Penting: 1/8 = 12,5% | 1/6 = 16,67% | 1/3 = 33,33% | 3/8 = 37,5% | 5/8 = 62,5% | 7/8 = 87,5%.",
      "Aljabar: a^2 - b^2 = (a - b)(a + b). Diskon ganda d1 lalu d2: harga akhir = (1 - d1)(1 - d2) x harga awal.",
      "Kerja Bersama: t_total = (t1 x t2) / (t1 + t2). Berbalik Nilai (pekerja vs hari): P1 x H1 = P2 x H2.",
      "Silogisme: (P -> Q) setara (~Q -> ~P). Negasinya: (P dan ~Q).",
    ],
  },
  {
    title: "4. Pola Jawaban Skor 5 (TKP)",
    items: [
      "Pelayanan Publik: proaktif, solutif, ramah, adil, tidak melempar pemohon tanpa solusi.",
      "Jejaring & Sosbud: komunikatif, mencari titik temu, menghormati keragaman, tidak eksklusif.",
      "TIK & Profesionalisme: belajar sistem baru, jaga kerahasiaan data, tanggung jawab tuntas sesuai SOP.",
      "Anti Radikalisme: tolak kekerasan/intoleransi secara tegas, edukasi tenang, lapor lewat jalur resmi bila terindikasi ancaman.",
    ],
  },
];
