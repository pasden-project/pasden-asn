import { buildDeterministicTiuBlock } from "../../lib/tiuPackBuilder";
import { Difficulty, ExamPack, Question } from "../../types/cat";
import { HOTS_PACK2_QUESTIONS } from "./hots-pack2";
import { PACK02_TEXT_QUESTIONS } from "./packs/pack02-text";
import { PACK03_TEXT_QUESTIONS } from "./packs/pack03-text";
import { PACK04_TEXT_QUESTIONS } from "./packs/pack04-text";
import { PACK05_TEXT_QUESTIONS } from "./packs/pack05-text";
import { PACK06_TEXT_QUESTIONS } from "./packs/pack06-text";
import { PACK07_TEXT_QUESTIONS } from "./packs/pack07-text";
import { PACK08_TEXT_QUESTIONS } from "./packs/pack08-text";
import { PACK09_TEXT_QUESTIONS } from "./packs/pack09-text";
import { PACK10_TEXT_QUESTIONS } from "./packs/pack10-text";
import { PACK11_TEXT_QUESTIONS } from "./packs/pack11-text";
import { PACK12_TEXT_QUESTIONS } from "./packs/pack12-text";
import { PACK13_TEXT_QUESTIONS } from "./packs/pack13-text";
import { TIU_PACK1_QUESTIONS } from "./tiu-pack1";
import { TKP_PACK1_QUESTIONS } from "./tkp-pack1";
import { TWK_PACK1_QUESTIONS } from "./twk-pack1";

/**
 * Merakit satu paket SKD penuh (110 soal) berurutan standar BKN:
 * 30 TWK -> 10 TIU Verbal + 25 TIU Numerik/Figural -> 45 TKP.
 */
function assembleFullPack(
  packNum: number,
  level: Difficulty,
  textQuestions: Question[]
): Question[] {
  const twk = textQuestions.filter((q) => q.subtest === "TWK");
  const tiuVerbal = textQuestions.filter((q) => q.subtest === "TIU");
  const tiuNonVerbal = buildDeterministicTiuBlock(packNum, level);
  const tkp = textQuestions.filter((q) => q.subtest === "TKP");
  return [...twk, ...tiuVerbal, ...tiuNonVerbal, ...tkp];
}

function makePackEntry(params: {
  id: string;
  title: string;
  subtitle: string;
  level: Difficulty;
  difficultyLabel: string;
  questions: Question[];
  durationMinutes?: number;
  isFullStandard?: boolean;
}): { pack: ExamPack; questions: Question[] } {
  const {
    id,
    title,
    subtitle,
    level,
    difficultyLabel,
    questions,
    durationMinutes = 100,
    isFullStandard = true,
  } = params;

  return {
    pack: {
      id,
      title,
      subtitle,
      level,
      difficultyLabel,
      durationMinutes,
      questionCount: questions.length,
      breakdown: {
        TWK: questions.filter((q) => q.subtest === "TWK").length,
        TIU: questions.filter((q) => q.subtest === "TIU").length,
        TKP: questions.filter((q) => q.subtest === "TKP").length,
      },
      isFullStandard,
    },
    questions,
  };
}

export const PACK1_QUESTIONS: Question[] = [
  ...TWK_PACK1_QUESTIONS,
  ...TIU_PACK1_QUESTIONS,
  ...TKP_PACK1_QUESTIONS,
];

export const PACK2_QUESTIONS: Question[] = HOTS_PACK2_QUESTIONS;

interface PackSpec {
  packNum: number;
  title: string;
  subtitle: string;
  level: Difficulty;
  difficultyLabel: string;
  textQuestions: Question[];
}

