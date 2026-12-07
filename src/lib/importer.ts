import { TOPICS } from "../data/topics";
import {
  Difficulty,
  OPTION_KEYS,
  OptionKey,
  Question,
  QuestionOption,
  Subtest,
} from "../types/cat";

export interface ImportResult {
  questions: Question[];
  errors: string[];
}

const VALID_SUBTESTS = new Set<Subtest>(["TWK", "TIU", "TKP"]);
const VALID_DIFFICULTIES = new Set<Difficulty>(["reguler", "sulit", "sangat_sulit"]);

function resolveTopic(subtest: Subtest, rawTopicId?: string): { topicId: string; topicName: string } {
  const match = TOPICS.find((t) => t.id === rawTopicId);
  if (match) return { topicId: match.id, topicName: match.name };
  const fallback = TOPICS.find((t) => t.subtest === subtest) ?? TOPICS[0];
  return { topicId: fallback.id, topicName: fallback.name };
}

function normalizeQuestionRecord(raw: Record<string, unknown>, rowLabel: string): {
  question?: Question;
  error?: string;
} {
  const subtest = String(raw.subtest ?? "").trim().toUpperCase() as Subtest;
  if (!VALID_SUBTESTS.has(subtest)) {
    return { error: `${rowLabel}: subtest harus TWK, TIU, atau TKP.` };
  }

  const prompt = String(raw.prompt ?? "").trim();
  if (!prompt) {
    return { error: `${rowLabel}: teks pertanyaan (prompt) wajib diisi.` };
  }

  const diffRaw = String(raw.difficulty ?? "reguler").trim().toLowerCase() as Difficulty;
  const difficulty: Difficulty = VALID_DIFFICULTIES.has(diffRaw) ? diffRaw : "reguler";

  const options: QuestionOption[] = [];
  if (Array.isArray(raw.options)) {
    for (const k of OPTION_KEYS) {
      const found = raw.options.find(
        (o) => typeof o === "object" && o !== null && (o as Record<string, unknown>).key === k
      ) as Record<string, unknown> | undefined;
      const text = String(found?.text ?? "").trim();
      if (!text) return { error: `${rowLabel}: opsi ${k} tidak boleh kosong.` };
      options.push({ key: k, text });
    }
  } else {
    for (const k of OPTION_KEYS) {
      const text = String(raw[`option${k}`] ?? raw[k.toLowerCase()] ?? "").trim();
      if (!text) return { error: `${rowLabel}: kolom opsi ${k} (option${k}) wajib diisi.` };
      options.push({ key: k, text });
    }
  }

  const explanation = String(raw.explanation ?? "Pembahasan belum diisi.").trim();
  const quickTip = String(raw.quickTip ?? "Periksa kembali kata kunci pada soal.").trim();
  const topic = resolveTopic(subtest, typeof raw.topicId === "string" ? raw.topicId : undefined);
  const id = String(raw.id ?? `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);

  if (subtest === "TKP") {
    let tkpScores: Record<OptionKey, number>;
    if (raw.tkpScores && typeof raw.tkpScores === "object") {
      const map = raw.tkpScores as Record<string, unknown>;
      tkpScores = {
        A: Number(map.A),
        B: Number(map.B),
        C: Number(map.C),
        D: Number(map.D),
        E: Number(map.E),
      };
    } else {
      tkpScores = {
        A: Number(raw.scoreA),
        B: Number(raw.scoreB),
        C: Number(raw.scoreC),
        D: Number(raw.scoreD),
        E: Number(raw.scoreE),
      };
    }

    const vals = Object.values(tkpScores);
    const validSet = new Set(vals);
    const isValidTkp =
      vals.every((v) => Number.isInteger(v) && v >= 1 && v <= 5) && validSet.size === 5;

    if (!isValidTkp) {
      return {
        error: `${rowLabel}: soal TKP harus memiliki bobot unik 1 sampai 5 untuk opsi A, B, C, D, E.`,
      };
    }

    return {
      question: {
        id,
        packId: "pack-custom",
        subtest,
        topicId: topic.topicId,
        topicName: topic.topicName,
        difficulty,
        prompt,
        options,
        tkpScores,
        explanation,
        quickTip,
        source: "custom",
      },
    };
  }

  const correctOption = String(raw.correctOption ?? "").trim().toUpperCase() as OptionKey;
  if (!OPTION_KEYS.includes(correctOption)) {
    return { error: `${rowLabel}: soal ${subtest} wajib memiliki correctOption antara A hingga E.` };
  }

  return {
    question: {
      id,
      packId: "pack-custom",
      subtest,
      topicId: topic.topicId,
      topicName: topic.topicName,
      difficulty,
      prompt,
      options,
      correctOption,
      explanation,
      quickTip,
      source: "custom",
    },
  };
}

export function parseJsonQuestions(text: string): ImportResult {
  try {
    const parsed = JSON.parse(text);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    const questions: Question[] = [];
    const errors: string[] = [];

    arr.forEach((item, index) => {
      if (typeof item !== "object" || item === null) {
        errors.push(`Item #${index + 1}: harus berupa objek JSON.`);
        return;
      }
      const res = normalizeQuestionRecord(item as Record<string, unknown>, `Item #${index + 1}`);
      if (res.error) errors.push(res.error);
      else if (res.question) questions.push(res.question);
    });

    return { questions, errors };
  } catch {
    return { questions: [], errors: ["Teks JSON tidak valid. Periksa tanda kutip dan koma."] };
  }
}

