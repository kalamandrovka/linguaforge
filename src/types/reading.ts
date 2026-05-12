import type { CEFRLevel } from "./language";
import type { ExamplePair, SentenceExercise } from "./grammar";

export interface ComprehensionQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface ReadingText {
  id: string;
  title: string;
  level: CEFRLevel;
  topic: string;
  estimatedMinutes: number;
  germanText: string;
  englishSummary: string;
  vocabulary: ExamplePair[];
  comprehensionQuestions: ComprehensionQuestion[];
  sentenceChallenges: SentenceExercise[];
  vocabularyRefs?: string[];
  grammarRefs?: string[];
}
