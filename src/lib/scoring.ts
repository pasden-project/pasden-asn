import {
  AttemptAnswerDetail,
  AttemptResult,
  FormationType,
  OPTION_KEYS,
  OptionKey,
  Question,
  SessionMode,
  SlowQuestionStat,
  Subtest,
  SubtestScoreSummary,
  TopicStat,
} from "../types/cat";

export interface FormationRule {
  id: FormationType;
  label: string;
  regulation: string;
  durationMinutes: number;
  ruleType: "per_subtest" | "cumulative";
  twkMin: number | null;
  tiuMin: number;
  tkpMin: number | null;
  totalMin: number | null;
  note: string;
}

export const STANDARD_QUESTION_COUNTS: Record<Subtest, number> = {
  TWK: 30,
  TIU: 35,
  TKP: 45,
};

export const STANDARD_MAX_SCORES: Record<Subtest, number> = {
  TWK: 150,
  TIU: 175,
  TKP: 225,
};

export const FORMATION_RULES: Record<FormationType, FormationRule> = {
  umum: {
    id: "umum",
    label: "Formasi Umum CPNS",
    regulation: "KepmenPANRB Nomor 674 Tahun 2026",
    durationMinutes: 100,
    ruleType: "per_subtest",
    twkMin: 65,
    tiuMin: 80,
    tkpMin: 166,
    totalMin: null,
    note: "Wajib memenuhi ambang batas ketiga subtes sekaligus (TWK 65, TIU 80, TKP 166).",
  },
  cumlaude: {
    id: "cumlaude",
    label: "Lulusan Terbaik (Cumlaude) & Diaspora",
    regulation: "KepmenPANRB Nomor 674 Tahun 2026",
    durationMinutes: 100,
    ruleType: "cumulative",
    twkMin: null,
    tiuMin: 85,
    tkpMin: null,
    totalMin: 311,
    note: "Total kumulatif SKD minimal 311 dan nilai TIU minimal 85.",
  },
  disabilitas: {
    id: "disabilitas",
    label: "Penyandang Disabilitas",
    regulation: "KepmenPANRB Nomor 674 Tahun 2026",
    durationMinutes: 100,
    ruleType: "cumulative",
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    totalMin: 286,
    note: "Total kumulatif SKD minimal 286 dan nilai TIU minimal 60.",
  },
  disabilitas_netra: {
    id: "disabilitas_netra",
    label: "Disabilitas Sensorik Netra",
    regulation: "KepmenPANRB Nomor 674 Tahun 2026",
    durationMinutes: 130,
    ruleType: "cumulative",
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    totalMin: 286,
    note: "Total kumulatif SKD minimal 286, nilai TIU minimal 60, durasi tes 130 menit.",
  },
  papua: {
    id: "papua",
    label: "Putra/Putri Papua",
    regulation: "KepmenPANRB Nomor 674 Tahun 2026",
    durationMinutes: 100,
    ruleType: "cumulative",
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    totalMin: 286,
    note: "Total kumulatif SKD minimal 286 dan nilai TIU minimal 60.",
  },
  kedinasan: {
    id: "kedinasan",
    label: "Sekolah Kedinasan Umum",
    regulation: "KepmenPANRB Nomor 406 Tahun 2026",
    durationMinutes: 100,
    ruleType: "per_subtest",
    twkMin: 65,
    tiuMin: 80,
    tkpMin: 156,
    totalMin: null,
    note: "Wajib memenuhi ambang batas TWK 65, TIU 80, dan TKP 156.",
  },
  kedinasan_afirmasi: {
    id: "kedinasan_afirmasi",
    label: "Sekolah Kedinasan Afirmasi",
    regulation: "KepmenPANRB Nomor 406 Tahun 2026",
    durationMinutes: 100,
    ruleType: "cumulative",
    twkMin: null,
    tiuMin: 55,
    tkpMin: null,
    totalMin: 281,
    note: "Total kumulatif SKD minimal 281 dan nilai TIU minimal 55.",
  },
};

export function scoreSingleQuestion(
  question: Question,
  selectedOption: OptionKey | undefined
): { earnedPoints: number; maxPoints: number; isMistake: boolean } {
  const maxPoints = 5;
  if (!selectedOption) {
    return { earnedPoints: 0, maxPoints, isMistake: true };
  }

  if (question.subtest === "TKP") {
    const score = question.tkpScores?.[selectedOption] ?? 0;
    return {
      earnedPoints: score,
      maxPoints,
      isMistake: score <= 3,
    };
  }

  const correct = selectedOption === question.correctOption;
  return {
    earnedPoints: correct ? 5 : 0,
    maxPoints,
    isMistake: !correct,
  };
}

