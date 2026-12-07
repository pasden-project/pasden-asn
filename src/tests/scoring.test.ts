import { describe, expect, it } from "vitest";
import { PACK1_QUESTIONS } from "../data/questions";
import { evaluateAttempt, evaluateFormationPass } from "../lib/scoring";
import { OptionKey } from "../types/cat";

describe("Mesin Penilaian KepmenPANRB 674/2026 & 406/2026", () => {
  it("mengevaluasi seluruh 7 kategori formasi secara tepat", () => {
    // Umum gagal satu subtes meski total 350
    const umumFail = evaluateFormationPass("umum", { TWK: 60, TIU: 120, TKP: 170 });
    expect(umumFail.passed).toBe(false);

    // Umum lolos tepat di batas 65 / 80 / 166
    const umumPass = evaluateFormationPass("umum", { TWK: 65, TIU: 80, TKP: 166 });
    expect(umumPass.passed).toBe(true);

    // Cumlaude lolos di TWK 60, TIU 90, TKP 170 (Total 320 >= 311, TIU >= 85)
    const cumlaudePass = evaluateFormationPass("cumlaude", { TWK: 60, TIU: 90, TKP: 170 });
    expect(cumlaudePass.passed).toBe(true);

    // Cumlaude gagal bila TIU 80 meski total 350
    const cumlaudeFailTiu = evaluateFormationPass("cumlaude", { TWK: 100, TIU: 80, TKP: 170 });
    expect(cumlaudeFailTiu.passed).toBe(false);

    // Disabilitas & Papua batas total 286, TIU 60
    expect(evaluateFormationPass("disabilitas", { TWK: 60, TIU: 60, TKP: 166 }).passed).toBe(true);
    expect(evaluateFormationPass("disabilitas_netra", { TWK: 50, TIU: 60, TKP: 175 }).passed).toBe(false); // total 285
    expect(evaluateFormationPass("papua", { TWK: 66, TIU: 60, TKP: 160 }).passed).toBe(true);

    // Sekolah kedinasan TKP >= 156
    expect(evaluateFormationPass("kedinasan", { TWK: 65, TIU: 80, TKP: 156 }).passed).toBe(true);
    expect(evaluateFormationPass("kedinasan", { TWK: 65, TIU: 80, TKP: 155 }).passed).toBe(false);

    // Kedinasan Afirmasi total 281, TIU 55
    expect(evaluateFormationPass("kedinasan_afirmasi", { TWK: 60, TIU: 55, TKP: 166 }).passed).toBe(true);
  });

  it("menghitung skor Paket 1, 3 topik terlemah, 5 soal paling lambat, dan daftar salah", () => {
    const answers: Record<string, OptionKey> = {};
    const timeSpent: Record<string, number> = {};

    PACK1_QUESTIONS.forEach((q, idx) => {
      timeSpent[q.id] = idx + 1;
      if (q.subtest === "TKP" && q.tkpScores) {
        // Pilih opsi bernilai 4 atau 5
        const best = (["A", "B", "C", "D", "E"] as OptionKey[]).find(
          (k) => q.tkpScores?.[k] === 5
        )!;
        answers[q.id] = best;
      } else if (q.topicId === "twk-nasionalisme") {
        // Sengaja salah semua pada topik twk-nasionalisme agar menjadi topik terlemah
        const wrong = (["A", "B", "C", "D", "E"] as OptionKey[]).find(
          (k) => k !== q.correctOption
        )!;
        answers[q.id] = wrong;
      } else if (q.correctOption) {
        answers[q.id] = q.correctOption;
      }
    });

    const res = evaluateAttempt({
      attemptId: "test-att-1",
      title: "Uji Penuh",
      mode: "tryout",
      packId: "pack-1-skd-2026",
      formation: "umum",
      isFullStandard: true,
      totalDurationSeconds: 3000,
      questions: PACK1_QUESTIONS,
      answers,
      timeSpentByQuestionId: timeSpent,
    });

    // TWK 24 benar * 5 = 120, TIU 35*5 = 175, TKP 45*5 = 225 -> Total 520
    expect(res.rawTotalScore).toBe(520);
    expect(res.passed).toBe(true);
    expect(res.weakestTopics).toHaveLength(3);
    expect(res.weakestTopics[0].topicId).toBe("twk-nasionalisme");
    expect(res.weakestTopics[0].accuracyPercent).toBe(0);
    expect(res.slowestQuestions).toHaveLength(5);
    expect(res.slowestQuestions[0].numberInExam).toBe(110);
    expect(res.mistakeQuestionIds).toHaveLength(6);
  });
});
