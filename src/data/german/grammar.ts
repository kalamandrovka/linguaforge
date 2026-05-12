import type { GrammarLesson } from "@/types/grammar";
import { LINGUIN_GRAMMAR_LESSONS } from "./linguinGrammarSources";

export const GRAMMAR_LESSONS: GrammarLesson[] = LINGUIN_GRAMMAR_LESSONS;

export function findLesson(id: string) {
  return GRAMMAR_LESSONS.find((lesson) => lesson.id === id);
}
