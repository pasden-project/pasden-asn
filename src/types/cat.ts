export type Subtest = "TWK" | "TIU" | "TKP";

export type Difficulty = "reguler" | "sulit" | "sangat_sulit";

export type OptionKey = "A" | "B" | "C" | "D" | "E";

export const OPTION_KEYS: readonly OptionKey[] = ["A", "B", "C", "D", "E"] as const;

export type FormationType =
  | "umum"
  | "cumlaude"
  | "disabilitas"
  | "disabilitas_netra"
  | "papua"
  | "kedinasan"
  | "kedinasan_afirmasi";

export interface QuestionTable {
  caption: string;
  headers: string[];
  rows: (string | number)[][];
}

export type FiguralShape =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "arrow"
  | "cross"
  | "pentagon";

export type FiguralFill = "outline" | "solid" | "striped" | "half";

export interface FiguralElement {
  shape: FiguralShape;
  rotation?: number;
  fill?: FiguralFill;
  dots?: number;
  position?: "center" | "tl" | "tr" | "bl" | "br";
  scale?: number;
  innerShape?: FiguralShape;
}

export interface FiguralCell {
  elements: FiguralElement[];
}

export interface FiguralSpec {
  mode: "serial" | "analogy" | "matrix";
  cells: FiguralCell[];
}

export interface QuestionOption {
  key: OptionKey;
  text: string;
  figuralCell?: FiguralCell;
}

export interface Question {
  id: string;
  packId: string;
  subtest: Subtest;
  topicId: string;
  topicName: string;
  difficulty: Difficulty;
  prompt: string;
  table?: QuestionTable;
  figural?: FiguralSpec;
  options: QuestionOption[];
  correctOption?: OptionKey;
  tkpScores?: Record<OptionKey, number>;
  explanation: string;
  quickTip: string;
  source?: "builtin" | "generated" | "custom";
}

export interface TopicInfo {
  id: string;
  subtest: Subtest;
  group?: "Verbal" | "Numerik" | "Figural";
  name: string;
  description: string;
  isNew2026?: boolean;
}

export interface ExamPack {
  id: string;
  title: string;
  subtitle: string;
  level: Difficulty;
  difficultyLabel: string;
  durationMinutes: number;
  questionCount: number;
  breakdown: Record<Subtest, number>;
  isFullStandard: boolean;
}

export type SessionMode = "tryout" | "sprint" | "topic" | "mistake_drill" | "custom";

export interface ExamSession {
  id: string;
  title: string;
  mode: SessionMode;
  packId: string;
  formation: FormationType;
  instantFeedback: boolean;
  isFullStandard: boolean;
  startedAt: number;
  durationSeconds: number;
  endsAt: number;
  currentIndex: number;
  questions: Question[];
  answers: Record<string, OptionKey>;
  flaggedIds: string[];
  timeSpentByQuestionId: Record<string, number>;
}

export interface SubtestScoreSummary {
  subtest: Subtest;
  questionCount: number;
  correctCount: number;
  rawScore: number;
  maxRawScore: number;
  projectedScore: number;
  standardMaxScore: number;
  passingGrade: number | null;
  passed: boolean | null;
  avgSecondsPerQuestion: number;
}

export interface TopicStat {
  topicId: string;
  topicName: string;
  subtest: Subtest;
  totalQuestions: number;
  earnedPoints: number;
  maxPoints: number;
  accuracyPercent: number;
}

export interface SlowQuestionStat {
  questionId: string;
  numberInExam: number;
  subtest: Subtest;
  topicName: string;
  secondsSpent: number;
  isCorrectOrHigh: boolean;
}

export interface AttemptAnswerDetail {
  questionId: string;
  selectedOption: OptionKey | null;
  secondsSpent: number;
  earnedPoints: number;
  maxPoints: number;
  isMistake: boolean;
}

export interface AttemptResult {
  id: string;
  title: string;
  mode: SessionMode;
  packId: string;
  formation: FormationType;
  isFullStandard: boolean;
  finishedAt: number;
  totalDurationSeconds: number;
  rawTotalScore: number;
  rawMaxScore: number;
  projectedTotalScore: number;
  passed: boolean;
  statusNote: string;
  subtests: SubtestScoreSummary[];
  weakestTopics: TopicStat[];
  allTopicStats: TopicStat[];
  slowestQuestions: SlowQuestionStat[];
  mistakeQuestionIds: string[];
  details: AttemptAnswerDetail[];
  questions: Question[];
}

export interface StudyTask {
  id: string;
  day: number;
  topicId: string;
  topicName: string;
  subtest: Subtest;
  focusLabel: string;
  targetMinutes: number;
  completed: boolean;
}

export interface StudyPlan {
  createdAt: number;
  examDate: string;
  dailyMinutes: number;
  tasks: StudyTask[];
}