export function evaluateFormationPass(
  formation: FormationType,
  scores: Record<Subtest, number>
): { passed: boolean; statusNote: string; subtestPass: Record<Subtest, boolean | null> } {
  const rule = FORMATION_RULES[formation];
  const total = scores.TWK + scores.TIU + scores.TKP;

  if (rule.ruleType === "per_subtest") {
    const passTwk = scores.TWK >= (rule.twkMin ?? 0);
    const passTiu = scores.TIU >= rule.tiuMin;
    const passTkp = scores.TKP >= (rule.tkpMin ?? 0);
    const passed = passTwk && passTiu && passTkp;
    const failedList: string[] = [];
    if (!passTwk) failedList.push(`TWK (${scores.TWK} < ${rule.twkMin})`);
    if (!passTiu) failedList.push(`TIU (${scores.TIU} < ${rule.tiuMin})`);
    if (!passTkp) failedList.push(`TKP (${scores.TKP} < ${rule.tkpMin})`);

    return {
      passed,
      statusNote: passed
        ? `Memenuhi seluruh ambang batas ${rule.label}.`
        : `Belum lolos ambang batas pada: ${failedList.join(", ")}.`,
      subtestPass: {
        TWK: passTwk,
        TIU: passTiu,
        TKP: passTkp,
      },
    };
  }

  const totalMin = rule.totalMin ?? 0;
  const passTotal = total >= totalMin;
  const passTiu = scores.TIU >= rule.tiuMin;
  const passed = passTotal && passTiu;
  const failedList: string[] = [];
  if (!passTotal) failedList.push(`Total (${total} < ${totalMin})`);
  if (!passTiu) failedList.push(`TIU (${scores.TIU} < ${rule.tiuMin})`);

  return {
    passed,
    statusNote: passed
      ? `Memenuhi batas kumulatif (>= ${totalMin}) dan TIU (>= ${rule.tiuMin}) untuk ${rule.label}.`
      : `Belum memenuhi syarat ${rule.label}: ${failedList.join(", ")}.`,
    subtestPass: {
      TWK: null,
      TIU: passTiu,
      TKP: null,
    },
  };
}

export interface EvaluateAttemptInput {
  attemptId: string;
  title: string;
  mode: SessionMode;
  packId: string;
  formation: FormationType;
  isFullStandard: boolean;
  totalDurationSeconds: number;
  questions: Question[];
  answers: Record<string, OptionKey>;
  timeSpentByQuestionId: Record<string, number>;
  finishedAt?: number;
}

