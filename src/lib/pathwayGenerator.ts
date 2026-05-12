import { A1_TEXT_READINGS } from "@/data/german/a1TextReadings";
import { GRAMMAR_TEXT_READINGS } from "@/data/german/grammarTextReadings";
import { CONNECTOR_LESSONS, LEARNER_JOURNEY_STAGES } from "@/data/german/learnerJourney";
import { GRAMMAR_LESSONS } from "@/data/german/grammar";
import { VOCABULARY } from "@/data/german/vocabulary";
import type { CEFRLevel } from "@/types/language";
import type {
  LearningPath,
  PathwayCurrentLevel,
  PathwayGoal,
  PathwayIntensity,
  PathwayItem,
  PathwayMilestone,
  UserLearningProfile,
  WeeklyPlan,
} from "@/types/pathway";
import type { UserProgress } from "@/types/progress";
import { addDays, daysBetween, isoDateOnly, todayISO } from "./utils";

const levelOrder: PathwayCurrentLevel[] = ["A0", "A1", "A2", "B1", "B2", "C1", "C1+"];
const targetLevels: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1"];

const recommendedWeeksByStep: Record<string, [number, number]> = {
  "A0>A1": [8, 12],
  "A1>A2": [10, 14],
  "A2>B1": [14, 20],
  "B1>B2": [20, 28],
  "B2>C1": [28, 40],
};

export const pathwayGoalLabels: Record<PathwayGoal, string> = {
  travel: "Travel",
  "daily-conversation": "Daily conversation",
  work: "Work",
  study: "Study",
  "exam-preparation": "Exam preparation",
  immigration: "Immigration",
  "general-fluency": "General fluency",
};

export function getLevelIndex(level: PathwayCurrentLevel) {
  return levelOrder.indexOf(level);
}

export function getAllowedTargets(currentLevel: PathwayCurrentLevel): CEFRLevel[] {
  const current = getLevelIndex(currentLevel);
  return targetLevels.filter((level) => getLevelIndex(level) > current || currentLevel === "C1+");
}

export function validateLearningProfileInput(profile: UserLearningProfile): string[] {
  const issues: string[] = [];
  if (getAllowedTargets(profile.currentLevel).length > 0 && getLevelIndex(profile.targetLevel) <= getLevelIndex(profile.currentLevel)) {
    issues.push("Target level should be above current level.");
  }
  if (!Number.isFinite(profile.minutesPerDay) || profile.minutesPerDay <= 0) issues.push("Daily study time must be positive.");
  if (!Number.isFinite(profile.studyDaysPerWeek) || profile.studyDaysPerWeek < 1 || profile.studyDaysPerWeek > 7) issues.push("Study days must be between 1 and 7.");
  if (Number.isNaN(new Date(profile.targetDate).getTime())) issues.push("Target date must be valid.");
  return issues;
}

export function recommendedWeeks(currentLevel: PathwayCurrentLevel, targetLevel: CEFRLevel, minutesPerDay: number, daysPerWeek: number) {
  const from = Math.max(0, getLevelIndex(currentLevel));
  const to = getLevelIndex(targetLevel);
  let min = 0;
  let max = 0;

  for (let index = from; index < to; index += 1) {
    const key = `${levelOrder[index]}>${levelOrder[index + 1]}`;
    const step = recommendedWeeksByStep[key];
    if (step) {
      min += step[0];
      max += step[1];
    }
  }

  if (min === 0 || max === 0) {
    min = 8;
    max = 12;
  }

  const weeklyMinutes = minutesPerDay * daysPerWeek;
  const paceFactor = weeklyMinutes >= 300 ? 0.8 : weeklyMinutes >= 150 ? 1 : weeklyMinutes >= 80 ? 1.25 : 1.55;
  return {
    min: Math.max(4, Math.round(min * paceFactor)),
    max: Math.max(6, Math.round(max * paceFactor)),
  };
}

export function recommendedTargetDate(currentLevel: PathwayCurrentLevel, targetLevel: CEFRLevel, minutesPerDay: number, daysPerWeek: number) {
  const weeks = recommendedWeeks(currentLevel, targetLevel, minutesPerDay, daysPerWeek);
  return addDays(todayISO(), Math.round(((weeks.min + weeks.max) / 2) * 7));
}

