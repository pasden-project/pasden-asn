export const GENERAL_PASSING_GRADE_TABLE = [
  {
    subtest: "TWK (Tes Wawasan Kebangsaan)",
    questions: 30,
    maxScore: 150,
    passingGrade: 65,
    equivalent: "Minimal 13 jawaban benar",
  },
  {
    subtest: "TIU (Tes Intelegensia Umum)",
    questions: 35,
    maxScore: 175,
    passingGrade: 80,
    equivalent: "Minimal 16 jawaban benar",
  },
  {
    subtest: "TKP (Tes Karakteristik Pribadi)",
    questions: 45,
    maxScore: 225,
    passingGrade: 166,
    equivalent: "Rata-rata 3,69 poin per soal",
  },
];

export const SPECIAL_FORMATION_TABLE = [
  {
    formation: "Lulusan Terbaik (Cumlaude)",
    totalMin: 311,
    tiuMin: 85,
    duration: "100 menit",
    note: "Tidak mensyaratkan ambang batas per subtes TWK maupun TKP secara terpisah.",
  },
  {
    formation: "Diaspora",
    totalMin: 311,
    tiuMin: 85,
    duration: "100 menit",
    note: "Mengikuti syarat nilai kumulatif dan TIU minimal yang sama dengan Cumlaude.",
  },
  {
    formation: "Penyandang Disabilitas",
    totalMin: 286,
    tiuMin: 60,
    duration: "100 menit",
    note: "Untuk pelamar kebutuhan khusus penyandang disabilitas non-netra.",
  },
  {
    formation: "Disabilitas Sensorik Netra",
    totalMin: 286,
    tiuMin: 60,
    duration: "130 menit",
    note: "Pelamar disabilitas netra pada formasi khusus disabilitas mendapat tambahan 30 menit.",
  },
  {
    formation: "Putra/Putri Papua",
    totalMin: 286,
    tiuMin: 60,
    duration: "100 menit",
    note: "Total SKD minimal 286 dan TIU minimal 60.",
  },
  {
    formation: "Olahragawan Berprestasi (Kemenpora)",
    totalMin: "Nilai terendah pelamar pada formasi",
    tiuMin: "-",
    duration: "100 menit",
    note: "Khusus kebutuhan jabatan olahragawan berprestasi.",
  },
];

export const KEDINASAN_COMPARISON_TABLE = [
  { subtest: "TWK", cpns2026: 65, kedinasan2026: 65 },
  { subtest: "TIU", cpns2026: 80, kedinasan2026: 80 },
  { subtest: "TKP", cpns2026: 166, kedinasan2026: 156 },
];

export const SCORING_RULES_NOTES = [
  "TWK dan TIU memberi +5 poin untuk setiap jawaban benar, dan 0 poin untuk jawaban salah atau tidak dijawab (tidak ada sistem pengurangan minus).",
  "TKP memberi skor bertingkat 1 sampai 5 untuk setiap pilihan jawaban yang dipilih, dan 0 poin hanya apabila soal dikosongkan.",
  "Untuk Formasi Umum CPNS (KepmenPANRB 674/2026) dan Sekolah Kedinasan Umum (KepmenPANRB 406/2026), angka 311 (atau 301) bukan syarat kumulatif tunggal: peserta tetap gugur bila salah satu subtes di bawah ambang batas.",
  "Pada pemeringkatan menuju SKB, peserta yang memenuhi nilai ambang batas akan diurutkan berdasarkan nilai total SKD, dan maksimal 3 kali jumlah kebutuhan jabatan berhak mengikuti SKB.",
];