const GENERATED_PACK_SPECS: PackSpec[] = [
  {
    packNum: 2,
    title: "Paket 2: Simulasi SKD Reguler 2",
    subtitle: "Latihan komprehensif 110 soal standar dengan fokus konstitusi, deret, perbandingan kuantitatif, dan pelayanan dasar.",
    level: "reguler",
    difficultyLabel: "Reguler",
    textQuestions: PACK02_TEXT_QUESTIONS,
  },
  {
    packNum: 3,
    title: "Paket 3: Simulasi SKD Reguler 3",
    subtitle: "Paket simulasi penuh untuk mengasah konsistensi EYD V, silogisme dasar, aritmetika sosial, dan etika jejaring kerja.",
    level: "reguler",
    difficultyLabel: "Reguler",
    textQuestions: PACK03_TEXT_QUESTIONS,
  },
  {
    packNum: 4,
    title: "Paket 4: Simulasi SKD Reguler 4",
    subtitle: "Simulasi 110 soal yang menguji wawasan bela negara, penalaran tabel layanan, serta sikap adaptif sosial budaya.",
    level: "reguler",
    difficultyLabel: "Reguler",
    textQuestions: PACK04_TEXT_QUESTIONS,
  },
  {
    packNum: 5,
    title: "Paket 5: Simulasi SKD Reguler 5",
    subtitle: "Pemantapan paket reguler dengan variasi soal integritas ASN, figural serial, dan kecakapan digital pemerintahan.",
    level: "reguler",
    difficultyLabel: "Reguler",
    textQuestions: PACK05_TEXT_QUESTIONS,
  },
  {
    packNum: 6,
    title: "Paket 6: Simulasi SKD Level Sulit 1",
    subtitle: "Transisi ke tingkat sulit dengan studi kasus pasal UUD 1945, analitis bertingkat, dan dilema konflik kepentingan.",
    level: "sulit",
    difficultyLabel: "Level Sulit",
    textQuestions: PACK06_TEXT_QUESTIONS,
  },
  {
    packNum: 7,
    title: "Paket 7: Simulasi SKD Level Sulit 2",
    subtitle: "Menguji ketelitian silogisme negasi, penalaran induktif 2026, grafik berhitung cepat, serta prioritas layanan kelompok rentan.",
    level: "sulit",
    difficultyLabel: "Level Sulit",
    textQuestions: PACK07_TEXT_QUESTIONS,
  },
  {
    packNum: 8,
    title: "Paket 8: Simulasi SKD Level Sulit 3",
    subtitle: "Simulasi tekanan tinggi mencakup tata naskah dinas EYD V, matriks figural ganda, dan profesionalisme kerja di bawah tenggat.",
    level: "sulit",
    difficultyLabel: "Level Sulit",
    textQuestions: PACK08_TEXT_QUESTIONS,
  },
  {
    packNum: 9,
    title: "Paket 9: Simulasi SKD Level Sulit 4",
    subtitle: "Paket level sulit akhir dengan kombinasi otonomi daerah, deret dua larik kompleks, dan mitigasi disinformasi di instansi.",
    level: "sulit",
    difficultyLabel: "Level Sulit",
    textQuestions: PACK09_TEXT_QUESTIONS,
  },
  {
    packNum: 10,
    title: "Paket 10: Simulasi SKD Sangat Sulit 1",
    subtitle: "Tingkat lanjut HOTS berfokus pada netralitas UU ASN 20/2023, perbandingan non-linear, dan skenario keamanan siber instansi.",
    level: "sangat_sulit",
    difficultyLabel: "Sangat Sulit",
    textQuestions: PACK10_TEXT_QUESTIONS,
  },
  {
    packNum: 11,
    title: "Paket 11: Simulasi SKD Sangat Sulit 2",
    subtitle: "Ujian ketahanan fokus melalui kasus sengketa kewenangan lembaga, analitis jadwal multi-syarat, dan deteksi anti-radikalisme.",
    level: "sangat_sulit",
    difficultyLabel: "Sangat Sulit",
    textQuestions: PACK11_TEXT_QUESTIONS,
  },
  {
    packNum: 12,
    title: "Paket 12: Simulasi SKD Sangat Sulit 3",
    subtitle: "Tantangan penalaran induktif tingkat tinggi, matriks inversi tiga atribut, serta dilema akuntabilitas anggaran dan layanan publik.",
    level: "sangat_sulit",
    difficultyLabel: "Sangat Sulit",
    textQuestions: PACK12_TEXT_QUESTIONS,
  },
  {
    packNum: 13,
    title: "Paket 13: Simulasi SKD Sangat Sulit 4",
    subtitle: "Simulasi puncak pra-tes CAT dengan soal paling menantang di seluruh 21 topik resmi KepmenPANRB 674/2026.",
    level: "sangat_sulit",
    difficultyLabel: "Sangat Sulit",
    textQuestions: PACK13_TEXT_QUESTIONS,
  },
];