export function evaluateAttempt(input: EvaluateAttemptInput): AttemptResult {
  const {
    attemptId,
    title,
    mode,
    packId,
    formation,
    isFullStandard,
    totalDurationSeconds,
    questions,
    answers,
    timeSpentByQuestionId,
    finishedAt = Date.now(),
  } = input;

  const subtestAcc: Record<
    Subtest,
    { count: number; correct: number; rawScore: number; totalSec: number }
  > = {
    TWK: { count: 0, correct: 0, rawScore: 0, totalSec: 0 },
    TIU: { count: 0, correct: 0, rawScore: 0, totalSec: 0 },
    TKP: { count: 0, correct: 0, rawScore: 0, totalSec: 0 },
  };

  const topicMap = new Map<
    string,
    { topicId: string; topicName: string; subtest: Subtest; total: number; earned: number; max: number }
  >();

  const details: AttemptAnswerDetail[] = [];
  const slowList: SlowQuestionStat[] = [];
  const mistakeIds: string[] = [];

  questions.forEach((q, idx) => {
    const selected = answers[q.id];
    const sec = Math.max(0, Math.round(timeSpentByQuestionId[q.id] ?? 0));
    const scored = scoreSingleQuestion(q, selected);

    subtestAcc[q.subtest].count += 1;
    subtestAcc[q.subtest].rawScore += scored.earnedPoints;
    subtestAcc[q.subtest].totalSec += sec;
    if (q.subtest === "TKP") {
      if (scored.earnedPoints >= 4) subtestAcc[q.subtest].correct += 1;
    } else if (scored.earnedPoints === 5) {
      subtestAcc[q.subtest].correct += 1;
    }

    const topicEntry = topicMap.get(q.topicId) ?? {
      topicId: q.topicId,
      topicName: q.topicName,
      subtest: q.subtest,
      total: 0,
      earned: 0,
      max: 0,
    };
    topicEntry.total += 1;
    topicEntry.earned += scored.earnedPoints;
    topicEntry.max += scored.maxPoints;
    topicMap.set(q.topicId, topicEntry);

    if (scored.isMistake) {
      mistakeIds.push(q.id);
    }

    details.push({
      questionId: q.id,
      selectedOption: selected ?? null,
      secondsSpent: sec,
      earnedPoints: scored.earnedPoints,
      maxPoints: scored.maxPoints,
      isMistake: scored.isMistake,
    });

    slowList.push({
      questionId: q.id,
      numberInExam: idx + 1,
      subtest: q.subtest,
      topicName: q.topicName,
      secondsSpent: sec,
      isCorrectOrHigh: !scored.isMistake,
    });
  });

  const projectedScores: Record<Subtest, number> = {
    TWK:
      subtestAcc.TWK.count > 0
        ? Math.round((subtestAcc.TWK.rawScore / (subtestAcc.TWK.count * 5)) * STANDARD_MAX_SCORES.TWK)
        : 0,
    TIU:
      subtestAcc.TIU.count > 0
        ? Math.round((subtestAcc.TIU.rawScore / (subtestAcc.TIU.count * 5)) * STANDARD_MAX_SCORES.TIU)
        : 0,
    TKP:
      subtestAcc.TKP.count > 0
        ? Math.round((subtestAcc.TKP.rawScore / (subtestAcc.TKP.count * 5)) * STANDARD_MAX_SCORES.TKP)
        : 0,
  };

  const evalScores: Record<Subtest, number> = isFullStandard
    ? {
        TWK: subtestAcc.TWK.rawScore,
        TIU: subtestAcc.TIU.rawScore,
        TKP: subtestAcc.TKP.rawScore,
      }
    : projectedScores;

  const rule = FORMATION_RULES[formation];
  const passEval = evaluateFormationPass(formation, evalScores);

  const subtests: SubtestScoreSummary[] = (["TWK", "TIU", "TKP"] as Subtest[]).map((st) => {
    const acc = subtestAcc[st];
    const pg =
      st === "TWK" ? rule.twkMin : st === "TIU" ? rule.tiuMin : rule.tkpMin;
    return {
      subtest: st,
      questionCount: acc.count,
      correctCount: acc.correct,
      rawScore: acc.rawScore,
      maxRawScore: acc.count * 5,
      projectedScore: projectedScores[st],
      standardMaxScore: STANDARD_MAX_SCORES[st],
      passingGrade: pg,
      passed: acc.count > 0 ? passEval.subtestPass[st] : null,
      avgSecondsPerQuestion: acc.count > 0 ? Math.round(acc.totalSec / acc.count) : 0,
    };
  });

  const allTopicStats: TopicStat[] = Array.from(topicMap.values())
    .map((t) => ({
      topicId: t.topicId,
      topicName: t.topicName,
      subtest: t.subtest,
      totalQuestions: t.total,
      earnedPoints: t.earned,
      maxPoints: t.max,
      accuracyPercent: t.max > 0 ? Math.round((t.earned / t.max) * 100) : 0,
    }))
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent || b.totalQuestions - a.totalQuestions);

  const weakestTopics = allTopicStats.slice(0, 3);
  const slowestQuestions = [...slowList]
    .sort((a, b) => b.secondsSpent - a.secondsSpent)
    .slice(0, 5);

  const rawTotalScore = subtestAcc.TWK.rawScore + subtestAcc.TIU.rawScore + subtestAcc.TKP.rawScore;
  const rawMaxScore = questions.length * 5;
  const projectedTotalScore = projectedScores.TWK + projectedScores.TIU + projectedScores.TKP;

  const hasAllThreeSubtests =
    subtestAcc.TWK.count > 0 && subtestAcc.TIU.count > 0 && subtestAcc.TKP.count > 0;

  let statusNote = passEval.statusNote;
  if (!isFullStandard) {
    statusNote = hasAllThreeSubtests
      ? `Estimasi proyeksi skala 110 soal: ${passEval.statusNote}`
      : "Latihan fokus parsial. Status kelulusan SKD penuh dihitung pada simulasi 110 soal (TWK, TIU, TKP).";
  }

  return {
    id: attemptId,
    title,
    mode,
    packId,
    formation,
    isFullStandard,
    finishedAt,
    totalDurationSeconds,
    rawTotalScore,
    rawMaxScore,
    projectedTotalScore,
    passed: hasAllThreeSubtests ? passEval.passed : false,
    statusNote,
    subtests,
    weakestTopics,
    allTopicStats,
    slowestQuestions,
    mistakeQuestionIds: mistakeIds,
    details,
    questions,
  };
}

export function getBestOptionForQuestion(q: Question): OptionKey | null {
  if (q.subtest !== "TKP") {
    return q.correctOption ?? null;
  }
  if (!q.tkpScores) return null;
  let best: OptionKey = "A";
  let bestScore = -1;
  for (const key of OPTION_KEYS) {
    const val = q.tkpScores[key] ?? 0;
    if (val > bestScore) {
      bestScore = val;
      best = key;
    }
  }
  return best;
}

export function formatSecondsClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, "0")).join(":");
}
