import type { CEFRLevel } from "./language";

export interface CurriculumSentence {
  id: string;
  german: string;
  english: string;
  vocabularyIds: string[];
  grammarIds: string[];
}

export interface CurriculumText {
  id: string;
  title: string;
  level: CEFRLevel;
  topic: string;
  estimatedMinutes: number;
  englishSummary: string;
  sentences: CurriculumSentence[];
}

export interface TextReference {
  sourceTextId: string;
  sourceSentenceId: string;
  sourceExcerpt?: string;
}
