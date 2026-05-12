import type { CEFRLevel } from "./language";
import type { SrsGrade } from "./vocabulary";

export type TextLearningStep = "text" | "meaning" | "patterns" | "vocabulary" | "practice" | "reread";
export type PersonalWordStatus = "unknown" | "learning" | "known" | "mastered";
export type TextReadiness = "ready" | "stretch" | "difficult";
export type WeaknessCategory =
  | "articles"
  | "verb-endings"
  | "word-order"
  | "negation"
  | "accusative"
  | "prepositions"
  | "vocabulary-recall"
  | "reading-comprehension";

export interface TextProgress {
  textId: string;
  firstReadKnownPercentage: number;
  currentKnownPercentage: number;
  knownWordIds: string[];
  unknownWordIds: string[];
  grammarPatternsUnlocked: string[];
  rereadCount: number;
  completedSteps: TextLearningStep[];
  lastReadAt?: string;
}

export interface PersonalVocabularyItem {
  id: string;
  word: string;
  normalizedWord: string;
  sourceTextId: string;
  sourceSentenceId: string;
  sentenceContext: string;
  status: PersonalWordStatus;
  addedAt: string;
  lastReviewedAt?: string;
  nextReviewAt?: string;
  reviewInterval: number;
  ease: number;
  lastGrade?: SrsGrade;
}

export interface GrammarHighlight {
  id: string;
  textId: string;
  sentenceId: string;
  grammarTopicId: string;
  highlightedText: string;
  explanation: string;
  lessonId: string;
}

export interface TextDifficulty {
  textId: string;
  readiness: TextReadiness;
  knownWords: number;
  unknownWords: number;
  knownPercentage: number;
  averageSentenceLength: number;
  grammarTargetCount: number;
  recommendedLevel: CEFRLevel;
}

export interface WeaknessEvidence {
  id: string;
  sourceId: string;
  sourceType: "text" | "grammar" | "vocabulary" | "reading" | "checkpoint";
  note: string;
  date: string;
}

export interface WeaknessMapEntry {
  category: WeaknessCategory;
  score: number;
  evidence: WeaknessEvidence[];
  recommendedReviewIds: string[];
}

export interface SentenceReconstructionExercise {
  id: string;
  textId: string;
  sentenceId: string;
  targetSentence: string;
  chunks: string[];
  grammarTopicIds: string[];
}

export interface ReadingExamQuestion {
  id: string;
  textId: string;
  type: "richtig-falsch" | "multiple-choice" | "matching" | "form-completion";
  question: string;
  options: string[];
  correctIndex: number;
  sourceSentenceId?: string;
}

export interface Checkpoint {
  id: string;
  type: "reading" | "vocabulary" | "grammar" | "mixed";
  title: string;
  relatedTextIds: string[];
  relatedGrammarIds: string[];
  relatedVocabularyIds: string[];
  questions: ReadingExamQuestion[];
}

export interface CheckpointResult {
  checkpointId: string;
  completedAt: string;
  score: number;
  total: number;
  weaknessCategories: WeaknessCategory[];
}

export interface WritingResponse {
  taskId: string;
  textId: string;
  prompt: string;
  response: string;
  savedAt: string;
}

export interface WritingTask {
  id: string;
  textId: string;
  promptGerman: string;
  supportEnglish: string;
  targetGrammarIds: string[];
  targetVocabularyIds: string[];
}

export interface CanDoSkill {
  id: string;
  level: CEFRLevel;
  title: string;
  relatedTextIds: string[];
  relatedGrammarIds: string[];
  relatedVocabularyIds: string[];
  status: "locked" | "available" | "in-progress" | "completed";
}

export interface TutorContext {
  textId: string;
  sentenceId?: string;
  selectedWord?: string;
  learnerLevel: CEFRLevel;
  relatedGrammarIds: string[];
  relatedVocabularyIds: string[];
}
