import { getAllQuestions, getPackById, getPackQuestions } from "../data/questions";
import { generateDynamicTiuPack } from "./questionGenerator";
import { FORMATION_RULES } from "./scoring";
import { loadCustomQuestions, saveActiveSession } from "./storage";
import {
  Difficulty,
  ExamSession,
  FormationType,
  Question,
  SessionMode,
  Subtest,
} from "../types/cat";

export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function startNewExamSession(params: {
  title: string;
  mode: SessionMode;
  packId: string;
  formation: FormationType;
  questions: Question[];
  durationMinutes: number;
  instantFeedback?: boolean;
  isFullStandard?: boolean;
}): ExamSession {
  const now = Date.now();
  const durationSeconds = Math.max(60, Math.round(params.durationMinutes * 60));
  const session: ExamSession = {
    id: `ses-${now}-${Math.random().toString(36).slice(2, 6)}`,
    title: params.title,
    mode: params.mode,
    packId: params.packId,
    formation: params.formation,
    instantFeedback: params.instantFeedback ?? false,
    isFullStandard: params.isFullStandard ?? false,
    startedAt: now,
    durationSeconds,
    endsAt: now + durationSeconds * 1000,
    currentIndex: 0,
    questions: params.questions,
    answers: {},
    flaggedIds: [],
    timeSpentByQuestionId: {},
  };
  saveActiveSession(session);
  return session;
}

export function startPackById(packId: string, formation: FormationType): ExamSession {
  const rule = FORMATION_RULES[formation];
  const pack = getPackById(packId);

  if (pack) {
    const qs = getPackQuestions(pack.id);
    return startNewExamSession({
      title: pack.isFullStandard ? `${pack.title} (${rule.label})` : pack.title,
      mode: "tryout",
      packId: pack.id,
      formation,
      questions: qs,
      durationMinutes: pack.isFullStandard ? rule.durationMinutes : pack.durationMinutes,
      instantFeedback: false,
      isFullStandard: pack.isFullStandard,
    });
  }

  // TIU Generator Dinamis (35 soal)
  const dynamicQs = generateDynamicTiuPack(35, Date.now());
  return startNewExamSession({
    title: "Simulasi TIU Dinamis 35 Soal",
    mode: "sprint",
    packId: "pack-tiu-dynamic",
    formation,
    questions: dynamicQs,
    durationMinutes: 32,
    instantFeedback: false,
    isFullStandard: false,
  });
}

export function buildFilteredQuestions(options: {
  subtests: Subtest[];
  difficulties: Difficulty[];
  includeCustom: boolean;
  limit: number;
  shuffleOrder: boolean;
}): Question[] {
  const custom = options.includeCustom ? loadCustomQuestions() : [];
  const all = getAllQuestions(custom);
  const subSet = new Set(options.subtests);
  const diffSet = new Set(options.difficulties);

  let filtered = all.filter((q) => subSet.has(q.subtest) && diffSet.has(q.difficulty));
  if (options.shuffleOrder) {
    filtered = shuffleArray(filtered);
  }
  return filtered.slice(0, Math.max(1, options.limit));
}
