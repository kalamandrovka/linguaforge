"use client";

import { useCallback, useEffect, useState } from "react";
import {
  defaultProgress,
  readProgress,
  writeProgress,
  awardXP as awardXPFn,
  setLessonStatus as setLessonStatusFn,
  setReadingStatus as setReadingStatusFn,
  gradeWord as gradeWordFn,
  ensureSrsCard as ensureSrsCardFn,
  setLanguageAndLevel as setLangLevelFn,
  setLevel as setLevelFn,
  recordAnswer as recordAnswerFn,
  setLastVisited as setLastVisitedFn,
  setLearningPathway as setLearningPathwayFn,
  completeTextStep as completeTextStepFn,
  saveUnknownWord as saveUnknownWordFn,
  markPersonalWordKnown as markPersonalWordKnownFn,
  unlockGrammarPattern as unlockGrammarPatternFn,
  recordWeakness as recordWeaknessFn,
  saveWritingResponse as saveWritingResponseFn,
  resetProgress as resetProgressFn,
  exportProgress as exportProgressFn,
  importProgress as importProgressFn,
} from "@/lib/progress";
import type { CEFRLevel, LanguageCode } from "@/types/language";
import type { LearningPath, UserLearningProfile } from "@/types/pathway";
import type { LessonProgress, UserProgress } from "@/types/progress";
import type { TextLearningStep, WeaknessCategory } from "@/types/textLearning";
import type { SrsGrade } from "@/types/vocabulary";

export function useProgress() {
  const [progress, setProgressState] = useState<UserProgress>(() => defaultProgress());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setProgressState(readProgress());
    setIsReady(true);
    const handler = () => setProgressState(readProgress());
    window.addEventListener("linguaforge:progress-updated", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("linguaforge:progress-updated", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const update = useCallback((next: UserProgress) => {
    writeProgress(next);
    setProgressState(next);
  }, []);

  const awardXP = useCallback(
    (amount: number) => update(awardXPFn(readProgress(), amount)),
    [update]
  );

  const completeLesson = useCallback(
    (lessonId: string, score?: number) => {
      const p = readProgress();
      const next = setLessonStatusFn(p, lessonId, "completed", score);
      update(next);
    },
    [update]
  );

  const startLesson = useCallback(
    (lessonId: string) => {
      const p = readProgress();
      const cur = p.lessons[lessonId]?.status;
      if (cur === "completed") return;
      update(setLessonStatusFn(p, lessonId, "in-progress"));
    },
    [update]
  );

  const completeReading = useCallback(
    (readingId: string, score?: number) => {
      const p = readProgress();
      update(setReadingStatusFn(p, readingId, "completed", score));
    },
    [update]
  );

  const startReading = useCallback(
    (readingId: string) => {
      const p = readProgress();
      const cur = p.readings[readingId]?.status;
      if (cur === "completed") return;
      update(setReadingStatusFn(p, readingId, "in-progress"));
    },
    [update]
  );

  const gradeWord = useCallback(
    (wordId: string, grade: SrsGrade) => {
      update(gradeWordFn(readProgress(), wordId, grade));
    },
    [update]
  );

  const ensureSrsCard = useCallback(
    (wordId: string) => {
      const p = readProgress();
      if (p.srs[wordId]) return;
      update(ensureSrsCardFn(p, wordId));
    },
    [update]
  );

  const recordAnswer = useCallback(
    (correct: boolean) => update(recordAnswerFn(readProgress(), correct)),
    [update]
  );

  const setLanguageAndLevel = useCallback(
    (language: LanguageCode, level: CEFRLevel) => {
      update(setLangLevelFn(readProgress(), language, level));
    },
    [update]
  );

  const setLevel = useCallback(
    (level: CEFRLevel) => update(setLevelFn(readProgress(), level)),
    [update]
  );

  const setLastVisited = useCallback(
    (route: string) => update(setLastVisitedFn(readProgress(), route)),
    [update]
  );

  const setLearningPathway = useCallback(
    (learningProfile: UserLearningProfile, learningPath: LearningPath) => {
      update(setLearningPathwayFn(readProgress(), learningProfile, learningPath));
    },
    [update]
  );

  const completeTextStep = useCallback(
    (textId: string, step: TextLearningStep, knownPercentage?: number) => {
      update(completeTextStepFn(readProgress(), textId, step, knownPercentage));
    },
    [update]
  );

  const saveUnknownWord = useCallback(
    (input: { word: string; sourceTextId: string; sourceSentenceId: string; sentenceContext: string }) => {
      update(saveUnknownWordFn(readProgress(), input));
    },
    [update]
  );

  const markPersonalWordKnown = useCallback(
    (itemId: string) => {
      update(markPersonalWordKnownFn(readProgress(), itemId));
    },
    [update]
  );

  const unlockGrammarPattern = useCallback(
    (textId: string, grammarTopicId: string) => {
      update(unlockGrammarPatternFn(readProgress(), textId, grammarTopicId));
    },
    [update]
  );

  const recordWeakness = useCallback(
    (
      category: WeaknessCategory,
      evidence: { sourceId: string; sourceType: "text" | "grammar" | "vocabulary" | "reading" | "checkpoint"; note: string; recommendedReviewId?: string }
    ) => {
      update(recordWeaknessFn(readProgress(), category, evidence));
    },
    [update]
  );

  const saveWritingResponse = useCallback(
    (taskId: string, textId: string, prompt: string, response: string) => {
      update(saveWritingResponseFn(readProgress(), taskId, textId, prompt, response));
    },
    [update]
  );

  const resetProgress = useCallback(() => {
    const fresh = resetProgressFn();
    setProgressState(fresh);
  }, []);

  const exportProgress = useCallback(() => exportProgressFn(readProgress()), []);

  const importProgress = useCallback(
    (json: string): boolean => {
      const parsed = importProgressFn(json);
      if (!parsed) return false;
      update(parsed);
      return true;
    },
    [update]
  );

  return {
    progress,
    isReady,
    awardXP,
    startLesson,
    completeLesson,
    startReading,
    completeReading,
    gradeWord,
    ensureSrsCard,
    recordAnswer,
    setLanguageAndLevel,
    setLevel,
    setLastVisited,
    setLearningPathway,
    completeTextStep,
    saveUnknownWord,
    markPersonalWordKnown,
    unlockGrammarPattern,
    recordWeakness,
    saveWritingResponse,
    resetProgress,
    exportProgress,
    importProgress,
  };
}

export type LessonStatus = LessonProgress["status"];
