export type SubjectId = "matematikk" | "naturfag";

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
  examTip?: string;
}

export interface LessonSection {
  heading: string;
  body: string[];
  keyFormula?: string;
  keyPoints?: string[];
  warning?: string;
}

export interface PracticeQuestion {
  id: string;
  part?: "Del 1" | "Del 2" | "Muntlig-praktisk";
  difficulty: "Grunnleggende" | "Middels" | "Eksamen";
  prompt: string;
  type: "mcq" | "numeric";
  options?: string[];
  correctOptionIndex?: number;
  numericAnswer?: number;
  numericTolerance?: number;
  unit?: string;
  hint: string;
  solution: string[];
}

export interface LabExperiment {
  title: string;
  purpose: string;
  hypothesis: string;
  equipment: string[];
  procedure: string[];
  expectedResult: string;
  theoryConnection: string;
  errorSources: string[];
  sensorQuestions: {
    question: string;
    modelAnswer: string;
  }[];
}

export type InteractiveToolId =
  | "standardform"
  | "vekstfaktor"
  | "funksjonsplotter"
  | "statistikk"
  | "sannsynlighet"
  | "laan"
  | "krysningsskjema"
  | "halveringstid"
  | "emspekter"
  | "naeringslab"
  | "karbonbudsjett"
  | "energikalkulator";

export interface CurriculumModule {
  slug: string;
  subject: SubjectId;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedHours: number;
  curriculumCode: string;
  competenceGoals: string[];
  examWeight: "Høy" | "Middels";
  interactiveTool?: InteractiveToolId;
  sections: LessonSection[];
  examples: WorkedExample[];
  labExperiment?: LabExperiment;
  questions: PracticeQuestion[];
}

export interface RoadmapTask {
  id: string;
  title: string;
  subject: SubjectId | "felles";
  href?: string;
  estimatedMinutes: number;
}

export interface RoadmapWeek {
  weekNumber: number;
  dateRange: string;
  title: string;
  focus: string;
  tasks: RoadmapTask[];
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  period: string;
  goal: string;
  milestone: string;
  accent: "blue" | "emerald" | "amber" | "violet" | "rose";
  weeks: RoadmapWeek[];
}

export interface FlashcardItem {
  id: string;
  subject: SubjectId;
  topic: string;
  front: string;
  back: string;
  formula?: string;
}

export interface OralExamPrompt {
  id: string;
  code: string;
  title: string;
  theme: string;
  scenario: string;
  tasks: string[];
  suggestedLab: string;
  competenceGoals: string[];
  sensorFollowUps: {
    question: string;
    grade4: string;
    grade6: string;
  }[];
}

export interface ExamAttemptRecord {
  id: string;
  date: string;
  subject: SubjectId;
  mode: string;
  score: number;
  maxScore: number;
  estimatedGrade: number;
  durationSeconds: number;
}

export type FlashcardRating = "hard" | "medium" | "easy";

export interface StudentProgress {
  studentName: string;
  mathExamDate: string;
  scienceExamDate: string;
  completedLessons: string[]; // `${subject}:${slug}`
  solvedQuestions: string[]; // question id
  roadmapChecked: string[]; // roadmap task id
  flashcardRatings: Record<string, FlashcardRating>;
  examAttempts: ExamAttemptRecord[];
  oralNotes: Record<string, string>;
  studyDays: string[]; // YYYY-MM-DD
  xp: number;
  theme: "light" | "dark";
}
