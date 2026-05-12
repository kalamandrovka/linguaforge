import type { CEFRLevel, LanguageCode } from "./language";
import type { LearningPath, UserLearningProfile } from "./pathway";
import type { CheckpointResult, PersonalVocabularyItem, TextProgress, WeaknessMapEntry, WritingResponse } from "./textLearning";
import type { SrsCardState } from "./vocabulary";

export interface DailyStats {
  date: string;
  xpEarned: number;
  lessonsCompleted: number;
  wordsReviewed: number;
  correctAnswers: number;
  incorrectAnswers: number;
}

export interface LessonProgress {
  status: "not-started" | "in-progress" | "completed";
  bestScore?: number;
  completedAt?: string;
}

export interface UserProgress {
  version: number;
  selectedLanguage: LanguageCode;
  selectedLevel: CEFRLevel;
  xp: number;
  streak: number;
  lastActivityDate: string | null;
  lessons: Record<string, LessonProgress>;
  readings: Record<string, LessonProgress>;
  srs: Record<string, SrsCardState>;
  dailyStats: DailyStats[];
  lastVisitedRoute?: string | null;
  learningProfile?: UserLearningProfile | null;
  learningPath?: LearningPath | null;
  textProgress?: Record<string, TextProgress>;
  personalVocabulary?: Record<string, PersonalVocabularyItem>;
  weaknessMap?: Partial<Record<WeaknessCategoryKey, WeaknessMapEntry>>;
  checkpointResults?: Record<string, CheckpointResult>;
  writingResponses?: Record<string, WritingResponse>;
}

export type WeaknessCategoryKey = WeaknessMapEntry["category"];
