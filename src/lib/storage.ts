import { AttemptResult, ExamSession, Question, StudyPlan } from "../types/cat";

const KEYS = {
  theme: "skorcat_v1_theme",
  activeSession: "skorcat_v1_active_session",
  attempts: "skorcat_v1_attempts",
  mistakes: "skorcat_v1_mistakes",
  customQuestions: "skorcat_v1_custom_questions",
  studyPlan: "skorcat_v1_study_plan",
} as const;

export type ThemeMode = "light" | "dark";

function hasStorage(): boolean {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
}

function readJson<T>(key: string, fallback: T): T {
  if (!hasStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): boolean {
  if (!hasStorage()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadTheme(): ThemeMode {
  if (!hasStorage()) return "light";
  const val = window.localStorage.getItem(KEYS.theme);
  return val === "dark" ? "dark" : "light";
}

export function saveTheme(theme: ThemeMode): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(KEYS.theme, theme);
  } catch {
    // Abaikan jika private mode memblokir storage
  }
}

export function loadActiveSession(): ExamSession | null {
  const session = readJson<ExamSession | null>(KEYS.activeSession, null);
  if (!session || !Array.isArray(session.questions) || session.questions.length === 0) {
    return null;
  }
  return session;
}

export function saveActiveSession(session: ExamSession): boolean {
  return writeJson(KEYS.activeSession, session);
}

export function clearActiveSession(): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.removeItem(KEYS.activeSession);
  } catch {
    // Abaikan error pembersihan storage
  }
}

export function loadAttempts(): AttemptResult[] {
  const list = readJson<AttemptResult[]>(KEYS.attempts, []);
  return Array.isArray(list) ? list.sort((a, b) => b.finishedAt - a.finishedAt) : [];
}

export function getAttemptById(id: string): AttemptResult | undefined {
  return loadAttempts().find((a) => a.id === id);
}

export function saveAttempt(attempt: AttemptResult): AttemptResult[] {
  const current = loadAttempts().filter((a) => a.id !== attempt.id);
  const next = [attempt, ...current].slice(0, 50);
  writeJson(KEYS.attempts, next);
  return next;
}

export function deleteAttempt(id: string): AttemptResult[] {
  const next = loadAttempts().filter((a) => a.id !== id);
  writeJson(KEYS.attempts, next);
  return next;
}

export function loadMistakeIds(): string[] {
  const ids = readJson<string[]>(KEYS.mistakes, []);
  return Array.isArray(ids) ? Array.from(new Set(ids)) : [];
}

export function mergeMistakesFromAttempt(attempt: AttemptResult): string[] {
  const existing = new Set(loadMistakeIds());
  for (const d of attempt.details) {
    if (d.isMistake) {
      existing.add(d.questionId);
    }
  }
  const next = Array.from(existing);
  writeJson(KEYS.mistakes, next);
  return next;
}

export function resolveMistakeIds(questionIdsToClear: string[]): string[] {
  const toRemove = new Set(questionIdsToClear);
  const next = loadMistakeIds().filter((id) => !toRemove.has(id));
  writeJson(KEYS.mistakes, next);
  return next;
}

export function loadCustomQuestions(): Question[] {
  const list = readJson<Question[]>(KEYS.customQuestions, []);
  return Array.isArray(list) ? list : [];
}

export function saveCustomQuestion(q: Question): Question[] {
  const current = loadCustomQuestions().filter((item) => item.id !== q.id);
  const next = [{ ...q, source: "custom" as const }, ...current];
  writeJson(KEYS.customQuestions, next);
  return next;
}

export function importCustomQuestions(items: Question[]): Question[] {
  const current = loadCustomQuestions();
  const byId = new Map<string, Question>(current.map((item) => [item.id, item]));
  for (const q of items) {
    byId.set(q.id, { ...q, source: "custom" });
  }
  const next = Array.from(byId.values());
  writeJson(KEYS.customQuestions, next);
  return next;
}

export function deleteCustomQuestion(id: string): Question[] {
  const next = loadCustomQuestions().filter((item) => item.id !== id);
  writeJson(KEYS.customQuestions, next);
  return next;
}

export function loadStudyPlan(): StudyPlan | null {
  return readJson<StudyPlan | null>(KEYS.studyPlan, null);
}

export function saveStudyPlan(plan: StudyPlan): StudyPlan {
  writeJson(KEYS.studyPlan, plan);
  return plan;
}

export function toggleStudyTask(taskId: string): StudyPlan | null {
  const plan = loadStudyPlan();
  if (!plan) return null;
  const updated: StudyPlan = {
    ...plan,
    tasks: plan.tasks.map((t) =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ),
  };
  writeJson(KEYS.studyPlan, updated);
  return updated;
}

export interface FullBackupPayload {
  schemaVersion: 1;
  exportedAt: string;
  attempts: AttemptResult[];
  mistakes: string[];
  customQuestions: Question[];
  studyPlan: StudyPlan | null;
}

export function exportAllData(): FullBackupPayload {
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    attempts: loadAttempts(),
    mistakes: loadMistakeIds(),
    customQuestions: loadCustomQuestions(),
    studyPlan: loadStudyPlan(),
  };
}

export function restoreAllData(rawJson: string): { ok: true; message: string } | { ok: false; message: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<FullBackupPayload>;
    if (!parsed || parsed.schemaVersion !== 1) {
      return { ok: false, message: "Format berkas cadangan tidak valid (schemaVersion harus 1)." };
    }
    if (Array.isArray(parsed.attempts)) writeJson(KEYS.attempts, parsed.attempts);
    if (Array.isArray(parsed.mistakes)) writeJson(KEYS.mistakes, parsed.mistakes);
    if (Array.isArray(parsed.customQuestions)) writeJson(KEYS.customQuestions, parsed.customQuestions);
    if (parsed.studyPlan !== undefined) writeJson(KEYS.studyPlan, parsed.studyPlan);
    return { ok: true, message: "Data belajar berhasil dipulihkan ke penyimpanan lokal." };
  } catch {
    return { ok: false, message: "Berkas JSON tidak dapat dibaca. Periksa kembali format berkas Anda." };
  }
}

export function resetAllLocalData(): void {
  if (!hasStorage()) return;
  Object.values(KEYS).forEach((key) => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Abaikan error
    }
  });
}
