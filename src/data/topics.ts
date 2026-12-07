import { TopicInfo } from "../types/cat";

export const TOPICS: TopicInfo[] = [
  // TWK (5 Topik)
  {
    id: "twk-nasionalisme",
    subtest: "TWK",
    name: "Nasionalisme",
    description:
      "Mewujudkan kepentingan nasional melalui cita-cita dan tujuan yang sama dengan tetap mempertahankan identitas nasional.",
  },
  {
    id: "twk-integritas",
    subtest: "TWK",
    name: "Integritas",
    description:
      "Menjunjung tinggi kejujuran, ketangguhan, komitmen, dan konsistensi sebagai satu kesatuan sikap dan perilaku antikorupsi.",
  },
  {
    id: "twk-bela-negara",
    subtest: "TWK",
    name: "Bela Negara",
    description:
      "Peran aktif dalam mempertahankan eksistensi bangsa dan negara berdasarkan nilai dasar bela negara.",
  },
  {
    id: "twk-konsensus",
    subtest: "TWK",
    name: "Empat Konsensus Kebangsaan",
    description:
      "Penerapan Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika dalam kehidupan berbangsa dan bernegara.",
  },
  {
    id: "twk-bahasa",
    subtest: "TWK",
    name: "Bahasa Indonesia",
    description:
      "Penggunaan bahasa Indonesia yang baik dan benar sesuai kaidah EYD V untuk memahami, mengevaluasi, dan menyusun informasi.",
  },

  // TIU (10 Topik: 3 Verbal, 4 Numerik, 3 Figural)
  {
    id: "tiu-silogisme",
    subtest: "TIU",
    group: "Verbal",
    name: "Verbal: Silogisme",
    description:
      "Penarikan kesimpulan deduktif yang pasti benar dari premis-premis tanpa menambah asumsi di luar teks.",
  },
  {
    id: "tiu-induktif",
    subtest: "TIU",
    group: "Verbal",
    name: "Verbal: Penalaran Induktif",
    description:
      "Mengidentifikasi pola, tren, atau prinsip umum dari serangkaian fakta untuk merumuskan generalisasi atau perkiraan paling berpeluang benar.",
    isNew2026: true,
  },
  {
    id: "tiu-analitis",
    subtest: "TIU",
    group: "Verbal",
    name: "Verbal: Analitis",
    description:
      "Mengurai hubungan antar variabel, posisi, urutan, atau jadwal untuk menentukan kombinasi keputusan yang valid.",
  },
  {
    id: "tiu-berhitung",
    subtest: "TIU",
    group: "Numerik",
    name: "Numerik: Berhitung Cepat",
    description:
      "Operasi hitung bilangan bulat, pecahan, persen, akar, pangkat, dan penyederhanaan aljabar.",
  },
  {
    id: "tiu-deret-angka",
    subtest: "TIU",
    group: "Numerik",
    name: "Numerik: Deret Angka",
    description:
      "Menemukan pola hubungan aritmetika, geometri, tingkat ganda, atau larik selang-seling pada barisan bilangan.",
  },
  {
    id: "tiu-perbandingan-kuantitatif",
    subtest: "TIU",
    group: "Numerik",
    name: "Numerik: Perbandingan Kuantitatif",
    description:
      "Menarik kesimpulan hubungan kuantitas dua variabel (X dan Y) atau perbandingan senilai dan berbalik nilai.",
  },
  {
    id: "tiu-soal-cerita",
    subtest: "TIU",
    group: "Numerik",
    name: "Numerik: Soal Cerita & Tabel",
    description:
      "Analisis kuantitatif berbasis soal cerita, laju kerja, kecepatan, atau tabel data statistik.",
  },
  {
    id: "tiu-figural-serial",
    subtest: "TIU",
    group: "Figural",
    name: "Figural: Serial",
    description:
      "Menentukan gambar lanjutan dari deretan transformasi rotasi, pergeseran, dan perubahan elemen.",
  },
  {
    id: "tiu-figural-analogi",
    subtest: "TIU",
    group: "Figural",
    name: "Figural: Analogi Gambar",
    description:
      "Menerapkan pola perubahan pasangan gambar pertama pada gambar kedua.",
  },
  {
    id: "tiu-figural-matriks",
    subtest: "TIU",
    group: "Figural",
    name: "Figural: Penalaran Matriks",
    description:
      "Menemukan gambar pelengkap kisi matriks 3x3 berdasarkan pola baris, kolom, dan rotasi.",
    isNew2026: true,
  },

  // TKP (6 Topik)
  {
    id: "tkp-pelayanan-publik",
    subtest: "TKP",
    name: "Pelayanan Publik",
    description:
      "Sikap ramah, cekatan, solutif, tidak diskriminatif, dan berorientasi perbaikan kualitas layanan kepada masyarakat.",
  },
  {
    id: "tkp-jejaring-kerja",
    subtest: "TKP",
    name: "Jejaring Kerja",
    description:
      "Membangun kolaborasi lintas unit atau eksternal, berbagi informasi konstruktif, dan menjaga koordinasi tim.",
  },
  {
    id: "tkp-sosial-budaya",
    subtest: "TKP",
    name: "Sosial Budaya",
    description:
      "Beradaptasi secara santun dalam masyarakat majemuk serta menghargai keragaman budaya dan pendapat.",
  },
  {
    id: "tkp-tik",
    subtest: "TKP",
    name: "Adaptasi TIK",
    description:
      "Memanfaatkan teknologi informasi secara cepat, tepat, aman, dan etis untuk mendukung kinerja birokrasi.",
  },
  {
    id: "tkp-profesionalisme",
    subtest: "TKP",
    name: "Profesionalisme",
    description:
      "Mengutamakan tanggung jawab, akuntabilitas, integritas tugas, dan pengendalian emosi saat bekerja di bawah tekanan.",
  },
  {
    id: "tkp-anti-radikalisme",
    subtest: "TKP",
    name: "Anti Radikalisme",
    description:
      "Menolak kekerasan, intoleransi, serta pemaksaan kehendak, dan menjaga kesetiaan pada ideologi Pancasila serta NKRI.",
  },
];

export function getTopicById(id: string): TopicInfo | undefined {
  return TOPICS.find((t) => t.id === id);
}
