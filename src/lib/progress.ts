"use client";

import type { CEFRLevel, LanguageCode } from "@/types/language";
import type { LearningPath, UserLearningProfile } from "@/types/pathway";
import type { LessonProgress, UserProgress } from "@/types/progress";
import type { TextLearningStep, WeaknessCategory } from "@/types/textLearning";
import type { SrsCardState, SrsGrade } from "@/types/vocabulary";
import { addDays, daysBetween, todayISO } from "./utils";
import { newCard, reviewCard } from "./spacedRepetition";
import {
  markPersonalWordKnownInProgress,
  recordWeaknessInProgress,
  saveUnknownWordToProgress,
  unlockGrammarPatternInProgress,
  withTextStep,
} from "./textLearning";

const STORAGE_KEY = "linguaforge.progress.v1";
const VERSION = 1;

export const XP_REWARDS = {
  lessonCompleted: 25,
  quizQuestion: 5,
  sentenceCorrect: 8,
  sentenceAlmost: 3,
  vocabReview: 4,
  vocabSentenceCorrect: 8,
  readingCompleted: 30,
  comprehensionCorrect: 6,
};

export function defaultProgress(): UserProgress {
  return {
    version: VERSION,
    selectedLanguage: "de",
    selectedLevel: "A1",
    xp: 0,
    streak: 0,
    lastActivityDate: null,
    lessons: {},
    readings: {},
    srs: {},
    dailyStats: [],
    lastVisitedRoute: null,
    learningProfile: null,
    learningPath: null,
    textProgress: {},
    personalVocabulary: {},
    weaknessMap: {},
    checkpointResults: {},
    writingResponses: {},
  };
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readProgress(): UserProgress {
  if (!isBrowser()) return defaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw) as UserProgress;
    if (!parsed || typeof parsed !== "object") return defaultProgress();
    return { ...defaultProgress(), ...parsed };
  } catch {
    return defaultProgress();
  }
}

export function writeProgress(p: UserProgress): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    window.dispatchEvent(new CustomEvent("linguaforge:progress-updated"));
  } catch {
    // ignore
  }
}

export function isOnboarded(p: UserProgress): boolean {
  return p.lastActivityDate !== null || p.xp > 0 || Object.keys(p.lessons).length > 0;
}

export function setLanguageAndLevel(p: UserProgress, language: LanguageCode, level: CEFRLevel): UserProgress {
  return { ...p, selectedLanguage: language, selectedLevel: level };
}

export function setLevel(p: UserProgress, level: CEFRLevel): UserProgress {
  return { ...p, selectedLevel: level };
}

function ensureTodayStats(p: UserProgress): UserProgress {
  const today = todayISO();
  const last = p.dailyStats[p.dailyStats.length - 1];
  if (last && last.date === today) return p;
  return {
    ...p,
    dailyStats: [
      ...p.dailyStats,
      {
        date: today,
        xpEarned: 0,
        lessonsCompleted: 0,
        wordsReviewed: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
      },
    ].slice(-60),
  };
}

function bumpStats(p: UserProgress, patch: Partial<UserProgress["dailyStats"][number]>): UserProgress {
  const today = todayISO();
  const next = ensureTodayStats(p);
  const stats = [...next.dailyStats];
  const idx = stats.length - 1;
  const cur = stats[idx];
  stats[idx] = {
    ...cur,
    xpEarned: cur.xpEarned + (patch.xpEarned ?? 0),
    lessonsCompleted: cur.lessonsCompleted + (patch.lessonsCompleted ?? 0),
    wordsReviewed: cur.wordsReviewed + (patch.wordsReviewed ?? 0),
    correctAnswers: cur.correctAnswers + (patch.correctAnswers ?? 0),
    incorrectAnswers: cur.incorrectAnswers + (patch.incorrectAnswers ?? 0),
    date: today,
  };
  return { ...next, dailyStats: stats };
}

export function touchStreak(p: UserProgress): UserProgress {
  const today = todayISO();
  if (!p.lastActivityDate) {
    return { ...p, streak: 1, lastActivityDate: today };
  }
  const diff = daysBetween(p.lastActivityDate, today);
  if (diff === 0) return p;
  if (diff === 1) {
    return { ...p, streak: p.streak + 1, lastActivityDate: today };
  }
  return { ...p, streak: 1, lastActivityDate: today };
}

export function awardXP(p: UserProgress, amount: number): UserProgress {
  if (amount <= 0) return p;
  const next = touchStreak(p);
  const withStats = bumpStats(next, { xpEarned: amount });
  return { ...withStats, xp: withStats.xp + amount };
}

export function recordAnswer(p: UserProgress, correct: boolean): UserProgress {
  return bumpStats(p, correct ? { correctAnswers: 1 } : { incorrectAnswers: 1 });
}