function splitCsvLines(text: string): string[][] {
  const rows: string[][] = [];
  let curRow: string[] = [];
  let curField = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        curField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        curField += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      curRow.push(curField);
      curField = "";
    } else if (ch === "\r" && next === "\n") {
      curRow.push(curField);
      rows.push(curRow);
      curRow = [];
      curField = "";
      i++;
    } else if (ch === "\n") {
      curRow.push(curField);
      rows.push(curRow);
      curRow = [];
      curField = "";
    } else {
      curField += ch;
    }
  }

  if (curField.length > 0 || curRow.length > 0) {
    curRow.push(curField);
    rows.push(curRow);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ""));
}

export function parseCsvQuestions(csvText: string): ImportResult {
  const rows = splitCsvLines(csvText.trim());
  if (rows.length < 2) {
    return {
      questions: [],
      errors: ["CSV minimal harus memiliki 1 baris header dan 1 baris data soal."],
    };
  }

  const headers = rows[0].map((h) => h.trim());
  const questions: Question[] = [];
  const errors: string[] = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const record: Record<string, string> = {};
    headers.forEach((h, idx) => {
      record[h] = row[idx] ?? "";
    });
    const res = normalizeQuestionRecord(record, `Baris ${r + 1}`);
    if (res.error) errors.push(res.error);
    else if (res.question) questions.push(res.question);
  }

  return { questions, errors };
}

export const SAMPLE_JSON_TEMPLATE = JSON.stringify(
  [
    {
      subtest: "TWK",
      topicId: "twk-konsensus",
      difficulty: "reguler",
      prompt: "Contoh soal TWK: Pasal berapa dalam UUD 1945 yang mengatur tentang bendera negara?",
      optionA: "Pasal 35",
      optionB: "Pasal 36",
      optionC: "Pasal 36A",
      optionD: "Pasal 36B",
      optionE: "Pasal 37",
      correctOption: "A",
      explanation: "Pasal 35 UUD 1945 menyatakan Bendera Negara Indonesia ialah Sang Merah Putih.",
      quickTip: "Ingat urutan Bab XV UUD 1945: 35 Bendera, 36 Bahasa, 36A Lambang, 36B Lagu.",
    },
    {
      subtest: "TKP",
      topicId: "tkp-pelayanan-publik",
      difficulty: "reguler",
      prompt: "Contoh soal TKP: Seorang warga lansia kebingungan mengisi formulir digital layanan publik di loket Anda.",
      optionA: "Menyarankan warga meminta bantuan anggota keluarganya.",
      optionB: "Memberikan brosur petunjuk agar dibaca di ruang tunggu.",
      optionC: "Membantu mengisi formulir dengan ramah sambil menjelaskan langkahnya secara perlahan.",
      optionD: "Meminta petugas keamanan untuk mendampingi warga tersebut.",
      optionE: "Menyuruh warga mengantre ulang setelah formulir terisi.",
      scoreA: 3,
      scoreB: 2,
      scoreC: 5,
      scoreD: 4,
      scoreE: 1,
      explanation: "Sikap terbaik pada pelayanan publik adalah membantu langsung secara solutif dan ramah.",
      quickTip: "Pilih sikap yang aktif menyelesaikan kendala pemohon tanpa melempar tanggung jawab.",
    },
  ],
  null,
  2
);

export const SAMPLE_CSV_TEMPLATE = [
  "subtest,topicId,difficulty,prompt,optionA,optionB,optionC,optionD,optionE,correctOption,scoreA,scoreB,scoreC,scoreD,scoreE,explanation,quickTip",
  '"TWK","twk-konsensus","reguler","Pasal UUD 1945 yang menegaskan Bahasa Negara ialah Bahasa Indonesia adalah ...","Pasal 35","Pasal 36","Pasal 36A","Pasal 36B","Pasal 36C","B","","","","","","Pasal 36 UUD 1945 menetapkan Bahasa Negara ialah Bahasa Indonesia.","35 Bendera, 36 Bahasa, 36A Lambang, 36B Lagu."',
].join("\n");