export function getIntensity(targetDate: string, recommendedDate: string): PathwayIntensity {
  const today = todayISO();
  const chosenDays = Math.max(1, daysBetween(today, targetDate));
  const recommendedDays = Math.max(1, daysBetween(today, recommendedDate));
  const ratio = chosenDays / recommendedDays;
  if (ratio < 0.75) return "intensive";
  if (ratio < 1) return "focused";
  if (ratio > 1.35) return "light";
  return "steady";
}

function applyStatus(item: PathwayItem, progress: UserProgress, priorCompleted: Set<string>): PathwayItem {
  const completed =
    priorCompleted.has(item.id) ||
    (item.relatedConnectorId ? progress.lessons[item.relatedConnectorId]?.status === "completed" : false) ||
    (item.relatedGrammarId ? progress.lessons[item.relatedGrammarId]?.status === "completed" : false) ||
    (item.type === "reading" && item.relatedTextId ? progress.readings[item.relatedTextId]?.status === "completed" : false) ||
    (item.type === "text" && item.relatedTextId ? progress.readings[item.relatedTextId]?.status === "completed" : false);

  if (completed) return { ...item, status: "completed" };
  return item;
}

function makeItem(input: Omit<PathwayItem, "status">): PathwayItem {
  return { ...input, status: input.order <= 8 ? "available" : "locked" };
}

function buildA1Items(startOrder: number, targetLevel: CEFRLevel): PathwayItem[] {
  const items: PathwayItem[] = [];
  let order = startOrder;
  for (const stage of LEARNER_JOURNEY_STAGES) {
    for (const textId of stage.textIds.filter((id, index, arr) => arr.indexOf(id) === index)) {
      const reading = A1_TEXT_READINGS.find((text) => text.id === textId) ?? GRAMMAR_TEXT_READINGS.find((text) => text.id === textId);
      items.push(makeItem({
        id: `path-text-${textId}`,
        type: "text",
        title: reading ? `Read: ${reading.title}` : `Read text: ${textId}`,
        relatedTextId: textId,
        route: `/reading/${textId}`,
        estimatedMinutes: 8,
        level: "A1",
        order: order++,
      }));
    }

    for (const connectorId of stage.connectorLessonIds) {
      const connector = CONNECTOR_LESSONS.find((lesson) => lesson.id === connectorId);
      if (!connector) continue;
      items.push(makeItem({
        id: `path-connector-${connector.id}`,
        type: "connector",
        title: connector.title,
        relatedConnectorId: connector.id,
        relatedTextId: connector.textRefs[0]?.textId,
        relatedGrammarId: connector.connectorGrammarIds[0],
        relatedVocabularyIds: connector.vocabularyIds,
        route: `/grammar/foundation/${connector.id}`,
        estimatedMinutes: 10,
        level: "A1",
        order: order++,
      }));
    }

    for (const grammarId of stage.grammarTopicIds) {
      const grammar = GRAMMAR_LESSONS.find((lesson) => lesson.id === grammarId && lesson.level === "A1");
      if (!grammar) continue;
      items.push(makeItem({
        id: `path-grammar-${grammar.id}`,
        type: "grammar",
        title: grammar.title,
        relatedGrammarId: grammar.id,
        relatedTextId: grammar.sourceTextIds?.[0],
        route: `/grammar/${grammar.id}`,
        estimatedMinutes: 12,
        level: "A1",
        order: order++,
      }));
    }

    const vocabIds = CONNECTOR_LESSONS
      .filter((lesson) => stage.connectorLessonIds.includes(lesson.id))
      .flatMap((lesson) => lesson.vocabularyIds)
      .filter((id, index, arr) => arr.indexOf(id) === index)
      .slice(0, 12);
    if (vocabIds.length > 0) {
      items.push(makeItem({
        id: `path-vocab-stage-${stage.stage}`,
        type: "vocabulary",
        title: `Review text vocabulary: Stage ${stage.stage}`,
        relatedVocabularyIds: vocabIds,
        route: "/words/review",
        estimatedMinutes: 8,
        level: "A1",
        order: order++,
      }));
    }

    if (stage.stage > 0 && stage.stage % 2 === 0) {
      items.push(makeItem({
        id: `path-review-stage-${stage.stage}`,
        type: "review",
        title: `Review day: Stages ${Math.max(0, stage.stage - 1)}-${stage.stage}`,
        route: "/words/sentences",
        estimatedMinutes: 15,
        level: "A1",
        order: order++,
      }));
    }
  }

  if (getLevelIndex(targetLevel) >= getLevelIndex("A1")) {
    items.push(makeItem({
      id: "path-checkpoint-a1",
      type: "checkpoint",
      title: "A1 checkpoint: mixed text and sentence practice",
      route: "/reading/a1-language-class",
      estimatedMinutes: 20,
      level: "A1",
      order: order++,
    }));
  }

  return items;
}

