import type { CurriculumNode } from "@/types/grammar";
import { GRAMMAR_LESSONS } from "./grammar";

export const CURRICULUM: CurriculumNode[] = [
  ...GRAMMAR_LESSONS.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    level: lesson.level,
    topic: lesson.topic,
    status: "available" as const,
  })),
];
