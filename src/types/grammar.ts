import type { CEFRLevel } from "./language";

export interface ExamplePair {
  german: string;
  english: string;
  highlight?: string;
  sourceTextId?: string;
  sourceSentenceId?: string;
  sourceLabel?: string;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SentenceExercise {
  english: string;
  acceptedAnswers: string[];
  hint?: string;
  explanation: string;
}

export interface GrammarLesson {
  id: string;
  title: string;
  level: CEFRLevel;
  topic: string;
  summary: string;
  explanation: string;
  rules: string[];
  examples: ExamplePair[];
  commonMistakes: string[];
  quiz: QuizQuestion[];
  sentenceExercises: SentenceExercise[];
  sourceTextIds?: string[];
  sourceUrl?: string;
  sourceLabel?: string;
  category?: string;
  formationPatterns?: string[];
  usageCategories?: string[];
}

export interface CurriculumNode {
  id: string;
  title: string;
  level: CEFRLevel;
  topic: string;
  status: "available" | "coming-soon";
}
