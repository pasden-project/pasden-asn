import { describe, expect, it } from "vitest";
import { REFERENCE_FORMASI } from "../data/formasi";
import { CHEATSHEET_SECTIONS, STUDY_MATERIALS } from "../data/materials";
import {
  BONUS_HOTS_PACK,
  BUILT_IN_QUESTIONS,
  FULL_STANDARD_PACKS,
  PACK1_QUESTIONS,
  PACK2_QUESTIONS,
  STANDARD_PACK_QUESTIONS,
  getPackQuestions,
} from "../data/questions";
import { TOPICS } from "../data/topics";
import { startPackById } from "../lib/examStarter";
import { OPTION_KEYS } from "../types/cat";

describe("Bank Soal SKD 2026 (13 Paket Penuh + Bonus HOTS) & Materi", () => {
  it("memiliki tepat 13 paket penuh standar (5 reguler, 4 sulit, 4 sangat_sulit) berjumlah 1.430 soal", () => {
    expect(FULL_STANDARD_PACKS).toHaveLength(13);
    expect(FULL_STANDARD_PACKS.filter((p) => p.level === "reguler")).toHaveLength(5);
    expect(FULL_STANDARD_PACKS.filter((p) => p.level === "sulit")).toHaveLength(4);
    expect(FULL_STANDARD_PACKS.filter((p) => p.level === "sangat_sulit")).toHaveLength(4);
    expect(STANDARD_PACK_QUESTIONS).toHaveLength(1430);
    expect(PACK1_QUESTIONS).toHaveLength(110);
  });

  it("memvalidasi struktur, urutan BKN, 21 topik, dan kesesuaian packId pada seluruh 13 paket penuh", () => {
    for (const pack of FULL_STANDARD_PACKS) {
      const qs = getPackQuestions(pack.id);
      expect(qs, `${pack.id} harus memiliki 110 soal`).toHaveLength(110);
      expect(pack.questionCount).toBe(110);
      expect(pack.isFullStandard).toBe(true);
      expect(pack.durationMinutes).toBe(100);
      expect(pack.breakdown).toEqual({ TWK: 30, TIU: 35, TKP: 45 });

      // Urutan baku CAT BKN: 0..29 TWK, 30..64 TIU, 65..109 TKP
      for (let i = 0; i < 30; i++) {
        expect(qs[i].subtest, `${pack.id} indeks ${i} harus TWK`).toBe("TWK");
      }
      for (let i = 30; i < 65; i++) {
        expect(qs[i].subtest, `${pack.id} indeks ${i} harus TIU`).toBe("TIU");
      }
      for (let i = 65; i < 110; i++) {
        expect(qs[i].subtest, `${pack.id} indeks ${i} harus TKP`).toBe("TKP");
      }

      const coveredTopics = new Set(qs.map((q) => q.topicId));
      for (const topic of TOPICS) {
        expect(
          coveredTopics.has(topic.id),
          `${pack.id} harus mencakup topik ${topic.id}`
        ).toBe(true);
      }

      for (const q of qs) {
        expect(q.packId).toBe(pack.id);
        if (pack.id !== "pack-1-skd-2026") {
          expect(q.difficulty, `${q.id} harus berlevel ${pack.level}`).toBe(pack.level);
        }
      }
    }
  });

  it("memiliki Paket Bonus HOTS tepat 45 soal (15 TWK, 15 TIU, 15 TKP) dan total 1.475 soal bawaan", () => {
    expect(BONUS_HOTS_PACK.id).toBe("pack-2-hots-2026");
    expect(BONUS_HOTS_PACK.isFullStandard).toBe(false);
    expect(PACK2_QUESTIONS).toHaveLength(45);
    expect(PACK2_QUESTIONS.filter((q) => q.subtest === "TWK")).toHaveLength(15);
    expect(PACK2_QUESTIONS.filter((q) => q.subtest === "TIU")).toHaveLength(15);
    expect(PACK2_QUESTIONS.filter((q) => q.subtest === "TKP")).toHaveLength(15);
    expect(BUILT_IN_QUESTIONS).toHaveLength(1475);
  });

  it("memiliki 1.475 ID unik dan mencakup seluruh 21 topik resmi SKD 2026", () => {
    const ids = new Set(BUILT_IN_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(BUILT_IN_QUESTIONS.length);

    expect(TOPICS).toHaveLength(21);
    const coveredTopics = new Set(BUILT_IN_QUESTIONS.map((q) => q.topicId));
    for (const topic of TOPICS) {
      expect(coveredTopics.has(topic.id), `Topik ${topic.id} harus memiliki soal`).toBe(true);
    }
    expect(STUDY_MATERIALS).toHaveLength(21);
  });

  it("memvalidasi seluruh opsi unik, kunci jawaban, bobot TKP 1-5, nilai bersih, dan ketiadaan em dash", () => {
    const emDash = "\u2014";
    const badTokens = /\b(?:NaN|undefined|Infinity)\b/;

    for (const q of BUILT_IN_QUESTIONS) {
      expect(q.options).toHaveLength(5);
      for (const key of OPTION_KEYS) {
        const opt = q.options.find((o) => o.key === key);
        expect(opt, `${q.id} harus punya opsi ${key}`).toBeDefined();
        expect(opt?.text.trim().length).toBeGreaterThan(0);
        expect(opt?.text.includes(emDash)).toBe(false);
        expect(badTokens.test(opt?.text ?? ""), `${q.id} opsi ${key} mengandung token invalid`).toBe(false);
      }

      if (q.figural) {
        const cells = new Set(q.options.map((o) => JSON.stringify(o.figuralCell)));
        expect(cells.size, `${q.id} opsi figural harus 5 unik`).toBe(5);
      } else {
        const texts = new Set(q.options.map((o) => o.text.trim()));
        expect(texts.size, `${q.id} opsi teks harus 5 unik`).toBe(5);
      }

      if (q.subtest === "TKP") {
        expect(q.tkpScores).toBeDefined();
        const vals = OPTION_KEYS.map((k) => q.tkpScores?.[k] ?? 0);
        expect(vals.slice().sort()).toEqual([1, 2, 3, 4, 5]);
      } else {
        expect(OPTION_KEYS).toContain(q.correctOption);
      }

      expect(q.prompt.trim().length).toBeGreaterThan(10);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
      expect(q.quickTip.trim().length).toBeGreaterThan(5);
      expect(q.prompt.includes(emDash)).toBe(false);
      expect(q.explanation.includes(emDash)).toBe(false);
      expect(q.quickTip.includes(emDash)).toBe(false);
      expect(badTokens.test(q.prompt), `${q.id} prompt mengandung token invalid`).toBe(false);
      expect(badTokens.test(q.explanation), `${q.id} explanation mengandung token invalid`).toBe(false);
    }

    for (const m of STUDY_MATERIALS) {
      expect(m.coreSummary.includes(emDash)).toBe(false);
      expect(m.quickFormula.includes(emDash)).toBe(false);
    }
    for (const sec of CHEATSHEET_SECTIONS) {
      expect(sec.title.includes(emDash)).toBe(false);
      sec.items.forEach((it) => expect(it.includes(emDash)).toBe(false));
    }
    for (const f of REFERENCE_FORMASI) {
      expect(f.jabatan.includes(emDash)).toBe(false);
      expect(f.instansi.includes(emDash)).toBe(false);
      expect(f.unit.includes(emDash)).toBe(false);
      f.syaratKhusus.forEach((s) => expect(s.includes(emDash)).toBe(false));
    }
  });

  it("memulai sesi paket 1..13, Bonus HOTS, dan TIU dinamis via startPackById dengan durasi formasi tepat", () => {
    const s6 = startPackById("pack-6-skd-2026", "umum");
    expect(s6.questions).toHaveLength(110);
    expect(s6.isFullStandard).toBe(true);
    expect(s6.durationSeconds).toBe(6000);

    const s10 = startPackById("pack-10-skd-2026", "disabilitas_netra");
    expect(s10.questions).toHaveLength(110);
    expect(s10.isFullStandard).toBe(true);
    expect(s10.durationSeconds).toBe(7800);

    const sHots = startPackById("pack-2-hots-2026", "umum");
    expect(sHots.questions).toHaveLength(45);
    expect(sHots.isFullStandard).toBe(false);
    expect(sHots.durationSeconds).toBe(2520);

    const sDyn = startPackById("pack-tiu-dynamic", "umum");
    expect(sDyn.questions).toHaveLength(35);
    expect(sDyn.questions.every((q) => q.subtest === "TIU")).toBe(true);
    expect(sDyn.isFullStandard).toBe(false);
  });
});
