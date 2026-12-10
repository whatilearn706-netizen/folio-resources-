export type TrackId = 'beginner' | 'intermediate' | 'pro';

export type DepthMode = 'simple' | 'engineer';

export type InteractiveLabType = 'binary' | 'memory-box' | 'http-flow';

export interface CodeTestCase {
  id: string;
  label: string;
  testCode: string;
  expectedOutput?: string;
}

export interface CodeChallenge {
  title: string;
  prompt: string;
  starterCode: string;
  solutionCode: string;
  hint: string;
  tests: CodeTestCase[];
}

export interface QuizQuestion {
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonCodeExample {
  title: string;
  language: string;
  code: string;
  output?: string;
}

export interface LessonSection {
  heading: string;
  simpleBody: string;
  engineerBody: string;
  analogy?: string;
  codeExample?: LessonCodeExample;
  commonMistake?: string;
}

export interface Lesson {
  id: string;
  slug: string;
  moduleId: string;
  order: number;
  title: string;
  tagline: string;
  durationMinutes: number;
  xp: number;
  csDegreeTag: string;
  hook: string;
  sections: LessonSection[];
  lab?: InteractiveLabType;
  challenge?: CodeChallenge;
  quiz: QuizQuestion;
  takeaway: string;
}

export interface CurriculumModule {
  id: string;
  trackId: TrackId;
  order: number;
  title: string;
  subtitle: string;
  csEquivalent: string;
  outcome: string;
  estimatedHours: number;
  lessonSlugs?: string[];
  previewTopics?: string[];
}

export interface Track {
  id: TrackId;
  name: string;
  badge: string;
  status: 'live' | 'coming_soon';
  audience: string;
  yearsCovered: string;
  tagline: string;
  description: string;
  accentHex: string;
  capstoneTitle: string;
  outcomes: string[];
  modules: CurriculumModule[];
}

export interface LearnerProgress {
  completedLessons: string[];
  solvedChallenges: string[];
  passedQuizzes: string[];
  depthMode: DepthMode;
  lastLessonSlug: string | null;
  xp: number;
  updatedAt: string;
}
