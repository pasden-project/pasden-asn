import { Question } from "../../../types/cat";

export const PACK11_TEXT_QUESTIONS: Question[] = [
  // ================= TWK (30 Soal: p11-twk-01 .. p11-twk-30) =================

  // 1-6: Nasionalisme (Kedaulatan Teknologi & Data Nasional, Kemandirian Industri Farmasi/Energi)
  {
    id: "p11-twk-01",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-nasionalisme",
    topicName: "Nasionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Sebuah konsorsium riset kesehatan asing menawarkan hibah perangkat pengurutan genom berkecepatan tinggi kepada rumah sakit rujukan nasional dengan syarat seluruh data mentah DNA pasien Indonesia disimpan langsung pada peladen luar negeri dan hak paten temuan klinis dikelola penuh oleh konsorsium tersebut. Sikap kebijakan yang paling mencerminkan nasionalisme berlandaskan kedaulatan data dan ilmu pengetahuan nasional adalah ...",
    options: [
      {
        key: "A",
        text: "Menerima hibah tanpa syarat tambahan karena Indonesia belum mampu memproduksi mesin pengurut genom sendiri.",
      },
      {
        key: "B",
        text: "Menutup seluruh kerja sama riset biomedis internasional agar data genetik warga tidak pernah dipelajari peneliti luar negeri.",
      },
      {
        key: "C",
        text: "Mewajibkan penyimpanan data genomik mentah di pusat data yurisdiksi Indonesia melalui perjanjian alih material yang adil serta menjamin kepemilikan bersama hak kekayaan intelektual bagi peneliti dalam negeri.",
      },
      {
        key: "D",
        text: "Menjual salinan basis data genomik pasien kepada beberapa perusahaan farmasi global secara terbuka guna menambah penerimaan negara bukan pajak.",
      },
      {
        key: "E",
        text: "Menyerahkan pengawasan data pasien kepada vendor perangkat keras asing selama rumah sakit memperoleh laporan ringkasan tahunan gratis.",
      },
    ],
    correctOption: "C",
    explanation:
      "Kedaulatan data kesehatan dan sumber daya genetik menuntut negara mempertahankan kendali yurisdiksi atas penyimpanan data sensitif warga serta nilai tambah risetnya. Kerja sama internasional tetap dibuka secara setara melalui perjanjian alih material (Material Transfer Agreement) dan pembagian adil hak kekayaan intelektual agar bangsa Indonesia tidak sekadar menjadi penyedia sampel mentah.",
    quickTip:
      "Kedaulatan teknologi dan data tidak berarti isolasi total, melainkan kerja sama setara dengan residensi data di dalam negeri dan keadilan hak paten.",
    source: "builtin",
  },
  {
    id: "p11-twk-02",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-nasionalisme",
    topicName: "Nasionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Data industri kesehatan menunjukkan lebih dari sembilan puluh persen bahan baku aktif obat (BBO) nasional masih bergantung pada impor dari segelintir negara, sehingga gangguan jalur pelayaran global kerap memicu kelangkaan obat esensial di rumah sakit daerah. Kebijakan jangka panjang yang paling strategis untuk membangun kemandirian industri farmasi nasional adalah ...",
    options: [
      {
        key: "A",
        text: "Memperkuat industri kimia dasar dan biofarmasi hulu dalam negeri melalui insentif riset fitofarmaka lokal, jaminan serapan produk bertingkat kandungan dalam negeri pada katalog pengadaan pemerintah, serta transfer teknologi sintesis bahan aktif.",
      },
      {
        key: "B",
        text: "Mengimpor obat jadi dalam jumlah tiga kali lipat untuk ditimbun di gudang pusat tanpa membangun fasilitas produksi bahan baku domestik.",
      },
      {
        key: "C",
        text: "Menghapus kewajiban uji mutu Badan Pengawas Obat dan Makanan agar produsen kecil bisa langsung memasarkan bahan kimia apa saja.",
      },
      {
        key: "D",
        text: "Memusatkan seluruh pabrik pengemasan ulang obat impor di satu kawasan ibu kota tanpa melibatkan lembaga riset universitas daerah.",
      },
      {
        key: "E",
        text: "Membebaskan tarif bea masuk bahan baku impor secara permanen tanpa menetapkan target pengurangan ketergantungan impor bagi industri.",
      },
    ],
    correctOption: "A",
    explanation:
      "Kemandirian farmasi tidak tercapai jika industri domestik hanya melakukan pengemasan ulang bahan impor. Penguasaan rantai hulu bahan baku aktif, pemanfaatan keanekaragaman hayati melalui fitofarmaka terstandar, dan kepastian pasar belanja pemerintah berbasis tingkat komponen dalam negeri (TKDN) memutus kerentanan pasokan saat krisis global.",
    quickTip:
      "Kemandirian industri strategis dibangun dari penguasaan bahan baku hulu dan keberpihakan belanja negara pada produk TKDN tinggi.",
    source: "builtin",
  },
  {
    id: "p11-twk-03",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-nasionalisme",
    topicName: "Nasionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Beberapa unit pengolah data kependudukan dan perizinan strategis daerah masih menyewa ruang komputasi awan komersial yang pusat datanya berlokasi di luar wilayah hukum Indonesia karena dianggap lebih murah pada tahun pertama. Risiko terbesar praktik tersebut bagi kedaulatan nasional yang wajib dicegah melalui Pusat Data Nasional adalah ...",
    options: [
      {
        key: "A",
        text: "Meningkatnya penggunaan bahasa Inggris pada panduan antarmuka pengguna aplikasi kepegawaian.",
      },
      {
        key: "B",
        text: "Berkurangnya jumlah formulir cetak berbahan kertas yang disimpan di gudang arsip pemerintah kabupaten.",
      },
      {
        key: "C",
        text: "Terbatasnya pilihan warna tema tampilan portal layanan publik yang disediakan oleh vendor aplikasi.",
      },
      {
        key: "D",
        text: "Bertambahnya jumlah mahasiswa informatika dalam negeri yang mempelajari arsitektur komputasi awan.",
      },
      {
        key: "E",
        text: "Terbukanya celah tunduknya data strategis negara pada yurisdiksi hukum asing serta risiko pemutusan akses sepihak akibat sengketa geopolitik.",
      },
    ],
    correctOption: "E",
    explanation:
      "Data kependudukan dan layanan strategis negara mengandung informasi sensitif terkait ketahanan nasional. Penyimpanan di luar wilayah kedaulatan Indonesia menempatkan data di bawah jangkauan regulasi negara tuan rumah peladen sekaligus berisiko terhenti seketika apabila terjadi sanksi sepihak atau gangguan konektivitas internasional.",
    quickTip:
      "Residensi data strategis di dalam negeri menjaga yurisdiksi hukum nasional dan ketahanan operasi pemerintahan digital.",
    source: "builtin",
  },
  {
    id: "p11-twk-04",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-nasionalisme",
    topicName: "Nasionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Transisi menuju energi bersih melalui pembangunan pembangkit listrik tenaga surya dan kendaraan listrik tidak otomatis mewujudkan kemandirian energi nasional apabila seluruh sel surya, inverter, dan sistem manajemen baterai masih dibeli utuh dari luar negeri. Langkah yang paling tepat untuk mengubah transisi energi menjadi pilar nasionalisme ekonomi adalah ...",
    options: [
      {
        key: "A",
        text: "Menunda seluruh proyek pembangkit tenaga surya sampai lima puluh tahun mendatang sambil memperluas tambang batu bara terbuka.",
      },
      {
        key: "B",
        text: "Menghubungkan kebijakan hilirisasi mineral kritis seperti nikel dan kuarsa dengan pembangunan industri sel baterai serta manufaktur komponen energi terbarukan dalam negeri.",
      },
      {
        key: "C",
        text: "Menjual seluruh bijih mineral mentah berharga murah ke luar negeri agar pemerintah daerah menerima royalti instan tanpa membangun pabrik pengolahan.",
      },
      {
        key: "D",
        text: "Mengharuskan setiap rumah tangga membeli generator berbahan bakar impor guna menopang kestabilan tegangan listrik desa.",
      },
      {
        key: "E",
        text: "Membatasi penggunaan energi terbarukan hanya untuk gedung perkantoran pusat agar pasokan listrik daerah tetap bergantung pada pembangkit diesel sewaan.",
      },
    ],
    correctOption: "B",
    explanation:
      "Kemandirian energi menuntut penguasaan teknologi dan rantai nilai manufaktur, bukan sekadar mengganti ketergantungan impor bahan bakar fosil dengan ketergantungan impor komponen teknologi bersih. Hilirisasi mineral strategis menuju produksi baterai dan modul energi terbarukan di dalam negeri memperkuat kedaulatan energi sekaligus nilai tambah ekonomi nasional.",
    quickTip:
      "Kemandirian energi terbarukan lahir dari integrasi hilirisasi sumber daya alam dengan manufaktur komponen teknologi domestik.",
    source: "builtin",
  },
  {
    id: "p11-twk-05",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-nasionalisme",
    topicName: "Nasionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Pengembangan cip kartu identitas kependudukan digital dan modul kriptografi perbankan nasional oleh konsorsium perekayasa dalam negeri sering menghadapi keraguan pengguna karena produk impor sudah mapan lebih dahulu. Makna strategis dukungan pemerintah dan masyarakat terhadap penguasaan teknologi kriptografi domestik tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Menutup seluruh transaksi perbankan internasional agar masyarakat hanya memakai pembayaran tunai di pasar lokal.",
      },
      {
        key: "B",
        text: "Menghapus kebutuhan pembaruan perangkat lunak keamanan karena komponen buatan dalam negeri dianggap mustahil diretas.",
      },
      {
        key: "C",
        text: "Memaksa konsumen mengganti seluruh telepon pintar impor dengan perangkat tanpa sambungan internet.",
      },
      {
        key: "D",
        text: "Mengurangi risiko celah tersembunyi pada perangkat keras asing sekaligus membangun kemampuan rekayasa strategis bangsa di sektor pertahanan informasi.",
      },
      {
        key: "E",
        text: "Menyeragamkan seluruh aplikasi swasta agar hanya memakai satu jenis desain antarmuka baku dari lembaga pemerintah.",
      },
    ],
    correctOption: "D",
    explanation:
      "Ketergantungan mutlak pada perangkat keamanan dan algoritma asing menyimpan kerentanan penyisipan celah tersembunyi (backdoor) serta penghentian dukungan teknis. Penguasaan teknologi kriptografi dan perancangan cip nasional membangun otonomi strategis bangsa untuk mengamankan identitas warga dan transaksi vital negara.",
    quickTip:
      "Penguasaan teknologi kriptografi dan perangkat keras domestik melindungi infrastruktur identitas nasional dari ketergantungan penuh pada pihak asing.",
    source: "builtin",
  },
  {
    id: "p11-twk-06",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-nasionalisme",
    topicName: "Nasionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Sejumlah tumbuhan obat tradisional yang tumbuh endemik di hutan Indonesia didaftarkan paten senyawanya di luar negeri oleh perusahaan bioteknologi asing tanpa pengakuan maupun pembagian manfaat bagi komunitas lokal penemunya. Upaya konkret negara yang mencerminkan nasionalisme dalam melindungi kekayaan hayati dan pengetahuan farmakope Nusantara tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Melarang masyarakat adat meracik ramuan herbal tradisional agar rahasia khasiatnya tidak dicatat siapa pun.",
      },
      {
        key: "B",
        text: "Mengizinkan pengambilan sampel tumbuhan hutan secara bebas selama dilakukan pada musim kemarau.",
      },
      {
        key: "C",
        text: "Menginventarisasi pengetahuan tradisional ke dalam pangkalan data kekayaan intelektual komunal nasional, menegakkan akses dan pembagian manfaat yang adil, serta mendanai uji klinis obat domestik.",
      },
      {
        key: "D",
        text: "Membakar dokumen naskah kuno pengobatan daerah supaya tidak diterjemahkan ke dalam bahasa asing.",
      },
      {
        key: "E",
        text: "Membiarkan perusahaan asing memegang hak paten tunggal dengan syarat mencantumkan nama pulau asal tumbuhan pada kemasan iklan.",
      },
    ],
    correctOption: "C",
    explanation:
      "Dokumentasi resmi pada pangkalan data kekayaan intelektual komunal berfungsi sebagai bukti awal (prior art) guna menggagalkan klaim paten sepihak oleh korporasi asing (biopiracy). Kebijakan pembagian manfaat yang adil dan pendanaan uji klinis dalam negeri mengubah kekayaan hayati menjadi produk farmasi nasional berdaya saing.",
    quickTip:
      "Inventarisasi kekayaan intelektual komunal dan hilirisasi uji klinis domestik membentengi sumber daya hayati bangsa dari pembajakan paten.",
    source: "builtin",
  },

  // 7-12: Integritas (UU PDP 27/2022, Pengadaan TI Pemerintah, Audit SPBE)
  {
    id: "p11-twk-07",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-integritas",
    topicName: "Integritas",
    difficulty: "sangat_sulit",
    prompt:
      "Dalam proyek pengembangan sistem rekomendasi bantuan sosial, sebuah perusahaan rintisan mitra analitik meminta salinan lengkap basis data nomor induk kependudukan, riwayat penyakit, dan alamat rumah warga tanpa disamarkan dengan alasan akurasi pelatihan model kecerdasan buatan. Berdasarkan prinsip integritas dan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), keputusan yang wajib diambil pengendali data instansi adalah ...",
    options: [
      {
        key: "A",
        text: "Memberikan seluruh data mentah secara diam-diam sepanjang vendor berjanji tidak menjual salinannya di pasar gelap.",
      },
      {
        key: "B",
        text: "Menolak pemberian data mentah tanpa dasar hukum dan menerapkan prinsip minimalisasi data serta anonimisasi di lingkungan pemrosesan yang diaudit ketat sesuai tujuan layanan yang sah.",
      },
      {
        key: "C",
        text: "Mengirimkan data kesehatan warga saja tanpa menyertakan nomor induk kependudukan melalui layanan penyimpanan berkas umum.",
      },
      {
        key: "D",
        text: "Meminta seluruh warga menandatangani surat pelepasan hak privasi secara paksa sebagai syarat menerima layanan publik dasar.",
      },
      {
        key: "E",
        text: "Membiarkan vendor mengakses langsung peladen produksi selama proyek berlangsung agar waktu pengerjaan lebih singkat.",
      },
    ],
    correctOption: "B",
    explanation:
      "UU PDP mengatur pemrosesan data pribadi secara terbatas, spesifik, sah secara hukum, dan transparan, termasuk perlindungan khusus bagi data spesifik seperti riwayat kesehatan. Prinsip minimalisasi data dan anonimisasi menjaga integritas amanah data warga tanpa menghambat kebutuhan analisis agregat proyek.",
    quickTip:
      "Sesuai UU PDP 27/2022, pemrosesan data pribadi wajib dibatasi pada tujuan sah dengan minimalisasi data dan anonimisasi.",
    source: "builtin",
  },
  {
    id: "p11-twk-08",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-integritas",
    topicName: "Integritas",
    difficulty: "sangat_sulit",
    prompt:
      "Tim keamanan informasi menemukan celah pada portal layanan dinas yang menyebabkan ribuan berkas pindaian kartu keluarga warga sempat terunduh pihak luar secara tidak sah. Atasan mengusulkan agar kebocoran tersebut ditutup diam-diam tanpa pemberitahuan kepada warga maupun lembaga pengawas agar indeks kepercayaan publik instansi tidak merosot menjelang evaluasi kinerja. Tindakan berintegritas sesuai mandat UU PDP 27/2022 adalah ...",
    options: [
      {
        key: "A",
        text: "Menghapus seluruh catatan log akses peladen agar jejak pengunduhan tidak ditemukan dalam audit eksternal.",
      },
      {
        key: "B",
        text: "Menunggu enam bulan hingga berita pelanggaran mereda baru menulis catatan singkat di laporan tahunan internal.",
      },
      {
        key: "C",
        text: "Menyampaikan klarifikasi di media sosial bahwa isu kebocoran hanyalah rekayasa peretas tanpa melakukan investigasi teknis.",
      },
      {
        key: "D",
        text: "Segera menutup celah teknis, mengamankan bukti insiden, dan menyampaikan pemberitahuan tertulis paling lambat 3 x 24 jam kepada subjek data pribadi serta lembaga terkait beserta langkah mitigasinya.",
      },
      {
        key: "E",
        text: "Mengganti nama subdomain portal layanan agar publik mengira insiden tersebut menimpa situs instansi lain.",
      },
    ],
    correctOption: "D",
    explanation:
      "Pasal 46 UU Nomor 27 Tahun 2022 mewajibkan pengendali data pribadi menyampaikan pemberitahuan tertulis paling lambat 3 x 24 jam kepada subjek data dan lembaga pengawas apabila terjadi kegagalan pelindungan data pribadi. Integritas aparatur menuntut transparansi dan tanggung jawab mitigasi risiko bagi warga, bukan menutup-nutupi insiden demi citra.",
    quickTip:
      "Kegagalan pelindungan data pribadi wajib dinotifikasi tertulis maksimal 3 x 24 jam sesuai Pasal 46 UU PDP, bukan ditutup demi pencitraan.",
    source: "builtin",
  },
  {
    id: "p11-twk-09",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-integritas",
    topicName: "Integritas",
    difficulty: "sangat_sulit",
    prompt:
      "Saat menyusun kerangka acuan kerja pengadaan pusat komputasi daerah, seorang pejabat pembuat komitmen (PPK) didatangi perwakilan distributor merek perangkat keras tertentu yang menawarkan fasilitas kunjungan studi banding luar negeri gratis bagi tim teknis asalkan spesifikasi pengadaan mencantumkan fitur hak milik unik yang hanya dimiliki merek tersebut. Sikap integritas yang paling tepat adalah ...",
    options: [
      {
        key: "A",
        text: "Menolak tegas tawaran kunjungan gratis tersebut, melaporkan potensi upaya suap kepada Unit Pengendalian Gratifikasi, dan menyusun spesifikasi teknis netral berbasis kinerja serta standar terbuka yang terukur.",
      },
      {
        key: "B",
        text: "Mengikuti kunjungan luar negeri dengan syarat biaya tiket pesawat dibayar menggunakan akun pribadi anggota keluarga.",
      },
      {
        key: "C",
        text: "Mencantumkan dua merek dari grup distributor yang sama agar dokumen lelang tampak seolah-olah membuka persaingan sehat.",
      },
      {
        key: "D",
        text: "Mengalihkan seluruh jadwal pengadaan kepada pejabat pelaksana lain agar diri sendiri terhindar dari kewajiban menandatangani kontrak.",
      },
      {
        key: "E",
        text: "Menerima fasilitas studi banding dengan alasan untuk menambah wawasan teknis sebelum nantinya tetap memilih pemenang secara acak.",
      },
    ],
    correctOption: "A",
    explanation:
      "Penguncian spesifikasi pada merek tunggal dan penerimaan fasilitas penyedia menciptakan benturan kepentingan serius serta merugikan keuangan negara akibat hilangnya kompetisi harga. PPK wajib menjaga kemandirian profesi dengan menolak gratifikasi, melaporkannya, dan menyusun spesifikasi netral berbasis kebutuhan kinerja sistem.",
    quickTip:
      "Pengadaan TI pemerintah menuntut spesifikasi netral standar terbuka dan penolakan segala bentuk gratifikasi berkedok studi banding.",
    source: "builtin",
  },
  {
    id: "p11-twk-10",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-integritas",
    topicName: "Integritas",
    difficulty: "sangat_sulit",
    prompt:
      "Menjelang penilaian indeks Sistem Pemerintahan Berbasis Elektronik (SPBE), seorang kepala bidang meminta pranata komputer mengunggah dokumen arsitektur keamanan, berita acara uji penetrasi, dan SOP layanan yang dibuat mundur tanggalnya padahal kegiatan audit tersebut belum pernah dilaksanakan, semata-mata agar nilai SPBE instansi melampaui ambang batas penerima tunjangan kinerja. Keputusan yang mencerminkan integritas ASN adalah ...",
    options: [
      {
        key: "A",
        text: "Menyetujui pembuatan dokumen mundur tanggalnya karena seluruh unit lain dianggap melakukan praktik serupa untuk mengejar indeks.",
      },
      {
        key: "B",
        text: "Mengunggah dokumen asli milik kementerian lain dengan mengganti logo kop surat agar lolos pemeriksaan awal asesor.",
      },
      {
        key: "C",
        text: "Mengosongkan seluruh berkas bukti SPBE tanpa menjelaskan kondisi riil sehingga instansi mendapat nilai nol mutlak.",
      },
      {
        key: "D",
        text: "Membuat berita acara simulasi seadanya di ruangan sendiri dalam satu malam tanpa melibatkan tim penguji independen.",
      },
      {
        key: "E",
        text: "Menolak memalsukan dokumen bukti evaluasi, melaporkan kondisi implementasi secara faktual sesuai capaian nyata, dan menyusun rencana percepatan pembenahan proses audit yang sesungguhnya.",
      },
    ],
    correctOption: "E",
    explanation:
      "Manipulasi bukti dukung evaluasi SPBE merupakan pelanggaran integritas administratif yang mengaburkan celah kerentanan nyata sistem layanan publik demi insentif finansial jangka pendek. ASN wajib menyajikan data objektif apa adanya sekaligus mendorong perbaikan substantif tata kelola pemerintahan digital.",
    quickTip:
      "Audit SPBE harus berdasar bukti faktual pelaksanaan di lapangan, bukan rekayasa dokumen administratif demi mengejar predikat.",
    source: "builtin",
  },
  {
    id: "p11-twk-11",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-integritas",
    topicName: "Integritas",
    difficulty: "sangat_sulit",
    prompt:
      "Ketika melakukan pemeriksaan akhir pekerjaan aplikasi layanan perizinan bernilai tiga miliar rupiah, tim pemeriksa hasil pekerjaan menemukan bahwa rekanan menyisipkan skrip pelacak analitik milik broker iklan pihak ketiga di halaman formulir warga dan tidak menyelesaikan modul enkripsi kata sandi sesuai kontrak. Namun rekanan mendesak penandatanganan berita acara serah terima agar termin dibayar sebelum tutup buku anggaran. Langkah tim pemeriksa yang berintegritas adalah ...",
    options: [
      {
        key: "A",
        text: "Menandatangani berita acara serah terima penuh dengan catatan lisan bahwa pengembang berjanji memperbaikinya tahun depan.",
      },
      {
        key: "B",
        text: "Menghapus sendiri skrip iklan secara diam-diam lalu mencairkan penuh nilai kontrak tanpa mengenakan denda keterlambatan.",
      },
      {
        key: "C",
        text: "Menolak menandatangani berita acara serah terima sebelum skrip pihak ketiga dicabut bersih, modul enkripsi diselesaikan sesuai kontrak, dan mekanisme sanksi keterlambatan diterapkan sesuai ketentuan.",
      },
      {
        key: "D",
        text: "Melaporkan keberatan hanya apabila penyedia menolak membagi potongan biaya pemeliharaan kepada tim pemeriksa.",
      },
      {
        key: "E",
        text: "Mengganti klausul spesifikasi keamanan di dokumen kontrak secara surut supaya hasil pekerjaan rekanan otomatis dinyatakan sah.",
      },
    ],
    correctOption: "C",
    explanation:
      "Penyisipan skrip pelacak iklan pada aplikasi pemerintah mengancam privasi warga dan membuka celah penyalahgunaan data. Tim pemeriksa hasil pekerjaan berkewajiban menguji kesesuaian substantif serta keamanan aplikasi sebelum serah terima, menolak pencairan anggaran atas pekerjaan cacat kontrak, dan menegakkan ketentuan sanksi.",
    quickTip:
      "Pemeriksa hasil pekerjaan TI wajib menolak serah terima jika ada pelanggaran privasi atau kewajiban keamanan kontrak yang belum tuntas.",
    source: "builtin",
  },
  {
    id: "p11-twk-12",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-integritas",
    topicName: "Integritas",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang pejabat struktural memerintahkan pengelola data kepegawaian menyerahkan daftar nomor telepon pribadi seluruh pelamar seleksi terbuka yang tidak lulus tahun lalu untuk dikirimi pesan promosi lembaga bimbingan belajar milik kerabatnya. Sikap pejabat pengelola data yang menjunjung tinggi integritas dan UU PDP adalah ...",
    options: [
      {
        key: "A",
        text: "Mengirimkan daftar nomor telepon tersebut dalam format terenkripsi agar tidak mudah terlacak oleh tim pengawasan internal.",
      },
      {
        key: "B",
        text: "Menyarankan agar promosi dikirim memakai akun resmi instansi supaya pelamar merasa pesan tersebut terpercaya.",
      },
      {
        key: "C",
        text: "Memberikan nomor telepon peserta dari daerah lain saja dengan alasan domisili mereka jauh dari kantor.",
      },
      {
        key: "D",
        text: "Menolak perintah penyerahan data dengan sopan dan tegas karena bertentangan dengan tujuan pengumpulan data seleksi serta melanggar larangan pengungkapan data pribadi di luar kewenangan hukum.",
      },
      {
        key: "E",
        text: "Meminta izin secara lisan kepada sepuluh pelamar secara acak lalu menyerahkan seluruh ribuan nomor lain sekaligus.",
      },
    ],
    correctOption: "D",
    explanation:
      "Data pribadi yang dikumpulkan untuk kepentingan seleksi aparatur tidak boleh dialihkan untuk tujuan komersial atau kepentingan pribadi pejabat. Menolak perintah atasan yang melanggar hukum merupakan wujud integritas ASN sekaligus kepatuhan terhadap asas pembatasan tujuan dalam UU PDP.",
    quickTip:
      "Integritas menuntut ASN berani menolak perintah atasan yang menyalahgunakan data warga untuk kepentingan pribadi atau komersial.",
    source: "builtin",
  },

  // 13-18: Bela Negara (Ancaman Serangan Siber Infrastruktur Vital, Kejahatan Lintas Negara Digital, CSIRT & ASN)
  {
    id: "p11-twk-13",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bela-negara",
    topicName: "Bela Negara",
    difficulty: "sangat_sulit",
    prompt:
      "Operator sistem kendali otomatis instalasi pengolahan air bersih metropolitan mendapati adanya upaya penyusupan jarak jauh yang mencoba mengubah takaran kimia penjernih air melalui celah jaringan perkantoran yang tersambung ke jaringan operasional pabrik. Tindakan bela negara berbasis profesi bagi aparatur pengelola infrastruktur vital tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Menunggu perubahan kadar air terasa oleh pelanggan terlebih dahulu agar tidak menimbulkan kepanikan dini di kantor.",
      },
      {
        key: "B",
        text: "Mematikan seluruh sistem distribusi air kota tanpa pemberitahuan lalu membiarkan teknisi luar mengakses kendali tanpa pendampingan.",
      },
      {
        key: "C",
        text: "Membagikan rekaman alamat IP penyerang ke media sosial pribadi untuk menantang kelompok peretas.",
      },
      {
        key: "D",
        text: "Menghapus peringatan keamanan di layar pengawas dengan anggapan gangguan tersebut hanya kesalahan sensor rutin.",
      },
      {
        key: "E",
        text: "Segera memutus keterhubungan jaringan perkantoran dari sistem kendali operasional (segmentasi), mengaktifkan kendali manual aman sementara, mengaudit mutu air fisik, dan melapor ke CSIRT sektor serta BSSN.",
      },
    ],
    correctOption: "E",
    explanation:
      "Serangan siber terhadap infrastruktur informasi vital seperti air bersih mengancam keselamatan fisik warga negara secara langsung. Langkah cepat mengisolasi jaringan operasional (OT) dari jaringan perkantoran (IT), memastikan keselamatan fisik pasokan air, dan berkoordinasi dengan CSIRT serta BSSN merupakan wujud pengabdian bela negara sesuai Pasal 9 ayat (2) UU Nomor 23 Tahun 2019.",
    quickTip:
      "Perlindungan infrastruktur vital dari serangan siber dimulai dari segmentasi jaringan IT-OT, pengamanan fisik layanan, dan pelaporan ke CSIRT/BSSN.",
    source: "builtin",
  },
  {
    id: "p11-twk-14",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bela-negara",
    topicName: "Bela Negara",
    difficulty: "sangat_sulit",
    prompt:
      "Pembaruan perangkat lunak akuntansi yang dipakai ratusan satuan kerja pemerintah daerah ternyata disisipi kode berbahaya oleh peretas pada peladen pengembang (serangan rantai pasok). Peran strategis Tim Tanggap Insiden Siber (CSIRT) instansi dan ASN pranata komputer dalam situasi bela negara menghadapi krisis siber masif tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Mengisolasi sistem terdampak, melestarikan jejak forensik digital, mencabut versi pembaruan terinfeksi, serta berbagi indikator kompromi secara cepat dengan CSIRT nasional agar ratusan instansi lain dapat mencegah infeksi.",
      },
      {
        key: "B",
        text: "Memformat seluruh cakram keras peladen seketika tanpa menyalin log insiden sehingga sumber serangan tidak dapat ditelusuri.",
      },
      {
        key: "C",
        text: "Menyembunyikan fakta bahwa perangkat lunak kantor terinfeksi supaya instansi lain tidak mengetahui kelemahan sistem keuangan daerah.",
      },
      {
        key: "D",
        text: "Membayar uang tebusan aset kripto secara diam-diam kepada pelaku sambil tetap menjalankan aplikasi terinfeksi pada jaringan internal.",
      },
      {
        key: "E",
        text: "Menunggu pengembang asing merilis versi baru dua bulan lagi tanpa memutus koneksi peladen akuntansi dari internet.",
      },
    ],
    correctOption: "A",
    explanation:
      "Serangan rantai pasok menyebar lintas instansi melalui pembaruan resmi yang terkompromi. Ketangguhan pertahanan siber nasional bergantung pada kecepatan isolasi, pelestarian bukti forensik, dan berbagi indikator kompromi (Indicators of Compromise) antar-CSIRT sehingga dampak sistemik dapat diredam bersama.",
    quickTip:
      "Dalam serangan rantai pasok digital, kecepatan isolasi dan berbagi indikator ancaman antar-CSIRT melindungi seluruh ekosistem layanan negara.",
    source: "builtin",
  },
  {
    id: "p11-twk-15",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bela-negara",
    topicName: "Bela Negara",
    difficulty: "sangat_sulit",
    prompt:
      "Sindikat penipuan daring lintas negara merekrut tenaga muda Indonesia melalui iklan kerja palsu untuk mengoperasikan skema pemerasan digital, pencucian uang berbasis aset kripto, dan perdagangan data identitas warga Indonesia ke luar negeri. Sikap warga dan aparatur negara yang mencerminkan kesadaran bela negara menghadapi kejahatan transnasional digital tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Menganggap kejahatan tersebut murni urusan pribadi korban yang kurang teliti membaca kontrak kerja.",
      },
      {
        key: "B",
        text: "Memutus seluruh hubungan diplomatik dan memblokir seluruh transaksi pembayaran lintas negara secara permanen.",
      },
      {
        key: "C",
        text: "Memperkuat literasi kewaspadaan penempatan kerja digital, melaporkan infrastruktur penipuan dan aliran dana mencurigakan ke otoritas berwenang, serta mendukung kerja sama penegakan hukum lintas yurisdiksi.",
      },
      {
        key: "D",
        text: "Membentuk kelompok peretas balasan tidak resmi dari kalangan warga sipil untuk menyerang jaringan telekomunikasi negara tetangga.",
      },
      {
        key: "E",
        text: "Membiarkan perekrutan terus berlangsung selama sindikat tersebut hanya menargetkan korban di luar wilayah provinsi asal.",
      },
    ],
    correctOption: "C",
    explanation:
      "Kejahatan siber lintas negara merongrong keamanan ekonomi, keselamatan warga negara, serta integritas data identitas bangsa. Penanggulangannya menuntut sinergi pencegahan melalui literasi publik, pelaporan penelusuran aliran keuangan digital, dan kerja sama resmi penegakan hukum internasional tanpa tindakan main hakim sendiri.",
    quickTip:
      "Kejahatan siber lintas negara ditangkal melalui literasi warga, deteksi aliran dana ilegal, dan penegakan hukum resmi lintas yurisdiksi.",
    source: "builtin",
  },
  {
    id: "p11-twk-16",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bela-negara",
    topicName: "Bela Negara",
    difficulty: "sangat_sulit",
    prompt:
      "Menjelang pelaksanaan agenda kenegaraan berskala internasional di Indonesia, terdeteksi jaringan akun otomatis lintas negara yang secara terkoordinasi menyebarkan rekayasa video dan narasi adu domba antardaerah untuk memicu kerusuhan sipil. Langkah bela negara di ranah ketahanan informasi yang paling tepat dilakukan ASN dan masyarakat adalah ...",
    options: [
      {
        key: "A",
        text: "Mematikan jaringan internet di seluruh wilayah Indonesia selama satu bulan penuh sebelum agenda berlangsung.",
      },
      {
        key: "B",
        text: "Memverifikasi kebenaran informasi sebelum membagikan ulang, menyajikan klarifikasi cepat berbasis data resmi yang mudah dipahami, dan melaporkan akun penyebar disinformasi terorganisasi ke kanal pengawasan berwenang.",
      },
      {
        key: "C",
        text: "Menahan seluruh media massa dalam negeri agar tidak menerbitkan berita apa pun sampai pejabat tinggi memberi izin tertulis.",
      },
      {
        key: "D",
        text: "Ikut membuat video tandingan berisi serangan balik terhadap identitas suku atau warga negara lain agar tampak membela bangsa.",
      },
      {
        key: "E",
        text: "Mengabaikan penyebaran kabar bohong karena menganggap masyarakat pasti sudah cerdas menyaring informasi sendiri.",
      },
    ],
    correctOption: "B",
    explanation:
      "Operasi manipulasi informasi asing menargetkan kohesi sosial dan stabilitas nasional melalui polarisasi emosional. Ketahanan informasi warga dibangun lewat verifikasi disiplin, kontra-narasi faktual yang cepat serta transparan, dan penindakan akun terorganisasi tanpa mengorbankan kebebasan sipil atau akses internet publik.",
    quickTip:
      "Ketahanan menghadapi operasi disinformasi membutuhkan verifikasi cepat, komunikasi faktual transparan, dan pelaporan jaringan akun manipulatif.",
    source: "builtin",
  },
  {
    id: "p11-twk-17",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bela-negara",
    topicName: "Bela Negara",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang aparatur perencana kebijakan pertahanan pangan sering mengunggah draf dokumen kajian cadangan logistik strategis ke layanan penyimpanan awan gratisan pribadi agar dapat disunting cepat melalui ponsel pribadi di kafe. Mengapa penghentian kebiasaan tersebut dan kepatuhan pada klasifikasi dokumen resmi termasuk wujud bela negara bagi ASN?",
    options: [
      {
        key: "A",
        text: "Karena layanan penyimpanan awan pribadi berkapasitas lebih kecil daripada lemari arsip kertas di ruang rapat.",
      },
      {
        key: "B",
        text: "Karena ASN dilarang keras memiliki ponsel pintar pribadi selama masa dinas aktif berlangsung.",
      },
      {
        key: "C",
        text: "Karena penyuntingan naskah di luar jam kerja selalu mengurangi tunjangan kinerja pegawai fungsional.",
      },
      {
        key: "D",
        text: "Karena penggunaan layanan tak terkelola (shadow IT) membahayakan kerahasiaan data strategis ketahanan nasional dari pengintaian pihak asing dan kebocoran tidak sah.",
      },
      {
        key: "E",
        text: "Karena dokumen pemerintah hanya boleh dibaca oleh pegawai senior menjelang masa pensiun.",
      },
    ],
    correctOption: "D",
    explanation:
      "Data strategis cadangan pangan maupun pertahanan yang disimpan di layanan pihak ketiga tanpa kontrol enkripsi instansi sangat rentan disusupi dan dipantau aktor asing. Disiplin menjaga kerahasiaan informasi negara pada kanal resmi terenkripsi merupakan manifestasi bela negara dalam tugas keseharian ASN.",
    quickTip:
      "Menjauhi shadow IT untuk dokumen strategis instansi adalah bagian nyata dari disiplin bela negara di ruang siber.",
    source: "builtin",
  },
  {
    id: "p11-twk-18",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bela-negara",
    topicName: "Bela Negara",
    difficulty: "sangat_sulit",
    prompt:
      "Saat bencana banjir bandang melanda tiga kabupaten, portal peta jalur evakuasi dan koordinasi logistik milik badan penanggulangan bencana lumpuh akibat serangan lalu lintas palsu serentak (DDoS) serta perusakan tampilan situs. Dampak kejadian ini menunjukkan bahwa serangan siber pada masa krisis tergolong ancaman nyata terhadap keselamatan bangsa karena ...",
    options: [
      {
        key: "A",
        text: "Melumpuhkan komando penyelamatan nyawa warga, memutus distribusi bantuan darurat, dan memicu kepanikan sosial yang menuntut kesiapsiagaan terpadu tim siber daerah dengan BSSN dan penegak hukum.",
      },
      {
        key: "B",
        text: "Hanya merusak keindahan tata letak halaman depan situs web pemerintah tanpa memengaruhi kerja petugas di posko lapangan.",
      },
      {
        key: "C",
        text: "Dapat diselesaikan cukup dengan meminta maaf di papan pengumuman kantor setelah masa tanggap darurat berakhir.",
      },
      {
        key: "D",
        text: "Merupakan kenakalan remaja biasa yang tidak memiliki implikasi hukum pidana maupun ancaman kemanusiaan.",
      },
      {
        key: "E",
        text: "Mengharuskan pemerintah daerah menghapus seluruh sistem peta digital dan kembali sepenuhnya pada pengiriman kurir berkuda.",
      },
    ],
    correctOption: "A",
    explanation:
      "Ketika sistem komando darurat bencana diserang saat krisis kemanusiaan, ancaman siber langsung berubah menjadi ancaman keselamatan jiwa warga negara. Kesiapsiagaan pemulihan sistem cadangan, mitigasi DDoS, serta sinergi CSIRT daerah bersama BSSN dan aparat hukum menegakkan pertahanan nirmiliter negara.",
    quickTip:
      "Kelumpuhan portal tanggap bencana akibat serangan siber mengancam keselamatan nyawa warga sehingga menuntut mitigasi dan penegakan hukum tegas.",
    source: "builtin",
  },

  // 19-24: Empat Konsensus Kebangsaan (Pasal 28F-28G, Pasal 28J, Pancasila di Ruang Digital)
  {
    id: "p11-twk-19",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-konsensus",
    topicName: "Empat Konsensus Kebangsaan",
    difficulty: "sangat_sulit",
    prompt:
      "Sebuah organisasi pemantau anggaran mengajukan permohonan keterbukaan informasi publik kepada rumah sakit pemerintah daerah berupa salinan lengkap rekam medis, diagnosis penyakit menular, dan alamat rumah detail seluruh pasien penerima jaminan kesehatan daerah dengan dalih pengawasan penggunaan APBD. Penolakan rumah sakit untuk membuka identitas rinci pasien sambil tetap menyerahkan data agregat anggaran sudah tepat secara konstitusional karena menyeimbangkan ...",
    options: [
      {
        key: "A",
        text: "Pasal 18 tentang otonomi daerah dengan Pasal 23 tentang pengelolaan anggaran belanja negara.",
      },
      {
        key: "B",
        text: "Pasal 27 ayat (3) tentang bela negara dengan Pasal 30 ayat (1) tentang pertahanan keamanan.",
      },
      {
        key: "C",
        text: "Pasal 33 ayat (3) tentang penguasaan sumber daya alam dengan Pasal 34 tentang fakir miskin.",
      },
      {
        key: "D",
        text: "Pasal 28F tentang hak memperoleh informasi untuk mengembangkan pribadi dengan Pasal 28G ayat (1) tentang hak atas perlindungan diri pribadi, keluarga, kehormatan, martabat, dan data privat warga.",
      },
      {
        key: "E",
        text: "Pasal 28E ayat (3) tentang kebebasan berserikat dengan Pasal 29 ayat (2) tentang kebebasan beribadah.",
      },
    ],
    correctOption: "D",
    explanation:
      "Pasal 28F UUD NRI Tahun 1945 menjamin hak warga memperoleh dan menyampaikan informasi, termasuk pengawasan anggaran publik. Namun hak tersebut dibatasi oleh hak konstitusional lain dalam Pasal 28G ayat (1) yang melindungi diri pribadi, keluarga, dan martabat seseorang dari pengungkapan data medis sensitif yang bersifat rahasia.",
    quickTip:
      "Pasal 28F menjamin akses informasi publik, sedangkan Pasal 28G ayat (1) memagari privasi dan martabat diri warga dari pengungkapan data pribadi sensitif.",
    source: "builtin",
  },
  {
    id: "p11-twk-20",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-konsensus",
    topicName: "Empat Konsensus Kebangsaan",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang kepala dinas menerbitkan surat edaran internal yang melarang seluruh warga kabupaten menyampaikan kritik terhadap kinerja layanan publik daerah di media sosial dengan ancaman pemblokiran akses bantuan sosial setempat. Ditinjau dari Pasal 28J ayat (2) UUD NRI Tahun 1945, cacat konstitusional mendasar dari surat edaran tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Kritik warga tidak boleh disampaikan secara tertulis dan hanya sah apabila dibacakan dalam sidang paripurna DPRD.",
      },
      {
        key: "B",
        text: "Pembatasan hak asasi hanya boleh ditetapkan dengan undang-undang, harus proporsional, serta tidak boleh membungkam kritik sah terhadap pelayanan publik menggunakan aturan administratif di bawah undang-undang.",
      },
      {
        key: "C",
        text: "Pemerintah daerah wajib menutup seluruh akun media sosial milik dinas agar tidak pernah menerima tanggapan dari masyarakat.",
      },
      {
        key: "D",
        text: "Pasal 28J ayat (2) membolehkan pembatasan kebebasan berpendapat tanpa batas oleh peraturan kepala dinas selama bertujuan menjaga ketertiban kantor.",
      },
      {
        key: "E",
        text: "Hak menerima bantuan sosial sepenuhnya bersifat hadiah pejabat daerah sehingga dapat dicabut kapan saja bila penerima berbeda pendapat.",
      },
    ],
    correctOption: "B",
    explanation:
      "Pasal 28J ayat (2) UUD NRI Tahun 1945 menetapkan syarat ketat pembatasan HAM: wajib ditetapkan dengan undang-undang (bukan surat edaran atau peraturan daerah sepihak) semata-mata untuk menjamin pengakuan serta penghormatan hak orang lain dan memenuhi tuntutan adil sesuai moral, nilai agama, keamanan, dan ketertiban umum. Membungkam kritik layanan publik bertentangan dengan prinsip demokrasi konstitusional.",
    quickTip:
      "Pembatasan HAM menurut Pasal 28J ayat (2) wajib berbentuk Undang-Undang dan proporsional, bukan larangan sepihak lewat surat edaran pejabat.",
    source: "builtin",
  },
  {
    id: "p11-twk-21",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-konsensus",
    topicName: "Empat Konsensus Kebangsaan",
    difficulty: "sangat_sulit",
    prompt:
      "Algoritma platform media sosial kerap memperbesar jangkauan konten bermuatan caci maki pribadi, perundungan siber, serta stereotip permusuhan antargolongan karena interaksi emosional memicu durasi tonton lebih lama. Pengamalan nilai sila kedua dan sila ketiga Pancasila dalam tata kelola interaksi ruang digital nasional menuntut ...",
    options: [
      {
        key: "A",
        text: "Pembatasan total agar warga hanya mengunggah ucapan seragam yang disetujui komite sensor sebelum jam tayang.",
      },
      {
        key: "B",
        text: "Penghapusan seluruh fitur komentar di ruang digital Indonesia termasuk pada situs berita resmi maupun forum akademik.",
      },
      {
        key: "C",
        text: "Pemberian kekebalan hukum bagi akun bercentang biru agar bebas merendahkan martabat warga biasa di kolom komentar.",
      },
      {
        key: "D",
        text: "Pembiaran penuh ujaran kebencian berbasis suku dan agama dengan alasan algoritma pasar bebas tidak boleh disentuh regulasi.",
      },
      {
        key: "E",
        text: "Menjunjung tinggi adab kemanusiaan dalam berpendapat di balik layar sekaligus menegakkan moderasi transparan terhadap ujaran kebencian yang mengancam persatuan bangsa tanpa mematikan kritik kebijakan.",
      },
    ],
    correctOption: "E",
    explanation:
      "Sila kedua Pancasila mengamanatkan penghormatan atas martabat manusia (kemanusiaan yang adil dan beradab), sedangkan sila ketiga menjaga persatuan Indonesia. Di ruang digital, nilai ini terwujud melalui etika komunikasi bermartabat serta tata kelola moderasi konten yang adil untuk menangkal perundungan dan ujaran kebencian SARA tanpa memberangus kritik konstruktif.",
    quickTip:
      "Pancasila di ruang digital menyeimbangkan adab kemanusiaan dan persatuan bangsa dengan ruang kritik demokratis yang sehat.",
    source: "builtin",
  },
  {
    id: "p11-twk-22",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-konsensus",
    topicName: "Empat Konsensus Kebangsaan",
    difficulty: "sangat_sulit",
    prompt:
      "Pemerintah kota membuka portal konsultasi publik daring untuk menyerap masukan warga mengenai rancangan peraturan daerah penataan ruang terbuka hijau. Namun hasil jajak pendapat digital dibanjiri ribuan klik setuju dari ratusan akun anonim buatan mesin yang mendorong alih fungsi taman menjadi pusat belanja komersial. Sikap panitia penyusun kebijakan yang setia pada nilai sila keempat Pancasila adalah ...",
    options: [
      {
        key: "A",
        text: "Memverifikasi keaslian peserta konsultasi, menimbang bobot argumen substantif dari perwakilan masyarakat terdampak dan pakar dalam musyawarah terbuka, bukan sekadar mengikuti hitungan klik akun otomatis.",
      },
      {
        key: "B",
        text: "Langsung mengesahkan usulan pengubahan taman menjadi pusat belanja karena jumlah suara klik terbanyak dianggap suara rakyat mutlak.",
      },
      {
        key: "C",
        text: "Menutup seluruh saluran partisipasi publik daring untuk seterusnya agar penyusunan perda hanya diputuskan tiga pejabat tanpa dengar pendapat.",
      },
      {
        key: "D",
        text: "Membeli jasa akun otomatis tandingan agar hasil jajak pendapat daring berbalik mendukung rancangan awal pemerintah kota.",
      },
      {
        key: "E",
        text: "Menghapus kolom alasan tertulis warga supaya pengumpulan suara cukup dilihat dari jumlah jempol dalam satu jam pertama.",
      },
    ],
    correctOption: "A",
    explanation:
      "Sila keempat Pancasila menekankan kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan. Demokrasi musyawarah tidak dapat direduksi menjadi kontes klik akun anonim; kebijakan publik tetap wajib disaring melalui verifikasi peserta, adu argumen berbasis kemaslahatan umum, dan konsultasi tatap muka inklusif.",
    quickTip:
      "Sila keempat menuntut musyawarah substantif dan verifikasi partisipasi warga yang otentik, bukan tunduk pada manipulasi angka klik bot digital.",
    source: "builtin",
  },
  {
    id: "p11-twk-23",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-konsensus",
    topicName: "Empat Konsensus Kebangsaan",
    difficulty: "sangat_sulit",
    prompt:
      "Transformasi administrasi kependudukan berbasis aplikasi tunggal mewajibkan pengisian formulir hanya dalam format digital berbahasa baku, akibatnya beberapa komunitas adat di pedalaman dengan jaringan internet terbatas serta kosakata kekerabatan khas mengalami kesulitan mencatatkan status kependudukannya. Penyesuaian kebijakan yang paling mencerminkan semboyan Bhinneka Tunggal Ika dalam NKRI adalah ...",
    options: [
      {
        key: "A",
        text: "Menghapus pencatatan sipil bagi warga pedalaman sampai mereka pindah ke kawasan perkotaan berjaringan fiber optik.",
      },
      {
        key: "B",
        text: "Membuat sistem identitas terpisah sama sekali dari basis data kependudukan nasional agar tidak perlu terhubung ke kementerian.",
      },
      {
        key: "C",
        text: "Menjaga integrasi data tunggal nasional sambil menghadirkan layanan jemput bola luring, panduan bahasa lokal setempat, dan penyesuaian kolom pengakuan keragaman identitas budaya sesuai aturan.",
      },
      {
        key: "D",
        text: "Mewajibkan warga adat mengubah struktur nama tradisionalnya menjadi format tiga kata standar kota dalam waktu satu minggu.",
      },
      {
        key: "E",
        text: "Menyerahkan pencatatan kependudukan wilayah pedalaman kepada lembaga swasta berbayar agar tidak membebani anggaran daerah.",
      },
    ],
    correctOption: "C",
    explanation:
      "Bhinneka Tunggal Ika memadukan keutuhan sistem nasional dengan pengakuan atas keragaman kondisi geografis dan budaya lokal. Integrasi basis data kependudukan nasional tetap dijaga, sementara aksesnya diwujudkan secara inklusif lewat layanan luring jemput bola dan penerjemahan pendampingan yang menghormati identitas adat warga.",
    quickTip:
      "Bhinneka Tunggal Ika dalam layanan digital menyatukan standar basis data nasional dengan akses inklusif yang peka terhadap keragaman lokal.",
    source: "builtin",
  },
  {
    id: "p11-twk-24",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-konsensus",
    topicName: "Empat Konsensus Kebangsaan",
    difficulty: "sangat_sulit",
    prompt:
      "Sebuah lokapasar digital besar menghimpun data pola pembelian ratusan ribu perajin usaha mikro dalam negeri lalu meluncurkan produk tiruan bermerek pribadi dengan menempatkan hasil produksinya sendiri pada urutan teratas hasil pencarian sehingga usaha kecil tergusur. Sikap regulasi negara yang sesuai nilai sila kelima Pancasila adalah ...",
    options: [
      {
        key: "A",
        text: "Melarang seluruh perajin usaha mikro menjual barang secara daring dan mengembalikan perdagangan ke pasar fisik tradisional.",
      },
      {
        key: "B",
        text: "Memberikan pembebasan pajak penuh kepada perusahaan pengelola platform asing agar mempercepat penyingkiran produsen lokal tidak efisien.",
      },
      {
        key: "C",
        text: "Membubarkan seluruh lokapasar digital dan menggantinya dengan situs katalog tunggal yang dikelola penuh oleh aparatur kelurahan.",
      },
      {
        key: "D",
        text: "Membiarkan dominasi algoritma platform karena pemilik platform berhak memaksimalkan laba di atas data transaksi penggunanya.",
      },
      {
        key: "E",
        text: "Menegakkan aturan persaingan usaha yang sehat, melarang penyalahgunaan data pedagang untuk mematikan UMKM oleh pengelola platform, dan menjamin transparansi tata kelola algoritma perdagangan digital.",
      },
    ],
    correctOption: "E",
    explanation:
      "Sila kelima Pancasila (Keadilan Sosial bagi Seluruh Rakyat Indonesia) melandasi peran negara mencegah monopoli dan praktik eksploitatif yang merugikan pelaku usaha kecil. Dalam ekonomi platform digital, keadilan menuntut pemisahan peran penyelenggara pasar yang adil dan larangan penyalahgunaan data pedagang mitra untuk membunuh UMKM lokal.",
    quickTip:
      "Sila kelima menuntut tata kelola ekonomi digital yang adil, transparan, dan melindungi UMKM dari penyalahgunaan data serta monopoli platform.",
    source: "builtin",
  },

  // 25-30: Bahasa Indonesia (Istilah Teknologi & Padanan KBBI, Kalimat Efektif Majemuk Bertingkat, EYD V Tanda Baca & Singkatan)
  {
    id: "p11-twk-25",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bahasa",
    topicName: "Bahasa Indonesia",
    difficulty: "sangat_sulit",
    prompt:
      "Dalam naskah panduan operasional sistem layanan pemerintah berbahasa Indonesia baku, padanan istilah teknologi informasi menurut KBBI wajib digunakan secara konsisten menggantikan istilah asing yang sudah memiliki padanan resmi. Kalimat manakah yang menerapkan padanan istilah teknologi secara tepat dan baku?",
    options: [
      {
        key: "A",
        text: "Pemohon wajib meng-upload pindaian berkas melalui browser resmi lalu mengecek status pada link beranda server pusat.",
      },
      {
        key: "B",
        text: "Pemohon wajib mengunggah pindaian berkas melalui peramban web lalu memantau perkembangan permohonan pada tautan beranda peladen pusat.",
      },
      {
        key: "C",
        text: "Administrator segera mem-backup data harian sebelum pemohon men-download bukti tanda terima melalui gawai masing-masing.",
      },
      {
        key: "D",
        text: "Peserta seleksi dapat mengakses salindia paparan secara online setelah menekan ikon tetikus pada tombol tautan unduhan.",
      },
      {
        key: "E",
        text: "Petugas melakukan scanning dokumen warga secara offline sebelum menginput data kependudukan ke dalam peladen cadangan.",
      },
    ],
    correctOption: "B",
    explanation:
      "Padanan resmi KBBI yang tepat dan konsisten terdapat pada kalimat B: mengunggah (upload), pindaian (hasil scan), peramban (browser), tautan (link), dan peladen (server). Kalimat A masih memakai istilah asing utuh (browser, link, server, meng-upload); C mencampur mem-backup dan men-download; D memakai kata online (padanan bakunya daring); E memakai scanning, offline (luring), dan menginput (padanan bakunya memasukkan).",
    quickTip:
      "Kenali padanan baku KBBI untuk istilah TI: peladen (server), peramban (browser), tautan (link), unggah (upload), unduh (download), pindai (scan), daring/luring.",
    source: "builtin",
  },
  {
    id: "p11-twk-26",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bahasa",
    topicName: "Bahasa Indonesia",
    difficulty: "sangat_sulit",
    prompt:
      "Cermati penulisan kata berimbuhan dan kata serapan bidang teknologi informasi dalam beberapa draf laporan audit sistem berikut. Kalimat manakah yang seluruh katanya ditulis sesuai kaidah pembentukan kata dan ejaan baku KBBI?",
    options: [
      {
        key: "A",
        text: "Tim pengembang berupaya mensinkronkan data antardaerah agar resiko kegagalan transaksi layanan berkurang drastis.",
      },
      {
        key: "B",
        text: "Petugas keamanan siber langsung mengkonfigurasi ulang otentikasi ganda setelah menganalisa catatan log jaringan.",
      },
      {
        key: "C",
        text: "Instansi menargetkan standarisasi sistim pelaporan terpadu demi meningkatkan efektifitas pelayanan berbasis digital.",
      },
      {
        key: "D",
        text: "Tim teknis menyinkronkan basis data antardaerah serta mengonfigurasi ulang autentikasi pengguna untuk meminimalkan risiko kebocoran sistem.",
      },
      {
        key: "E",
        text: "Pengelola aplikasi telah memvalidasi kwalitas jaringan sekaligus menguji aktifitas lalu lintas data pada jam sibuk.",
      },
    ],
    correctOption: "D",
    explanation:
      "Pada kalimat D seluruh kata baku menurut kaidah peluluhan konsonan K-T-S-P dan serapan KBBI: menyinkronkan (s pada sinkron luluh oleh meN-), mengonfigurasi (k pada konfigurasi luluh oleh meN-), autentikasi, risiko, dan sistem. Opsi A keliru pada mensinkronkan dan resiko; B keliru pada mengkonfigurasi, otentikasi, menganalisa; C keliru pada standarisasi, sistim, efektifitas; E keliru pada kwalitas dan aktifitas.",
    quickTip:
      "Konsonan awal k, p, t, s luluh saat mendapat awalan meN- (mengonfigurasi, menyinkronkan); pakai ejaan baku autentikasi, risiko, sistem, analisis, efektivitas.",
    source: "builtin",
  },
  {
    id: "p11-twk-27",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bahasa",
    topicName: "Bahasa Indonesia",
    difficulty: "sangat_sulit",
    prompt:
      "Manakah kalimat majemuk bertingkat berikut yang disusun paling efektif sesuai kaidah tata bahasa baku bahasa Indonesia?",
    options: [
      {
        key: "A",
        text: "Meskipun jaringan serat optik telah menjangkau seluruh kantor kecamatan, namun kecepatan unggah berkas masih melambat pada jam sibuk.",
      },
      {
        key: "B",
        text: "Bagi seluruh operator portal kependudukan di tingkat desa wajib mengganti kata sandi secara berkala setiap sembilan puluh hari.",
      },
      {
        key: "C",
        text: "Walaupun lonjakan lalu lintas pengunjung meningkat tajam sejak pagi, tim teknis berhasil memulihkan seluruh layanan sebelum tengah hari.",
      },
      {
        key: "D",
        text: "Karena kapasitas peladen cadangan tidak segera ditingkatkan, sehingga antrean verifikasi berkas pemohon menumpuk hingga sore.",
      },
      {
        key: "E",
        text: "Agar supaya proses pencadangan basis data berjalan otomatis setiap malam, maka administrator menjadwalkan pemantauan terpusat.",
      },
    ],
    correctOption: "C",
    explanation:
      "Kalimat C memiliki hubungan konsesif yang tepat dengan satu konjungsi subordinatif (walaupun) pada anak kalimat diikuti subjek (tim teknis) dan predikat (berhasil memulihkan) yang utuh pada induk kalimat. Kalimat A dan D rancu karena memakai konjungsi ganda (meskipun... namun; karena... sehingga); B kehilangan subjek akibat kata depan bagi; E boros konjungsi (agar supaya dan maka).",
    quickTip:
      "Kalimat majemuk bertingkat tidak boleh menggandakan kata hubung antar-klausa (meskipun... namun; karena... sehingga) atau memulai subjek dengan preposisi.",
    source: "builtin",
  },
  {
    id: "p11-twk-28",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bahasa",
    topicName: "Bahasa Indonesia",
    difficulty: "sangat_sulit",
    prompt:
      "Perhatikan rancangan kalimat kesimpulan laporan evaluasi keamanan sistem pemerintahan berikut ini. Kalimat manakah yang memenuhi syarat kejelasan subjek-predikat serta kesejajaran bentuk kata (paralelisme) secara sempurna?",
    options: [
      {
        key: "A",
        text: "Saat mengaudit keamanan portal pengaduan publik, tim pemeriksa menyimpulkan bahwa instansi perlu memperketat kontrol akses, menyederhanakan alur otorisasi, dan mengotomatiskan pencadangan harian.",
      },
      {
        key: "B",
        text: "Dalam laporan audit keamanan portal pengaduan publik menyatakan bahwa instansi perlu memperketat kontrol akses, penyederhanaan alur otorisasi, dan pencadangan otomatis.",
      },
      {
        key: "C",
        text: "Ketika hasil uji penetrasi menunjukkan kerentanan pada gerbang antarmuka, yang mana tim teknis harus segera melakukan penambalan kode sumber serta uji ulang dilakukan.",
      },
      {
        key: "D",
        text: "Berdasarkan hasil pemantauan log jaringan membuktikan apabila celah keamanan dapat ditutup melalui pelatihan pegawai, diaudit rutin, serta pembaruan perangkat lunak.",
      },
      {
        key: "E",
        text: "Setelah pimpinan menerima rekomendasi perbaikan dari tim audit internal, maka seluruh unit layanan wajib membenahi tata kelola kata sandi dan pengamanan peladen diperkuat.",
      },
    ],
    correctOption: "A",
    explanation:
      "Kalimat A memiliki anak kalimat keterangan waktu yang jelas subjek induknya (tim pemeriksa menyimpulkan) dan rincian paralel berpola verba aktif transitif (memperketat, menyederhanakan, mengotomatiskan). Opsi B dan D tidak bersubjek karena diawali preposisi (Dalam..., Berdasarkan...); B, C, D, dan E merusak paralelisme bentuk kata dalam perincian sekaligus mencampur konstruksi konjungsi yang keliru.",
    quickTip:
      "Pastikan induk kalimat memiliki subjek tanpa didahului kata depan, dan jaga kesetaraan kelas kata pada seluruh unsur perincian.",
    source: "builtin",
  },
  {
    id: "p11-twk-29",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bahasa",
    topicName: "Bahasa Indonesia",
    difficulty: "sangat_sulit",
    prompt:
      "Cermati pemakaian tanda koma dan tanda titik koma dalam draf naskah pedoman tata kelola data berikut sesuai kaidah EYD V. Kalimat manakah yang menerapkan tanda baca secara benar?",
    options: [
      {
        key: "A",
        text: "Seluruh pejabat pengelola data pribadi pada unit layanan publik, wajib mengikuti pelatihan tata kelola keamanan informasi sebelum bertugas.",
      },
      {
        key: "B",
        text: "Sistem akan langsung mengalihkan beban layanan ke pusat data cadangan, apabila peladen utama mengalami gangguan lalu lintas mendadak.",
      },
      {
        key: "C",
        text: "Audit aplikasi tidak dilakukan oleh vendor pembuat sistem melainkan, oleh tim penguji independen yang terakreditasi.",
      },
      {
        key: "D",
        text: "Meskipun seluruh modul telah lulus uji fungsional, namun laporan akhir belum dapat ditandatangani, oleh sebab itu jadwal rilis ditunda.",
      },
      {
        key: "E",
        text: "Jika peladen utama mengalami gangguan, sistem dialihkan ke pusat data cadangan; petugas keamanan siber, pengelola jaringan, dan tim aplikasi segera melakukan pemulihan.",
      },
    ],
    correctOption: "E",
    explanation:
      "EYD V menetapkan bahwa tanda koma dipakai memisahkan anak kalimat yang mendahului induk kalimat (Jika peladen utama mengalami gangguan, ...), tanda koma dipakai di antara unsur pemerincian (petugas keamanan siber, pengelola jaringan, dan tim aplikasi), serta tanda titik koma memisahkan klausa setara dalam kalimat majemuk tanpa kata hubung yang sudah memuat tanda koma. Opsi A salah memisahkan subjek dan predikat dengan koma; B salah memberi koma saat induk kalimat mendahului anak kalimat; C salah menaruh koma sesudah melainkan (seharusnya sebelum melainkan); D memakai tanda koma menggantikan titik koma sekaligus rancu konjungsi ganda meskipun... namun.",
    quickTip:
      "Dalam EYD V, jangan pisahkan subjek-predikat dengan koma, letakkan koma sebelum konjungsi pertentangan (melainkan/sedangkan), dan pakai koma hanya jika anak kalimat mendahului induk.",
    source: "builtin",
  },
  {
    id: "p11-twk-30",
    packId: "pack-11-skd-2026",
    subtest: "TWK",
    topicId: "twk-bahasa",
    topicName: "Bahasa Indonesia",
    difficulty: "sangat_sulit",
    prompt:
      "Perhatikan penulisan singkatan, angka, dan tanda hubung dalam kutipan surat edaran resmi berikut menurut EYD V. Kalimat manakah yang seluruh unsurnya ditulis secara tepat?",
    options: [
      {
        key: "A",
        text: "Seluruh ASN seIndonesia yang telah berNPWP wajib menandatangani pakta integritas ke 2 pada 10 s/d 14 Agustus 2026.",
      },
      {
        key: "B",
        text: "Seluruh ASN se-Indonesia yang ber-NPWP wajib mengunggah berita acara yang telah di-TTE-kan pada 10 s.d. 14 Agustus 2026 untuk evaluasi tahap ke-3.",
      },
      {
        key: "C",
        text: "Laporan hasil pemeriksaan dari BSSN d.k.k. sudah di-audit oleh tim inspektorat u/b kepala badan pada triwulan ke III.",
      },
      {
        key: "D",
        text: "Setiap surat keputusan yang di SK kan mulai bulan ini harus diverifikasi a/n pimpinan unit sebelum diunggah ke portal SPBE.",
      },
      {
        key: "E",
        text: "Panitia membuka pendaftaran ulang bagi peserta ke-20 s.d ke-50 yang dokumennya belum di validasi oleh petugas daerah.",
      },
    ],
    correctOption: "B",
    explanation:
      "EYD V menetapkan tanda hubung wajib merangkai bentuk terikat se- dengan kata berhuruf kapital (se-Indonesia), imbuhan dengan singkatan kapital (ber-NPWP, di-TTE-kan), dan bentuk terikat ke- dengan angka (ke-3), serta menuliskan singkatan umum dua huruf dengan titik pada setiap huruf (s.d., a.n., u.b.). Opsi A keliru pada seIndonesia, berNPWP, ke 2, s/d; C keliru pada d.k.k. (seharusnya dkk.), di-audit (audit sudah baku dalam KBBI sehingga diaudit tanpa tanda hubung), u/b, ke III; D keliru pada di SK kan dan a/n; E keliru pada s.d (kurang titik akhir) dan di validasi (seharusnya divalidasi).",
    quickTip:
      "Dalam EYD V, gunakan tanda hubung pada se- + kapital, ke- + angka, dan imbuhan + singkatan kapital, serta tulis s.d., a.n., dkk. sesuai aturan titik singkatan.",
    source: "builtin",
  },

  // ================= TIU VERBAL (10 Soal: p11-tiu-01 .. p11-tiu-10) =================

  // 1-4: Silogisme (3-4 Premis dengan Disjungsi & Biimplikasi/Kontraposisi)
  {
    id: "p11-tiu-01",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "sangat_sulit",
    prompt:
      "Premis 1: Aplikasi layanan publik dirilis ke jaringan utama jika dan hanya jika audit kerentanan tuntas dan dokumen persetujuan pengendali data disahkan. Premis 2: Jika warga dapat mengajukan berkas secara daring atau notifikasi status terkirim otomatis, maka aplikasi layanan publik dirilis ke jaringan utama. Premis 3: Jika dokumen persetujuan pengendali data disahkan, maka penilaian risiko privasi telah selesai dan pejabat pelindungan data telah menandatangani berita acara. Fakta: Penilaian risiko privasi belum selesai. Simpulan yang PASTI BENAR adalah ...",
    options: [
      {
        key: "A",
        text: "Audit kerentanan belum tuntas dan aplikasi layanan publik belum dirilis ke jaringan utama.",
      },
      {
        key: "B",
        text: "Pejabat pelindungan data belum menandatangani berita acara dan warga belum dapat mengajukan berkas secara daring.",
      },
      {
        key: "C",
        text: "Audit kerentanan telah tuntas, sedangkan notifikasi status belum terkirim otomatis.",
      },
      {
        key: "D",
        text: "Aplikasi layanan publik belum dirilis ke jaringan utama, warga belum dapat mengajukan berkas secara daring, dan notifikasi status belum terkirim otomatis.",
      },
      {
        key: "E",
        text: "Dokumen persetujuan pengendali data belum disahkan, tetapi pejabat pelindungan data sudah menandatangani berita acara.",
      },
    ],
    correctOption: "D",
    explanation:
      "Misalkan A = aplikasi dirilis ke jaringan utama, E = audit kerentanan tuntas, B = dokumen persetujuan disahkan, L = warga mengajukan berkas daring, P = notifikasi status terkirim otomatis, V = penilaian risiko privasi selesai, D = pejabat pelindungan data menandatangani berita acara. Karena ~V bernilai benar, konjungsi (V dan D) salah, sehingga lewat kontraposisi Premis 3 (B -> V dan D) diperoleh ~B. Akibatnya konjungsi (E dan B) salah. Melalui biimplikasi Premis 1 (A <-> E dan B), nilai A harus salah (~A). Selanjutnya melalui kontraposisi Premis 2 ((L atau P) -> A), diperoleh ~(L atau P) yang menurut hukum De Morgan sama dengan ~L dan ~P. Status E dan D tidak dapat ditentukan.",
    quickTip:
      "Jika salah satu bagian konsekuen konjungsi salah, telusuri kontraposisi berantai lalu pecah negasi disjungsi memakai hukum De Morgan.",
    source: "builtin",
  },
  {
    id: "p11-tiu-02",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "sangat_sulit",
    prompt:
      "Premis 1: Akses pusat data diberikan kepada vendor jika dan hanya jika perjanjian kerahasiaan ditandatangani dan pendamping internal ditugaskan. Premis 2: Jika pendamping internal ditugaskan, maka jadwal jaga malam telah direvisi atau lembur tim operasional disetujui. Premis 3: Pembaruan perangkat keras hanya dapat dimulai jika akses pusat data diberikan kepada vendor. Fakta: Jadwal jaga malam belum direvisi dan lembur tim operasional tidak disetujui. Kesimpulan yang sah adalah ...",
    options: [
      {
        key: "A",
        text: "Pendamping internal tidak ditugaskan, akses pusat data tidak diberikan kepada vendor, dan pembaruan perangkat keras tidak dimulai.",
      },
      {
        key: "B",
        text: "Perjanjian kerahasiaan tidak ditandatangani dan akses pusat data tidak diberikan kepada vendor.",
      },
      {
        key: "C",
        text: "Pendamping internal tidak ditugaskan, namun perjanjian kerahasiaan tetap ditandatangani dan pembaruan perangkat keras tidak dimulai.",
      },
      {
        key: "D",
        text: "Perjanjian kerahasiaan tidak ditandatangani, pendamping internal tidak ditugaskan, dan pembaruan perangkat keras tidak dimulai.",
      },
      {
        key: "E",
        text: "Jika perjanjian kerahasiaan ditandatangani, maka pendamping internal ditugaskan.",
      },
    ],
    correctOption: "A",
    explanation:
      "Misalkan A = akses pusat data diberikan, P = perjanjian kerahasiaan ditandatangani, D = pendamping internal ditugaskan, J = jadwal jaga malam direvisi, L = lembur disetujui, U = pembaruan perangkat keras dimulai. Fakta ~J dan ~L berarti disjungsi (J atau L) salah. Dari kontraposisi Premis 2 (D -> J atau L) diperoleh ~D. Karena D salah, konjungsi (P dan D) juga salah, sehingga melalui biimplikasi Premis 1 diperoleh ~A. Terakhir, Premis 3 bermakna U -> A, sehingga kontraposisinya (~A -> ~U) menyimpulkan ~U. Status P dapat bernilai benar ataupun salah.",
    quickTip:
      "Ungkapan 'X hanya dapat terjadi jika Y' diterjemahkan menjadi implikasi X -> Y, bukan Y -> X.",
    source: "builtin",
  },
  {
    id: "p11-tiu-03",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "sangat_sulit",
    prompt:
      "Premis 1: Laporan insiden siber dikirimkan ke BSSN atau tim tanggap darurat menutup seluruh koneksi eksternal kantor. Premis 2: Jika tim tanggap darurat menutup seluruh koneksi eksternal kantor, maka layanan perizinan daring berhenti beroperasi sementara. Premis 3: Layanan perizinan daring berhenti beroperasi sementara jika dan hanya jika pemberitahuan gangguan resmi telah dipublikasikan dan pusat panggilan darurat diaktifkan. Premis 4: Saat ini pusat panggilan darurat tidak diaktifkan. Simpulan yang PASTI BENAR adalah ...",
    options: [
      {
        key: "A",
        text: "Laporan insiden siber dikirimkan ke BSSN, tetapi pemberitahuan gangguan resmi belum dipublikasikan.",
      },
      {
        key: "B",
        text: "Laporan insiden siber tidak dikirimkan ke BSSN dan tim tanggap darurat menutup seluruh koneksi eksternal kantor.",
      },
      {
        key: "C",
        text: "Layanan perizinan daring tetap beroperasi normal dan pemberitahuan gangguan resmi telah dipublikasikan.",
      },
      {
        key: "D",
        text: "Tim tanggap darurat menutup seluruh koneksi eksternal kantor, meskipun layanan perizinan daring tetap beroperasi normal.",
      },
      {
        key: "E",
        text: "Laporan insiden siber dikirimkan ke BSSN, tim tanggap darurat tidak menutup seluruh koneksi eksternal kantor, dan layanan perizinan daring tidak berhenti beroperasi sementara.",
      },
    ],
    correctOption: "E",
    explanation:
      "Misalkan L = laporan dikirim ke BSSN, T = tim menutup koneksi eksternal, B = layanan perizinan berhenti sementara, P = pemberitahuan resmi dipublikasikan, C = pusat panggilan darurat aktif. Dari ~C, konjungsi (P dan C) bernilai salah, sehingga biimplikasi Premis 3 (B <-> P dan C) memaksa ~B. Melalui kontraposisi Premis 2 (T -> B), diperoleh ~T. Kemudian dari silogisme disjungtif pada Premis 1 (L atau T) dan ~T, pernyataan L wajib benar. Status P tetap tidak dapat dipastikan.",
    quickTip:
      "Setelah menggugurkan satu cabang disjungsi lewat kontraposisi berantai, cabang disjungsi lainnya wajib bernilai benar.",
    source: "builtin",
  },
  {
    id: "p11-tiu-04",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-silogisme",
    topicName: "Verbal: Silogisme",
    difficulty: "sangat_sulit",
    prompt:
      "Premis 1: Integrasi satu data daerah berhasil disahkan jika dan hanya jika standar metadata dipatuhi atau skema pertukaran data disepakati. Premis 2: Jika kepala unit TI menolak tanda tangan digital, maka standar metadata tidak dipatuhi dan skema pertukaran data tidak disepakati. Premis 3: Jika anggaran pengadaan perangkat lunak dicairkan, maka integrasi satu data daerah berhasil disahkan. Pernyataan manakah yang merupakan simpulan logis SAH dari ketiga premis tersebut?",
    options: [
      {
        key: "A",
        text: "Jika anggaran pengadaan perangkat lunak tidak dicairkan, maka kepala unit TI menolak tanda tangan digital.",
      },
      {
        key: "B",
        text: "Jika standar metadata dipatuhi, maka anggaran pengadaan perangkat lunak pasti dicairkan.",
      },
      {
        key: "C",
        text: "Jika anggaran pengadaan perangkat lunak dicairkan, maka kepala unit TI tidak menolak tanda tangan digital.",
      },
      {
        key: "D",
        text: "Jika kepala unit TI tidak menolak tanda tangan digital, maka anggaran pengadaan perangkat lunak dicairkan.",
      },
      {
        key: "E",
        text: "Jika integrasi satu data daerah disahkan tanpa skema pertukaran data disepakati, maka kepala unit TI menolak tanda tangan digital.",
      },
    ],
    correctOption: "C",
    explanation:
      "Misalkan I = integrasi satu data disahkan, M = standar metadata dipatuhi, S = skema pertukaran data disepakati, K = kepala unit TI menolak tanda tangan digital, A = anggaran dicairkan. Premis 2 menyatakan K -> (~M dan ~S), yang menurut hukum De Morgan sama dengan K -> ~(M atau S). Dari biimplikasi Premis 1 (I <-> M atau S), ~(M atau S) mengakibatkan ~I, sehingga terbentuk K -> ~I. Selanjutnya Premis 3 (A -> I) memiliki bentuk kontraposisi ~I -> ~A. Rantai silogisme menghasilkan K -> ~A, yang kontraposisinya adalah A -> ~K: jika anggaran dicairkan, maka kepala unit TI tidak menolak tanda tangan digital.",
    quickTip:
      "Ubah (~M dan ~S) menjadi negasi disjungsi ~(M atau S) agar tersambung langsung dengan biimplikasi dan kontraposisi implikasi akhir.",
    source: "builtin",
  },

  // 5-7: Penalaran Induktif (Asumsi Tersembunyi & Kelemahan Generalisasi Data Digital)
  {
    id: "p11-tiu-05",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-induktif",
    topicName: "Verbal: Penalaran Induktif",
    difficulty: "sangat_sulit",
    prompt:
      "Pemerintah kabupaten meluncurkan aplikasi pelaporan jalan rusak berbasis foto berkoordinat ponsel warga. Setelah enam bulan berjalan, rekaman dasbor menunjukkan 78 persen laporan berasal dari dua kecamatan kawasan pusat kota, sedangkan tiga kecamatan pegunungan hanya menyumbang 4 persen laporan. Kepala dinas menyimpulkan bahwa kualitas fisik jalan di tiga kecamatan pegunungan jauh lebih baik dan mengarahkan 90 persen anggaran perbaikan tahun depan ke dua kecamatan kota. Asumsi tersembunyi yang menopang kesimpulan kepala dinas tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Seluruh petugas perbaikan jalan di daerah pegunungan memiliki kemampuan membaca peta digital yang lebih tinggi daripada petugas di kota.",
      },
      {
        key: "B",
        text: "Tingkat kepemilikan ponsel pintar, stabilitas sinyal internet, serta kemudahan akses warga mengirim laporan melalui aplikasi tersebar merata di seluruh kecamatan sehingga volume tiket digital mencerminkan kerusakan jalan yang sesungguhnya.",
      },
      {
        key: "C",
        text: "Sebagian besar pengendara di kawasan pusat kota memilih melewati jalur alternatif berbayar pada akhir pekan.",
      },
      {
        key: "D",
        text: "Biaya pengaspalan per kilometer jalan di wilayah pegunungan sama persis dengan biaya perbaikan jalan di pusat kota.",
      },
      {
        key: "E",
        text: "Aplikasi pelaporan jalan rusak dikembangkan memakai anggaran belanja tidak terduga pemerintah provinsi.",
      },
    ],
    correctOption: "B",
    explanation:
      "Menyimpulkan kondisi fisik jalan di pegunungan lebih baik hanya dari sedikitnya jumlah laporan aplikasi bergantung pada asumsi tersembunyi bahwa tidak ada hambatan pelaporan (ketimpangan sinyal seluler, gawai, atau literasi digital). Jika asumsi B salah, minimnya laporan di pegunungan justru mencerminkan kesenjangan akses digital, bukan bagusnya kondisi jalan.",
    quickTip:
      "Data keluhan dari kanal digital tidak otomatis mewakili kondisi riil seluruh wilayah apabila akses internet dan gawai warga timpang.",
    source: "builtin",
  },
  {
    id: "p11-tiu-06",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-induktif",
    topicName: "Verbal: Penalaran Induktif",
    difficulty: "sangat_sulit",
    prompt:
      "Tim pengembang portal kependudukan menayangkan survei kepuasan satu pertanyaan pada jendela layar munculan (pop-up) yang baru tampil tepat setelah pemohon berhasil mengunduh berkas akta digital berstempel elektronik hingga selesai. Dari 14.000 responden yang mengisi, 93 persen menyatakan portal sangat mudah dipakai. Pimpinan menyimpulkan bahwa proses layanan digital sudah sepenuhnya ramah bagi seluruh lapisan warga sehingga seluruh meja bantuan tatap muka dapat ditutup permanen. Kelemahan mendasar dari generalisasi data digital tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Jumlah responden sebanyak 14.000 orang terlalu sedikit dibandingkan total jumlah penduduk kabupaten tersebut.",
      },
      {
        key: "B",
        text: "Survei kepuasan hanya memakai satu pertanyaan singkat tanpa meminta warga menuliskan saran warna antarmuka.",
      },
      {
        key: "C",
        text: "Sebagian pemohon yang berhasil mengunduh akta digital tetap datang ke kantor dinas untuk mencetak berkas di kertas bermerek.",
      },
      {
        key: "D",
        text: "Pengambilan sampel hanya menjaring warga yang berhasil menuntaskan proses sampai tahap akhir (survivorship bias), sehingga menyingkirkan pengalaman warga yang gagal masuk sistem, terputus di tengah formulir, atau tidak memiliki perangkat memadai.",
      },
      {
        key: "E",
        text: "Pengembang tidak menampilkan grafik batang hasil survei pada halaman utama situs web pemerintah daerah.",
      },
    ],
    correctOption: "D",
    explanation:
      "Karena jendela survei hanya muncul setelah berkas berhasil diunduh, seluruh pengguna yang tersangkut pada tahap pendaftaran, gagal verifikasi identitas, tidak paham cara unggah dokumen, ataupun warga tanpa gawai sama sekali tidak pernah masuk dalam hitungan sampel. Menggeneralisasi kelompok yang berhasil saja untuk menutup meja tatap muka merupakan cacat bias penyintas (survivorship bias).",
    quickTip:
      "Waspadai survivorship bias: survei yang hanya muncul pada tahap selesai transaksi membutakan pengambil keputusan terhadap kegagalan di tahap awal.",
    source: "builtin",
  },
  {
    id: "p11-tiu-07",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-induktif",
    topicName: "Verbal: Penalaran Induktif",
    difficulty: "sangat_sulit",
    prompt:
      "Setelah dinas layanan publik memasang model pemilah otomatis berbasis kecerdasan buatan pada pusat pengaduan daring, dasbor pimpinan mencatat penurunan laporan berstatus 'kendala mendesak' sebesar 64 persen dalam satu triwulan dibandingkan triwulan sebelumnya. Vendor penyedia sistem menyimpulkan bahwa penerapan kecerdasan buatan tersebut berhasil menurunkan gangguan layanan riil di masyarakat secara drastis. Pernyataan manakah yang PALING MELEMAHKAN simpulan vendor tersebut?",
    options: [
      {
        key: "A",
        text: "Model pemilah otomatis tersebut kerap mengklasifikasikan keluhan berisiko tinggi yang ditulis dalam bahasa daerah atau kalimat singkat ke kategori 'pertanyaan umum', sementara total keluhan warga yang masuk justru meningkat 18 persen.",
      },
      {
        key: "B",
        text: "Beberapa petugas pengaduan baru mengikuti pelatihan penggunaan dasbor laporan selama tiga hari pada awal triwulan berjalan.",
      },
      {
        key: "C",
        text: "Sistem dasbor pimpinan memerlukan koneksi jaringan internal khusus untuk menampilkan grafik mingguan secara langsung.",
      },
      {
        key: "D",
        text: "Waktu rata-rata warga menuliskan pengaduan pada halaman formulir berkurang dua puluh detik setelah tata letak tombol dirapikan.",
      },
      {
        key: "E",
        text: "Biaya pemeliharaan peladen basis data pengaduan naik lima persen karena penambahan memori pemrosesan model pemilah.",
      },
    ],
    correctOption: "A",
    explanation:
      "Simpulan vendor menyamakan turunnya label 'kendala mendesak' di dasbor dengan berkurangnya masalah nyata warga di lapangan. Fakta bahwa keluhan riil naik 18 persen tetapi salah diklasifikasikan oleh algoritma ke kategori 'pertanyaan umum' membuktikan penurunan metrik hanyalah ilusi klasifikasi sistem, bukan perbaikan layanan.",
    quickTip:
      "Penurunan angka pada satu kategori dasbor otomatis dapat terjadi karena pergeseran label klasifikasi algoritma, bukan berkurangnya kejadian nyata.",
    source: "builtin",
  },

  // 8-10: Penalaran Analitis (Jadwal Rilis Sistem & Pembagian Shift Server; solusi tunggal terverifikasi solver)
  {
    id: "p11-tiu-08",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-analitis",
    topicName: "Verbal: Analitis",
    difficulty: "sangat_sulit",
    prompt:
      "Tim pengembang SPBE menjadwalkan peluncuran enam modul sistem (Autentikasi, Berkas, Cetak, Dasbor, Enkripsi, dan Formulir) tepat satu modul setiap minggu dari Minggu ke-1 hingga Minggu ke-6 dengan ketentuan: (1) Modul Enkripsi dirilis lebih awal daripada Modul Autentikasi, dan terdapat tepat satu minggu di antara keduanya; (2) Modul Formulir dirilis tepat satu minggu setelah Modul Cetak; (3) Modul Dasbor tidak dirilis pada Minggu ke-1 maupun Minggu ke-6, dan dirilis lebih awal daripada Modul Berkas; (4) Modul Berkas dirilis pada Minggu ke-5 atau Minggu ke-6, tetapi tidak berurutan langsung setelah Modul Autentikasi; (5) Modul Cetak dirilis lebih awal daripada Modul Enkripsi. Modul yang dirilis pada Minggu ke-2, ke-4, dan ke-6 secara berturut-turut adalah ...",
    options: [
      {
        key: "A",
        text: "Dasbor, Enkripsi, dan Autentikasi",
      },
      {
        key: "B",
        text: "Formulir, Autentikasi, dan Berkas",
      },
      {
        key: "C",
        text: "Formulir, Enkripsi, dan Autentikasi",
      },
      {
        key: "D",
        text: "Cetak, Enkripsi, dan Berkas",
      },
      {
        key: "E",
        text: "Formulir, Dasbor, dan Autentikasi",
      },
    ],
    correctOption: "C",
    explanation:
      "Dari syarat (1), posisi Enkripsi (E) dan Autentikasi (A) berpola (E = k, A = k + 2). Karena Cetak (C) diikuti langsung oleh Formulir (F) pada (2) dan C lebih awal daripada E pada (5), maka di sebelah kiri E minimal terdapat C dan F (jika C dan F berada sebelum E, paling kecil C = 1, F = 2, sehingga E minimal = 3 atau 4; kalaupun F di antara E dan A, C tetap < E). Uji nilai k: jika E = 4, maka A = 6. Syarat (4) memaksa Berkas (B) = 5 (karena 6 sudah terisi A, dan B tidak langsung setelah A). Sisa posisi 1, 2, 3 diisi blok C-F dan D. Syarat (3) D bukan di 1 dan C lebih awal daripada E, sedangkan C-F bersebelahan: jika D = 1 terlarang, maka C = 1, F = 2, dan D = 3 (memenuhi D < B). Uji kasus lain E = 3, A = 5: akibatnya B = 6, tetapi itu melanggar syarat (4) karena B langsung sesudah A. Jika E = 2, A = 4: maka C wajib = 1 sehingga F harus = 2 (bertabrakan dengan E = 2). Dengan demikian susunan tunggalnya: 1 Cetak, 2 Formulir, 3 Dasbor, 4 Enkripsi, 5 Berkas, 6 Autentikasi.",
    quickTip:
      "Pasangkan blok berjarak tetap (E, _, A) dan pasangan berurutan (C, F), lalu eliminasi posisi B yang dilarang langsung setelah A.",
    source: "builtin",
  },
  {
    id: "p11-tiu-09",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-analitis",
    topicName: "Verbal: Analitis",
    difficulty: "sangat_sulit",
    prompt:
      "Enam administrator peladen pusat data (Andra, Bima, Cinta, Dika, Elsa, dan Farhan) dibagi ke dalam tiga jadwal shift pemantauan harian, yakni Shift Pagi, Shift Siang, dan Shift Malam, dengan tepat dua administrator pada setiap shift. Pengaturan pembagian shift memenuhi ketentuan: (1) Cinta bertugas pada shift yang sama dengan Dika; (2) Bima bertugas pada shift yang lebih awal daripada shift Cinta; (3) Andra bertugas pada shift yang lebih awal daripada shift Farhan; (4) Andra tidak bertugas satu shift dengan Bima. Pernyataan manakah yang PASTI BENAR mengenai pembagian shift tersebut?",
    options: [
      {
        key: "A",
        text: "Andra dan Bima sama-sama bertugas pada Shift Pagi.",
      },
      {
        key: "B",
        text: "Cinta dan Dika sama-sama bertugas pada Shift Siang.",
      },
      {
        key: "C",
        text: "Elsa dan Farhan sama-sama bertugas pada Shift Siang.",
      },
      {
        key: "D",
        text: "Bima bertugas pada Shift Pagi, sedangkan Farhan bertugas pada Shift Malam.",
      },
      {
        key: "E",
        text: "Andra bertugas satu shift dengan Elsa pada Shift Pagi, sedangkan Bima satu shift dengan Farhan pada Shift Siang.",
      },
    ],
    correctOption: "E",
    explanation:
      "Karena Cinta dan Dika mengisi penuh satu shift yang sama (syarat 1) dan Bima lebih awal daripada Cinta (syarat 2), pasangan Cinta-Dika hanya mungkin menempati Shift Siang atau Shift Malam. Jika Cinta dan Dika berada di Shift Siang, maka Bima wajib di Shift Pagi (menyisakan 1 kursi di Shift Pagi dan 2 kursi di Shift Malam). Akibatnya pasangan berurutan Andra < Farhan (syarat 3) memaksa Andra mengisi sisa kursi di Shift Pagi (bersama Bima) dan Farhan di Shift Malam, yang melanggar syarat (4). Maka Cinta dan Dika wajib menempati Shift Malam. Keempat administrator tersisa (Andra, Bima, Elsa, Farhan) mengisi Shift Pagi dan Shift Siang masing-masing dua orang. Karena Andra < Farhan, Andra berada di Shift Pagi dan Farhan di Shift Siang. Karena Andra tidak satu shift dengan Bima (syarat 4), Bima tidak dapat di Shift Pagi sehingga Bima menempati Shift Siang bersama Farhan, dan kursi kedua Shift Pagi diisi Elsa. Susunan tunggal: Shift Pagi (Andra, Elsa), Shift Siang (Bima, Farhan), Shift Malam (Cinta, Dika).",
    quickTip:
      "Pasangan se-shift (Cinta-Dika) mengunci dua kemungkinan shift; uji keduanya lalu gunakan syarat larangan se-shift Andra-Bima untuk menggugurkan cabang yang salah.",
    source: "builtin",
  },
  {
    id: "p11-tiu-10",
    packId: "pack-11-skd-2026",
    subtest: "TIU",
    topicId: "tiu-analitis",
    topicName: "Verbal: Analitis",
    difficulty: "sangat_sulit",
    prompt:
      "Enam aplikasi layanan publik daerah (Pajak, Izin, Aduan, Arsip, Kesehatan, dan Pendidikan) dijadwalkan naik produksi satu aplikasi per hari mulai hari Senin hingga hari Sabtu dengan ketentuan: (1) Layanan Kesehatan dirilis tepat dua hari setelah layanan Pajak; (2) Layanan Izin dirilis lebih awal daripada Pajak, tetapi lebih lambat daripada Pendidikan; (3) Terdapat tepat satu hari di antara rilis Arsip dan Aduan, dengan Arsip dirilis lebih awal daripada Aduan; (4) Layanan Aduan dirilis pada hari Jumat atau Sabtu, dan layanan Kesehatan tidak dirilis pada hari Sabtu. Jadwal rilis aplikasi pada hari Selasa, Kamis, dan Sabtu secara berturut-turut adalah ...",
    options: [
      {
        key: "A",
        text: "Arsip, Kesehatan, dan Aduan",
      },
      {
        key: "B",
        text: "Izin, Arsip, dan Aduan",
      },
      {
        key: "C",
        text: "Pendidikan, Pajak, dan Aduan",
      },
      {
        key: "D",
        text: "Pajak, Aduan, dan Kesehatan",
      },
      {
        key: "E",
        text: "Izin, Kesehatan, dan Aduan",
      },
    ],
    correctOption: "B",
    explanation:
      "Gunakan angka hari 1 (Senin) hingga 6 (Sabtu). Dari syarat (2), urutan hari memenuhi Pendidikan < Izin < Pajak, sehingga Pajak minimal berada pada hari ke-3 (Rabu). Dari syarat (1), Kesehatan = Pajak + 2, sehingga Kesehatan minimal hari ke-5 (Jumat). Karena syarat (4) melarang Kesehatan pada hari ke-6 (Sabtu), Kesehatan wajib berada pada hari ke-5 (Jumat), yang mengunci Pajak pada hari ke-3 (Rabu). Syarat (2) kemudian mengunci Pendidikan pada hari ke-1 (Senin) dan Izin pada hari ke-2 (Selasa), karena hanya dua hari itulah yang lebih awal daripada Rabu. Tersisa hari ke-4 (Kamis) dan hari ke-6 (Sabtu) untuk pasangan berjarak dua hari Arsip dan Aduan (syarat 3), sehingga Arsip = Kamis (4) dan Aduan = Sabtu (6), yang juga memenuhi syarat (4). Susunan tunggal: Senin Pendidikan, Selasa Izin, Rabu Pajak, Kamis Arsip, Jumat Kesehatan, Sabtu Aduan.",
    quickTip:
      "Gabungkan rantai urutan Pendidikan < Izin < Pajak dengan lompatan Pajak + 2 = Kesehatan serta larangan hari Sabtu agar lima posisi langsung terkunci.",
    source: "builtin",
  },

  // ================= TKP (45 Soal: p11-tkp-01 .. p11-tkp-45) =================

  // 1-8: Pelayanan Publik (Layanan Digital SPBE, Aduan Bug/Error Layanan Warga, Inklusi Warga Non-Digital)
  // Skor 5 distribusi blok ini: A, C, E, B, D, A, D, C
  {
    id: "p11-tkp-01",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Kantor kecamatan tempat Anda bertugas baru saja menghapus formulir kertas karena seluruh pengajuan surat keterangan dialihkan penuh ke portal SPBE daring. Suatu pagi, seorang lansia berusia 72 tahun yang tidak memiliki ponsel pintar dan kesulitan membaca huruf kecil datang membawa surat pengantar RT fisik. Tindakan terbaik Anda sebagai petugas layanan adalah ...",
    options: [
      {
        key: "A",
        text: "Menyambut warga dengan hormat, mendampinginya di loket asistensi khusus untuk menginputkan data ke portal SPBE atas persetujuannya, membacakan ringkasan isian sebelum dikirim, dan mencetakkan bukti pengajuan resmi tanpa membebaninya biaya tambahan.",
      },
      {
        key: "B",
        text: "Meminta lansia tersebut pulang dulu untuk menyuruh cucu atau tetangganya mendaftar lewat ponsel di rumah agar tidak memperlama antrean.",
      },
      {
        key: "C",
        text: "Memberikan selebaran berisi alamat situs web dan panduan langkah pendaftaran mandiri lalu mengarahkannya ke warung internet terdekat.",
      },
      {
        key: "D",
        text: "Menitipkan berkas pengantar fisik tersebut di laci meja untuk diketikkan di akhir minggu apabila pekerjaan rutin sudah kosong.",
      },
      {
        key: "E",
        text: "Menolak memproses permohonan karena aturan SPBE mewajibkan setiap warga mendaftar sendiri menggunakan perangkat pribadi masing-masing.",
      },
    ],
    tkpScores: { A: 5, B: 2, C: 3, D: 4, E: 1 },
    explanation:
      "Opsi A (5): menjamin inklusi digital bagi warga lanjut usia melalui pendampingan aktif di loket asistensi tanpa melanggar alur pencatatan SPBE. Opsi D (4): berniat membantu menginputkan data tetapi menunda terlalu lama dan tidak memberi kepastian waktu maupun verifikasi bersama pemohon. Opsi C (3): ramah memberi petunjuk tetapi gagal mengatasi hambatan literasi dan ketiadaan gawai. Opsi B (2) dan E (1): mengesampingkan hak warga non-digital atas layanan dasar.",
    quickTip:
      "Transformasi digital SPBE tidak boleh menyingkirkan warga non-digital; sediakan loket asistensi ramah lansia dan kelompok rentan.",
    source: "builtin",
  },
  {
    id: "p11-tkp-02",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Pada hari terakhir batas unggah berkas perpanjangan izin usaha di portal layanan terpadu berbasis SPBE, sistem tiba-tiba memunculkan galat peladen (error 500) bagi ratusan pemohon sementara lini pengaduan telepon dan media sosial instansi dibanjiri keluhan panik. Sebagai koordinator operasional layanan, langkah paling sigap yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Menutup sementara seluruh kanal telepon dan kolom komentar media sosial instansi sampai tim pengembang selesai memperbaiki kode program.",
      },
      {
        key: "B",
        text: "Mengatakan kepada warga melalui balasan singkat bahwa gangguan jaringan berasal dari penyedia internet masing-masing pemohon.",
      },
      {
        key: "C",
        text: "Merekam contoh galat dan log waktu kejadian, mengeskalasi status darurat ke tim teknis SPBE untuk perbaikan segera, mengaktifkan prosedur penerimaan berkas darurat berbukti tanda terima resmi yang sah sesuai persetujuan pimpinan, serta memublikasikan pengumuman resmi agar pemohon tenang.",
      },
      {
        key: "D",
        text: "Menyuruh warga terus menekan tombol muat ulang peramban setiap lima menit sampai tengah malam karena tenggat sistem tidak bisa diubah.",
      },
      {
        key: "E",
        text: "Membuat nota dinas laporan gangguan untuk dibahas pada rapat evaluasi rutin hari Senin minggu depan.",
      },
    ],
    tkpScores: { A: 1, B: 2, C: 5, D: 3, E: 4 },
    explanation:
      "Opsi C (5): memadukan eskalasi teknis cepat berbasis bukti galat, langkah darurat penyelamatan hak tenggat warga secara sah, dan komunikasi publik transparan. Opsi E (4): tertib administratif namun lambat menjawab krisis hari terakhir tenggat. Opsi D (3): memperparah beban peladen tanpa solusi. Opsi B (2) dan A (1): mengelak tanggung jawab dan memutus komunikasi dengan warga.",
    quickTip:
      "Saat portal layanan mengalami galat pada tenggat krusial, gerakkan perbaikan teknis cepat sambil membuka kanal cadangan sah dan informasi publik terbuka.",
    source: "builtin",
  },
  {
    id: "p11-tkp-03",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang warga dari pulau terluar datang ke kantor dinas kesehatan setelah gagal berkali-kali menerima kode verifikasi sekali pakai (OTP) SMS pada aplikasi pendaftaran rujukan rumah sakit akibat buruknya sinyal seluler di desanya, padahal jadwal pemeriksaan dokter spesialisnya jatuh besok pagi. Tindakan terbaik yang Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Meminta warga membeli kartu perdana operator seluler lain dahulu dan mencoba mendaftar ulang di halaman parkir kantor.",
      },
      {
        key: "B",
        text: "Menjelaskan bahwa kode OTP bersifat wajib otomatis dalam sistem sehingga petugas loket tidak berwenang melakukan tindakan apa pun.",
      },
      {
        key: "C",
        text: "Mencatat keluhan sinyal desanya dalam buku tamu dan menyarankan ia menunda rujukan medis sampai menara pemancar baru dibangun.",
      },
      {
        key: "D",
        text: "Meminjamkan nomor ponsel pribadi Anda untuk mendaftarkan akun kesehatan warga tersebut secara cepat tanpa mencatatnya pada sistem.",
      },
      {
        key: "E",
        text: "Melakukan verifikasi identitas warga secara langsung menggunakan kartu identitas asli sesuai prosedur alternatif luring instansi, menerbitkan nomor rujukan sah pada hari yang sama, dan melaporkan kendala jangkauan OTP ke tim pengembang SPBE sebagai evaluasi fitur verifikasi alternatif.",
      },
    ],
    tkpScores: { A: 3, B: 2, C: 1, D: 4, E: 5 },
    explanation:
      "Opsi E (5): memastikan layanan kesehatan mendesak tetap tuntas lewat jalur verifikasi luring yang akuntabel sekaligus mendorong perbaikan desain inklusi aplikasi. Opsi D (4): berniat menolong segera namun memakai nomor pribadi berisiko mencampurkan privasi dan akuntabilitas data pasien di masa depan. Opsi A (3): membebani warga biaya dan waktu tambahan. Opsi B (2) dan C (1): kaku dan membahayakan keselamatan pasien.",
    quickTip:
      "Layanan publik kritis wajib menyediakan mekanisme verifikasi alternatif yang sah bagi wilayah blank spot sinyal tanpa memakai kredensial pribadi petugas.",
    source: "builtin",
  },
  {
    id: "p11-tkp-04",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang pemohon layanan perizinan datang dengan nada tinggi karena sistem pembayaran digital QRIS resmi instansi memotong saldo rekeningnya dua kali akibat jeda jaringan saat transaksi, padahal portal hanya menerbitkan satu bukti bayar dan ia menuntut pengembalian tunai langsung dari laci kas loket saat itu juga. Langkah paling tepat yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Mengeluarkan uang pribadi dari dompet Anda agar warga tersebut segera diam dan tidak menarik perhatian pengunjung lain.",
      },
      {
        key: "B",
        text: "Menenangkan pemohon dengan empati, memverifikasi tangkapan bukti mutasi transaksi ganda bersama bendahara penerimaan melalui kanal rekonsiliasi bank daerah, menerbitkan berita acara resmi bukti pemeriksaan transaksi ganda, dan mengawal jadwal pengembalian dana sesuai prosedur keuangan.",
      },
      {
        key: "C",
        text: "Menyalahkan aplikasi dompet digital milik pemohon dan menyuruhnya mengurus sendiri ke kantor cabang banknya tanpa surat pengantar.",
      },
      {
        key: "D",
        text: "Meminta pemohon meninggalkan nomor telepon saja dan menjanjikan masalah selesai sendiri dalam satu bulan tanpa bukti tertulis.",
      },
      {
        key: "E",
        text: "Menegur pemohon agar menurunkan suara terlebih dahulu sebelum petugas bersedia mendengarkan kronologi pembayaran gandanya.",
      },
    ],
    tkpScores: { A: 3, B: 5, C: 2, D: 4, E: 1 },
    explanation:
      "Opsi B (5): memadukan komunikasi empatik, pembuktian rekonsiliasi keuangan yang akuntabel bersama bendahara, dan kepastian jadwal pengembalian berbasis berita acara resmi. Opsi D (4): memberi janji tindak lanjut tetapi tanpa dokumentasi tertulis yang menenangkan pemohon. Opsi A (3): menyalahi prosedur pengelolaan kas negara. Opsi C (2) dan E (1): melempar tanggung jawab dan memicu konflik.",
    quickTip:
      "Gangguan transaksi pembayaran digital harus diselesaikan lewat rekonsiliasi resmi bersama bendahara dan bukti tertulis yang memberi kepastian waktu pengembalian.",
    source: "builtin",
  },
  {
    id: "p11-tkp-05",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang wajib pajak daerah datang melaporkan bahwa fitur kalkulator simulasi pada portal SPBE instansi menampilkan estimasi tarif lebih rendah 20 persen daripada surat ketetapan pajak resmi yang baru ia terima, dan ia mengancam menyebarkan rekaman layar tersebut ke media sosial dengan tuduhan instansi menjebak warga. Sikap terbaik Anda sebagai petugas layanan informasi adalah ...",
    options: [
      {
        key: "A",
        text: "Menjelaskan bahwa kalkulator portal hanyalah perkiraan tidak mengikat sehingga warga tidak berhak mempersoalkan perbedaannya.",
      },
      {
        key: "B",
        text: "Mengancam balik warga bahwa penyebaran rekaman layar tanpa izin pimpinan dapat dilaporkan sebagai pencemaran nama baik.",
      },
      {
        key: "C",
        text: "Menghapus diam-diam tautan kalkulator dari menu situs web tanpa memberi penjelasan kepada wajib pajak tersebut.",
      },
      {
        key: "D",
        text: "Mengucapkan terima kasih atas laporan temuan tersebut dengan tenang, membuktikan rincian perhitungan resmi sesuai peraturan daerah secara transparan kepada pemohon, segera mengirim tiket perbaikan mendesak kepada pengelola portal agar galat rumus kalkulator dikoreksi, dan mencatatnya sebagai masukan perbaikan layanan.",
      },
      {
        key: "E",
        text: "Meneruskan keluhan warga ke kotak surat pengembang tanpa memverifikasi perhitungan tagihan wajib pajak tersebut.",
      },
    ],
    tkpScores: { A: 3, B: 1, C: 2, D: 5, E: 4 },
    explanation:
      "Opsi D (5): merespons aduan bug warga secara tidak defensif, mengapresiasi masukan, menuntaskan kejelasan hak/kewajiban pemohon secara transparan, serta menggerakkan perbaikan sistem segera. Opsi E (4): meneruskan perbaikan teknis namun mengabaikan kebutuhan penjelasan pemohon saat itu. Opsi A (3): kaku tanpa menindaklanjuti cacat aplikasi. Opsi C (2) dan B (1): tidak transparan dan mengintimidasi warga.",
    quickTip:
      "Aduan bug layanan publik dari warga adalah masukan berharga; verifikasi aturan resmi secara terbuka, apresiasi pelapor, dan eskalasikan perbaikan sistem seketika.",
    source: "builtin",
  },
  {
    id: "p11-tkp-06",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Instansi Anda baru memberlakukan sistem antrean kode QR berbasis aplikasi seluler sejak awal minggu. Pada pagi hari pertama penerapan penuh, sekitar tiga puluh pedagang pasar tradisional yang tidak memiliki ponsel pintar tertahan di pintu masuk oleh petugas keamanan karena tidak bisa memindai kode QR antrean. Langkah paling tepat Anda sebagai kepala tim layanan depan adalah ...",
    options: [
      {
        key: "A",
        text: "Segera membuka jalur registrasi asistif di meja layanan awal untuk mendaftarkan antrean mereka menggunakan nomor induk kependudukan dengan kuota layanan berjalan yang adil, memandu petugas keamanan agar bersikap ramah membantu, dan mengevaluasi desain kebijakan transisi digital agar tetap inklusif.",
      },
      {
        key: "B",
        text: "Meminta petugas keamanan tetap menahan para pedagang di luar gedung agar aturan aplikasi baru dipatuhi seratus persen sejak hari pertama.",
      },
      {
        key: "C",
        text: "Membatalkan penggunaan aplikasi antrean digital secara permanen dan membuang seluruh perangkat pemindai kode QR hari itu juga.",
      },
      {
        key: "D",
        text: "Mengizinkan seluruh pedagang masuk menyerobot antrean pemegang kode QR sehingga pengguna aplikasi yang sudah mendaftar dari rumah menunggu lebih lama.",
      },
      {
        key: "E",
        text: "Menginstruksikan seluruh pedagang kembali lagi dua minggu kemudian setelah mengikuti kelas pengenalan aplikasi di kelurahan.",
      },
    ],
    tkpScores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      "Opsi A (5): mempertahankan tata tertib sistem antrean digital sekaligus menghadirkan jembatan inklusi bagi warga tanpa ponsel pintar secara adil bagi semua pihak. Opsi D (4): berempati membantu pedagang tetapi mengorbankan keadilan bagi pengantre daring yang sudah disiplin. Opsi E (3): menunda layanan terlalu lama. Opsi C (2) dan B (1): memundurkan inovasi atau menolak hak layanan warga.",
    quickTip:
      "Penerapan antrean digital wajib disertai jalur pendampingan di tempat bagi warga tanpa ponsel pintar tanpa merusak hak pengantre daring.",
    source: "builtin",
  },
  {
    id: "p11-tkp-07",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Menjelang penutupan loket sore hari, seorang pemohon yang menempuh perjalanan tiga jam dari desa luar kota datang terburu-buru, tetapi satu dokumen persyaratannya kurang karena halaman informasi syarat pada situs resmi instansi belum diperbarui oleh admin dan masih menampilkan ketentuan tahun lalu. Sikap paling bertanggung jawab yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Menolak seluruh berkasnya secara mentah dan memintanya pulang mengambil dokumen tambahan untuk kembali lagi minggu depan.",
      },
      {
        key: "B",
        text: "Menyalahkan admin pengelola situs web di hadapan pemohon sebagai pihak yang ceroboh dan tidak bertanggung jawab.",
      },
      {
        key: "C",
        text: "Meloloskan permohonannya tanpa dokumen wajib sama sekali agar pemohon tidak marah dan segera meninggalkan loket.",
      },
      {
        key: "D",
        text: "Meminta maaf secara terbuka atas kelalaian pembaruan informasi di portal resmi, memeriksa dan menerima berkas yang sudah lengkap terlebih dahulu, memberi opsi pengiriman susulan dokumen kekurangan secara daring terverifikasi agar ia tidak perlu bolak-balik jauh, serta segera mengoordinasikan pemutakhiran halaman portal.",
      },
      {
        key: "E",
        text: "Menerima berkas secara fisik tanpa memberi tahu kekurangan syaratnya lalu membiarkannya menunggu kabar tanpa kepastian.",
      },
    ],
    tkpScores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      "Opsi D (5): mengakui kekeliruan informasi instansi secara dewasa, meringankan beban perjalanan warga lewat mekanisme susulan daring yang sah tanpa melanggar syarat kelengkapan, dan langsung membenahi sumber kesalahan di portal. Opsi E (4): menerima berkas tetapi tidak transparan soal kekurangan syarat. Opsi B (3): tidak profesional menyalahkan rekan di depan publik. Opsi A (2) dan C (1): membebani warga akibat kesalahan instansi atau melanggar syarat hukum.",
    quickTip:
      "Saat kesalahan informasi berasal dari portal instansi, berikan solusi susulan daring terverifikasi bagi warga dan segera perbarui informasi portal.",
    source: "builtin",
  },
  {
    id: "p11-tkp-08",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-pelayanan-publik",
    topicName: "Pelayanan Publik",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang warga tunarungu datang ke ruang konsultasi pengaduan layanan digital karena status pengajuannya tertolak sistem otomatis tanpa alasan jelas, sementara di loket belum tersedia fitur takarir otomatis maupun petugas yang fasih bahasa isyarat. Langkah pelayanan inklusif yang paling tepat Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Berbicara dengan suara jauh lebih keras sambil menunjuk-nunjuk layar monitor supaya warga tersebut mengerti kesalahan berkasnya.",
      },
      {
        key: "B",
        text: "Menyarankan pemohon menuliskan keluhannya pada secarik kertas kecil lalu memintanya pulang menunggu balasan surat sebulan lagi.",
      },
      {
        key: "C",
        text: "Menyambut dengan ramah dan sabar, memfasilitasi konsultasi tertulis yang jelas atau memanfaatkan layanan penerjemah bahasa isyarat daring resmi bila tersedia, menelusuri penyebab penolakan sistem hingga tuntas pada hari yang sama, dan mengusulkan penambahan fitur aksesibilitas di pengembangan SPBE berikutnya.",
      },
      {
        key: "D",
        text: "Meminta warga di belakang antrean yang kebetulan berdiri di dekatnya untuk mencoba menerjemahkan maksud keluhan pemohon.",
      },
      {
        key: "E",
        text: "Mengimbau pemohon datang kembali minggu depan bersama pendamping pribadi karena petugas loket tidak terlatih bahasa isyarat.",
      },
    ],
    tkpScores: { A: 1, B: 4, C: 5, D: 2, E: 3 },
    explanation:
      "Opsi C (5): mengatasi hambatan komunikasi secara bermartabat dan efektif dengan sarana tertulis/juru bahasa isyarat daring, menyelesaikan akar penolakan sistem saat itu juga, dan mendorong perbaikan aksesibilitas jangka panjang. Opsi B (4): mau berkomunikasi tertulis tetapi terlalu pasif menunda penyelesaian. Opsi E (3): menghambat layanan hari itu. Opsi D (2) melanggar privasi pemohon, dan A (1) tidak empatik terhadap kondisi tunarungu.",
    quickTip:
      "Layanan bagi warga tunarungu membutuhkan komunikasi tertulis yang tenang atau juru bahasa isyarat resmi, penuntasan masalah segera, dan pembaruan fitur aksesibilitas.",
    source: "builtin",
  },

  // 9-16: Jejaring Kerja
  // Skor 5 distribusi blok ini: B, E, D, A, C, E, B, D
  {
    id: "p11-tkp-09",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Program integrasi satu data antarlima dinas di pemerintah daerah terhenti selama empat bulan karena dua dinas teknis menolak membagikan struktur kamus data (metadata) miliknya akibat kekhawatiran kewenangan pengelolaan aplikasi dan anggaran pemeliharaannya akan diambil alih oleh dinas informatika. Sebagai anggota tim penggerak kolaborasi lintas dinas, langkah paling konstruktif Anda adalah ...",
    options: [
      {
        key: "A",
        text: "Melaporkan kedua kepala dinas tersebut ke kepala daerah agar kewenangan teknis mereka dicabut paksa seketika.",
      },
      {
        key: "B",
        text: "Menginisiasi forum penyelarasan bersama untuk memetakan manfaat timbal balik interoperabilitas bagi capaian kinerja masing-masing dinas, menegaskan bahwa kepemilikan dan pemutakhiran data substantif tetap berada di dinas pengampu, dan menyepakati jadwal integrasi bertahap.",
      },
      {
        key: "C",
        text: "Melanjutkan proyek hanya dengan tiga dinas yang bersedia saja dan mengeluarkan dua dinas penolak dari rencana pembangunan daerah.",
      },
      {
        key: "D",
        text: "Mengambil struktur data kedua dinas tersebut secara diam-diam dari laporan publik tahun lalu tanpa meminta kesepakatan resmi.",
      },
      {
        key: "E",
        text: "Menunggu sampai pergantian kepemimpinan di kedua dinas tersebut tahun depan sebelum melanjutkan kembali pembicaraan integrasi.",
      },
    ],
    tkpScores: { A: 3, B: 5, C: 4, D: 1, E: 2 },
    explanation:
      "Opsi B (5): mengurai akar kecemasan mitra kerja melalui dialog kesetaraan peran (wali data tetap di dinas pengampu), memperlihatkan nilai tambah bersama, dan menjaga kesepakatan bertahap. Opsi C (4): tetap bergerak dengan mitra yang siap tetapi belum menjangkau persatuan ekosistem data utuh. Opsi A (3): pendekatan koersif berisiko memicu resistensi pasif. Opsi E (2) dan D (1): pasif atau melanggar etika tata kelola.",
    quickTip:
      "Kebuntuan jejaring lintas instansi terpecahkan bila mitra melihat manfaat bersama dan kejelasan batas kewenangan wali data masing-masing.",
    source: "builtin",
  },
  {
    id: "p11-tkp-10",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Dalam rapat tim gugus tugas lintas kementerian untuk merancang sistem pengawasan bantuan sosial terintegrasi, diskusi terus menemui jalan buntu karena unit hukum menyampaikan masukan dengan istilah regulasi yang kaku, sementara tim pengembang perangkat lunak membalas dengan istilah arsitektur kode yang sulit dipahami unit perencana. Peran jejaring kerja terbaik yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Memihak tim teknis karena aplikasi tidak akan pernah berjalan apabila terlalu banyak mengikuti catatan unit hukum.",
      },
      {
        key: "B",
        text: "Berhenti berbicara sepanjang rapat agar tidak ikut terlibat dalam perdebatan istilah antardivisi yang saling bersikeras.",
      },
      {
        key: "C",
        text: "Meminta masing-masing tim mengirim laporan terpisah saja kepada pimpinan proyek tanpa perlu duduk bersama dalam satu forum.",
      },
      {
        key: "D",
        text: "Menegur kedua kelompok tersebut karena dianggap tidak memahami kompetensi dasar bidang kerja kementerian.",
      },
      {
        key: "E",
        text: "Mengambil peran jembatan komunikasi dengan menyusun tabel pemetaan bersama yang menerjemahkan klausul regulasi hukum menjadi kebutuhan proses bisnis dan spesifikasi teknis yang disepakati seluruh unsur tim.",
      },
    ],
    tkpScores: { A: 2, B: 1, C: 4, D: 3, E: 5 },
    explanation:
      "Opsi E (5): menjembatani kesenjangan bahasa antardisiplin dalam jejaring kerja melalui artefak kolaborasi konkret (tabel pemetaan regulasi ke proses bisnis dan teknis) agar keputusan tim segera tercapai. Opsi C (4): menghindari benturan langsung namun menumpuk risiko ketidaksinkronan pada pimpinan. Opsi D (3), A (2), dan B (1): memperlebar sekat antartim atau pasif.",
    quickTip:
      "Dalam tim lintas disiplin, jadilah jembatan penerjemah kebutuhan regulasi, bisnis, dan teknis agar kolaborasi tetap bergerak maju.",
    source: "builtin",
  },
  {
    id: "p11-tkp-11",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Tim peneliti dari perguruan tinggi mitra terlambat dua minggu menyerahkan naskah kajian kebijakan publik karena kendala kalender perkuliahan dan proses administrasi kampus, padahal laporan gabungan instansi Anda harus dipaparkan kepada menteri tiga hari lagi. Tindakan jejaring kerja paling solutif yang Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Menulis surat pemutusan kerja sama sepihak dan menuntut pengembalian seluruh dana penelitian hari itu juga.",
      },
      {
        key: "B",
        text: "Mengosongkan bagian kajian mitra dari bahan paparan menteri sambil mencantumkan catatan bahwa perguruan tinggi mitra lalai bekerja.",
      },
      {
        key: "C",
        text: "Menyusun sendiri seluruh isi kajian secara mendadak menggunakan perkiraan tanpa menunggu data riset dari kampus mitra.",
      },
      {
        key: "D",
        text: "Menghubungi koordinator peneliti mitra secara konstruktif untuk menyepakati pengiriman parsial cepat berupa data temuan awal tervalidasi malam ini, menyusun draf paparan secara paralel bersama tim internal, dan menjadwalkan finalisasi naskah utuh sesuai perjanjian.",
      },
      {
        key: "E",
        text: "Menunda jadwal paparan resmi kepada menteri tanpa koordinasi terlebih dahulu sambil menunggu naskah lengkap kampus selesai.",
      },
    ],
    tkpScores: { A: 1, B: 3, C: 2, D: 5, E: 4 },
    explanation:
      "Opsi D (5): menjaga kemitraan jangka panjang tetap harmonis sekaligus mengamankan kualitas dan tenggat paparan menteri melalui skema pengiriman bertahap paralel. Opsi E (4): menjaga hubungan mitra tetapi kurang gesit mencari cara kerja paralel mengejar tenggat pimpinan. Opsi B (3), C (2), dan A (1): merusak kemitraan serta menurunkan validitas substansi laporan.",
    quickTip:
      "Ketika mitra eksternal terhambat tenggat, pecah deliverable secara paralel dari temuan awal yang siap tanpa memutus kemitraan.",
    source: "builtin",
  },
  {
    id: "p11-tkp-12",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang pegawai pindahan dari unit lain yang baru bergabung dalam tim proyek lintas bidang tampak canggung dan sudah dua kali melewatkan tenggat pengumpulan bahan rapat koordinasi mingguan sehingga menghambat kompilasi laporan tim. Sikap paling tepat Anda sebagai rekan satu tim lintas bidang adalah ...",
    options: [
      {
        key: "A",
        text: "Mengajaknya berbincang secara hangat di luar forum, menjelaskan alur kerja serta templat penyusunan bahan tim secara ringkas, dan menawarkan pengecekan singkat dua hari sebelum tenggat berikutnya agar ia cepat selaras dengan ritme tim.",
      },
      {
        key: "B",
        text: "Mencoret namanya dari daftar distribusi undangan rapat gabungan agar keterlambatannya tidak terulang lagi minggu depan.",
      },
      {
        key: "C",
        text: "Mengambil alih dan mengerjakan sendiri seluruh bagian tugasnya setiap minggu tanpa memberi tahu yang bersangkutan.",
      },
      {
        key: "D",
        text: "Melaporkannya langsung sebagai pegawai tidak kompeten dalam forum rapat besar di hadapan seluruh pimpinan unit.",
      },
      {
        key: "E",
        text: "Membiarkannya memahami sendiri ritme tim seiring waktu sambil tetap menegurnya setiap kali laporan terlambat masuk.",
      },
    ],
    tkpScores: { A: 5, B: 1, C: 4, D: 2, E: 3 },
    explanation:
      "Opsi A (5): membantu adaptasi anggota tim baru secara empatik dan terstruktur dengan transfer alat kerja dan pendampingan ritme tenggat sehingga kapasitas jejaring tim meningkat. Opsi C (4): memastikan pekerjaan selesai tepat waktu tetapi tidak memberdayakan rekan kerja untuk mandiri. Opsi E (3): kurang suportif membina kolaborasi. Opsi D (2) dan B (1): mempermalukan dan menyingkirkan anggota tim.",
    quickTip:
      "Bangun jejaring kerja solid dengan membantu adaptasi anggota tim baru lewat transfer templat kerja dan penyelarasan tenggat secara hangat.",
    source: "builtin",
  },
  {
    id: "p11-tkp-13",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Saat menyusun rencana aksi penanganan pengungsi bencana tanah longsor bersama badan penanggulangan bencana, dinas sosial, petugas kesehatan, dan kelompok relawan warga, rapat sempat memanas karena tiap unsur ingin memimpin penuh posko logistik utama. Tindakan jejaring kerja yang paling efektif Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Menarik diri dari posko gabungan dan menyalurkan bantuan logistik instansi sendiri secara terpisah tanpa koordinasi.",
      },
      {
        key: "B",
        text: "Meminta seluruh unsur melakukan undian tertutup untuk menentukan siapa yang boleh mengatur semua bagian posko.",
      },
      {
        key: "C",
        text: "Mengembalikan fokus rapat pada kebutuhan mendesak warga terdampak di lapangan, lalu mengusulkan pembagian peran tegas berdasarkan kekuatan sumber daya tiap unsur dalam satu papan koordinasi terpadu.",
      },
      {
        key: "D",
        text: "Menyerahkan seluruh keputusan kepada relawan warga agar instansi pemerintah terbebas dari risiko perbedaan pendapat.",
      },
      {
        key: "E",
        text: "Menunda pengiriman bantuan darurat satu hari penuh sampai perdebatan mengenai struktur komando posko selesai tuntas.",
      },
    ],
    tkpScores: { A: 2, B: 3, C: 5, D: 4, E: 1 },
    explanation:
      "Opsi C (5): melerai ego sektoral dengan menyatukan perhatian pada keselamatan penyintas, membagi kewenangan sesuai kompetensi tiap instansi/relawan, dan menyinkronkan data pada satu papan kendali bersama. Opsi D (4): berupaya meredam konflik namun melepas tanggung jawab koordinasi publik. Opsi B (3) tidak berbasis kompetensi, A (2) merusak kesatuan komando, dan E (1) membahayakan warga terdampak.",
    quickTip:
      "Atasi ego sektoral dalam jejaring darurat dengan memusatkan orientasi pada warga terdampak dan membagi peran sesuai kekuatan masing-masing unsur.",
    source: "builtin",
  },
  {
    id: "p11-tkp-14",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Anda ditunjuk mewakili instansi dalam forum dialog kemitraan bersama asosiasi pelaku usaha mikro guna merumuskan program pemasaran digital bersama, tetapi di meja kerja Anda terdapat draf awal rencana penataan zona pasar tradisional yang belum disahkan pimpinan daerah dan bersifat terbatas. Sikap profesional dalam membangun jejaring kemitraan tersebut adalah ...",
    options: [
      {
        key: "A",
        text: "Membagikan salinan draf awal penataan pasar kepada ketua asosiasi secara diam-diam supaya mereka merasa diistimewakan dan mendukung Anda.",
      },
      {
        key: "B",
        text: "Menghindari seluruh pertanyaan pelaku usaha tentang penataan ruang usaha dengan berdiam diri dan cepat mengakhiri pertemuan.",
      },
      {
        key: "C",
        text: "Berjanji secara pribadi kepada asosiasi bahwa rencana penataan pasar tidak akan menyentuh lokasi kios anggota mereka meskipun belum diputuskan.",
      },
      {
        key: "D",
        text: "Meminta asosiasi membuat petisi tekanan terhadap kepala daerah agar segera mengesahkan draf tersebut sesuai keinginan Anda.",
      },
      {
        key: "E",
        text: "Membangun komunikasi terbuka untuk menyerap aspirasi kebutuhan pelaku usaha mikro sebagai masukan kebijakan, sambil tetap menjaga kerahasiaan draf yang belum final dan menjelaskan bahwa pembahasan penataan kawasan akan melalui forum konsultasi resmi.",
      },
    ],
    tkpScores: { A: 2, B: 4, C: 3, D: 1, E: 5 },
    explanation:
      "Opsi E (5): menyeimbangkan keterbukaan membangun kepercayaan mitra eksternal dengan disiplin etika menjaga dokumen kebijakan yang belum resmi disahkan pimpinan. Opsi B (4): aman menjaga rahasia tetapi kurang hangat membangun dialog kemitraan. Opsi C (3): memberi janji di luar kewenangan. Opsi A (2) dan D (1): membocorkan informasi terbatas serta mengadu mitra melawan pimpinan sendiri.",
    quickTip:
      "Kemitraan eksternal yang sehat dibangun dengan menyerap aspirasi mitra secara terbuka tanpa membocorkan draf kebijakan terbatas yang belum disahkan.",
    source: "builtin",
  },
  {
    id: "p11-tkp-15",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Peluncuran kanal pengaduan terpadu terhambat empat hari karena subtim verifikasi dokumen dan subtim penyusun jawaban teknis saling menuding pihak lain lalai, sebab selama ini batas kewenangan pada titik serah terima berkas memang tidak pernah ditulis rinci. Langkah Anda untuk memulihkan sinergi kerja tim adalah ...",
    options: [
      {
        key: "A",
        text: "Mencari rekaman pesan lama guna membuktikan subtim mana yang paling banyak melakukan kesalahan sejak awal proyek.",
      },
      {
        key: "B",
        text: "Mengadakan pertemuan singkat yang fokus pada pemecahan masalah ke depan, memetakan alur serah terima berkas dengan penanggung jawab dan batas waktu jelas di setiap titik, lalu membantu menyelesaikan tumpukan antrean bersama.",
      },
      {
        key: "C",
        text: "Memisahkan kedua subtim pada lantai gedung yang berbeda agar keduanya tidak lagi bertatap muka dan berdebat.",
      },
      {
        key: "D",
        text: "Menyerahkan seluruh proses penanganan pengaduan hanya kepada satu subtim agar tidak perlu ada serah terima lagi.",
      },
      {
        key: "E",
        text: "Menunggu kepala kantor pulang dari perjalanan dinas luar negeri untuk menjatuhkan sanksi disiplin kepada kedua ketua subtim.",
      },
    ],
    tkpScores: { A: 2, B: 5, C: 1, D: 4, E: 3 },
    explanation:
      "Opsi B (5): menghentikan aksi saling menyalahkan, memperbaiki cacat struktural pada titik serah terima (handover) dengan kejelasan peran dan SLA, serta bahu-membahu membereskan tunggakan kerja. Opsi D (4): menyelesaikan tumpang tindih tetapi berpotensi menumpuk beban kerja tidak seimbang pada satu tim. Opsi E (3), A (2), dan C (1): menunda solusi dan memperdalam sekat antarsubtim.",
    quickTip:
      "Konflik serah terima antartim diselesaikan lewat pemetaan jelas penanggung jawab dan tenggat tiap titik alih-alih mencari siapa yang paling salah.",
    source: "builtin",
  },
  {
    id: "p11-tkp-16",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-jejaring-kerja",
    topicName: "Jejaring Kerja",
    difficulty: "sangat_sulit",
    prompt:
      "Setelah instansi Anda sukses mengembangkan modul aplikasi pelacakan distribusi bantuan sosial berbasis kode sumber terbuka bersama tim daerah, dinas sosial dari tiga kabupaten tetangga meminta kode sumber dan panduan implementasinya untuk direplikasi secara gratis di wilayah mereka. Sikap kolaboratif terbaik Anda adalah ...",
    options: [
      {
        key: "A",
        text: "Menolak permintaan mereka karena aplikasi tersebut dibuat menggunakan anggaran daerah sendiri sehingga tidak boleh dipakai daerah lain.",
      },
      {
        key: "B",
        text: "Meminta imbalan biaya konsultasi pribadi kepada ketiga pemerintah kabupaten tersebut sebelum mengirimkan panduan penggunaan aplikasi.",
      },
      {
        key: "C",
        text: "Mengirimkan berkas kode program apa adanya lewat grup percakapan pribadi tanpa persetujuan pimpinan instansi maupun dokumentasi resmi.",
      },
      {
        key: "D",
        text: "Menyambut baik permintaan replikasi tersebut, memfasilitasinya melalui mekanisme berbagi pakai aplikasi SPBE dan perjanjian kerja sama antarinstansi yang sah, serta menyediakan sesi berbagi pengetahuan teknis bagi tim pengelola mereka.",
      },
      {
        key: "E",
        text: "Meminta ketiga kabupaten menunggu lima tahun sampai seluruh fitur tambahan selesai dikembangkan sempurna sebelum boleh melihat dokumentasi.",
      },
    ],
    tkpScores: { A: 2, B: 1, C: 4, D: 5, E: 3 },
    explanation:
      "Opsi D (5): mendorong praktik berbagi pakai aplikasi pemerintahan (SPBE) secara resmi, akuntabel melalui perjanjian kerja sama, dan memperluas dampak jejaring antarwilayah lewat transfer pengetahuan. Opsi C (4): bermaksud baik membagikan karya tetapi mengabaikan prosedur perizinan formal dan perjanjian dukungan tata kelola. Opsi E (3) menunda manfaat publik, A (2) ego sektoral daerah, dan B (1) pungutan liar tidak sah.",
    quickTip:
      "Semangat berbagi pakai SPBE memperluas manfaat inovasi publik antarwilayah melalui jalur kerja sama resmi dan transfer pengetahuan.",
    source: "builtin",
  },

  // 17-23: Sosial Budaya
  // Skor 5 distribusi blok ini: E, B, A, C, D, B, E
  {
    id: "p11-tkp-17",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-sosial-budaya",
    topicName: "Sosial Budaya",
    difficulty: "sangat_sulit",
    prompt:
      "Tim proyek perluasan jaringan internet daerah berencana mendirikan menara pemancar sinyal di atas puncak bukit desa, namun warga dan tetua adat menolak keras karena titik koordinat survei berjarak terlalu dekat dengan kawasan hutan larangan yang disakralkan turun-temurun. Sebagai ketua tim pelaksana lapangan, langkah yang paling bijaksana Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Tetap melanjutkan penggalian fondasi dengan pengawalan petugas keamanan karena izin proyek sudah ditandatangani di tingkat kabupaten.",
      },
      {
        key: "B",
        text: "Menghentikan total program pembangunan jaringan internet di seluruh kecamatan tersebut sebagai bentuk hukuman karena warga menolak kemajuan.",
      },
      {
        key: "C",
        text: "Menawarkan paket sembako dan uang saku kepada beberapa pemuda desa agar bersedia menandatangani surat persetujuan tanpa melibatkan tetua adat.",
      },
      {
        key: "D",
        text: "Meminta kepala desa membujuk warga secara diam-diam supaya proyek langsung dikerjakan malam hari saat warga beristirahat.",
      },
      {
        key: "E",
        text: "Menghadiri musyawarah desa dengan sikap hormat terhadap kearifan lokal, mendengarkan batas ruang sakral dari tokoh adat, dan bersama ahli teknis memetakan titik koordinat alternatif di luar zona larangan yang tetap memenuhi jangkauan sinyal warga.",
      },
    ],
    tkpScores: { A: 2, B: 1, C: 3, D: 4, E: 5 },
    explanation:
      "Opsi E (5): memadukan penghormatan terhadap nilai sakral budaya masyarakat adat dengan kecermatan teknis mencari titik pengganti melalui musyawarah terbuka. Opsi D (4): berupaya menyelesaikan proyek lewat tokoh lokal tetapi metode tertutup tanpa musyawarah mencederai kepercayaan warga. Opsi C (3) memecah belah komunitas, A (2) memicu konflik sosial, dan B (1) merugikan hak akses komunikasi masyarakat.",
    quickTip:
      "Pembangunan infrastruktur teknologi wajib menghormati kearifan lokal melalui musyawarah adat untuk menemukan solusi teknis yang selaras.",
    source: "builtin",
  },
  {
    id: "p11-tkp-18",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-sosial-budaya",
    topicName: "Sosial Budaya",
    difficulty: "sangat_sulit",
    prompt:
      "Pada kantor unit pelaksana teknis daerah tempat Anda bekerja, mayoritas pegawai kerap menggunakan bahasa daerah tidak hanya saat istirahat, melainkan juga dalam rapat koordinasi teknis resmi, sehingga tiga pegawai baru yang berasal dari provinsi lain tampak terdiam kebingungan dan kerap keliru memahami instruksi kerja. Sikap sosial budaya yang paling tepat Anda tunjukkan adalah ...",
    options: [
      {
        key: "A",
        text: "Melarang pegawai berbicara bahasa daerah sama sekali di seluruh area kantor termasuk di kantin saat jam istirahat makan siang.",
      },
      {
        key: "B",
        text: "Tetap menghargai kehangatan bahasa daerah dalam percakapan santai, namun mengingatkan forum rapat secara santun agar memakai bahasa Indonesia baku sepanjang pembahasan dinas supaya seluruh pegawai merasa setara dan memahami keputusan secara utuh.",
      },
      {
        key: "C",
        text: "Menyuruh ketiga pegawai pendatang tersebut mengikuti kursus bahasa daerah sendiri jika ingin mengerti isi rapat kerja mingguan.",
      },
      {
        key: "D",
        text: "Mengikuti kebiasaan memakai bahasa daerah sepanjang rapat karena mayoritas pegawai di ruangan memang berasal dari suku setempat.",
      },
      {
        key: "E",
        text: "Membiarkan rapat berjalan dengan bahasa daerah lalu menerjemahkan ringkasannya secara sepintas kepada pegawai pendatang setelah rapat bubar.",
      },
    ],
    tkpScores: { A: 3, B: 5, C: 2, D: 1, E: 4 },
    explanation:
      "Opsi B (5): mendudukkan bahasa daerah sebagai kekayaan pergaulan informal sekaligus menegakkan kedudukan bahasa Indonesia sebagai bahasa persatuan dan komunikasi kerja inklusif pada forum dinas. Opsi E (4): berempati membantu pendatang di belakang layar tetapi gagal memperbaiki inklusivitas rapat itu sendiri. Opsi A (3) terlalu kaku melarang di ruang informal, C (2) dan D (1) menyingkirkan rekan berbeda latar belakang.",
    quickTip:
      "Jaga keakraban bahasa daerah pada ruang informal, tetapi gunakan bahasa Indonesia dalam forum dinas agar seluruh pegawai inklusif dan setara.",
    source: "builtin",
  },
  {
    id: "p11-tkp-19",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-sosial-budaya",
    topicName: "Sosial Budaya",
    difficulty: "sangat_sulit",
    prompt:
      "Pada akhir pekan mendatang, unit layanan terpadu mendapatkan penugasan piket layanan khusus pemadanan data warga yang waktunya bertepatan dengan perayaan hari besar keagamaan salah satu kelompok pegawai minoritas di kantor Anda. Langkah yang paling mencerminkan toleransi dan kepekaan sosial budaya adalah ...",
    options: [
      {
        key: "A",
        text: "Berinisiatif mengajak rekan-rekan yang tidak merayakan hari besar tersebut mengatur pertukaran jadwal piket sukarela agar rekan yang merayakan dapat menjalankan ibadah bersama keluarga dengan tenang tanpa mengurangi mutu layanan warga.",
      },
      {
        key: "B",
        text: "Meminta pegawai yang merayakan tetap hadir di loket layanan selama empat jam pagi karena jumlah mereka hanya dua orang di kantor.",
      },
      {
        key: "C",
        text: "Mengusulkan pembatalan layanan khusus akhir pekan kepada pimpinan tanpa mencari alternatif penjadwalan petugas piket.",
      },
      {
        key: "D",
        text: "Mengizinkan rekan yang merayakan tidak masuk piket tanpa mencarikan pengganti sehingga meja layanan kekurangan dua petugas.",
      },
      {
        key: "E",
        text: "Menyerahkan sepenuhnya urusan tukar piket kepada pegawai minoritas tersebut apabila ada rekan lain yang kebetulan bersedia.",
      },
    ],
    tkpScores: { A: 5, B: 2, C: 3, D: 4, E: 1 },
    explanation:
      "Opsi A (5): proaktif menggerakkan solidaritas lintas keyakinan agar hak beribadah pegawai minoritas terpenuhi sepenuhnya sekaligus menjaga kelancaran pelayanan publik tetap prima. Opsi D (4): menghormati ibadah rekan namun kurang memitigasi kekosongan personel di loket. Opsi C (3) mengorbankan layanan warga, B (2) memaksa kerja saat hari raya, dan E (1) bersikap pasif melepas kepedulian sosial.",
    quickTip:
      "Toleransi aktif di lingkungan kerja diwujudkan lewat kesediaan bertukar jadwal piket secara sukarela sehingga ibadah rekan dan layanan warga sama-sama terjaga.",
    source: "builtin",
  },
  {
    id: "p11-tkp-20",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-sosial-budaya",
    topicName: "Sosial Budaya",
    difficulty: "sangat_sulit",
    prompt:
      "Saat tim Anda melakukan sosialisasi aktivasi Identitas Kependudukan Digital di sebuah desa pesisir, warga berbondong-bondong menolak karena beredar kabar dari mulut ke mulut bahwa pemindaian wajah melalui aplikasi pemerintah akan menyedot saldo tabungan bank dan menghapus kepemilikan KTP fisik mereka. Pendekatan sosial budaya terbaik yang Anda terapkan adalah ...",
    options: [
      {
        key: "A",
        text: "Menertawakan kekhawatiran warga di panggung sosialisasi karena menganggap ketakutan tersebut tidak masuk akal pada masa kini.",
      },
      {
        key: "B",
        text: "Menutup acara sosialisasi lebih awal dan menyalahkan aparat desa karena gagal mendidik warganya sebelum tim datang.",
      },
      {
        key: "C",
        text: "Mendengarkan keresahan warga tanpa sikap menghakimi, melibatkan tokoh agama serta kader posyandu setempat yang dipercaya masyarakat untuk bersama-sama menjelaskan keamanan aplikasi dalam bahasa sederhana, dan memperagakan langsung bahwa KTP fisik tetap berlaku sah.",
      },
      {
        key: "D",
        text: "Mengancam warga bahwa bantuan sosial beras bulan depan akan dihentikan bagi penduduk yang tidak menginstal aplikasi hari itu juga.",
      },
      {
        key: "E",
        text: "Membagikan brosur teks teknis panjang mengenai sistem keamanan enkripsi data lalu menyuruh warga membacanya di rumah masing-masing.",
      },
    ],
    tkpScores: { A: 2, B: 1, C: 5, D: 3, E: 4 },
    explanation:
      "Opsi C (5): memadukan empati mendengarkan kekhawatiran budaya dan psikologis warga, pelibatan tokoh berpengaruh lokal sebagai jembatan kepercayaan, serta demonstrasi nyata yang menghilangkan kecemasan. Opsi E (4): mencoba memberi penjelasan teknis tetapi kurang kontekstual dengan literasi dan kepercayaan komunitas setempat. Opsi D (3) koersif, A (2) merendahkan warga, dan B (1) lari dari tugas.",
    quickTip:
      "Mengubah keraguan masyarakat terhadap program digital membutuhkan empati tanpa merendahkan serta pelibatan tokoh tepercaya setempat.",
    source: "builtin",
  },
  {
    id: "p11-tkp-21",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-sosial-budaya",
    topicName: "Sosial Budaya",
    difficulty: "sangat_sulit",
    prompt:
      "Ketika mengoordinasikan penyaluran donasi sukarela pegawai kantor untuk korban banjir bandang di daerah tetangga, muncul perdebatan sengit di grup percakapan karena sebagian pegawai menuntut bantuan diprioritaskan khusus untuk kerabat pegawai kantor saja, sedangkan sebagian lain ingin menyalurkannya merata kepada warga terdampak di posko pengungsian. Sikap Anda sebagai koordinator penggalangan adalah ...",
    options: [
      {
        key: "A",
        text: "Membagi dua dana donasi secara diam-diam tanpa laporan terbuka agar kedua kubu di grup percakapan sama-sama merasa menang.",
      },
      {
        key: "B",
        text: "Mengikuti suara kelompok pegawai paling vokal yang meminta seluruh bantuan diberikan hanya kepada keluarga internal kantor.",
      },
      {
        key: "C",
        text: "Membatalkan penggalangan dana kantor dan mengembalikan seluruh uang sumbangan supaya tidak memperpanjang perdebatan antarpegawai.",
      },
      {
        key: "D",
        text: "Menegaskan prinsip kemanusiaan yang adil dan inklusif, mengajak rekan memverifikasi data kebutuhan mendesak bersama posko resmi bencana, serta menyalurkan bantuan secara transparan kepada seluruh penyintas terdampak lintas latar belakang termasuk keluarga pegawai yang memang berada di zona terdampak.",
      },
      {
        key: "E",
        text: "Menyalurkan bantuan langsung ke lokasi pilihan sendiri tanpa berdiskusi lagi dengan para penyumbang di kantor.",
      },
    ],
    tkpScores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      "Opsi D (5): menegakkan nilai solidaritas sosial yang adil dan tidak diskriminatif berbasis data kebutuhan riil posko resmi serta pelaporan transparan. Opsi E (4): bermaksud cepat membantu penyintas tetapi kurang menjaga akuntabilitas musyawarah kepada para donatur. Opsi B (3) bersifat eksklusif, A (2) tidak transparan, dan C (1) menggagalkan aksi kemanusiaan.",
    quickTip:
      "Penyaluran bantuan kemanusiaan harus berdasar asas keadilan, transparansi, dan kebutuhan riil di posko tanpa pilih kasih kelompok.",
    source: "builtin",
  },
  {
    id: "p11-tkp-22",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-sosial-budaya",
    topicName: "Sosial Budaya",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang warga penghayat kepercayaan dan masyarakat hukum adat datang ke loket catatan sipil untuk mendaftarkan akta kelahiran anaknya yang menggunakan nama adat tunggal tanpa nama belakang, sementara sistem formulir daring instansi sempat menolak kolom nama keluarga yang kosong. Tindakan paling menghormati keragaman budaya dan hak sipil warga adalah ...",
    options: [
      {
        key: "A",
        text: "Menyarankan orang tua tersebut mengulang penulisan nama depan anak pada kolom nama belakang agar segera lolos validasi komputer.",
      },
      {
        key: "B",
        text: "Menghormati penuh identitas nama adat warga tersebut, memverifikasi kelengkapan berkas kependudukan sesuai peraturan pencatatan sipil tentang pengakuan identitas adat dan penghayat, berkoordinasi dengan administrator basis data untuk penerapan aturan pengisian nama tunggal yang sah, dan menuntaskan penerbitan akta.",
      },
      {
        key: "C",
        text: "Meminta orang tua menambahkan nama marga atau nama orang tua secara paksa supaya seragam dengan format standar formulir digital.",
      },
      {
        key: "D",
        text: "Menunda penerbitan akta kelahiran sampai warga tersebut membawa surat penetapan perubahan nama dari pengadilan negeri.",
      },
      {
        key: "E",
        text: "Menjelaskan bahwa sistem komputer pusat belum mendukung tradisi penamaan adat sehingga berkasnya belum dapat diterima tahun ini.",
      },
    ],
    tkpScores: { A: 4, B: 5, C: 2, D: 3, E: 1 },
    explanation:
      "Opsi B (5): melindungi hak konstitusional warga adat atas identitas budaya aslinya sambil memperbaiki konfigurasi sistem administrasi sesuai koridor regulasi pencatatan sipil yang sudah mengakui keragaman masyarakat adat dan penghayat. Opsi A (4): berniat mencari jalan keluar teknis tetapi berisiko menggandakan nama resmi anak menjadi dua kata yang tidak dikehendaki orang tua. Opsi D (3) membebani warga, C (2) memaksakan penyeragaman budaya, dan E (1) menafikan hak sipil warga.",
    quickTip:
      "Sistem administrasi digital wajib menyesuaikan diri dengan keragaman budaya dan hak sipil warga adat sesuai hukum nasional, bukan memaksakan penyeragaman nama.",
    source: "builtin",
  },
  {
    id: "p11-tkp-23",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-sosial-budaya",
    topicName: "Sosial Budaya",
    difficulty: "sangat_sulit",
    prompt:
      "Anda baru menempati kompleks rumah dinas yang dihuni pegawai dari beragam daerah. Seorang tetangga baru asal pulau seberang tampak selalu mengurung diri dan menghindari kegiatan kerja bakti akhir pekan karena sebelumnya sempat merasa kikuk akibat perbedaan logat bicara dan lelucon bercanda warga lama. Langkah sosial budaya yang paling tepat Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Membiarkannya menyendiri karena urusan sosialisasi di luar jam kantor sepenuhnya hak pribadi masing-masing.",
      },
      {
        key: "B",
        text: "Menyindir tetangga baru tersebut di grup warga agar lebih tahu diri dan mau membaur dengan kebiasaan setempat.",
      },
      {
        key: "C",
        text: "Memintanya cepat mengubah logat bicaranya mengikuti logat warga mayoritas agar bahan lelucon tidak berlanjut.",
      },
      {
        key: "D",
        text: "Melaporkan ketidakhadirannya dalam kerja bakti langsung kepada kepala kantor supaya diberi catatan pembinaan disiplin.",
      },
      {
        key: "E",
        text: "Mengunjunginya dengan hangat sebelum kegiatan warga berikutnya, mendengarkan ceritanya secara terbuka, mengajaknya berkenalan santai dengan pengurus lingkungan, serta mengajak tetangga lain menjaga candaan agar tetap menghargai perbedaan budaya.",
      },
    ],
    tkpScores: { A: 4, B: 2, C: 3, D: 1, E: 5 },
    explanation:
      "Opsi E (5): membangun jembatan persaudaraan yang hangat, melindungi perasaan pendatang baru dari candaan berbasis logat, dan memfasilitasi pembauran sosial secara alami. Opsi A (4): menghormati privasi tetapi kurang berinisiatif membangun kohesi bertetangga. Opsi C (3) menuntut penyeragaman budaya, B (2) mempermalukan di grup, dan D (1) tidak proporsional.",
    quickTip:
      "Jaga keutuhan sosial di lingkungan majemuk dengan menjembatani perkenalan hangat dan mencegah candaan berbasis perbedaan logat atau asal daerah.",
    source: "builtin",
  },

  // 24-30: Adaptasi TIK (Celah Keamanan/IDOR, Pengelolaan PIN TTE, VPN Jaringan Publik, Etika AI di Birokrasi)
  // Skor 5 distribusi blok ini: C, D, E, B, A, D, C
  {
    id: "p11-tkp-24",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-tik",
    topicName: "Adaptasi TIK",
    difficulty: "sangat_sulit",
    prompt:
      "Saat memeriksa tampilan slip gaji pribadi pada portal kepegawaian internal instansi, Anda tidak sengaja melihat angka nomor urut pegawai pada akhir alamat URL peramban. Ketika iseng mengganti satu angka, muncul pratinjau dokumen milik pegawai lain (celah Insecure Direct Object Reference / IDOR). Tindakan paling aman dan berintegritas yang Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Mencoba mengganti angka acak beberapa kali lagi pada pegawai berpangkat tinggi untuk menguji seberapa luas kebocorannya lalu menyimpan arsip buktinya di laptop pribadi.",
      },
      {
        key: "B",
        text: "Membagikan tangkapan layar celah URL tersebut ke grup percakapan pegawai kantor sebagai bahan peringatan agar semua orang waspada.",
      },
      {
        key: "C",
        text: "Segera menutup halaman tersebut tanpa mengunduh atau membuka berkas pegawai lain lebih lanjut, mencatat waktu serta pola URL temuan secara terbatas, dan melaporkannya langsung lewat jalur tertutup kepada tim pengembang serta CSIRT instansi agar otorisasi akses diperbaiki.",
      },
      {
        key: "D",
        text: "Mengabaikan kejadian tersebut dan kembali menutup peramban karena bukan tugas jabatan Anda memeriksa keamanan aplikasi kantor.",
      },
      {
        key: "E",
        text: "Mengirimkan laporan temuan celah keamanan beserta cara meniru URL-nya melalui kolom ulasan publik toko aplikasi atau media sosial instansi.",
      },
    ],
    tkpScores: { A: 2, B: 3, C: 5, D: 4, E: 1 },
    explanation:
      "Opsi C (5): menahan diri dari eksploitasi lanjutan dan akses data orang lain, mengumpulkan bukti minimal yang aman, serta melaporkan lewat kanal tertutup ke tim TI dan CSIRT agar celah IDOR segera ditambal. Opsi D (4): tidak mengakses data pegawai lain tetapi membiarkan kerentanan berbahaya terbuka. Opsi B (3) memperluas risiko penyalahgunaan oleh pihak internal, A (2) melakukan akses tidak sah berulang, dan E (1) mempublikasikan eksploit kepada umum.",
    quickTip:
      "Saat menemukan celah IDOR, hentikan percobaan pengubahan ID, jangan unduh data orang lain, dan lapor tertutup segera ke tim TI atau CSIRT.",
    source: "builtin",
  },
  {
    id: "p11-tkp-25",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-tik",
    topicName: "Adaptasi TIK",
    difficulty: "sangat_sulit",
    prompt:
      "Atasan Anda sedang dinas luar kota di daerah terpencil dan mendadak mengirim pesan singkat berisi kode passphrase (PIN) Tanda Tangan Elektronik (TTE) pribadinya, lalu memerintahkan Anda menandatangani sepuluh surat pencairan bantuan operasional agar tidak melewati tenggat sore ini. Sikap adaptasi TIK dan tata kelola keamanan yang paling tepat adalah ...",
    options: [
      {
        key: "A",
        text: "Segera masuk ke akun atasan dan membubuhkan TTE atas namanya menggunakan passphrase tersebut lalu menghapus riwayat obrolan pesan.",
      },
      {
        key: "B",
        text: "Menolak perintah secara kasar lewat pesan grup bidang agar seluruh pegawai tahu pimpinan tidak paham aturan keamanan.",
      },
      {
        key: "C",
        text: "Menunda seluruh sepuluh surat pencairan tersebut sampai minggu depan tanpa memberi solusi alternatif kepada atasan.",
      },
      {
        key: "D",
        text: "Menolak dengan santun penggunaan passphrase TTE milik atasan karena bertentangan dengan prinsip nirsangkal dan keamanan kredensial pribadi, lalu membantu menyiapkan seluruh draf siap tanda tangan pada aplikasi resmi agar atasan dapat membubuhkan TTE langsung dari gawainya atau mengaktifkan pelimpahan wewenang sementara yang sah sesuai tata naskah dinas.",
      },
      {
        key: "E",
        text: "Menggunakan tanda tangan basah hasil pindaian gambar (stempel gambar) dan menempelkannya di file PDF surat agar terlihat mirip TTE resmi.",
      },
    ],
    tkpScores: { A: 1, B: 3, C: 4, D: 5, E: 2 },
    explanation:
      "Opsi D (5): menjaga prinsip keaslian dan nirsangkal TTE tersertifikasi (tidak pernah meminjam passphrase orang lain), sekaligus memfasilitasi solusi sah baik lewat penandatanganan jarak jauh dari perangkat pimpinan maupun pelimpahan kewenangan resmi. Opsi C (4): patuh aturan keamanan namun kurang proaktif memberi solusi penyampaian draf jarak jauh. Opsi B (3) tidak santun, E (2) memalsukan keabsahan dokumen elektronik, dan A (1) pelanggaran berat kredensial TTE.",
    quickTip:
      "PIN atau passphrase TTE bersifat personal dan nirsangkal; tolak pemakaian kredensial atasan secara santun dan siapkan penandatanganan sah dari jarak jauh.",
    source: "builtin",
  },
  {
    id: "p11-tkp-26",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-tik",
    topicName: "Adaptasi TIK",
    difficulty: "sangat_sulit",
    prompt:
      "Saat berada di ruang tunggu bandara sebelum keberangkatan tugas daerah, pimpinan meminta Anda segera masuk ke sistem perencanaan anggaran internal instansi untuk memperbaiki lampiran pagu pengadaan bernilai miliaran rupiah dan mengirimkannya, sementara komputer jinjing dinas hanya mendeteksi jaringan Wi-Fi publik bandara tanpa kata sandi. Tindakan keamanan TIK terbaik yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Langsung menghubungkan laptop ke Wi-Fi gratis bandara tanpa perlindungan tambahan supaya revisi cepat masuk sebelum pesawat lepas landas.",
      },
      {
        key: "B",
        text: "Menitipkan akun dan kata sandi sistem anggaran Anda kepada staf di kantor melalui telepon terbuka agar staf tersebut membukanya dari komputer kantor.",
      },
      {
        key: "C",
        text: "Memakai Wi-Fi gratis bandara lalu mengunduh aplikasi VPN gratisan pihak ketiga yang belum dikenal reputasinya agar seolah-olah terenkripsi.",
      },
      {
        key: "D",
        text: "Menolak seluruh permintaan pimpinan sampai pesawat mendarat tiga jam kemudian meskipun batas unggah sistem berakhir dua jam lagi.",
      },
      {
        key: "E",
        text: "Menghindari Wi-Fi publik terbuka, menyambungkan laptop lewat penambatan (tethering) jaringan seluler pribadi yang terenkripsi, mengaktifkan koneksi VPN resmi instansi beserta autentikasi multifaktor, lalu menyelesaikan revisi melalui kanal resmi sistem.",
      },
    ],
    tkpScores: { A: 2, B: 1, C: 3, D: 4, E: 5 },
    explanation:
      "Opsi E (5): memutus risiko penyadapan di jaringan publik (man-in-the-middle) dengan beralih ke jaringan seluler privat, mengenkripsi lalu lintas lewat VPN resmi instansi + MFA, dan tetap menuntaskan tugas mendesak pimpinan tepat waktu. Opsi D (4): aman dari peretasan tetapi mengabaikan tenggat penting yang sebenarnya bisa ditangani aman lewat tethering dan VPN kantor. Opsi C (3) berisiko kebocoran via VPN gratisan tak tepercaya, A (2) rentan penyadapan, dan B (1) membocorkan kredensial.",
    quickTip:
      "Jangan akses sistem strategis melalui Wi-Fi publik terbuka atau VPN gratisan; pakai jaringan seluler pribadi ditambah VPN resmi instansi dan MFA.",
    source: "builtin",
  },
  {
    id: "p11-tkp-27",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-tik",
    topicName: "Adaptasi TIK",
    difficulty: "sangat_sulit",
    prompt:
      "Anda mengetahui beberapa rekan analis kebijakan di unit kerja terbiasa menyalin tempel naskah lengkap pengaduan pelanggaran pegawai beserta nama lengkap, nomor induk kepegawaian, dan rincian alamat pelapor ke dalam layanan chatbot kecerdasan buatan (AI) publik daring untuk membuat ringkasan eksekutif secara cepat. Sikap paling tepat yang Anda tunjukkan adalah ...",
    options: [
      {
        key: "A",
        text: "Ikut memakai cara rekan-rekan karena layanan chatbot AI publik terbukti menghemat separuh waktu kerja harian.",
      },
      {
        key: "B",
        text: "Mengingatkan rekan secara santun namun jelas akan risiko kebocoran rahasia dinas dan pelanggaran UU PDP akibat penyimpanan data masukan oleh peladen AI eksternal, menganjurkan anonimisasi total atau pemakaian model lokal aman bila disetujui instansi, serta mengusulkan panduan etika AI di rapat unit.",
      },
      {
        key: "C",
        text: "Mengganti nama pelapor dengan inisial huruf depannya saja tetapi tetap membiarkan nomor induk pegawai dan alamat lengkap disalin ke AI publik.",
      },
      {
        key: "D",
        text: "Memarahi rekan di grup kantor terbuka sebagai pegawai tidak beretika yang sengaja menjual rahasia negara.",
      },
      {
        key: "E",
        text: "Membiarkan kebiasaan tersebut selama mereka tidak menyentuh dokumen pengaduan yang menjadi tanggung jawab meja kerja Anda.",
      },
    ],
    tkpScores: { A: 1, B: 5, C: 4, D: 3, E: 2 },
    explanation:
      "Opsi B (5): memahami implikasi UU PDP dan keamanan data masukan (prompt leakage) pada AI generatif publik, melakukan koreksi kolegial yang solutif lewat anonimisasi/alat internal aman, dan mendorong aturan baku unit kerja. Opsi C (4): mulai peduli privasi dengan inisial tetapi masih meninggalkan pengenal unik (NIP dan alamat) yang tetap dapat mengidentifikasi individu. Opsi D (3) konfrontatif, E (2) abai risiko kolektif, dan A (1) melanggar keamanan data.",
    quickTip:
      "Dilarang memasukkan data pribadi warga atau dokumen dinas terbatas ke layanan AI publik; anonimkan penuh atau gunakan sistem internal terotorisasi.",
    source: "builtin",
  },
  {
    id: "p11-tkp-28",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-tik",
    topicName: "Adaptasi TIK",
    difficulty: "sangat_sulit",
    prompt:
      "Anda memanfaatkan alat bantu AI generatif sebagai asisten kerangka penyusunan naskah kajian kebijakan publik, lalu saat meneliti hasil keluarannya secara saksama Anda mendapati dua nomor peraturan menteri beserta kutipan ayat hukum yang tampak sangat meyakinkan ternyata tidak pernah terbit di Indonesia (halusinasi AI). Tindakan etis dan profesional yang Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Memverifikasi setiap dasar hukum, angka statistik, dan kutipan pasal langsung ke pangkalan data peraturan resmi JDIH, menghapus seluruh sitiran palsu buatan AI, menulis ulang substansi berlandaskan sumber tervalidasi dengan tanggung jawab penuh ASN, serta mencatat pemeriksaan fakta wajib dalam prosedur tim.",
      },
      {
        key: "B",
        text: "Menghapus nomor peraturannya saja tetapi mempertahankan bunyi kutipan pasalnya dengan mengubah rujukan menjadi 'menurut ketentuan umum'.",
      },
      {
        key: "C",
        text: "Menyerahkan naskah tersebut apa adanya kepada atasan sambil mencantumkan catatan kaki bahwa isi kajian disusun memakai bantuan AI.",
      },
      {
        key: "D",
        text: "Meminta AI menuliskan ulang lima sumber peraturan lain dengan perintah agar AI berjanji hanya memakai peraturan yang benar-benar nyata.",
      },
      {
        key: "E",
        text: "Mempertahankan kutipan tersebut karena tata bahasanya sudah rapi dan atasan biasanya jarang mengecek ulang nomor peraturan di lampiran.",
      },
    ],
    tkpScores: { A: 5, B: 3, C: 2, D: 4, E: 1 },
    explanation:
      "Opsi A (5): menempatkan AI semata sebagai alat bantu draf awal sambil memegang penuh akuntabilitas verifikasi primer ke JDIH resmi dan pengawasan mutu manusia (human-in-the-loop). Opsi D (4): berupaya memperbaiki tetapi masih mengandalkan verifikasi ulang kepada mesin yang rentan berhalusinasi alih-alih langsung mengecek basis data JDIH resmi. Opsi B (3) menyamarkan informasi tak terverifikasi, C (2) melempar tanggung jawab ke AI/atasan, dan E (1) menyebarkan dasar hukum fiktif.",
    quickTip:
      "AI hanyalah asisten draf awal; setiap rujukan hukum, angka, dan fakta wajib diverifikasi ke JDIH atau sumber primer resmi sebelum dipakai.",
    source: "builtin",
  },
  {
    id: "p11-tkp-29",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-tik",
    topicName: "Adaptasi TIK",
    difficulty: "sangat_sulit",
    prompt:
      "Ketika melintas di meja kerja seorang pegawai baru pada unit pengelola keuangan, Anda melihat selembar kertas catatan tempel bertuliskan nama pengguna, kata sandi portal perbendaharaan, dan kode PIN akses perangkat kantor tertempel mencolok di bingkai bawah layar monitor karena ia mengaku sering lupa kombinasi huruf dan angka. Tindakan paling tepat yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Memotret catatan tempel tersebut untuk disebarkan di grup kantor sebagai contoh lelucon kelalaian pegawai baru.",
      },
      {
        key: "B",
        text: "Mengambil kertas catatan itu secara diam-diam tanpa memberi tahu pemiliknya agar ia panik lalu menghafal sandi barunya.",
      },
      {
        key: "C",
        text: "Menyarankannya menulis kata sandi tersebut di balik papan ketik atau di dalam buku agenda meja saja supaya tidak terlihat dari depan.",
      },
      {
        key: "D",
        text: "Mengajaknya berbicara empat mata secara ramah dan edukatif tentang risiko penyalahgunaan akun keuangan, memintanya segera mencabut catatan serta mengganti kata sandi dan PIN saat itu juga, dan membimbingnya memakai pengelola kata sandi tepercaya atau mekanisme penyimpanan aman sesuai standar keamanan informasi.",
      },
      {
        key: "E",
        text: "Menegurnya ringan untuk melipat sedikit kertas tersebut jika sedang keluar ruangan makan siang agar tidak terbaca tamu.",
      },
    ],
    tkpScores: { A: 1, B: 2, C: 4, D: 5, E: 3 },
    explanation:
      "Opsi D (5): mengedukasi secara bermartabat, langsung memitigasi paparan kredensial (cabut catatan + rotasi sandi/PIN seketika), dan membekali solusi praktis berstandar keamanan (password manager/MFA). Opsi C (4): mengurangi paparan visual terbuka tetapi masih menyimpan kredensial tertulis di area meja fisik yang rentan diakses. Opsi E (3) tidak menuntaskan celah, B (2) membuat panik tanpa edukasi, dan A (1) justru memperluas kebocoran kredensial.",
    quickTip:
      "Kredensial yang terlanjur tertulis terbuka wajib langsung dicabut, diganti baru, dan dialihkan ke pengelola kata sandi tepercaya.",
    source: "builtin",
  },
  {
    id: "p11-tkp-30",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-tik",
    topicName: "Adaptasi TIK",
    difficulty: "sangat_sulit",
    prompt:
      "Sebagai admin akun media sosial resmi instansi, Anda menerima pesan langsung (DM) dari seorang peserta seleksi pelatihan kerja yang melaporkan bahwa tautan unduh kartu peserta ujian pada situs dinas dapat menampilkan berkas identitas peserta lain cukup dengan menggeser satu digit nomor registrasi pada alamat tautan (IDOR publik). Langkah tanggap darurat TIK yang paling tepat Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Meminta pelapor mengirimkan contoh lima kartu identitas peserta lain terlebih dahulu agar tim bisa membandingkan kebenarannya.",
      },
      {
        key: "B",
        text: "Membalas singkat bahwa sistem sudah diuji pengembang sehingga laporan warga tersebut dianggap mengada-ada.",
      },
      {
        key: "C",
        text: "Mengucapkan terima kasih dan mengimbau pelapor tidak menyebarkan temuan lebih lanjut, meneruskan laporan mendesak lewat jalur cepat ke tim pengembang serta CSIRT untuk menutup akses tidak terotorisasi seketika, menelusuri log unduhan guna evaluasi pelindungan data sesuai UU PDP, dan memberi pembaruan resmi setelah celah ditutup.",
      },
      {
        key: "D",
        text: "Mengumumkan di halaman utama media sosial bahwa tautan kartu peserta mengalami celah kebocoran data sambil menunggu rapat pengembang minggu depan.",
      },
      {
        key: "E",
        text: "Memblokir akun media sosial pelapor karena dianggap mencoba meretas situs pemerintah daerah.",
      },
    ],
    tkpScores: { A: 2, B: 1, C: 5, D: 4, E: 3 },
    explanation:
      "Opsi C (5): menerapkan tata kelola pengungkapan kerentanan yang bertanggung jawab (responsible disclosure), meredam penyebaran celah, langsung menggerakkan penambalan cepat serta audit log unduhan sesuai UU PDP. Opsi D (4): transparan ke publik tetapi mengumumkan detail kerentanan sebelum ditambal justru mengundang peretas lain mengeksploitasi celah aktif. Opsi E (3) menakuti pelapor beritikad baik, A (2) mendorong akses tidak sah berlebih, dan B (1) abai keselamatan data warga.",
    quickTip:
      "Terima laporan kerentanan warga secara konstruktif, minta pelapor berhenti menyebarkan detailnya, tambal celah lebih dulu bersama CSIRT, dan audit log akses sesuai UU PDP.",
    source: "builtin",
  },

  // 31-38: Profesionalisme
  // Skor 5 distribusi blok ini: D, A, B, E, C, A, E, B
  {
    id: "p11-tkp-31",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Dua hari sebelum tenggat penyampaian laporan realisasi anggaran tahunan kepada kementerian pembina, Anda menemukan kesalahan rumus penjumlahan pada lembar kerja tim yang menyebabkan angka serapan tampak 15 persen lebih tinggi daripada bukti kuitansi asli, sementara beberapa rekan menyarankan dibiarkan dulu agar nilai kinerja unit tidak turun. Sikap profesional paling tepat yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Memperbaiki rumus pada salinan pribadi saja sebagai arsip diam-diam tanpa memberi tahu ketua tim maupun mengubah laporan resmi.",
      },
      {
        key: "B",
        text: "Mengikuti usulan mayoritas rekan membiarkan angka serapan tinggi dahulu lalu baru membuat revisi susulan beberapa bulan mendatang jika diperiksa auditor.",
      },
      {
        key: "C",
        text: "Menyerahkan berkas bermasalah tersebut langsung ke kementerian pembina tanpa memberi tahu atasan langsung agar dirinya terkena teguran.",
      },
      {
        key: "D",
        text: "Melaporkan kekeliruan rumus secara jujur beserta bukti selisih kepada ketua tim dan pimpinan, mengaudit ulang kecocokan seluruh baris transaksi terhadap bukti asli, dan mengorganisasi kerja lembur terstruktur bersama tim agar laporan akurat tetap terkirim tepat waktu.",
      },
      {
        key: "E",
        text: "Meminta penundaan batas pengiriman laporan selama dua minggu penuh sebelum mencoba mengecek kembali satu per satu kuitansi belanja.",
      },
    ],
    tkpScores: { A: 3, B: 1, C: 2, D: 5, E: 4 },
    explanation:
      "Opsi D (5): menjunjung tinggi akurasi data keuangan negara dan keberanian menyampaikan koreksi jujur sekaligus menunjukkan tanggung jawab mengejar tenggat melalui kerja keras terstruktur. Opsi E (4): mengutamakan akurasi tetapi kurang berusaha menuntaskan koreksi sebelum tenggat resmi berakhir. Opsi A (3) tidak mencegah laporan keliru terkirim, C (2) tidak konstruktif secara tim, dan B (1) melanggar akuntabilitas.",
    quickTip:
      "Profesionalisme ASN memadukan keberanian mengoreksi data salah secara jujur dengan disiplin kerja keras mengejar ketepatan waktu.",
    source: "builtin",
  },
  {
    id: "p11-tkp-32",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang rekan satu bidang mendadak mengalami kecelakaan dan harus menjalani rawat inap darurat, sehingga atasan menugaskan Anda mengambil alih dua berkas analisis mendesak milik rekan tersebut di samping dua laporan audit lapangan Anda sendiri yang juga jatuh tempo pada hari Jumat minggu ini. Tindakan profesional Anda adalah ...",
    options: [
      {
        key: "A",
        text: "Menerima penugasan tersebut dengan sikap siap membantu organisasi, memetakan tingkat urgensi serta waktu penyelesaian keempat berkas secara realistis bersama atasan untuk menentukan urutan prioritas dan kebutuhan dukungan tambahan bila diperlukan, lalu mengeksekusinya secara disiplin.",
      },
      {
        key: "B",
        text: "Menolak tegas pengalihan tugas tersebut karena surat uraian tugas awal Anda tidak mencantumkan kewajiban menggantikan pekerjaan rekan lain.",
      },
      {
        key: "C",
        text: "Menerima seluruh pekerjaan tanpa berkata apa-apa lalu menyelesaikannya asal jadi dengan menyalin kesimpulan laporan tahun lalu agar cepat rampung.",
      },
      {
        key: "D",
        text: "Mengerjakan dua laporan audit milik sendiri sampai tuntas sempurna dan membiarkan dua berkas milik rekan terbengkalai hingga ia sembuh.",
      },
      {
        key: "E",
        text: "Mengiyakan penugasan atasan di ruang rapat lalu melimpahkan sebagian analisis tersebut secara diam-diam kepada pegawai magang.",
      },
    ],
    tkpScores: { A: 5, B: 2, C: 1, D: 4, E: 3 },
    explanation:
      "Opsi A (5): menunjukkan kesiapan memikul tanggung jawab darurat organisasi sambil mengelola beban kerja secara profesional melalui penyusunan skala prioritas dan komunikasi transparan kapasitas kerja bersama atasan. Opsi D (4): menjaga mutu tugas utama sendiri tetapi gagal menopang keberlangsungan tugas mendesak tim. Opsi E (3) melepas kendali mutu pada peserta magang, B (2) tidak kolaboratif, dan C (1) mengorbankan integritas mutu laporan.",
    quickTip:
      "Saat menerima pelimpahan beban kerja darurat, terima dengan sigap lalu komunikasikan peta prioritas realistis bersama atasan tanpa menurunkan mutu.",
    source: "builtin",
  },
  {
    id: "p11-tkp-33",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Seusai proyek pengadaan perangkat jaringan kantor selesai tanpa kendala tahun lalu, perwakilan vendor penyedia datang ke ruang tunggu kantor sambil membawa kotak parsel perangkat elektronik bernilai cukup tinggi dengan dalih hadiah silaturahmi pribadi karena merasa terbantu oleh keramahan komunikasi Anda selama proses administrasi. Sikap profesional yang paling tepat adalah ...",
    options: [
      {
        key: "A",
        text: "Menerima kotak parsel tersebut sementara di ruang tamu lalu memakainya untuk keperluan operasional ruang rapat agar dianggap milik kantor.",
      },
      {
        key: "B",
        text: "Menolak pemberian tersebut secara tegas namun santun dengan menjelaskan aturan larangan gratifikasi terkait jabatan, serta melaporkan upaya pemberian tersebut kepada Unit Pengendalian Gratifikasi (UPG) instansi sesuai prosedur.",
      },
      {
        key: "C",
        text: "Meminta penyedia tersebut mengirimkan parsel langsung ke alamat rumah saja agar tidak menimbulkan kecurigaan rekan sekantor.",
      },
      {
        key: "D",
        text: "Mengambil isinya secara patungan bersama tiga petugas administrasi lain supaya beban tanggung jawabnya terbagi rata.",
      },
      {
        key: "E",
        text: "Menolak pemberian secara kasar di depan umum dan membatalkan hak pembayaran pemeliharaan rutin yang masih berjalan sah sesuai kontrak.",
      },
    ],
    tkpScores: { A: 4, B: 5, C: 1, D: 2, E: 3 },
    explanation:
      "Opsi B (5): menolak gratifikasi berhubungan dengan jabatan secara bermartabat sekaligus menaati pelaporan pengendalian gratifikasi agar independensi profesional tetap terjaga pada pengadaan mendatang. Opsi A (4): berupaya tidak memperkaya diri pribadi tetapi penerimaan langsung dari rekanan tetap berisiko melanggar prosedur pengendalian gratifikasi bila tidak dilaporkan ke UPG/KPK. Opsi E (3) tidak profesional mencampur sikap personal dengan hak kontrak sah, D (2) dan C (1) menerima gratifikasi.",
    quickTip:
      "Tolak pemberian rekanan terkait jabatan secara santun dan tegas, lalu catatkan atau laporkan melalui Unit Pengendalian Gratifikasi.",
    source: "builtin",
  },
  {
    id: "p11-tkp-34",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Melalui kebijakan rotasi pegawai berbasis kebutuhan organisasi, Anda ditugaskan pada jabatan fungsional pengolah data geospasial dan audit basis data yang sangat menuntut keterampilan perangkat lunak pemetaan, padahal latar belakang pendidikan dan pengalaman Anda selama delapan tahun terakhir murni di bidang tata usaha surat-menyurat. Tindakan profesional yang mencerminkan kemauan belajar berkelanjutan adalah ...",
    options: [
      {
        key: "A",
        text: "Mengajukan permohonan pemindahan kembali ke bagian tata usaha lama sebelum mencoba memahami tugas baru satu bulan pun.",
      },
      {
        key: "B",
        text: "Meminta seluruh pekerjaan pengolahan data geospasial diserahkan kepada tenaga kontrak lepas agar Anda cukup menandatangani surat pengantar saja.",
      },
      {
        key: "C",
        text: "Bekerja sebisanya menggunakan metode tabulasi manual lama walaupun hasilnya lambat dan tidak memenuhi standar format peta digital instansi.",
      },
      {
        key: "D",
        text: "Menunggu sampai instansi mengirim surat panggilan diklat tatap muka tahun anggaran berikutnya sambil mengisi waktu kerja dengan tugas ringan.",
      },
      {
        key: "E",
        text: "Menyusun rencana belajar mandiri terstruktur di luar jam pelayanan menggunakan modul resmi, mendaftar pelatihan teknis fungsional yang tersedia, berdiskusi aktif dengan analis senior untuk mempraktikkan proyek kecil, dan menerapkan pengetahuan baru secara bertahap pada tugas rutin.",
      },
    ],
    tkpScores: { A: 2, B: 1, C: 3, D: 4, E: 5 },
    explanation:
      "Opsi E (5): menunjukkan pola pikir bertumbuh (growth mindset) dan komitmen peningkatan kompetensi profesional secara proaktif melalui belajar mandiri, pelatihan formal, serta mentoring praktik. Opsi D (4): bersedia belajar bila difasilitasi resmi namun terlalu pasif menunggu anggaran tahun depan. Opsi C (3) bertahan di zona nyaman, A (2) menghindari tantangan, dan B (1) melepas tanggung jawab jabatan.",
    quickTip:
      "Saat dirotasi ke bidang teknis baru, tunjukkan kemauan belajar mandiri, manfaatkan pelatihan resmi, dan praktikkan bertahap bersama mentor.",
    source: "builtin",
  },
  {
    id: "p11-tkp-35",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Pada minggu terakhir tahun anggaran, rekan satu tim pengadaan mendesak Anda ikut menandatangani berita acara pemeriksaan hasil pekerjaan bahwa 20 unit peladen cadangan sudah terpasang lengkap di gedung arsip, padahal baru 12 unit yang tiba dan rekanan berjanji mengirim 8 unit sisanya pada awal Januari agar anggaran belanja modal tidak hangus. Sikap profesional dan berintegritas Anda adalah ...",
    options: [
      {
        key: "A",
        text: "Menandatangani berita acara penuh hari itu juga dengan meminta rekanan menuliskan surat pernyataan utang pribadi di atas meterai.",
      },
      {
        key: "B",
        text: "Menghilang dari kantor selama dua hari terakhir tahun anggaran agar tugas penandatanganan diserahkan kepada anggota tim lain.",
      },
      {
        key: "C",
        text: "Menolak tegas menandatangani berita acara fiktif atas barang yang belum diterima, mencatat kondisi fisik 12 unit apa adanya dalam laporan pemeriksaan resmi, dan menerapkan mekanisme penyelesaian keterlambatan atau perpanjangan pekerjaan sesuai ketentuan pengadaan barang dan jasa pemerintah yang sah.",
      },
      {
        key: "D",
        text: "Menyetujui penandatanganan penuh dengan syarat vendor bersedia menitipkan uang jaminan tunai di laci meja Anda sampai barang datang.",
      },
      {
        key: "E",
        text: "Mengubah spesifikasi kontrak secara lisan bersama vendor menjadi 12 unit saja tanpa persetujuan pejabat pembuat komitmen dan tanpa mengembalikan selisih dana.",
      },
    ],
    tkpScores: { A: 3, B: 4, C: 5, D: 2, E: 1 },
    explanation:
      "Opsi C (5): memegang teguh profesionalisme pemeriksa barang dan akuntabilitas keuangan negara dengan hanya mengakui kondisi faktual di lapangan serta menempuh skema hukum pengadaan yang sah atas sisa pekerjaan. Opsi B (4): tidak ikut menandatangani dokumen palsu tetapi menghindari kewajiban profesional memberi catatan faktual. Opsi A (3) surat utang pribadi tidak melegalkan pencairan APBN fiktif, D (2) berisiko penyalahgunaan uang titipan, dan E (1) merugikan negara.",
    quickTip:
      "Jangan pernah menandatangani berita acara serah terima atau pemeriksaan atas barang yang belum nyata diterima; ikuti aturan pengadaan atas sisa pekerjaan.",
    source: "builtin",
  },
  {
    id: "p11-tkp-36",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Hasil evaluasi kinerja internal semester ini menempatkan subbagian Anda pada peringkat terbawah untuk indikator kecepatan penyelesaian telaah berkas. Sejumlah rekan satu ruangan langsung menggerutu dan menuduh metode penilaian tim penilai cacat karena volume berkas masuk ke unit Anda jauh lebih padat daripada unit lain. Sikap profesional terbaik Anda adalah ...",
    options: [
      {
        key: "A",
        text: "Menerima hasil evaluasi dengan sikap terbuka tanpa bersikap defensif, mengajak rekan tim membedah data log waktu proses pada tiap tahapan telaah untuk menemukan titik sumbatan nyata, lalu merancang penyederhanaan daftar periksa verifikasi dan usulan penyeimbangan beban kerja berbasis data objektif.",
      },
      {
        key: "B",
        text: "Ikut menulis surat protes keras menolak hasil survei internal dan menuntut tim evaluator meminta maaf secara terbuka.",
      },
      {
        key: "C",
        text: "Mengurangi ketelitian pemeriksaan berkas pada semester berikutnya agar waktu proses menjadi singkat meskipun banyak dokumen salah lolos.",
      },
      {
        key: "D",
        text: "Menyalahkan pegawai junior di subbagian sebagai pihak yang bekerja lambat selama enam bulan terakhir.",
      },
      {
        key: "E",
        text: "Mengabaikan nilai evaluasi tersebut dengan anggapan angka indikator tahunan tidak berdampak langsung pada gaji pokok.",
      },
    ],
    tkpScores: { A: 5, B: 3, C: 2, D: 1, E: 4 },
    explanation:
      "Opsi A (5): menjadikan hasil evaluasi sebagai cermin perbaikan berkelanjutan berbasis analisis data waktu proses dan penyempurnaan prosedur, bukan sekadar keluhan emosional. Opsi E (4): tetap tenang bekerja tanpa memicu konflik namun kehilangan peluang memperbaiki titik lambat proses. Opsi B (3) defensif, C (2) mengorbankan mutu demi kecepatan semu, dan D (1) mencari kambing hitam.",
    quickTip:
      "Tanggapi skor evaluasi rendah dengan menganalisis sumbatan alur kerja dan menyederhanakan daftar periksa secara terukur tanpa mengorbankan mutu.",
    source: "builtin",
  },
  {
    id: "p11-tkp-37",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Ketika melaksanakan tugas pemeriksaan fisik bantuan sarana pertanian di desa pegunungan yang sulit dijangkau, jalur kendaraan roda empat mendadak tertutup material longsor ringan sejak subuh, sementara laporan hasil verifikasi lapangan wajib dikirimkan kepada pimpinan sebelum pukul 17.00 hari ini. Langkah profesional yang paling tepat adalah ...",
    options: [
      {
        key: "A",
        text: "Mengisi daftar periksa inspeksi di warung kopi kecamatan seolah-olah Anda telah melihat fisik alat di gudang desa menggunakan foto lama dari kepala desa.",
      },
      {
        key: "B",
        text: "Langsung berputar arah pulang ke kantor kota dan menulis dalam laporan bahwa kegiatan bantuan di desa tersebut fiktif karena tidak bisa dicapai.",
      },
      {
        key: "C",
        text: "Memaksakan mobil dinas menerobos timbunan tanah basah di tebing curam seorang diri meskipun berisiko tergelincir ke jurang.",
      },
      {
        key: "D",
        text: "Mematikan ponsel dinas hingga keesokan pagi lalu beralasan sinyal di gunung hilang total sehingga tidak sempat melapor.",
      },
      {
        key: "E",
        text: "Mendokumentasikan kondisi longsor secara faktual, berkoordinasi cepat dengan perangkat desa dan petugas lapangan setempat untuk mengetahui alternatif jalan setapak yang aman atau meminta persetujuan pimpinan atas verifikasi berbukti tertanggal dan berkoordinat langsung bila jalur benar-benar terisolasi demi keselamatan.",
      },
    ],
    tkpScores: { A: 1, B: 3, C: 4, D: 2, E: 5 },
    explanation:
      "Opsi E (5): memadukan integritas pelaporan faktual, kegigihan mencari akses aman, koordinasi transparan dengan pimpinan atas kendala alam, dan perlindungan keselamatan diri sesuai standar tugas lapangan. Opsi C (4): berdedikasi tinggi menuntaskan tugas tetapi mengambil risiko keselamatan fisik yang berbahaya. Opsi B (3) menuduh tanpa bukti verifikasi, D (2) lalai komunikasi, dan A (1) memalsukan hasil pemeriksaan.",
    quickTip:
      "Kendala alam saat tugas lapangan ditangani dengan bukti faktual, pencarian jalur aman alternatif, serta koordinasi persetujuan prosedur bersama pimpinan.",
    source: "builtin",
  },
  {
    id: "p11-tkp-38",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-profesionalisme",
    topicName: "Profesionalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Kebijakan tata kelola arsip mewajibkan seluruh 4.500 berkas kontrak kerja sama tiga tahun terakhir selesai dialihmediakan ke arsip digital terindeks dalam waktu enam minggu dengan jumlah staf pengelola hanya empat orang, sedangkan berkas saat ini bercampur acak antara map fisik basah dan berkas pindaian tanpa penamaan baku. Langkah manajemen kerja paling efektif yang Anda rancang adalah ...",
    options: [
      {
        key: "A",
        text: "Langsung memindai seluruh tumpukan map tanpa mengurutkannya dahulu dan menamai seluruh berkas dengan nomor urut acak agar cepat selesai.",
      },
      {
        key: "B",
        text: "Merumuskan konvensi penamaan berkas dan indeks kategori baku bersama tim, mengelompokkan arsip menurut tahun dan prioritas dokumen aktif, membagi kuota target harian yang terukur untuk tiap anggota tim, dan memantau capaian harian lewat lembar kendali bersama hingga rampung tepat waktu.",
      },
      {
        key: "C",
        text: "Mengusulkan kepada pimpinan agar target enam minggu diundur menjadi satu tahun penuh tanpa mencoba menyusun pembagian kerja tim.",
      },
      {
        key: "D",
        text: "Menyewa pihak luar tidak terdaftar secara pribadi menggunakan uang iuran staf agar seluruh berkas dikerjakan di luar kantor.",
      },
      {
        key: "E",
        text: "Memilah sendiri semua berkas fisik selama tiga minggu pertama baru mengajak ketiga staf lain memindai secara serentak pada minggu terakhir.",
      },
    ],
    tkpScores: { A: 3, B: 5, C: 2, D: 1, E: 4 },
    explanation:
      "Opsi B (5): menerapkan manajemen proyek arsip yang rapi mulai dari standardisasi penamaan (mencegah kerja ulang pencarian), prioritisasi dokumen aktif, pembagian kuota realistis, dan pemantauan progres terukur. Opsi E (4): mencoba menata alur kerja dahulu tetapi tidak memberdayakan tim secara paralel sejak hari pertama. Opsi A (3) menghasilkan arsip digital tak terlacak, C (2) menyerah sebelum mencoba, dan D (1) membocorkan dokumen kontrak ke pihak luar tak resmi.",
    quickTip:
      "Target kerja volume besar dan tenggat ketat dicapai dengan membakukan standar kerja di awal, memprioritaskan kategori, dan memantau kuota harian tim.",
    source: "builtin",
  },

  // 39-45: Anti Radikalisme (Fokus Radikalisme Ruang Siber & Misinformasi Terorganisasi)
  // Skor 5 distribusi blok ini: A, C, D, E, B, C, A
  {
    id: "p11-tkp-39",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-anti-radikalisme",
    topicName: "Anti Radikalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Dalam grup percakapan resmi lintas satuan kerja instansi, seorang anggota mulai rutin membagikan tautan kanal video anonim yang menuding konstitusi Indonesia sebagai sistem sesat serta mengajak aparatur sipil negara melakukan sabotase halus dengan menolak hadir pada upacara kebangsaan secara diam-diam. Sikap tegas dan bijak yang Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Tidak meneruskan tautan tersebut, menyampaikan tanggapan terukur yang mengingatkan kesetiaan ASN pada Pancasila dan UUD NRI Tahun 1945 di forum sesuai etika, menyimpan bukti tangkapan layar unggahan, dan melaporkannya kepada pengelola grup serta atasan berwenang atau pejabat pembina kepegawaian.",
      },
      {
        key: "B",
        text: "Keluar dari grup percakapan secara diam-diam tanpa melapor atau mengingatkan apa pun agar terhindar dari gesekan dengan pengirim tautan.",
      },
      {
        key: "C",
        text: "Membuka video tersebut lalu menyebarkannya ke grup keluarga untuk menanyakan pendapat anggota keluarga besar tentang isinya.",
      },
      {
        key: "D",
        text: "Membalas pesan di grup menggunakan kata-kata umpatan kasar sambil menuduh pengirimnya pasti terlibat jaringan teroris bersenjata.",
      },
      {
        key: "E",
        text: "Mendiamkan pesan tersebut selama beberapa bulan dengan alasan setiap ASN berhak membaca materi apa saja di luar jam pelayanan.",
      },
    ],
    tkpScores: { A: 5, B: 4, C: 1, D: 3, E: 2 },
    explanation:
      "Opsi A (5): memutus rantai penyebaran paham anti-konstitusi di kanal dinas, meneguhkan etika kesetiaan ASN secara santun, dan melaporkan secara berjenjang berbekal bukti objektif. Opsi B (4): menolak terlibat dalam penyebaran konten tetapi membiarkan rekan kerja lain di grup terus terpapar tanpa pencegahan berwenang. Opsi D (3) memicu kegaduhan tanpa prosedur pelaporan sah, E (2) membiarkan indoktrinasi, dan C (1) justru memperluas jangkauan propaganda radikal.",
    quickTip:
      "Bila muncul propaganda anti-Pancasila di grup kerja ASN, jangan sebarkan ulang, teguhkan sikap konstitusional santun, dan laporkan berjenjang dengan bukti.",
    source: "builtin",
  },
  {
    id: "p11-tkp-40",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-anti-radikalisme",
    topicName: "Anti Radikalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Saat bertugas mengelola kanal media sosial resmi pemerintah daerah, Anda mendeteksi serangan puluhan akun baru berpola seragam yang membanjiri kolom komentar dengan narasi terorganisasi bahwa program digitalisasi data warga dan imunisasi daerah merupakan konspirasi menindas kelompok keagamaan tertentu serta menyerukan perlawanan terbuka terhadap aparatur desa. Langkah penanganan paling tepat Anda adalah ...",
    options: [
      {
        key: "A",
        text: "Menghapus seluruh unggahan program pemerintah daerah agar kolom komentar berhenti diserbu akun-akun tersebut.",
      },
      {
        key: "B",
        text: "Berdebat emosional membalas komentar akun anonim satu per satu hingga larut malam menggunakan akun pribadi Anda.",
      },
      {
        key: "C",
        text: "Mendokumentasikan pola akun terkoordinasi dan isi misinformasi sebagai bukti, menerbitkan klarifikasi faktual ringkas berlandaskan sumber resmi yang mudah diverifikasi masyarakat, melibatkan tokoh masyarakat kredibel dalam komunikasi publik, dan melaporkan kampanye disinformasi terorganisasi tersebut ke tim komunikasi pimpinan serta pengelola platform.",
      },
      {
        key: "D",
        text: "Menutup permanen seluruh akun media sosial resmi pemerintah daerah sampai masa tugas Anda berakhir.",
      },
      {
        key: "E",
        text: "Membiarkan seluruh komentar provokatif tersebut terpampang tanpa klarifikasi apa pun dengan dalih warga dapat menilai sendiri.",
      },
    ],
    tkpScores: { A: 2, B: 3, C: 5, D: 1, E: 4 },
    explanation:
      "Opsi C (5): mematahkan misinformasi terorganisasi secara terukur dengan dokumentasi bukti jaringan akun, klarifikasi publik faktual yang menyejukkan, kolaborasi tokoh tepercaya, dan eskalasi pelaporan platform/instansi. Opsi E (4): tidak terpancing emosi tetapi membiarkan warga awam terhasut narasi hasutan kebencian tanpa penyeimbang fakta resmi. Opsi B (3) kontraproduktif memperkuat algoritma komentar bot, A (2) dan D (1) melumpuhkan komunikasi publik.",
    quickTip:
      "Lawan misinformasi terorganisasi dengan dokumentasi pola akun, klarifikasi faktual cepat bersama tokoh lokal, dan pelaporan platform.",
    source: "builtin",
  },
  {
    id: "p11-tkp-41",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-anti-radikalisme",
    topicName: "Anti Radikalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Anda mengamati seorang rekan kerja senior sering mengajak tiga pegawai muda yang baru lolos seleksi masuk untuk mengikuti diskusi tertutup seusai jam kantor, membagikan tautan buku elektronik berisi pembenaran penyerangan terhadap warga berbeda keyakinan atas nama pemurnian ajaran, serta berpesan agar forum itu dirahasiakan dari pimpinan kantor. Sikap kewaspadaan anti radikalisme paling tepat adalah ...",
    options: [
      {
        key: "A",
        text: "Menggelar aksi penggeledahan paksa tas dan ponsel rekan senior tersebut bersama beberapa staf lain di ruang kerja.",
      },
      {
        key: "B",
        text: "Menyebarkan rumor ke seluruh lantai gedung agar tidak ada pegawai lain yang mau bertegur sapa dengan rekan senior tersebut.",
      },
      {
        key: "C",
        text: "Ikut menghadiri diskusi tertutup itu diam-diam untuk menunjukkan rasa setia kawan agar tidak dicurigai oleh kelompok tersebut.",
      },
      {
        key: "D",
        text: "Menghindari tindakan main hakim sendiri maupun fitnah, melakukan pendekatan hangat kepada pegawai muda untuk menguatkan wawasan kebangsaan serta kewaspadaan berpikir kritis, mencatat fakta objektif yang diketahui, dan melaporkannya secara berjenjang kepada pimpinan unit serta tim pembina ASN berwenang.",
      },
      {
        key: "E",
        text: "Tidak melakukan tindakan apa pun selama rekan senior tersebut tetap datang tepat waktu dan menyelesaikan laporan bulanannya.",
      },
    ],
    tkpScores: { A: 2, B: 3, C: 1, D: 5, E: 4 },
    explanation:
      "Opsi D (5): menjaga keseimbangan antara perlindungan rekan muda dari indoktrinasi radikal eksklusif, pencatatan bukti objektif tanpa persekusi pribadi, dan pelaporan resmi berjenjang sesuai mekanisme pembinaan ideologi ASN. Opsi E (4): fokus pada kinerja formal tetapi lengah terhadap proses radikalisasi dini di lingkungan kantor. Opsi B (3) dan A (2) melanggar hukum serta memicu konflik horizontal, C (1) berisiko terseret jaringan tertutup.",
    quickTip:
      "Deteksi dini radikalisme tertutup di kantor dilakukan tanpa main hakim sendiri: lindungi rekan muda secara persuasif dan lapor berjenjang berbekal fakta objektif.",
    source: "builtin",
  },
  {
    id: "p11-tkp-42",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-anti-radikalisme",
    topicName: "Anti Radikalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Seorang rekan mengirimkan tautan situs berita yang alamat domainnya sangat mirip dengan portal resmi pemerintah provinsi (typosquatting), menampilkan berita palsu lengkap dengan logo daerah palsu mengenai rencana penggusuran rumah ibadah kelompok tertentu yang memicu ajakan aksi massa akhir pekan ini. Tindakan paling sigap dan tepat Anda adalah ...",
    options: [
      {
        key: "A",
        text: "Menyimpan tautan tersebut dan menunggu sampai akhir pekan tiba guna melihat apakah benar ada kerumunan massa yang berkumpul.",
      },
      {
        key: "B",
        text: "Membagikan tautan situs palsu itu ke beberapa grup komunitas daerah sambil bertanya apakah berita penggusuran tersebut benar.",
      },
      {
        key: "C",
        text: "Menghapus pesan dari rekan tanpa memberi penjelasan karena menganggap hoaks politik bukan tanggung jawab aparatur teknis.",
      },
      {
        key: "D",
        text: "Membalas singkat kepada pengirim bahwa berita itu meragukan lalu melanjutkan tugas rutin tanpa meneruskan peringatan ke pimpinan.",
      },
      {
        key: "E",
        text: "Segera memverifikasi ketidakbenaran isu kepada pejabat terkait, memutus penyebaran tautan dengan mengedukasi pengirim bahwa domain tersebut situs tiruan, melaporkan temuan domain palsu serta muatan provokasi ke CSIRT daerah, dinas kominfo, dan aparat penegak hukum untuk pemblokiran cepat, serta mendukung penerbitan siaran bantahan resmi.",
      },
    ],
    tkpScores: { A: 1, B: 2, C: 3, D: 4, E: 5 },
    explanation:
      "Opsi E (5): bertindak cepat memutus rantai hoaks pemecah belah SARA dengan verifikasi sumber resmi, edukasi domain tiruan (typosquatting), eskalasi pemblokiran domain ke CSIRT/penegak hukum, dan dorongan siaran bantahan publik sebelum aksi massa terjadi. Opsi D (4): mencegah penyebaran di tingkat pengirim tetapi tidak menggerakkan penindakan situs palsu yang masih beredar luas. Opsi C (3) abai, B (2) ikut menyebarkan tautan hoaks, dan A (1) membiarkan provokasi konflik.",
    quickTip:
      "Hadapi domain berita tiruan pemprovokasi konflik SARA dengan verifikasi cepat, jangan sebarkan tautannya, lapor ke CSIRT/kominfo/aparat, dan terbitkan bantahan resmi.",
    source: "builtin",
  },
  {
    id: "p11-tkp-43",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-anti-radikalisme",
    topicName: "Anti Radikalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Dalam rapat finalisasi modul literasi siber untuk siswa SMA di daerah rawan gesekan sosial, seorang narasumber eksternal menyelipkan salindia materi yang melabeli kelompok masyarakat penganut tradisi budaya lokal tertentu sebagai musuh kemurnian negara yang tidak layak dilibatkan dalam ruang publik digital. Sikap tegas Anda sebagai anggota tim penyusun instansi pemerintah adalah ...",
    options: [
      {
        key: "A",
        text: "Membiarkan salindia tersebut tetap tercetak di modul karena narasumber tersebut memiliki gelar akademik tinggi dan banyak pengikut media sosial.",
      },
      {
        key: "B",
        text: "Menolak secara santun tetapi tegas masuknya muatan stigmatisasi intoleran dalam program pemerintah, menegaskan rujukan wajib pada nilai Pancasila, UUD 1945, dan Bhinneka Tunggal Ika, serta meminta revisi materi menjadi penguatan berpikir kritis digital dan toleransi kebhinekaan sebelum modul disahkan.",
      },
      {
        key: "C",
        text: "Mengubah sedikit istilah kata 'musuh' menjadi 'kurang sesuai' agar kalimatnya terdengar halus tanpa menghapus inti pelabelan eksklusifnya.",
      },
      {
        key: "D",
        text: "Menghapus bagian itu diam-diam saat proses tata letak cetak berlangsung tanpa membicarakannya dalam keputusan resmi rapat tim.",
      },
      {
        key: "E",
        text: "Mengizinkan materi tersebut disampaikan secara lisan saja di kelas dengan syarat tidak ditulis di buku modul cetakan dinas.",
      },
    ],
    tkpScores: { A: 1, B: 5, C: 3, D: 4, E: 2 },
    explanation:
      "Opsi B (5): menjaga marwah program literasi publik tetap berdiri di atas nilai Pancasila dan Bhinneka Tunggal Ika melalui penolakan terbuka namun santun atas intoleransi serta perbaikan substansi modul sebelum disahkan. Opsi D (4): berhasil mencegah pencetakan materi berbahaya namun kurang mengedepankan ketegasan prinsip bersama tim dan narasumber di forum rapat. Opsi C (3) tetap meloloskan intoleransi halus, E (2) membiarkan indoktrinasi lisan di sekolah, dan A (1) tunduk pada intoleransi.",
    quickTip:
      "Program literasi resmi pemerintah harus bersih dari stigmatisasi intoleran; tolak dengan tegas dan santun berbasis nilai Bhinneka Tunggal Ika sebelum disahkan.",
    source: "builtin",
  },
  {
    id: "p11-tkp-44",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-anti-radikalisme",
    topicName: "Anti Radikalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Di grup percakapan keluarga besar, seorang kerabat menyebarkan potongan video rekayasa kecerdasan buatan (deepfake) yang menuduh seorang tokoh lintas agama menghina keyakinan tertentu disertai ajakan menggeruduk rumah tokoh tersebut malam ini. Langkah bijak yang paling tepat Anda lakukan adalah ...",
    options: [
      {
        key: "A",
        text: "Meninggalkan pesan tanpa komentar karena menghindari perdebatan sensitif dengan kerabat yang lebih tua.",
      },
      {
        key: "B",
        text: "Membagikan ulang video tersebut ke grup warga kompleks agar tetangga ikut berjaga apabila terjadi keributan malam nanti.",
      },
      {
        key: "C",
        text: "Segera menyampaikan klarifikasi bernada tenang beserta fakta hasil cek keaslian video rekayasa tersebut, mengingatkan keluarga agar tidak terprovokasi tindakan main hakim sendiri yang melanggar hukum dan merusak kerukunan, serta melaporkan unggahan provokatif beserta sumber aslinya ke kanal aduan konten digital resmi.",
      },
      {
        key: "D",
        text: "Membalas di grup keluarga bahwa tokoh tersebut memang pernah berpolemik dahulu sehingga wajar bila sebagian warga marah.",
      },
      {
        key: "E",
        text: "Menegur keras kerabat dengan memanggilnya penyebar fitnah bodoh lalu memblokir seluruh nomor kontak anggota keluarga besar.",
      },
    ],
    tkpScores: { A: 4, B: 1, C: 5, D: 2, E: 3 },
    explanation:
      "Opsi C (5): mematahkan bahaya ajakan kekerasan berbasis deepfake dengan komunikasi sejuk di lingkup keluarga, edukasi cek fakta, pencegahan aksi main hakim sendiri, dan pelaporan ke kanal aduan konten resmi. Opsi A (4): tidak menyebarkan hoaks tetapi gagal mencegah kemungkinan kerabat ikut terprovokasi aksi persekusi malam itu. Opsi E (3) memutus silaturahmi tanpa edukasi efektif, D (2) membenarkan kemarahan atas konten palsu, dan B (1) memperluas kepanikan dan hasutan.",
    quickTip:
      "Saat video rekayasa deepfake memicu ajakan persekusi di grup keluarga, sampaikan cek fakta dengan tenang, cegah tindakan melanggar hukum, dan laporkan ke kanal aduan resmi.",
    source: "builtin",
  },
  {
    id: "p11-tkp-45",
    packId: "pack-11-skd-2026",
    subtest: "TKP",
    topicId: "tkp-anti-radikalisme",
    topicName: "Anti Radikalisme",
    difficulty: "sangat_sulit",
    prompt:
      "Saat bertugas sebagai tim verifikasi rekrutmen fasilitator program literasi digital daerah, Anda menemukan rekam jejak digital terbuka milik salah satu kandidat nilai tertinggi yang secara konsisten memuji aksi serangan bom kelompok teroris sebagai tindakan heroik dan menyerukan pembubaran Negara Kesatuan Republik Indonesia. Tindakan paling tepat yang Anda ambil adalah ...",
    options: [
      {
        key: "A",
        text: "Mengumpulkan dan memverifikasi keaslian jejak digital tersebut secara objektif sesuai kewenangan tim seleksi, menyusun catatan resmi berlampir bukti, dan menyampaikannya kepada ketua panitia seleksi serta pimpinan instansi untuk dilakukan pendalaman penelusuran kesetiaan pada Pancasila dan NKRI sebelum penetapan kelulusan.",
      },
      {
        key: "B",
        text: "Meloloskan kandidat tersebut karena nilai tes tulis literasi digitalnya menempati peringkat pertama dan masalah ideologi dianggap urusan pribadi.",
      },
      {
        key: "C",
        text: "Mengunggah langsung foto profil kandidat dan tangkapan layar akunnya ke media sosial pribadi Anda agar masyarakat menghakiminya sebelum pengumuman resmi.",
      },
      {
        key: "D",
        text: "Mencoret nama kandidat secara diam-diam tanpa menyertakan berita acara atau bukti verifikasi apa pun kepada panitia seleksi.",
      },
      {
        key: "E",
        text: "Mengirimkan pesan ancaman anonim kepada kandidat agar mengundurkan diri sendiri supaya panitia tidak perlu membuat laporan pemeriksaan.",
      },
    ],
    tkpScores: { A: 5, B: 1, C: 2, D: 4, E: 3 },
    explanation:
      "Opsi A (5): menjalankan pengamanan ideologi lembaga negara secara profesional, objektif, dan akuntabel melalui verifikasi bukti sah dan pelaporan ke panitia seleksi berwenang. Opsi D (4): mencegah kandidat berpaham ekstrem lolos tetapi prosedur sepihak tanpa berita acara dapat menimbulkan sengketa administrasi. Opsi E (3) tidak profesional, C (2) main hakim sendiri di ruang publik, dan B (1) meloloskan penyebar ekstremisme ke program edukasi publik negara.",
    quickTip:
      "Temuan rekam jejak dukungan terorisme atau penolakan NKRI pada kandidat seleksi wajib diverifikasi objektif dan dilaporkan resmi ke panitia seleksi sebelum pengangkatan.",
    source: "builtin",
  },
];
