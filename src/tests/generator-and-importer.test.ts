import { describe, expect, it } from "vitest";
import {
  parseCsvQuestions,
  parseJsonQuestions,
  SAMPLE_CSV_TEMPLATE,
  SAMPLE_JSON_TEMPLATE,
} from "../lib/importer";
import { generateDynamicTiuPack } from "../lib/questionGenerator";
import { OPTION_KEYS } from "../types/cat";

describe("Generator TIU Dinamis & Importer JSON/CSV", () => {
  it("menghasilkan 50 soal TIU dinamis dengan 5 opsi unik dan jawaban benar valid", () => {
    const generated = generateDynamicTiuPack(50, 20261207);
    expect(generated).toHaveLength(50);

    for (const q of generated) {
      expect(q.subtest).toBe("TIU");
      expect(q.options).toHaveLength(5);
      expect(OPTION_KEYS).toContain(q.correctOption);
      const texts = q.options.map((o) => o.text);
      // Untuk soal numerik non-figural, teks opsi harus unik satu sama lain
      if (!q.figural) {
        expect(new Set(texts).size).toBe(5);
      } else {
        expect(q.options.every((o) => Boolean(o.figuralCell))).toBe(true);
      }
    }
  });

  it("mengimpor template JSON dan CSV resmi tanpa error serta menolak data tidak valid", () => {
    const jsonRes = parseJsonQuestions(SAMPLE_JSON_TEMPLATE);
    expect(jsonRes.errors).toHaveLength(0);
    expect(jsonRes.questions).toHaveLength(2);
    expect(jsonRes.questions[1].tkpScores?.C).toBe(5);

    const csvRes = parseCsvQuestions(SAMPLE_CSV_TEMPLATE);
    expect(csvRes.errors).toHaveLength(0);
    expect(csvRes.questions).toHaveLength(1);
    expect(csvRes.questions[0].correctOption).toBe("B");

    // Input rusak
    const badJson = parseJsonQuestions("{broken json");
    expect(badJson.questions).toHaveLength(0);
    expect(badJson.errors.length).toBeGreaterThan(0);

    const badTkp = parseJsonQuestions(
      JSON.stringify([
        {
          subtest: "TKP",
          prompt: "Uji bobot duplikat",
          optionA: "A",
          optionB: "B",
          optionC: "C",
          optionD: "D",
          optionE: "E",
          scoreA: 5,
          scoreB: 5,
          scoreC: 3,
          scoreD: 2,
          scoreE: 1,
        },
      ])
    );
    expect(badTkp.questions).toHaveLength(0);
    expect(badTkp.errors[0]).toContain("bobot unik 1 sampai 5");
  });
});
