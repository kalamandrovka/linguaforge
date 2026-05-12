import type { CEFRLevel } from "./language";

export type PathwayCurrentLevel = "A0" | CEFRLevel | "C1+";
export type PathwayGoal =
  | "travel"
  | "daily-conversation"
  | "work"
  | "study"
  | "exam-preparation"
  | "immigration"
  | "general-fluency";

export type PathwayIntensity = "intensive" | "focused" | "steady" | "light";

export type PathwayItemType = "text" | "connector" | "grammar" | "vocabulary" | "reading" | "review" | "checkpoint";
export type PathwayItemStatus = "locked" | "available" | "completed";

export interface UserLearningProfile {
  currentLevel: PathwayCurrentLevel;
  targetLevel: CEFRLevel;
  goal: PathwayGoal;
  minutesPerDay: number;
  studyDaysPerWeek: number;
  targetDate: string;
  recommendedTargetDate: string;
  intensity: PathwayIntensity;
  createdAt: string;
  updatedAt: string;
}

export interface PathwayItem {
  id: string;
  type: PathwayItemType;
  title: string;
  relatedTextId?: string;
  relatedGrammarId?: string;
  relatedConnectorId?: string;
  relatedVocabularyIds?: string[];
  route?: string;
  estimatedMinutes: number;
  level: CEFRLevel;
  order: number;
  status: PathwayItemStatus;
}

export interface WeeklyPlan {
  weekNumber: number;
  weekStart: string;
  targetMinutes: number;
  targetLessons: number;
  itemIds: string[];
  focus: string;
}

export interface PathwayMilestone {
  id: string;
  title: string;
  targetDate: string;
  itemOrder: number;
  status: PathwayItemStatus;
}

export interface DailyTarget {
  date: string;
  targetMinutes: number;
  completedMinutes: number;
  targetLessons: number;
  completedLessons: number;
  completedItems: string[];
}

export interface WeeklyTarget {
  weekStart: string;
  targetMinutes: number;
  completedMinutes: number;
  targetLessons: number;
  completedLessons: number;
  activeDays: number;
  completedItems: string[];
}

export interface MonthlyTarget {
  month: string;
  targetMinutes: number;
  completedMinutes: number;
  targetMilestones: number;
  completedMilestones: number;
}

export interface LearningPath {
  id: string;
  currentLevel: PathwayCurrentLevel;
  targetLevel: CEFRLevel;
  totalEstimatedMinutes: number;
  totalLessons: number;
  startDate: string;
  targetDate: string;
  weeklyPlan: WeeklyPlan[];
  milestones: PathwayMilestone[];
  items: PathwayItem[];
  status: "active" | "completed" | "paused";
  generatedAt: string;
  updatedAt: string;
}
