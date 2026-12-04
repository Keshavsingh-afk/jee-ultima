export type Subject = 'Physics' | 'Chemistry' | 'Mathematics';
export type ExamType = 'JEE Main' | 'JEE Advanced';
export type Language = 'en' | 'hi';

export type SpaceId =
  | 'home'
  | 'learn'
  | 'plan-focus'
  | 'play-compete'
  | 'resources'
  | 'community';

export interface FormulaItem {
  id: string;
  title: string;
  expression: string;
  note: string;
  pyqHits: number;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  tag: string;
}

export interface NcertMapping {
  id: string;
  classBook: string;
  section: string;
  excerpt: string;
  pyqYears: string[];
  conceptNote: string;
}

export interface Chapter {
  id: string;
  subject: Subject;
  name: string;
  classLevel: 11 | 12;
  priority: 'High' | 'Medium' | 'Low';
  pyqCountAll: number; // 2019–2026
  pyqCountRecent: number; // 2024–2026 new syllabus
  difficultyMix: { easy: number; moderate: number; hard: number };
  predictor2027Jan: number;
  predictor2027Apr: number;
  recommendedMode: 'One shot' | 'Full lectures' | 'PYQs only';
  oneShotHours: number;
  recommendedTeacher: string;
  ncertHits: number;
  topics: string[];
  notesSummary: string[];
  formulas: FormulaItem[];
  flashcards: FlashcardItem[];
  ncertMappings: NcertMapping[];
}

export type QuestionFormat = 'MCQ' | 'Numerical' | 'MultiCorrect';

export interface Question {
  id: string;
  exam: ExamType;
  year: number;
  shift: string;
  subject: Subject;
  chapterId: string;
  conceptCluster: string; // Used for "Unique PYQs" folding
  repeatYears: number[];
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  type: QuestionFormat;
  prompt: string;
  options?: string[];
  correctAnswer: string; // index as string ("0".."3"), comma-joined indices ("0,2") for MultiCorrect, or numeric string
  marking: { positive: number; negative: number };
  solutionSteps: string[];
  trapNote: string;
  ncertRef?: string;
}

export interface TestPaper {
  id: string;
  title: string;
  exam: ExamType;
  category: 'PYQ Shift' | 'Advanced Paper' | 'Predicted Mock' | 'Chapter Test' | 'Score Booster';
  year?: number;
  durationMin: number;
  questionIds: string[];
  description: string;
}

export type PaletteStatus =
  | 'not-visited'
  | 'not-answered'
  | 'answered'
  | 'marked-review'
  | 'answered-marked';

export interface TestAttempt {
  id: string;
  testId: string;
  testTitle: string;
  exam: ExamType;
  completedAt: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  score: number;
  maxScore: number;
  accuracyPct: number;
  timeTakenSec: number;
  subjectBreakdown: Record<Subject, { score: number; max: number; correct: number; wrong: number }>;
  responses: Record<string, string>;
  questionTimes: Record<string, number>;
}

export interface PlannerStages {
  theory: boolean;
  dpp: boolean;
  pyqs: boolean;
  rev1: boolean;
  rev2: boolean;
}

export interface MistakeNote {
  id: string;
  questionId: string;
  chapterName: string;
  subject: Subject;
  reason: 'Conceptual Gap' | 'Calculation Slip' | 'Formula Forgotten' | 'Trap / Misread' | 'Time Pressure';
  note: string;
  createdAt: string;
  resolved: boolean;
}

export interface FocusSession {
  id: string;
  subject: Subject;
  chapterName: string;
  minutes: number;
  completedAt: string;
}

export interface ArenaResult {
  id: string;
  mode: 'Speed Math' | 'Formula Blitz' | 'Logic & Units';
  score: number;
  total: number;
  ratingDelta: number;
  newRating: number;
  playedAt: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  tag: 'Doubt' | 'Notes PDF' | 'Strategy' | 'Mock Review';
  subject: Subject | 'General';
  title: string;
  body: string;
  upvotes: number;
  upvoted?: boolean;
  replies: { id: string; author: string; text: string; createdAt: string }[];
  createdAt: string;
}

export interface DailyTrifecta {
  pyqsSolvedToday: number; // goal: 15
  focusMinutesToday: number; // goal: 25
  arenaDuelsToday: number; // goal: 1
  lastResetDate: string;
}

export interface FreeResourceDoc {
  id: string;
  title: string;
  category: 'Notes' | 'PYQs' | '2026 Papers' | 'Mocks' | 'Analysis' | 'Strategy' | 'Syllabus';
  subject: Subject | 'All';
  pages: number;
  summary: string;
  contentMarkdown: string;
}

export interface CounsellingCutoff {
  institute: string;
  type: 'IIT' | 'NIT' | 'IIIT' | 'GFTI';
  city: string;
  branch: string;
  exam: ExamType;
  openRank: number;
  closeRank: number;
  obcCloseRank: number;
  scCloseRank: number;
}
