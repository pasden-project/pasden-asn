import {
  FiguralCell,
  FiguralFill,
  FiguralShape,
  OPTION_KEYS,
  OptionKey,
  Question,
  QuestionOption,
} from "../types/cat";

type Rng = () => number;

function createRng(seed: number): Rng {
  let state = (seed >>> 0) || 123456789;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function randInt(rng: Rng, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function shuffle<T>(arr: readonly T[], rng: Rng): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildNumericOptions(
  correctValue: number,
  candidates: number[],
  formatter: (n: number) => string,
  rng: Rng
): { options: QuestionOption[]; correctOption: OptionKey } {
  const set = new Set<number>([correctValue]);
  for (const c of candidates) {
    if (set.size >= 5) break;
    if (Number.isFinite(c) && c !== correctValue && c > 0) {
      set.add(c);
    }
  }
  let step = 1;
  while (set.size < 5) {
    const alt = correctValue + step * (step % 2 === 0 ? 1 : -1);
    if (alt > 0) set.add(alt);
    step++;
  }
  const ordered = shuffle(Array.from(set).slice(0, 5), rng);
  const correctIndex = ordered.indexOf(correctValue);
  const options: QuestionOption[] = ordered.map((val, idx) => ({
    key: OPTION_KEYS[idx],
    text: formatter(val),
  }));
  return {
    options,
    correctOption: OPTION_KEYS[correctIndex],
  };
}

function generateNumberSeries(idx: number, rng: Rng): Question {
  const kind = idx % 3;
  let seq: number[] = [];
  let ans = 0;
  let explanation = "";
  let quickTip = "";

  if (kind === 0) {
    // Deret bertingkat (selisih naik konstan)
    const start = randInt(rng, 4, 18);
    const d0 = randInt(rng, 2, 6);
    const dd = randInt(rng, 2, 4);
    seq = [start];
    let cur = start;
    let diff = d0;
    for (let i = 0; i < 5; i++) {
      cur += diff;
      seq.push(cur);
      diff += dd;
    }
    ans = cur + diff;
    explanation = `Selisih antar suku berturut-turut adalah +${d0}, +${d0 + dd}, +${d0 + 2 * dd}, +${d0 + 3 * dd}, +${d0 + 4 * dd}. Selisih berikutnya adalah +${diff}, sehingga suku ke-7 = ${cur} + ${diff} = ${ans}.`;
    quickTip = "Cek selisih tingkat 1 lalu selisih tingkat 2 bila lonjakan angka konsisten.";
  } else if (kind === 1) {
    // Deret larik ganda (selang-seling dua pola)
    const a0 = randInt(rng, 5, 20);
    const da = randInt(rng, 3, 7);
    const b0 = randInt(rng, 30, 60);
    const db = randInt(rng, 2, 5);
    seq = [a0, b0, a0 + da, b0 - db, a0 + 2 * da, b0 - 2 * db];
    ans = a0 + 3 * da;
    explanation = `Deret terbagi menjadi dua larik selang-seling. Larik ganjil bertambah +${da} (${a0}, ${a0 + da}, ${a0 + 2 * da}, ...) dan larik genap berkurang -${db}. Suku ke-7 mengikuti larik ganjil: ${a0 + 2 * da} + ${da} = ${ans}.`;
    quickTip = "Bila deret naik lalu turun berulang, langsung lompat per dua suku (indeks 1, 3, 5, 7).";
  } else {
    // Pola kombinasi kali 2 tambah konstan
    const start = randInt(rng, 2, 6);
    const add = randInt(rng, 1, 4);
    seq = [start];
    let cur = start;
    for (let i = 0; i < 4; i++) {
      cur = cur * 2 + add;
      seq.push(cur);
    }
    ans = cur * 2 + add;
    explanation = `Setiap suku dikalikan 2 lalu ditambah ${add}: (${cur} x 2) + ${add} = ${ans}.`;
    quickTip = "Jika angka membesar hampir dua kali lipat tiap langkah, uji pola x2 ditambah atau dikurangi bilangan tetap.";
  }

  const { options, correctOption } = buildNumericOptions(
    ans,
    [ans - 2, ans + 2, ans + 4, ans - 4, ans + 6],
    (n) => String(n),
    rng
  );

  return {
    id: `gen-deret-${idx}-${Date.now()}`,
    packId: "pack-tiu-dynamic",
    subtest: "TIU",
    topicId: "tiu-deret-angka",
    topicName: "Deret Angka",
    difficulty: "reguler",
    prompt: `Tentukan angka yang tepat untuk melengkapi deret berikut:\n${seq.join(", ")}, ...`,
    options,
    correctOption,
    explanation,
    quickTip,
    source: "generated",
  };
}

function generateQuickArithmetic(idx: number, rng: Rng): Question {
  const mode = idx % 2;
  if (mode === 0) {
    // Selisih kuadrat a^2 - b^2
    const b = randInt(rng, 18, 45);
    const diff = randInt(rng, 3, 9);
    const a = b + diff;
    const ans = a * a - b * b;
    const { options, correctOption } = buildNumericOptions(
      ans,
      [ans + 10, ans - 10, ans + diff, ans + 2 * diff, ans - 20],
      (n) => n.toLocaleString("id-ID"),
      rng
    );
    return {
      id: `gen-hitung-${idx}-${Date.now()}`,
      packId: "pack-tiu-dynamic",
      subtest: "TIU",
      topicId: "tiu-berhitung",
      topicName: "Berhitung Cepat",
      difficulty: "reguler",
      prompt: `Nilai dari ${a}² - ${b}² adalah ...`,
      options,
      correctOption,
      explanation: `Gunakan identitas selisih kuadrat (a - b)(a + b): (${a} - ${b}) x (${a} + ${b}) = ${diff} x ${a + b} = ${ans.toLocaleString("id-ID")}.`,
      quickTip: "Ingat rumus a² - b² = (a - b)(a + b) agar tidak perlu mengkuadratkan dua angka besar.",
      source: "generated",
    };
  }

  // Persen berantai dari harga dasar
  const base = randInt(rng, 4, 15) * 20_000;
  const disc1 = [10, 20, 25][randInt(rng, 0, 2)];
  const disc2 = [10, 20][randInt(rng, 0, 1)];
  const after1 = base * (1 - disc1 / 100);
  const ans = Math.round(after1 * (1 - disc2 / 100));
  const { options, correctOption } = buildNumericOptions(
    ans,
    [
      Math.round(base * (1 - (disc1 + disc2) / 100)),
      ans + 4000,
      ans - 4000,
      ans + 8000,
      Math.round(after1),
    ],
    (n) => `Rp${n.toLocaleString("id-ID")}`,
    rng
  );
  return {
    id: `gen-hitung-${idx}-${Date.now()}`,
    packId: "pack-tiu-dynamic",
    subtest: "TIU",
    topicId: "tiu-berhitung",
    topicName: "Berhitung Cepat",
    difficulty: "sulit",
    prompt: `Sebuah barang seharga Rp${base.toLocaleString("id-ID")} mendapat diskon ${disc1}%, lalu dikenai diskon tambahan ${disc2}% dari harga setelah diskon pertama. Harga akhir barang tersebut adalah ...`,
    options,
    correctOption,
    explanation: `Harga setelah diskon ${disc1}% = Rp${base.toLocaleString("id-ID")} x ${100 - disc1}% = Rp${after1.toLocaleString("id-ID")}. Setelah diskon kedua ${disc2}%: Rp${after1.toLocaleString("id-ID")} x ${100 - disc2}% = Rp${ans.toLocaleString("id-ID")}.`,
    quickTip: "Diskon berantai tidak dijumlahkan langsung. Kalikan langsung sisa persennya: (100 - d1)% x (100 - d2)%.",
    source: "generated",
  };
}

function generateQuantitativeComparison(idx: number, rng: Rng): Question {
  const speed = randInt(rng, 40, 70);
  const hours = randInt(rng, 2, 4);
  const x = speed * hours;
  const delta = [-15, 0, 20][idx % 3];
  const y = x + delta;

  const opts: QuestionOption[] = [
    { key: "A", text: "X > Y" },
    { key: "B", text: "X < Y" },
    { key: "C", text: "X = Y" },
    { key: "D", text: "X = 2Y" },
    { key: "E", text: "Hubungan X dan Y tidak dapat ditentukan" },
  ];
  const correctOption: OptionKey = x > y ? "A" : x < y ? "B" : "C";

  return {
    id: `gen-perbandingan-${idx}-${Date.now()}`,
    packId: "pack-tiu-dynamic",
    subtest: "TIU",
    topicId: "tiu-perbandingan-kuantitatif",
    topicName: "Perbandingan Kuantitatif",
    difficulty: "reguler",
    prompt: `Diketahui X adalah jarak tempuh kendaraan berkecepatan ${speed} km/jam selama ${hours} jam, sedangkan Y bernilai ${y} km. Manakah hubungan yang benar antara X dan Y?`,
    options: opts,
    correctOption,
    explanation: `Hitung nilai X = kecepatan x waktu = ${speed} x ${hours} = ${x} km. Dibandingkan dengan Y = ${y} km, maka ${correctOption === "A" ? "X > Y" : correctOption === "B" ? "X < Y" : "X = Y"}.`,
    quickTip: "Sederhanakan nilai X dan Y ke satuan yang sama sebelum membandingkan.",
    source: "generated",
  };
}

function generateTableStory(idx: number, rng: Rng): Question {
  const y1 = randInt(rng, 8, 16) * 100;
  const pct = [10, 20, 25, 30][randInt(rng, 0, 3)];
  const y2 = y1 + (y1 * pct) / 100;
  const y0 = y1 - 200;

  const { options, correctOption } = buildNumericOptions(
    pct,
    [pct - 5, pct + 5, pct + 10, Math.round(((y2 - y0) / y0) * 100), pct - 10],
    (n) => `${n}%`,
    rng
  );

  return {
    id: `gen-tabel-${idx}-${Date.now()}`,
    packId: "pack-tiu-dynamic",
    subtest: "TIU",
    topicId: "tiu-soal-cerita",
    topicName: "Soal Cerita & Tabel Data",
    difficulty: "sulit",
    prompt: "Tabel berikut mencatat jumlah permohonan layanan administrasi per tahun. Berapa persen kenaikan permohonan dari tahun 2025 ke tahun 2026?",
    table: {
      caption: "Rekapitulasi permohonan layanan tahunan",
      headers: ["Tahun", "Jumlah Permohonan"],
      rows: [
        ["2024", y0.toLocaleString("id-ID")],
        ["2025", y1.toLocaleString("id-ID")],
        ["2026", y2.toLocaleString("id-ID")],
      ],
    },
    options,
    correctOption,
    explanation: `Selisih kenaikan = ${y2.toLocaleString("id-ID")} - ${y1.toLocaleString("id-ID")} = ${(y2 - y1).toLocaleString("id-ID")}. Persentase kenaikan dihitung dari tahun dasar 2025: (${y2 - y1} / ${y1}) x 100% = ${pct}%.`,
    quickTip: "Pembagi persentase perubahan selalu nilai tahun awal yang dibandingkan (di sini tahun 2025), bukan tahun 2024.",
    source: "generated",
  };
}

function generateFiguralMatrix(idx: number, rng: Rng): Question {
  const shapes: FiguralShape[] = ["triangle", "square", "circle", "arrow", "diamond"];
  const baseShape = shapes[randInt(rng, 0, shapes.length - 1)];
  const fills: FiguralFill[] = ["outline", "solid", "striped"];

  // Baris: bentuk tetap per baris atau berputar 90 derajat per kolom; jumlah titik bertambah 1..3 per baris
  const rowShapes: FiguralShape[] = [
    baseShape,
    shapes[(shapes.indexOf(baseShape) + 1) % shapes.length],
    shapes[(shapes.indexOf(baseShape) + 2) % shapes.length],
  ];
  const rowFills: FiguralFill[] = shuffle(fills, rng);

  const cells: FiguralCell[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) continue;
      cells.push({
        elements: [
          {
            shape: rowShapes[r],
            fill: rowFills[c],
            rotation: c * 90,
            dots: (r + c) % 3 + 1,
          },
        ],
      });
    }
  }

  const answerCell: FiguralCell = {
    elements: [
      {
        shape: rowShapes[2],
        fill: rowFills[2],
        rotation: 180,
        dots: (2 + 2) % 3 + 1,
      },
    ],
  };

  const distractors: FiguralCell[] = [
    { elements: [{ shape: rowShapes[2], fill: rowFills[0], rotation: 180, dots: 2 }] },
    { elements: [{ shape: rowShapes[2], fill: rowFills[2], rotation: 90, dots: 2 }] },
    { elements: [{ shape: rowShapes[1], fill: rowFills[2], rotation: 180, dots: 2 }] },
    { elements: [{ shape: rowShapes[2], fill: rowFills[2], rotation: 180, dots: 3 }] },
  ];

  const allCells = shuffle([answerCell, ...distractors], rng);
  const correctIdx = allCells.indexOf(answerCell);

  return {
    id: `gen-matriks-${idx}-${Date.now()}`,
    packId: "pack-tiu-dynamic",
    subtest: "TIU",
    topicId: "tiu-figural-matriks",
    topicName: "Figural: Penalaran Matriks",
    difficulty: "sangat_sulit",
    prompt: "Perhatikan pola baris dan kolom pada matriks 3x3 berikut. Gambar manakah yang tepat untuk mengisi kotak bertanda tanya (?)?",
    figural: {
      mode: "matrix",
      cells,
    },
    options: allCells.map((cell, i) => ({
      key: OPTION_KEYS[i],
      text: `Pilihan ${OPTION_KEYS[i]}`,
      figuralCell: cell,
    })),
    correctOption: OPTION_KEYS[correctIdx],
    explanation: `Setiap baris memakai satu jenis bentuk utama (baris 3 memakai bentuk ${rowShapes[2]}). Setiap kolom memiliki pola isi tetap serta rotasi bertambah 90 derajat tiap geser ke kanan (kolom 3 = 180 derajat, isi ${rowFills[2]}). Jumlah titik pada posisi (baris 3, kolom 3) adalah 2 titik.`,
    quickTip: "Pisahkan pemeriksaan tiga atribut secara bergantian pada matriks 3x3: bentuk per baris, rotasi/isi per kolom, dan jumlah titik.",
    source: "generated",
  };
}

export function generateDynamicTiuPack(count = 15, seed = Date.now()): Question[] {
  const rng = createRng(seed);
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    const slot = i % 5;
    if (slot === 0) questions.push(generateNumberSeries(i, rng));
    else if (slot === 1) questions.push(generateQuickArithmetic(i, rng));
    else if (slot === 2) questions.push(generateQuantitativeComparison(i, rng));
    else if (slot === 3) questions.push(generateTableStory(i, rng));
    else questions.push(generateFiguralMatrix(i, rng));
  }
  return questions;
}