function buildReferenceLevelItems(startOrder: number, fromLevel: CEFRLevel, targetLevel: CEFRLevel): PathwayItem[] {
  const items: PathwayItem[] = [];
  let order = startOrder;
  const startIndex = getLevelIndex(fromLevel);
  const targetIndex = getLevelIndex(targetLevel);
  const levels = targetLevels.filter((level) => getLevelIndex(level) >= startIndex && getLevelIndex(level) <= targetIndex && level !== "A1");

  for (const level of levels) {
    const texts = GRAMMAR_TEXT_READINGS.filter((reading) => reading.level === level);
    const lessons = GRAMMAR_LESSONS.filter((lesson) => lesson.level === level);

    for (const text of texts) {
      items.push(makeItem({
        id: `path-text-${text.id}`,
        type: "text",
        title: `Read: ${text.title}`,
        relatedTextId: text.id,
        route: `/reading/${text.id}`,
        estimatedMinutes: level === "B2" || level === "C1" ? 18 : 12,
        level,
        order: order++,
      }));

      for (const grammarId of text.grammarRefs?.slice(0, 6) ?? []) {
        const lesson = lessons.find((candidate) => candidate.id === grammarId);
        if (!lesson) continue;
        items.push(makeItem({
          id: `path-grammar-${lesson.id}`,
          type: "grammar",
          title: lesson.title,
          relatedGrammarId: lesson.id,
          relatedTextId: text.id,
          route: `/grammar/${lesson.id}`,
          estimatedMinutes: 15,
          level,
          order: order++,
        }));
      }

      items.push(makeItem({
        id: `path-reading-${text.id}`,
        type: "reading",
        title: `Reading check: ${text.title}`,
        relatedTextId: text.id,
        route: `/reading/${text.id}`,
        estimatedMinutes: 12,
        level,
        order: order++,
      }));
      items.push(makeItem({
        id: `path-review-${text.id}`,
        type: "review",
        title: `Review: ${text.title}`,
        relatedTextId: text.id,
        route: "/words/sentences",
        estimatedMinutes: 12,
        level,
        order: order++,
      }));
    }

    items.push(makeItem({
      id: `path-checkpoint-${level.toLowerCase()}`,
      type: "checkpoint",
      title: `${level} checkpoint`,
      route: "/reading",
      estimatedMinutes: 25,
      level,
      order: order++,
    }));
  }

  return items;
}

function unlockNext(items: PathwayItem[], windowSize: number) {
  const firstIncompleteIndex = items.findIndex((item) => item.status !== "completed");
  if (firstIncompleteIndex < 0) {
    return items.map((item) => ({ ...item, status: "completed" as const }));
  }
  return items.map((item, index) => {
    if (item.status === "completed") return item;
    if (index <= firstIncompleteIndex + windowSize - 1) return { ...item, status: "available" as const };
    return { ...item, status: "locked" as const };
  });
}

function buildWeeklyPlan(items: PathwayItem[], profile: UserLearningProfile): WeeklyPlan[] {
  const totalWeeks = Math.max(1, Math.ceil(daysBetween(todayISO(), profile.targetDate) / 7));
  const targetMinutes = profile.minutesPerDay * profile.studyDaysPerWeek;
  const activeItems = items.filter((item) => item.type !== "review" || item.estimatedMinutes > 0);
  const perWeek = Math.max(1, Math.ceil(activeItems.length / totalWeeks));
  const weeks: WeeklyPlan[] = [];

  for (let week = 0; week < totalWeeks; week += 1) {
    const slice = activeItems.slice(week * perWeek, (week + 1) * perWeek);
    weeks.push({
      weekNumber: week + 1,
      weekStart: addDays(todayISO(), week * 7),
      targetMinutes,
      targetLessons: slice.length,
      itemIds: slice.map((item) => item.id),
      focus: slice[0]?.level ? `${slice[0].level} text-first practice` : "Review and checkpoint",
    });
  }

  return weeks;
}

