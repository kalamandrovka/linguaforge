import type { SrsCardState, SrsGrade } from "@/types/vocabulary";
import { addDays, todayISO } from "./utils";

export const GRADE_VALUES: Record<SrsGrade, number> = {
  again: 0,
  "very-hard": 1,
  hard: 3,
  good: 4,
  easy: 5,
};

export function newCard(wordId: string): SrsCardState {
  return {
    wordId,
    easiness: 2.5,
    interval: 0,
    repetitions: 0,
    dueDate: todayISO(),
  };
}

export function reviewCard(card: SrsCardState, grade: SrsGrade): SrsCardState {
  const q = GRADE_VALUES[grade];
  const today = todayISO();
  let { easiness, interval, repetitions } = card;

  if (q < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) {
      interval = grade === "easy" ? 4 : 1;
    } else if (repetitions === 2) {
      interval = grade === "easy" ? 7 : 6;
    } else {
      const factor = grade === "hard" ? Math.max(1.2, easiness - 0.15) : easiness;
      interval = Math.max(1, Math.round(interval * factor));
      if (grade === "easy") interval = Math.round(interval * 1.3);
    }
  }

  easiness = easiness + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (easiness < 1.3) easiness = 1.3;

  return {
    ...card,
    easiness,
    interval,
    repetitions,
    dueDate: addDays(today, interval),
    lastReviewedDate: today,
    lastGrade: grade,
  };
}

export function isDue(card: SrsCardState, now: string = todayISO()): boolean {
  return new Date(card.dueDate).getTime() <= new Date(now).getTime();
}

export function dueSort(a: SrsCardState, b: SrsCardState): number {
  return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
}
