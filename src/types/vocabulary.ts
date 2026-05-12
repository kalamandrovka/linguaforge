import type { CEFRLevel } from "./language";
import type { ExamplePair } from "./grammar";
import type { TextReference } from "./curriculum";

export type PartOfSpeech =
  | "noun"
  | "verb"
  | "adjective"
  | "adverb"
  | "preposition"
  | "conjunction"
  | "pronoun"
  | "article"
  | "phrase"
  | "number";

export type Gender = "der" | "die" | "das";

export interface VocabWord extends Partial<TextReference> {
  id: string;
  german: string;
  english: string;
  level: CEFRLevel;
  partOfSpeech: PartOfSpeech;
  gender?: Gender;
  plural?: string;
  infinitive?: string;
  exampleGerman: string;
  exampleEnglish: string;
  tags: string[];
  acceptedAnswers: string[];
}

export interface VocabSentencePrompt {
  id: string;
  english: string;
  acceptedAnswers: string[];
  level: CEFRLevel;
  targetWords: string[];
  grammarTags: string[];
  hint?: string;
  explanation: string;
}

export type SrsGrade = "again" | "very-hard" | "hard" | "good" | "easy";

export interface SrsCardState {
  wordId: string;
  easiness: number;
  interval: number;
  repetitions: number;
  dueDate: string;
  lastReviewedDate?: string;
  lastGrade?: SrsGrade;
}