function buildMilestones(items: PathwayItem[], profile: UserLearningProfile): PathwayMilestone[] {
  const checkpoints = items.filter((item) => item.type === "checkpoint");
  const totalDays = Math.max(1, daysBetween(todayISO(), profile.targetDate));
  return checkpoints.map((item, index) => ({
    id: `milestone-${item.id}`,
    title: item.title,
    itemOrder: item.order,
    targetDate: addDays(todayISO(), Math.round(((index + 1) / Math.max(1, checkpoints.length)) * totalDays)),
    status: item.status,
  }));
}

export function generateLearningProfile(input: {
  currentLevel: PathwayCurrentLevel;
  targetLevel: CEFRLevel;
  goal: PathwayGoal;
  minutesPerDay: number;
  studyDaysPerWeek: number;
  targetDate?: string;
  existing?: UserLearningProfile | null;
}): UserLearningProfile {
  const recommended = recommendedTargetDate(input.currentLevel, input.targetLevel, input.minutesPerDay, input.studyDaysPerWeek);
  const targetDate = input.targetDate ? isoDateOnly(input.targetDate) : recommended;
  const now = new Date().toISOString();
  return {
    currentLevel: input.currentLevel,
    targetLevel: input.targetLevel,
    goal: input.goal,
    minutesPerDay: input.minutesPerDay,
    studyDaysPerWeek: input.studyDaysPerWeek,
    targetDate,
    recommendedTargetDate: recommended,
    intensity: getIntensity(targetDate, recommended),
    createdAt: input.existing?.createdAt ?? now,
    updatedAt: now,
  };
}

export function generateLearningPath(profile: UserLearningProfile, progress: UserProgress, previousPath?: LearningPath | null): LearningPath {
  const issues = validateLearningProfileInput(profile);
  if (issues.length > 0) throw new Error(issues.join(" "));

  const previousCompleted = new Set(previousPath?.items.filter((item) => item.status === "completed").map((item) => item.id) ?? []);
  let items: PathwayItem[] = [];
  let order = 1;

  if (getLevelIndex(profile.currentLevel) <= getLevelIndex("A1") && getLevelIndex(profile.targetLevel) >= getLevelIndex("A1")) {
    const a1Items = buildA1Items(order, profile.targetLevel);
    items = [...items, ...a1Items];
    order += a1Items.length;
  }

  const nextLevel = profile.currentLevel === "A0" ? "A2" : profile.currentLevel === "A1" ? "A2" : profile.currentLevel;
  if (nextLevel !== "C1+" && getLevelIndex(profile.targetLevel) >= getLevelIndex(nextLevel)) {
    const upperItems = buildReferenceLevelItems(order, nextLevel as CEFRLevel, profile.targetLevel);
    items = [...items, ...upperItems];
  }

  items = items.map((item) => applyStatus(item, progress, previousCompleted));
  const completedCount = items.filter((item) => item.status === "completed").length;
  const unlockWindow = completedCount > Math.ceil(items.length * 0.15) ? 10 : 7;
  items = unlockNext(items, unlockWindow);

  const totalEstimatedMinutes = items.reduce((sum, item) => sum + item.estimatedMinutes, 0);
  const now = new Date().toISOString();
  const path: LearningPath = {
    id: previousPath?.id ?? `path-${Date.now()}`,
    currentLevel: profile.currentLevel,
    targetLevel: profile.targetLevel,
    totalEstimatedMinutes,
    totalLessons: items.length,
    startDate: previousPath?.startDate ?? todayISO(),
    targetDate: profile.targetDate,
    weeklyPlan: buildWeeklyPlan(items, profile),
    milestones: [],
    items,
    status: items.every((item) => item.status === "completed") ? "completed" : "active",
    generatedAt: previousPath?.generatedAt ?? now,
    updatedAt: now,
  };

  return { ...path, milestones: buildMilestones(items, profile) };
}

export function completedPathwayItemIds(path: LearningPath | null | undefined, progress: UserProgress) {
  if (!path) return new Set<string>();
  const ids = new Set<string>();
  for (const item of path.items) {
    if (item.status === "completed") ids.add(item.id);
    if (item.relatedConnectorId && progress.lessons[item.relatedConnectorId]?.status === "completed") ids.add(item.id);
    if (item.relatedGrammarId && progress.lessons[item.relatedGrammarId]?.status === "completed") ids.add(item.id);
    if ((item.type === "text" || item.type === "reading") && item.relatedTextId && progress.readings[item.relatedTextId]?.status === "completed") ids.add(item.id);
  }
  return ids;
}