const PACK1_ENTRY = makePackEntry({
  id: "pack-1-skd-2026",
  title: "Paket 1: Simulasi SKD Reguler 1",
  subtitle:
    "Format resmi 110 soal (30 TWK, 35 TIU, 45 TKP) acuan KepmenPANRB 674/2026 termasuk Penalaran Induktif dan Matriks Figural.",
  level: "reguler",
  difficultyLabel: "Reguler",
  questions: PACK1_QUESTIONS,
});

const GENERATED_ENTRIES = GENERATED_PACK_SPECS.map((spec) =>
  makePackEntry({
    id: `pack-${spec.packNum}-skd-2026`,
    title: spec.title,
    subtitle: spec.subtitle,
    level: spec.level,
    difficultyLabel: spec.difficultyLabel,
    questions: assembleFullPack(spec.packNum, spec.level, spec.textQuestions),
  })
);

const ALL_FULL_ENTRIES = [PACK1_ENTRY, ...GENERATED_ENTRIES];

const BONUS_HOTS_ENTRY = makePackEntry({
  id: "pack-2-hots-2026",
  title: "Bonus HOTS: Mini Tryout Intensif (45 Soal)",
  subtitle:
    "Kumpulan soal studi kasus pasal, silogisme negasi ganda, tabel multi-variabel, matriks figural ganda, dan dilema etika ASN.",
  level: "sangat_sulit",
  difficultyLabel: "Sulit & Sangat Sulit",
  questions: PACK2_QUESTIONS,
  durationMinutes: 42,
  isFullStandard: false,
});

export const FULL_STANDARD_PACKS: ExamPack[] = ALL_FULL_ENTRIES.map((e) => e.pack);

export const BONUS_HOTS_PACK: ExamPack = BONUS_HOTS_ENTRY.pack;

export const BUILT_IN_PACKS: ExamPack[] = [...FULL_STANDARD_PACKS, BONUS_HOTS_PACK];

export const STANDARD_PACK_QUESTIONS: Question[] = ALL_FULL_ENTRIES.flatMap(
  (e) => e.questions
);

export const BUILT_IN_QUESTIONS: Question[] = [
  ...STANDARD_PACK_QUESTIONS,
  ...PACK2_QUESTIONS,
];

const PACK_QUESTIONS_MAP = new Map<string, Question[]>([
  ...ALL_FULL_ENTRIES.map((e) => [e.pack.id, e.questions] as const),
  [BONUS_HOTS_ENTRY.pack.id, BONUS_HOTS_ENTRY.questions],
]);

export function getPackById(packId: string): ExamPack | undefined {
  return BUILT_IN_PACKS.find((p) => p.id === packId);
}

export function getPackQuestions(packId: string, customQuestions: Question[] = []): Question[] {
  const matched = PACK_QUESTIONS_MAP.get(packId);
  if (matched) return matched;
  return [...BUILT_IN_QUESTIONS, ...customQuestions];
}

export function getAllQuestions(customQuestions: Question[] = []): Question[] {
  return [...BUILT_IN_QUESTIONS, ...customQuestions];
}

export const HOME_SAMPLE_QUESTION: Question =
  TIU_PACK1_QUESTIONS.find((q) => q.id === "p1-tiu-22") ?? TIU_PACK1_QUESTIONS[0];