export function setLessonStatus(
  p: UserProgress,
  lessonId: string,
  status: LessonProgress["status"],
  bestScore?: number
): UserProgress {
  const prev = p.lessons[lessonId];
  const next: LessonProgress = {
    status,
    bestScore: Math.max(prev?.bestScore ?? 0, bestScore ?? 0) || prev?.bestScore,
    completedAt: status === "completed" ? todayISO() : prev?.completedAt,
  };
  const lessons = { ...p.lessons, [lessonId]: next };
  let updated: UserProgress = { ...p, lessons };
  if (status === "completed" && prev?.status !== "completed") {
    updated = bumpStats(updated, { lessonsCompleted: 1 });
  }
  return updated;
}

export function setReadingStatus(
  p: UserProgress,
  readingId: string,
  status: LessonProgress["status"],
  bestScore?: number
): UserProgress {
  const prev = p.readings[readingId];
  const next: LessonProgress = {
    status,
    bestScore: Math.max(prev?.bestScore ?? 0, bestScore ?? 0) || prev?.bestScore,
    completedAt: status === "completed" ? todayISO() : prev?.completedAt,
  };
  return { ...p, readings: { ...p.readings, [readingId]: next } };
}

export function gradeWord(p: UserProgress, wordId: string, grade: SrsGrade): UserProgress {
  const existing = p.srs[wordId] ?? newCard(wordId);
  const updated = reviewCard(existing, grade);
  const withStats = bumpStats(p, { wordsReviewed: 1 });
  return { ...withStats, srs: { ...withStats.srs, [wordId]: updated } };
}

export function ensureSrsCard(p: UserProgress, wordId: string): UserProgress {
  if (p.srs[wordId]) return p;
  return { ...p, srs: { ...p.srs, [wordId]: newCard(wordId) } };
}

export function getDueCards(p: UserProgress, allWordIds: string[]): SrsCardState[] {
  const today = todayISO();
  const result: SrsCardState[] = [];
  for (const id of allWordIds) {
    const card = p.srs[id];
    if (!card) {
      // treat as new (due today)
      result.push(newCard(id));
    } else if (new Date(card.dueDate).getTime() <= new Date(today).getTime()) {
      result.push(card);
    }
  }
  return result.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
}

export function setLastVisited(p: UserProgress, route: string): UserProgress {
  return { ...p, lastVisitedRoute: route };
}

export function setLearningPathway(p: UserProgress, learningProfile: UserLearningProfile, learningPath: LearningPath): UserProgress {
  return {
    ...p,
    selectedLevel: learningProfile.currentLevel === "A0" || learningProfile.currentLevel === "C1+" ? p.selectedLevel : learningProfile.currentLevel,
    learningProfile,
    learningPath,
  };
}

export function completeTextStep(p: UserProgress, textId: string, step: TextLearningStep, knownPercentage?: number): UserProgress {
  return withTextStep(p, textId, step, knownPercentage);
}

export function saveUnknownWord(
  p: UserProgress,
  input: { word: string; sourceTextId: string; sourceSentenceId: string; sentenceContext: string }
): UserProgress {
  return saveUnknownWordToProgress(p, input);
}

export function markPersonalWordKnown(p: UserProgress, itemId: string): UserProgress {
  return markPersonalWordKnownInProgress(p, itemId);
}

export function unlockGrammarPattern(p: UserProgress, textId: string, grammarTopicId: string): UserProgress {
  return unlockGrammarPatternInProgress(p, textId, grammarTopicId);
}

export function recordWeakness(
  p: UserProgress,
  category: WeaknessCategory,
  evidence: { sourceId: string; sourceType: "text" | "grammar" | "vocabulary" | "reading" | "checkpoint"; note: string; recommendedReviewId?: string }
): UserProgress {
  return recordWeaknessInProgress(p, category, evidence);
}

export function saveWritingResponse(p: UserProgress, taskId: string, textId: string, prompt: string, response: string): UserProgress {
  if (!response.trim()) return p;
  return {
    ...p,
    writingResponses: {
      ...(p.writingResponses ?? {}),
      [taskId]: {
        taskId,
        textId,
        prompt,
        response: response.trim(),
        savedAt: todayISO(),
      },
    },
  };
}

export function resetProgress(): UserProgress {
  const fresh = defaultProgress();
  writeProgress(fresh);
  return fresh;
}

export function exportProgress(p: UserProgress): string {
  return JSON.stringify(p, null, 2);
}

export function importProgress(json: string): UserProgress | null {
  try {
    const parsed = JSON.parse(json) as UserProgress;
    if (!parsed || typeof parsed !== "object") return null;
    if (typeof parsed.xp !== "number") return null;
    return { ...defaultProgress(), ...parsed };
  } catch {
    return null;
  }
}

export const STORAGE_KEY_NAME = STORAGE_KEY;