export function getPathwayMetrics(progress: UserProgress) {
  const profile = progress.learningProfile ?? null;
  const path = progress.learningPath ?? null;
  const completedIds = completedPathwayItemIds(path, progress);
  const items = path?.items ?? [];
  const completedItems = items.filter((item) => completedIds.has(item.id));
  const totalMinutes = path?.totalEstimatedMinutes ?? 0;
  const completedMinutes = completedItems.reduce((sum, item) => sum + item.estimatedMinutes, 0);
  const today = todayISO();
  const todayStats = progress.dailyStats.find((stat) => stat.date === today);
  const dailyTargetMinutes = profile?.minutesPerDay ?? 20;
  const dailyCompletedLessons = todayStats?.lessonsCompleted ?? 0;
  const dailyCompletedMinutes = Math.min(dailyTargetMinutes, dailyCompletedLessons * 12 + (todayStats?.wordsReviewed ?? 0) * 2);
  const currentWeek = path?.weeklyPlan.find((week) => {
    const start = new Date(week.weekStart).getTime();
    const end = new Date(addDays(week.weekStart, 7)).getTime();
    const now = new Date(today).getTime();
    return now >= start && now < end;
  }) ?? path?.weeklyPlan[0];
  const weeklyItemIds = new Set(currentWeek?.itemIds ?? []);
  const weeklyCompletedItems = items.filter((item) => weeklyItemIds.has(item.id) && completedIds.has(item.id));
  const weeklyCompletedMinutes = weeklyCompletedItems.reduce((sum, item) => sum + item.estimatedMinutes, 0);
  const monthKey = today.slice(0, 7);
  const monthlyMilestones = path?.milestones.filter((milestone) => milestone.targetDate.startsWith(monthKey)) ?? [];
  const completedMilestones = monthlyMilestones.filter((milestone) => completedIds.has(path?.items.find((item) => item.order === milestone.itemOrder)?.id ?? "")).length;
  const skillTypes = ["text", "grammar", "vocabulary", "reading", "review"] as const;
  const skillBalance = skillTypes.map((type) => {
    const skillItems = items.filter((item) => item.type === type || (type === "grammar" && item.type === "connector"));
    const done = skillItems.filter((item) => completedIds.has(item.id)).length;
    return {
      label: type === "text" ? "Texts" : type === "grammar" ? "Grammar" : type === "vocabulary" ? "Vocabulary" : type === "reading" ? "Reading" : "Review",
      value: skillItems.length > 0 ? (done / skillItems.length) * 100 : 0,
      done,
      total: skillItems.length,
    };
  });

  return {
    profile,
    path,
    completedIds,
    overallPercent: items.length > 0 ? (completedIds.size / items.length) * 100 : 0,
    completedMinutes,
    totalMinutes,
    daily: {
      date: today,
      targetMinutes: dailyTargetMinutes,
      completedMinutes: dailyCompletedMinutes,
      targetLessons: Math.max(1, Math.ceil(dailyTargetMinutes / 15)),
      completedLessons: dailyCompletedLessons,
      completedItems: completedItems.map((item) => item.id),
    },
    weekly: {
      weekStart: currentWeek?.weekStart ?? today,
      targetMinutes: currentWeek?.targetMinutes ?? (profile?.minutesPerDay ?? 20) * (profile?.studyDaysPerWeek ?? 5),
      completedMinutes: weeklyCompletedMinutes,
      targetLessons: currentWeek?.targetLessons ?? 0,
      completedLessons: weeklyCompletedItems.length,
      activeDays: progress.dailyStats.slice(-7).filter((stat) => stat.xpEarned > 0 || stat.lessonsCompleted > 0 || stat.wordsReviewed > 0).length,
      completedItems: weeklyCompletedItems.map((item) => item.id),
    },
    monthly: {
      month: monthKey,
      targetMinutes: (profile?.minutesPerDay ?? 20) * (profile?.studyDaysPerWeek ?? 5) * 4,
      completedMinutes,
      targetMilestones: monthlyMilestones.length,
      completedMilestones,
    },
    skillBalance,
    nextItem: items.find((item) => !completedIds.has(item.id) && item.status === "available") ?? items.find((item) => !completedIds.has(item.id)) ?? null,
  };
}
