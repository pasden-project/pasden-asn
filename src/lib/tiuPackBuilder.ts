import {
  Difficulty,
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
  let s = (seed >>> 0) || 987654321;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 4294967296;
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

function pad2(n: number): string {
  return String(n).padStart(2, "0");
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
  let offset = 1;
  while (set.size < 5) {
    const cand = correctValue + (offset % 2 === 0 ? offset : -offset);
    if (cand > 0 && cand !== correctValue) set.add(cand);
    offset++;
  }
  const ordered = shuffle(Array.from(set).slice(0, 5), rng);
  const correctIdx = ordered.indexOf(correctValue);
  return {
    options: ordered.map((v, i) => ({ key: OPTION_KEYS[i], text: formatter(v) })),
    correctOption: OPTION_KEYS[correctIdx],
  };
}

const REGIONS = [
  "Kecamatan Sukamaju",
  "Kabupaten Mekarjaya",
  "Kota Harapan Baru",
  "Kecamatan Cempaka",
  "Kabupaten Tirta Kencana",
  "Kota Karya Bakti",
  "Kecamatan Lembah Hijau",
  "Kabupaten Sentosa",
  "Kota Nusantara Timur",
  "Kecamatan Bukit Raya",
  "Kabupaten Sinar Agung",
  "Kota Damai Sejahtera",
  "Kecamatan Pesisir Utara",
];

const SERVICE_UNITS = [
  ["Unit Registrasi", "Unit Arsip", "Unit Pengaduan"],
  ["Loket Kependudukan", "Loket Perizinan", "Loket Pajak Daerah"],
  ["Bidang Pelayanan", "Bidang Verifikasi", "Bidang Dokumentasi"],
  ["Divisi Data", "Divisi Jaringan", "Divisi Layanan Umum"],
  ["Bagian Keuangan", "Bagian Kepegawaian", "Bagian Perencanaan"],
  ["Seksi Pendaftaran", "Seksi Penerbitan", "Seksi Pengawasan"],
];

function makeBerhitung(packNum: number, slot: number, level: Difficulty, rng: Rng): Question {
  const pPad = pad2(packNum);
  const packId = `pack-${packNum}-skd-2026`;
  const id = `p${pPad}-tiu-${11 + slot}`;
  const fmt = (n: number) => n.toLocaleString("id-ID");

  if (slot === 0) {
    // Pecahan istimewa + persen
    const baseA = (packNum + randInt(rng, 2, 7)) * 40;
    const baseB = (packNum + randInt(rng, 3, 9)) * 20;
    const pctMap = level === "reguler" ? [25, 12.5] : level === "sulit" ? [37.5, 15] : [62.5, 45];
    const [p1, p2] = pctMap;
    const ans = Math.round((p1 / 100) * baseA + (p2 / 100) * baseB);
    const { options, correctOption } = buildNumericOptions(
      ans,
      [ans - 10, ans + 10, ans + 20, ans - 20, ans + 15],
      fmt,
      rng
    );
    return {
      id,
      packId,
      subtest: "TIU",
      topicId: "tiu-berhitung",
      topicName: "Numerik: Berhitung Cepat",
      difficulty: level,
      prompt: `Paket ${packNum} Soal Hitung 1: Hasil dari (${String(p1).replace(".", ",")}% x ${fmt(baseA)}) + (${String(p2).replace(".", ",")}% x ${fmt(baseB)}) adalah ...`,
      options,
      correctOption,
      explanation: `(${String(p1).replace(".", ",")}% x ${fmt(baseA)}) = ${fmt(Math.round((p1 / 100) * baseA))} dan (${String(p2).replace(".", ",")}% x ${fmt(baseB)}) = ${fmt(Math.round((p2 / 100) * baseB))}. Jumlah keduanya adalah ${fmt(ans)}.`,
      quickTip: "Ubah persentase kelipatan 12,5% ke bentuk pecahan per delapan (12,5%=1/8, 37,5%=3/8, 62,5%=5/8) agar perkalian berlangsung seketika.",
      source: "builtin",
    };
  }

  if (slot === 1) {
    // Selisih kuadrat (a^2 - b^2) / pembagi atau langsung
    const b = 15 + packNum * 2 + randInt(rng, 1, 9);
    const diff = level === "reguler" ? 10 : level === "sulit" ? 12 : 16;
    const a = b + diff;
    const ans = a * a - b * b;
    const { options, correctOption } = buildNumericOptions(
      ans,
      [ans - diff * 2, ans + diff * 2, ans + 100, ans - 100, (a - b) * (a - b)],
      fmt,
      rng
    );
    return {
      id,
      packId,
      subtest: "TIU",
      topicId: "tiu-berhitung",
      topicName: "Numerik: Berhitung Cepat",
      difficulty: level,
      prompt: `Hitung cepat nilai dari (${a}² - ${b}²) tanpa menghitung kuadrat satu per satu:`,
      options,
      correctOption,
      explanation: `Gunakan identitas selisih kuadrat a² - b² = (a - b)(a + b): (${a} - ${b}) x (${a} + ${b}) = ${diff} x ${a + b} = ${fmt(ans)}.`,
      quickTip: "Selalu faktorkan selisih kuadrat menjadi (a - b)(a + b).",
      source: "builtin",
    };
  }

  if (slot === 2) {
    // Sifat distributif 3 suku
    const k = 12 + packNum * 3 + randInt(rng, 1, 5);
    const x = 19 + randInt(rng, 2, 8);
    const y = 14 + randInt(rng, 1, 6);
    const z = 8 + randInt(rng, 1, 5);
    const ans = k * (x + y - z);
    const { options, correctOption } = buildNumericOptions(
      ans,
      [ans + k, ans - k, ans + 2 * k, ans - 2 * k, k * (x + y + z)],
      fmt,
      rng
    );
    return {
      id,
      packId,
      subtest: "TIU",
      topicId: "tiu-berhitung",
      topicName: "Numerik: Berhitung Cepat",
      difficulty: level,
      prompt: `Sederhanakan operasi bilangan berikut: (${k} x ${x}) + (${k} x ${y}) - (${k} x ${z}) = ...`,
      options,
      correctOption,
      explanation: `Keluarkan faktor persekutuan ${k}: ${k} x (${x} + ${y} - ${z}) = ${k} x ${x + y - z} = ${fmt(ans)}.`,
      quickTip: "Faktorkan bilangan pengali yang sama di awal sebelum menjumlah dan mengurang.",
      source: "builtin",
    };
  }

  // Slot 3: Akar kuadrat N5^2 + operasi pecahan
  const nTens = ((packNum + 2) % 7) + 2; // 2..8
  const rootA = nTens * 10 + 5;
  const sqA = rootA * rootA;
  const rootB = ((packNum + 4) % 5) * 10 + 5;
  const sqB = rootB * rootB;
  const extra = randInt(rng, 2, 5) * 15;
  const ans = rootA + rootB + extra;
  const { options, correctOption } = buildNumericOptions(
    ans,
    [ans - 10, ans + 10, ans - 5, ans + 5, rootA - rootB + extra],
    fmt,
    rng
  );
  return {
    id,
    packId,
    subtest: "TIU",
    topicId: "tiu-berhitung",
    topicName: "Numerik: Berhitung Cepat",
    difficulty: level,
    prompt: `Nilai dari √${fmt(sqA)} + √${fmt(sqB)} + ${extra} adalah ...`,
    options,
    correctOption,
    explanation: `Bilangan berakhiran 25 dapat diakar cepat memakai rumus N(N+1)|25: √${fmt(sqA)} = ${rootA} dan √${fmt(sqB)} = ${rootB}. Maka ${rootA} + ${rootB} + ${extra} = ${fmt(ans)}.`,
    quickTip: "Akar kuadrat bilangan berakhiran 25 selalu berakhiran 5 dengan digit puluhan N di mana N(N+1) sama dengan digit di depan 25.",
    source: "builtin",
  };
}

function makeDeret(packNum: number, slot: number, level: Difficulty, rng: Rng): Question {
  const pPad = pad2(packNum);
  const packId = `pack-${packNum}-skd-2026`;
  const id = `p${pPad}-tiu-${15 + slot}`;

  let seq: number[] = [];
  let ans = 0;
  let explanation = "";
  let quickTip = "";

  if (slot === 0) {
    // Deret tingkat 2
    const s0 = 3 + packNum + randInt(rng, 1, 6);
    const d0 = randInt(rng, 2, 5);
    const dd = level === "reguler" ? 2 : level === "sulit" ? 3 : 4;
    seq = [s0];
    let cur = s0;
    let diff = d0;
    for (let i = 0; i < 5; i++) {
      cur += diff;
      seq.push(cur);
      diff += dd;
    }
    ans = cur + diff;
    explanation = `Selisih antar suku bertingkat konstan dengan kenaikan +${dd} setiap langkah (terakhir +${diff - dd}, sehingga berikutnya +${diff}). Jadi ${cur} + ${diff} = ${ans}.`;
    quickTip = "Tulis selisih di atas tiap pasangan angka, lalu cek selisih tingkat keduanya.";
  } else if (slot === 1) {
    // Larik ganda selang-seling
    const a0 = 6 + packNum + randInt(rng, 1, 5);
    const da = randInt(rng, 3, 7);
    const b0 = 40 + packNum * 2 + randInt(rng, 2, 8);
    const db = randInt(rng, 2, 5);
    seq = [a0, b0, a0 + da, b0 - db, a0 + 2 * da, b0 - 2 * db];
    ans = a0 + 3 * da;
    explanation = `Deret memiliki dua larik selang-seling. Larik posisi ganjil bertambah +${da} (${a0}, ${a0 + da}, ${a0 + 2 * da}, ...), sementara larik genap berkurang -${db}. Suku ketujuh mengikuti larik ganjil: ${a0 + 2 * da} + ${da} = ${ans}.`;
    quickTip = "Saat angka naik dan turun berulang, langsung lompati satu angka untuk memeriksa dua larik terpisah.";
  } else if (slot === 2) {
    // Kombinasi x2 + konstanta atau x3 - konstanta
    const mult = level === "sangat_sulit" ? 3 : 2;
    const add = mult === 2 ? randInt(rng, 1, 4) + (packNum % 3) : -(randInt(rng, 1, 3));
    const s0 = randInt(rng, 3, 7) + (packNum % 4);
    seq = [s0];
    let cur = s0;
    for (let i = 0; i < 4; i++) {
      cur = cur * mult + add;
      seq.push(cur);
    }
    ans = cur * mult + add;
    const signLabel = add >= 0 ? `+ ${add}` : `- ${Math.abs(add)}`;
    explanation = `Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan ${mult} lalu ${signLabel}. Suku ke-6: (${cur} x ${mult}) ${signLabel} = ${ans}.`;
    quickTip = `Bila lonjakan barisan mendekati kelipatan ${mult}, uji pola x${mult} ditambah atau dikurangi bilangan tetap.`;
  } else {
    // Fibonacci dengan offset konstan (atau murni di reguler)
    const f1 = 2 + (packNum % 5);
    const f2 = f1 + randInt(rng, 2, 5);
    const shift = level === "reguler" ? 0 : level === "sulit" ? 1 : 2;
    seq = [f1, f2];
    for (let i = 0; i < 4; i++) {
      seq.push(seq[seq.length - 1] + seq[seq.length - 2] + shift);
    }
    ans = seq[seq.length - 1] + seq[seq.length - 2] + shift;
    explanation =
      shift === 0
        ? `Pola Fibonacci di mana setiap suku adalah jumlah dua suku sebelumnya: ${seq[seq.length - 2]} + ${seq[seq.length - 1]} = ${ans}.`
        : `Variasi Fibonacci: setiap suku adalah jumlah dua suku sebelumnya ditambah ${shift}: ${seq[seq.length - 2]} + ${seq[seq.length - 1]} + ${shift} = ${ans}.`;
    quickTip = "Jika dua suku berdekatan dijumlahkan mendekati suku berikutnya, periksa pola Fibonacci dan kemungkinan offset konstannya.";
  }

  const { options, correctOption } = buildNumericOptions(
    ans,
    [ans - 2, ans + 2, ans + 4, ans - 4, ans + 6],
    (n) => String(n),
    rng
  );

  return {
    id,
    packId,
    subtest: "TIU",
    topicId: "tiu-deret-angka",
    topicName: "Numerik: Deret Angka",
    difficulty: level,
    prompt: `Paket ${packNum} Deret #${slot + 1}: Tentukan satu bilangan yang tepat untuk melanjutkan barisan berikut:\n${seq.join(", ")}, ...`,
    options,
    correctOption,
    explanation,
    quickTip,
    source: "builtin",
  };
}

function makePerbandingan(packNum: number, slot: number, level: Difficulty, rng: Rng): Question {
  const pPad = pad2(packNum);
  const packId = `pack-${packNum}-skd-2026`;
  const id = `p${pPad}-tiu-${19 + slot}`;

  let prompt = "";
  let relation: "GT" | "LT" | "EQ" = "GT";
  let explanation = "";
  let quickTip = "";

  if (slot === 0) {
    // Jarak-kecepatan-waktu
    const speed = 45 + (packNum % 5) * 5 + randInt(rng, 1, 4) * 5;
    const hours = [2, 2.5, 3, 4][packNum % 4];
    const x = Math.round(speed * hours);
    const delta = [15, -10, 0][packNum % 3];
    const y = x + delta;
    relation = x > y ? "GT" : x < y ? "LT" : "EQ";
    prompt = `Untuk keperluan distribusi logistik Paket ${packNum}, kendaraan dinas melaju dengan kecepatan tetap ${speed} km/jam selama ${String(hours).replace(".", ",")} jam. Jika X adalah jarak tempuh kendaraan tersebut (km) dan Y = ${y} km, manakah pernyataan yang benar?`;
    explanation = `Jarak X = ${speed} x ${String(hours).replace(".", ",")} = ${x} km. Dibandingkan dengan Y = ${y} km, diperoleh X ${relation === "GT" ? ">" : relation === "LT" ? "<" : "="} Y.`;
    quickTip = "Pastikan satuan waktu (jam) dan kecepatan (km/jam) sudah selaras sebelum mengalikan.";
  } else if (slot === 1) {
    // Berbalik nilai pekerja vs hari
    const p1 = 6 + (packNum % 4) * 2;
    const h1 = 10 + (packNum % 3) * 5;
    const totalManDays = p1 * h1;
    const h2 = h1 / 2;
    const x = Math.round(totalManDays / h2);
    const y = x + [-2, 0, 3][(packNum + 1) % 3];
    relation = x > y ? "GT" : x < y ? "LT" : "EQ";
    prompt = `Renovasi ruang arsip selesai dalam ${h1} hari oleh ${p1} teknisi. Diketahui X adalah total teknisi yang diperlukan apabila proyek harus rampung dalam ${h2} hari, sedangkan Y = ${y} teknisi. Hubungan X dan Y adalah ...`;
    explanation = `Perbandingan berbalik nilai: ${p1} x ${h1} = X x ${h2}, sehingga X = ${totalManDays} / ${h2} = ${x} teknisi. Dibandingkan Y = ${y}, maka X ${relation === "GT" ? ">" : relation === "LT" ? "<" : "="} Y.`;
    quickTip = "Jumlah pekerja dan hari kerja selalu berbalik nilai (kalikan lurus P1 x H1 = P2 x H2).";
  } else {
    // Susul menyusul / diskon berantai sesuai level
    if (level === "sangat_sulit") {
      const vB = 48 + (packNum % 4) * 4;
      const vA = vB + 16;
      const headStartHour = 0.5;
      const gapKm = vB * headStartHour;
      const catchMin = Math.round((gapKm / (vA - vB)) * 60);
      const yMin = catchMin + [-10, 5, 0][packNum % 3];
      relation = catchMin > yMin ? "GT" : catchMin < yMin ? "LT" : "EQ";
      prompt = `Mobil kurir B berangkat pukul 08.00 dengan kecepatan ${vB} km/jam. Tiga puluh menit kemudian mobil pengawal A menyusul dari titik yang sama dengan kecepatan ${vA} km/jam. Jika X adalah waktu tempuh mobil A (dalam menit) sampai menyusul B dan Y = ${yMin} menit, hubungan X dan Y adalah ...`;
      explanation = `Selisih jarak awal = ${vB} x 0,5 = ${gapKm} km. Kecepatan relatif = ${vA} - ${vB} = ${vA - vB} km/jam. Waktu menyusul X = (${gapKm} / ${vA - vB}) x 60 = ${catchMin} menit. Maka X ${relation === "GT" ? ">" : relation === "LT" ? "<" : "="} Y.`;
      quickTip = "Waktu menyusul = Jarak selisih awal / (v_cepat - v_lambat).";
    } else {
      const price = (10 + packNum) * 100_000;
      const d1 = 20;
      const d2 = 10;
      const x = Math.round(price * 0.8 * 0.9);
      const y = Math.round(price * 0.7);
      relation = "GT";
      prompt = `Sebuah perangkat pemindai arsip seharga Rp${price.toLocaleString("id-ID")} memperoleh diskon ${d1}% lalu didiskon tambahan ${d2}% dari harga setelah diskon pertama. Jika X adalah harga akhir perangkat dan Y = Rp${y.toLocaleString("id-ID")}, manakah hubungan yang tepat?`;
      explanation = `Harga setelah diskon ${d1}% = Rp${Math.round(price * 0.8).toLocaleString("id-ID")}. Setelah diskon kedua ${d2}%, X = 90% x Rp${Math.round(price * 0.8).toLocaleString("id-ID")} = Rp${x.toLocaleString("id-ID")} (setara diskon total 28%), sehingga X > Y (Y setara diskon 30%).`;
      quickTip = "Diskon ganda 20% + 10% bernilai total potongan 28%, selalu lebih kecil potongannya dibanding diskon tunggal 30%.";
    }
  }

  const options: QuestionOption[] = [
    { key: "A", text: "X > Y" },
    { key: "B", text: "X < Y" },
    { key: "C", text: "X = Y" },
    { key: "D", text: "X + Y = 0" },
    { key: "E", text: "Hubungan X dan Y tidak dapat ditentukan" },
  ];
  const correctOption: OptionKey =
    relation === "GT" ? "A" : relation === "LT" ? "B" : "C";

  return {
    id,
    packId,
    subtest: "TIU",
    topicId: "tiu-perbandingan-kuantitatif",
    topicName: "Numerik: Perbandingan Kuantitatif",
    difficulty: level,
    prompt,
    options,
    correctOption,
    explanation,
    quickTip,
    source: "builtin",
  };
}

function makeSoalCerita(packNum: number, slot: number, level: Difficulty, rng: Rng): Question {
  const pPad = pad2(packNum);
  const packId = `pack-${packNum}-skd-2026`;
  const id = `p${pPad}-tiu-${22 + slot}`;
  const region = REGIONS[(packNum - 1) % REGIONS.length];

  if (slot === 0) {
    // Tabel 3 tahun kenaikan persen
    const base2025 = (10 + packNum) * 100;
    const pct = [10, 15, 20, 25, 30][(packNum + 1) % 5];
    const val2026 = Math.round(base2025 * (1 + pct / 100));
    const val2024 = base2025 - 300;
    const wrongBase = Math.round(((val2026 - val2024) / val2024) * 100);
    const { options, correctOption } = buildNumericOptions(
      pct,
      [pct - 5, pct + 5, pct + 10, wrongBase, pct - 8],
      (n) => `${n}%`,
      rng
    );

    return {
      id,
      packId,
      subtest: "TIU",
      topicId: "tiu-soal-cerita",
      topicName: "Numerik: Soal Cerita & Tabel",
      difficulty: level,
      prompt: `Tabel berikut memuat jumlah permohonan dokumen resmi di ${region}. Berapa persen kenaikan jumlah permohonan dari tahun 2025 ke tahun 2026?`,
      table: {
        caption: `Statistik Permohonan Layanan di ${region}`,
        headers: ["Tahun", "Jumlah Permohonan"],
        rows: [
          ["2024", val2024.toLocaleString("id-ID")],
          ["2025", base2025.toLocaleString("id-ID")],
          ["2026", val2026.toLocaleString("id-ID")],
        ],
      },
      options,
      correctOption,
      explanation: `Kenaikan = ${val2026.toLocaleString("id-ID")} - ${base2025.toLocaleString("id-ID")} = ${(val2026 - base2025).toLocaleString("id-ID")}. Dibagi angka tahun dasar 2025 (${base2025.toLocaleString("id-ID")}): (${val2026 - base2025} / ${base2025}) x 100% = ${pct}%.`,
      quickTip: "Selalu gunakan tahun awal perbandingan (2025) sebagai angka pembagi persentase kenaikan.",
      source: "builtin",
    };
  }

  if (slot === 1) {
    // Tabel realisasi anggaran 3 unit kerja
    const units = SERVICE_UNITS[(packNum - 1) % SERVICE_UNITS.length];
    const p1 = 100 + packNum * 10;
    const r1 = p1 - (10 + (packNum % 3) * 5);
    const p2 = 120 + packNum * 10;
    const r2 = p2 - 15;
    const p3 = 90 + packNum * 10;
    const r3 = p3 - 5;
    const totalSisa = (p1 - r1) + (p2 - r2) + (p3 - r3);

    const { options, correctOption } = buildNumericOptions(
      totalSisa,
      [totalSisa + 5, totalSisa - 5, totalSisa + 10, totalSisa + 15, totalSisa - 10],
      (n) => `Rp${n} juta`,
      rng
    );

    return {
      id,
      packId,
      subtest: "TIU",
      topicId: "tiu-soal-cerita",
      topicName: "Numerik: Soal Cerita & Tabel",
      difficulty: level,
      prompt: `Tabel berikut menyajikan pagu dan realisasi anggaran tiga unit pada ${region} (dalam juta rupiah). Berapakah total sisa anggaran ketiga unit tersebut?`,
      table: {
        caption: `Pagu dan Realisasi Anggaran ${region}`,
        headers: ["Unit Kerja", "Pagu (Jt)", "Realisasi (Jt)"],
        rows: [
          [units[0], p1, r1],
          [units[1], p2, r2],
          [units[2], p3, r3],
        ],
      },
      options,
      correctOption,
      explanation: `Sisa masing-masing unit: (${p1}-${r1}) + (${p2}-${r2}) + (${p3}-${r3}) = ${p1 - r1} + ${p2 - r2} + ${p3 - r3} = Rp${totalSisa} juta.`,
      quickTip: "Kurangkan pagu dan realisasi per baris terlebih dahulu sebelum menjumlah total sisa.",
      source: "builtin",
    };
  }

  if (slot === 2) {
    // Kerja bersama (A x B) / (A + B)
    const pairs: [number, number, number][] = [
      [6, 12, 4],
      [10, 15, 6],
      [12, 24, 8],
      [15, 30, 10],
      [20, 30, 12],
    ];
    const [aDays, bDays, together] = pairs[packNum % pairs.length];
    const { options, correctOption } = buildNumericOptions(
      together,
      [together + 1, together - 1, together + 2, together + 3, Math.round((aDays + bDays) / 2)],
      (n) => `${n} hari`,
      rng
    );

    return {
      id,
      packId,
      subtest: "TIU",
      topicId: "tiu-soal-cerita",
      topicName: "Numerik: Soal Cerita & Tabel",
      difficulty: level,
      prompt: `Pada kegiatan ${region}, petugas pertama dapat menata arsip selesai dalam ${aDays} hari jika bekerja sendiri, sedangkan petugas kedua menyelesaikannya dalam ${bDays} hari. Jika keduanya bekerja bersama sejak awal, berapa hari pekerjaan itu tuntas?`,
      options,
      correctOption,
      explanation: `Waktu kerja bersama = (A x B) / (A + B) = (${aDays} x ${bDays}) / (${aDays} + ${bDays}) = ${aDays * bDays} / ${aDays + bDays} = ${together} hari.`,
      quickTip: "Waktu kerja bersama dua orang = hasil kali dibagi hasil jumlah durasi masing-masing.",
      source: "builtin",
    };
  }

  // Slot 3: Rata-rata susulan atau rasio usia
  const nAwal = 8 + (packNum % 4);
  const avgAwal = 74 + (packNum % 5);
  const deltaAvg = 2;
  const avgBaru = avgAwal + deltaAvg;
  const nilaiSusulan = avgBaru + nAwal * deltaAvg;

  const { options, correctOption } = buildNumericOptions(
    nilaiSusulan,
    [nilaiSusulan - 2, nilaiSusulan + 2, nilaiSusulan - 4, nilaiSusulan + 4, avgBaru + 5],
    (n) => String(n),
    rng
  );

  return {
    id,
    packId,
    subtest: "TIU",
    topicId: "tiu-soal-cerita",
    topicName: "Numerik: Soal Cerita & Tabel",
    difficulty: level,
    prompt: `Nilai rata-rata evaluasi ${nAwal} peserta pembekalan di ${region} adalah ${avgAwal}. Ketika 1 peserta susulan ikut ujian, nilai rata-rata gabungan meningkat menjadi ${avgBaru}. Berapakah nilai peserta susulan tersebut?`,
    options,
    correctOption,
    explanation: `Total awal = ${nAwal} x ${avgAwal} = ${nAwal * avgAwal}. Total baru (${nAwal + 1} peserta) = ${nAwal + 1} x ${avgBaru} = ${(nAwal + 1) * avgBaru}. Nilai peserta susulan = ${(nAwal + 1) * avgBaru} - ${nAwal * avgAwal} = ${nilaiSusulan}.`,
    quickTip: "Nilai tambahan = rata-rata baru + (jumlah orang awal x kenaikan rata-rata).",
    source: "builtin",
  };
}

function makeFiguralSerial(packNum: number, slot: number, level: Difficulty, rng: Rng): Question {
  const pPad = pad2(packNum);
  const packId = `pack-${packNum}-skd-2026`;
  const id = `p${pPad}-tiu-${26 + slot}`;

  const shapes: FiguralShape[] = ["arrow", "triangle", "diamond", "pentagon", "cross"];
  const fills: FiguralFill[] = ["outline", "striped", "solid"];
  const shape = shapes[(packNum + slot) % shapes.length];
  const stepRot = slot === 0 ? 90 : slot === 1 ? 45 : 90;
  const startRot = ((packNum + slot) % 4) * 90;

  const cells: FiguralCell[] = [];
  for (let i = 0; i < 4; i++) {
    const rot = (startRot + i * stepRot) % 360;
    const fill = fills[(i + packNum) % fills.length];
    const dots = (i % 3) + 1;
    const positions: ("tl" | "tr" | "br" | "bl")[] = ["tl", "tr", "br", "bl"];
    const elements =
      slot === 2
        ? [
            { shape: "square" as FiguralShape, fill, scale: 1 },
            {
              shape: "circle" as FiguralShape,
              fill: "solid" as FiguralFill,
              position: positions[(i + packNum) % 4],
              scale: 0.42,
            },
          ]
        : [{ shape, rotation: rot, fill, dots }];
    cells.push({ elements });
  }

  const ansRot = (startRot + 4 * stepRot) % 360;
  const ansFill = fills[(4 + packNum) % fills.length];
  const ansDots = (4 % 3) + 1;
  const positions: ("tl" | "tr" | "br" | "bl")[] = ["tl", "tr", "br", "bl"];

  const answerCell: FiguralCell =
    slot === 2
      ? {
          elements: [
            { shape: "square", fill: ansFill, scale: 1 },
            {
              shape: "circle",
              fill: "solid",
              position: positions[(4 + packNum) % 4],
              scale: 0.42,
            },
          ],
        }
      : { elements: [{ shape, rotation: ansRot, fill: ansFill, dots: ansDots }] };

  const distractors: FiguralCell[] =
    slot === 2
      ? [
          {
            elements: [
              { shape: "square", fill: fills[(3 + packNum) % 3], scale: 1 },
              { shape: "circle", fill: "solid", position: positions[(4 + packNum) % 4], scale: 0.42 },
            ],
          },
          {
            elements: [
              { shape: "square", fill: ansFill, scale: 1 },
              { shape: "circle", fill: "solid", position: positions[(5 + packNum) % 4], scale: 0.42 },
            ],
          },
          {
            elements: [
              { shape: "square", fill: ansFill, scale: 1 },
              { shape: "circle", fill: "outline", position: positions[(4 + packNum) % 4], scale: 0.42 },
            ],
          },
          {
            elements: [
              { shape: "diamond", fill: ansFill, scale: 1 },
              { shape: "circle", fill: "solid", position: positions[(4 + packNum) % 4], scale: 0.42 },
            ],
          },
        ]
      : [
          { elements: [{ shape, rotation: (ansRot + 90) % 360, fill: ansFill, dots: ansDots }] },
          { elements: [{ shape, rotation: ansRot, fill: fills[(5 + packNum) % 3], dots: ansDots }] },
          { elements: [{ shape, rotation: ansRot, fill: ansFill, dots: (ansDots % 3) + 1 }] },
          { elements: [{ shape, rotation: (ansRot + 180) % 360, fill: ansFill, dots: ansDots }] },
        ];

  const allCells = shuffle([answerCell, ...distractors], rng);
  const correctIdx = allCells.indexOf(answerCell);

  return {
    id,
    packId,
    subtest: "TIU",
    topicId: "tiu-figural-serial",
    topicName: "Figural: Serial",
    difficulty: level,
    prompt: `Seri Gambar Paket ${packNum} (#${slot + 1}): Amati pola perubahan tiap langkah dari kiri ke kanan, lalu pilih gambar yang tepat untuk kotak kelima (?):`,
    figural: { mode: "serial", cells },
    options: allCells.map((cell, i) => ({
      key: OPTION_KEYS[i],
      text: `Pilihan ${OPTION_KEYS[i]}`,
      figuralCell: cell,
    })),
    correctOption: OPTION_KEYS[correctIdx],
    explanation:
      slot === 2
        ? `Persegi utama berpola isi ${fills[(0 + packNum) % 3]} -> ${fills[(1 + packNum) % 3]} -> ${fills[(2 + packNum) % 3]} sehingga langkah kelima berisi ${ansFill}, sedangkan lingkaran kecil solid berputar searah jarum jam satu sudut per langkah hingga posisi ${positions[(4 + packNum) % 4]}.`
        : `Bentuk ${shape} berputar konsisten +${stepRot} derajat tiap langkah hingga sudut ${ansRot} derajat, siklus isi berulang setiap 3 langkah menuju ${ansFill}, dan jumlah titik berulang 1-2-3-1 sehingga langkah ke-5 berjumlah ${ansDots} titik.`,
    quickTip: "Lacak satu atribut dulu (sudut putar atau posisi titik sudut) untuk mengeliminasi 2 sampai 3 opsi dalam 5 detik.",
    source: "builtin",
  };
}

function makeFiguralAnalogi(packNum: number, slot: number, level: Difficulty, rng: Rng): Question {
  const pPad = pad2(packNum);
  const packId = `pack-${packNum}-skd-2026`;
  const id = `p${pPad}-tiu-${29 + slot}`;

  const shapes: FiguralShape[] = ["triangle", "arrow", "pentagon", "diamond", "square", "circle"];
  const s1 = shapes[(packNum + slot) % shapes.length];
  const s2 = shapes[(packNum + slot + 2) % shapes.length];
  const s3 = shapes[(packNum + slot + 1) % shapes.length];

  let cells: FiguralCell[];
  let answerCell: FiguralCell;
  let distractors: FiguralCell[];
  let explanation = "";

  if (slot === 0) {
    // Rotasi +180 dan inversi outline->solid + tambah 1 titik
    const rot1 = (packNum % 2) * 90;
    const rot3 = ((packNum + 1) % 4) * 90;
    cells = [
      { elements: [{ shape: s1, rotation: rot1, fill: "outline", dots: 1 }] },
      { elements: [{ shape: s1, rotation: (rot1 + 180) % 360, fill: "solid", dots: 2 }] },
      { elements: [{ shape: s2, rotation: rot3, fill: "outline", dots: 2 }] },
    ];
    answerCell = {
      elements: [{ shape: s2, rotation: (rot3 + 180) % 360, fill: "solid", dots: 3 }],
    };
    distractors = [
      { elements: [{ shape: s2, rotation: (rot3 + 180) % 360, fill: "outline", dots: 3 }] },
      { elements: [{ shape: s2, rotation: (rot3 + 90) % 360, fill: "solid", dots: 3 }] },
      { elements: [{ shape: s2, rotation: (rot3 + 180) % 360, fill: "solid", dots: 1 }] },
      { elements: [{ shape: s3, rotation: (rot3 + 180) % 360, fill: "solid", dots: 3 }] },
    ];
    explanation =
      "Pola analogi: bentuk diputar 180 derajat, isi berubah dari outline menjadi solid, dan jumlah titik bertambah 1.";
  } else if (slot === 1) {
    // Tukar bangun luar dan bangun dalam + ubah isi ke striped
    const in1: FiguralShape = s1 === "circle" ? "square" : "circle";
    const in2: FiguralShape = s2 === "triangle" ? "diamond" : "triangle";
    cells = [
      { elements: [{ shape: s1, fill: "outline", innerShape: in1 }] },
      { elements: [{ shape: in1, fill: "striped", innerShape: s1 }] },
      { elements: [{ shape: s2, fill: "outline", innerShape: in2 }] },
    ];
    answerCell = { elements: [{ shape: in2, fill: "striped", innerShape: s2 }] };
    distractors = [
      { elements: [{ shape: in2, fill: "outline", innerShape: s2 }] },
      { elements: [{ shape: s2, fill: "striped", innerShape: in2 }] },
      { elements: [{ shape: in2, fill: "solid", innerShape: s2 }] },
      { elements: [{ shape: in1, fill: "striped", innerShape: s2 }] },
    ];
    explanation =
      "Bangun luar dan bangun dalam saling bertukar posisi, disertai perubahan isi bangun luar dari polos (outline) menjadi bergaris (striped).";
  } else {
    // Putar 45 derajat + geser lingkaran kecil secara diagonal
    cells = [
      {
        elements: [
          { shape: "cross", rotation: 0, fill: "outline" },
          { shape: "circle", fill: "solid", position: "tl", scale: 0.42 },
        ],
      },
      {
        elements: [
          { shape: "cross", rotation: 45, fill: "solid" },
          { shape: "circle", fill: "solid", position: "br", scale: 0.42 },
        ],
      },
      {
        elements: [
          { shape: s3, rotation: 0, fill: "outline" },
          { shape: "circle", fill: "solid", position: "tr", scale: 0.42 },
        ],
      },
    ];
    answerCell = {
      elements: [
        { shape: s3, rotation: 45, fill: "solid" },
        { shape: "circle", fill: "solid", position: "bl", scale: 0.42 },
      ],
    };
    distractors = [
      {
        elements: [
          { shape: s3, rotation: 0, fill: "solid" },
          { shape: "circle", fill: "solid", position: "bl", scale: 0.42 },
        ],
      },
      {
        elements: [
          { shape: s3, rotation: 45, fill: "outline" },
          { shape: "circle", fill: "solid", position: "bl", scale: 0.42 },
        ],
      },
      {
        elements: [
          { shape: s3, rotation: 45, fill: "solid" },
          { shape: "circle", fill: "solid", position: "tl", scale: 0.42 },
        ],
      },
      {
        elements: [
          { shape: s1, rotation: 45, fill: "solid" },
          { shape: "circle", fill: "solid", position: "bl", scale: 0.42 },
        ],
      },
    ];
    explanation =
      "Bangun utama diputar 45 derajat dan berubah solid, sedangkan lingkaran sudut berpindah diagonal ke sudut berlawanan (kanan atas menjadi kiri bawah).";
  }

  const allCells = shuffle([answerCell, ...distractors], rng);
  const correctIdx = allCells.indexOf(answerCell);

  return {
    id,
    packId,
    subtest: "TIU",
    topicId: "tiu-figural-analogi",
    topicName: "Figural: Analogi Gambar",
    difficulty: level,
    prompt: `Analogi Gambar Paket ${packNum} (#${slot + 1}): Terapkan aturan transformasi pasangan pertama ke gambar ketiga untuk mengisi tanda tanya (?):`,
    figural: { mode: "analogy", cells },
    options: allCells.map((cell, i) => ({
      key: OPTION_KEYS[i],
      text: `Pilihan ${OPTION_KEYS[i]}`,
      figuralCell: cell,
    })),
    correctOption: OPTION_KEYS[correctIdx],
    explanation,
    quickTip: "Rumuskan aturan gambar 1 ke gambar 2 dalam urutan bentuk, sudut rotasi, isi, dan posisi aksen.",
    source: "builtin",
  };
}

function makeFiguralMatriks(packNum: number, slot: number, level: Difficulty, rng: Rng): Question {
  const pPad = pad2(packNum);
  const packId = `pack-${packNum}-skd-2026`;
  const id = `p${pPad}-tiu-${32 + slot}`;

  const shapesPool: FiguralShape[] = ["circle", "square", "triangle", "diamond", "pentagon"];
  const sA = shapesPool[packNum % shapesPool.length];
  const sB = shapesPool[(packNum + 1) % shapesPool.length];
  const sC = shapesPool[(packNum + 2) % shapesPool.length];
  const fills: FiguralFill[] = shuffle(["outline", "striped", "solid"], rng);

  const cells: FiguralCell[] = [];
  let answerCell: FiguralCell;
  let distractors: FiguralCell[];
  let explanation = "";

  if (slot === 0) {
    // Baris = bentuk tetap; Kolom = isi & jumlah titik (1, 2, 3)
    const rowShapes = [sA, sB, sC];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (r === 2 && c === 2) continue;
        cells.push({
          elements: [{ shape: rowShapes[r], fill: fills[c], dots: c + 1 }],
        });
      }
    }
    answerCell = { elements: [{ shape: sC, fill: fills[2], dots: 3 }] };
    distractors = [
      { elements: [{ shape: sC, fill: fills[0], dots: 3 }] },
      { elements: [{ shape: sC, fill: fills[2], dots: 2 }] },
      { elements: [{ shape: sB, fill: fills[2], dots: 3 }] },
      { elements: [{ shape: sC, fill: fills[1], dots: 3 }] },
    ];
    explanation = `Setiap baris memakai satu bangun datar konsisten (baris 3 memakai ${sC}), sedangkan kolom ke-3 memakai isi ${fills[2]} dengan 3 titik.`;
  } else if (slot === 1) {
    // Rotasi panah +90 per kolom & +90 per baris
    const rotBase = (packNum % 4) * 90;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (r === 2 && c === 2) continue;
        cells.push({
          elements: [
            {
              shape: "arrow",
              rotation: (rotBase + (r + c) * 90) % 360,
              fill: fills[r],
            },
          ],
        });
      }
    }
    const ansRot = (rotBase + 4 * 90) % 360;
    answerCell = {
      elements: [{ shape: "arrow", rotation: ansRot, fill: fills[2] }],
    };
    distractors = [
      { elements: [{ shape: "arrow", rotation: (ansRot + 90) % 360, fill: fills[2] }] },
      { elements: [{ shape: "arrow", rotation: (ansRot + 180) % 360, fill: fills[2] }] },
      { elements: [{ shape: "arrow", rotation: ansRot, fill: fills[0] }] },
      { elements: [{ shape: "arrow", rotation: (ansRot + 270) % 360, fill: fills[1] }] },
    ];
    explanation = `Arah panah berputar +90 derajat setiap bergeser satu kolom ke kanan maupun satu baris ke bawah hingga menghadap sudut ${ansRot} derajat dengan isi baris ke-3 (${fills[2]}).`;
  } else if (slot === 2) {
    // Latin square 3x3: tiap baris punya 3 bentuk (sA,sB,sC) dan 3 isi unik
    const rowShapes = [
      [sA, sB, sC],
      [sB, sC, sA],
      [sC, sA, sB],
    ];
    const rowFills = [
      [fills[0], fills[1], fills[2]],
      [fills[1], fills[2], fills[0]],
      [fills[2], fills[0], fills[1]],
    ];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (r === 2 && c === 2) continue;
        cells.push({
          elements: [
            {
              shape: rowShapes[r][c],
              fill: rowFills[r][c],
              dots: ((r + c) % 3) + 1,
            },
          ],
        });
      }
    }
    answerCell = {
      elements: [{ shape: sB, fill: fills[1], dots: 2 }],
    };
    distractors = [
      { elements: [{ shape: sB, fill: fills[0], dots: 2 }] },
      { elements: [{ shape: sA, fill: fills[1], dots: 2 }] },
      { elements: [{ shape: sB, fill: fills[1], dots: 3 }] },
      { elements: [{ shape: sC, fill: fills[2], dots: 1 }] },
    ];
    explanation = `Setiap baris memuat himpunan lengkap tiga bentuk dan tiga arsiran tanpa pengulangan. Pada baris ke-3 tersisa bangun ${sB}, isi ${fills[1]}, serta jumlah titik 2 (melengkapi pola 1-2-3 kolom/baris).`;
  } else {
    // Matriks kombinasi sudut + inversi warna kolom 3
    const rowShapes = [sA, sB, sC];
    const posSeq: ("tl" | "tr" | "br" | "bl")[] = ["tl", "tr", "br", "bl"];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (r === 2 && c === 2) continue;
        cells.push({
          elements: [
            { shape: rowShapes[r], fill: c === 2 ? "solid" : "outline" },
            {
              shape: "circle",
              fill: c === 2 ? "outline" : "solid",
              position: posSeq[(r + c + packNum) % 4],
              scale: 0.38,
            },
          ],
        });
      }
    }
    const ansPos = posSeq[(2 + 2 + packNum) % 4];
    answerCell = {
      elements: [
        { shape: sC, fill: "solid" },
        { shape: "circle", fill: "outline", position: ansPos, scale: 0.38 },
      ],
    };
    distractors = [
      {
        elements: [
          { shape: sC, fill: "outline" },
          { shape: "circle", fill: "solid", position: ansPos, scale: 0.38 },
        ],
      },
      {
        elements: [
          { shape: sC, fill: "solid" },
          { shape: "circle", fill: "solid", position: ansPos, scale: 0.38 },
        ],
      },
      {
        elements: [
          { shape: sC, fill: "solid" },
          {
            shape: "circle",
            fill: "outline",
            position: posSeq[(2 + 2 + packNum + 1) % 4],
            scale: 0.38,
          },
        ],
      },
      {
        elements: [
          { shape: sB, fill: "solid" },
          { shape: "circle", fill: "outline", position: ansPos, scale: 0.38 },
        ],
      },
    ];
    explanation = `Kolom ke-3 membalik isi menjadi bangun utama solid dan titik sudut outline. Titik sudut bergeser satu langkah searah jarum jam per kolom hingga berhenti di ${ansPos}.`;
  }

  const allCells = shuffle([answerCell, ...distractors], rng);
  const correctIdx = allCells.indexOf(answerCell);

  return {
    id,
    packId,
    subtest: "TIU",
    topicId: "tiu-figural-matriks",
    topicName: "Figural: Penalaran Matriks",
    difficulty: level,
    prompt: `Penalaran Matriks Paket ${packNum} (#${slot + 1}): Pilih gambar yang melengkapi sel kanan bawah (?) pada kisi 3x3 berikut:`,
    figural: { mode: "matrix", cells },
    options: allCells.map((cell, i) => ({
      key: OPTION_KEYS[i],
      text: `Pilihan ${OPTION_KEYS[i]}`,
      figuralCell: cell,
    })),
    correctOption: OPTION_KEYS[correctIdx],
    explanation,
    quickTip: "Periksa baris ke-3 sekaligus kolom ke-3 untuk memverifikasi bentuk, isi, dan posisi aksen.",
    source: "builtin",
  };
}

export function buildDeterministicTiuBlock(
  packNum: number,
  level: Difficulty
): Question[] {
  const rng = createRng(packNum * 7919 + 20260674);
  const out: Question[] = [];

  for (let i = 0; i < 4; i++) out.push(makeBerhitung(packNum, i, level, rng));
  for (let i = 0; i < 4; i++) out.push(makeDeret(packNum, i, level, rng));
  for (let i = 0; i < 3; i++) out.push(makePerbandingan(packNum, i, level, rng));
  for (let i = 0; i < 4; i++) out.push(makeSoalCerita(packNum, i, level, rng));
  for (let i = 0; i < 3; i++) out.push(makeFiguralSerial(packNum, i, level, rng));
  for (let i = 0; i < 3; i++) out.push(makeFiguralAnalogi(packNum, i, level, rng));
  for (let i = 0; i < 4; i++) out.push(makeFiguralMatriks(packNum, i, level, rng));

  return out;
}
