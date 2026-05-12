import type { CEFRLevel } from "./language";
import type { ComprehensionQuestion } from "./reading";
import type { SentenceExercise } from "./grammar";

export interface ConnectorTextRef {
  textId: string;
  sentenceId: string;
  highlight: string;
  grammarTopicId?: string;
}

export interface ConnectorLesson {
  id: string;
  title: string;
  stage: number;
  level: CEFRLevel;
  topic: string;
  summary: string;
  textRefs: ConnectorTextRef[];
  connectorGrammarIds: string[];
  vocabularyIds: string[];
  steps: Array<{
    title: string;
    body: string;
  }>;
  practice: SentenceExercise[];
  readingCheck: ComprehensionQuestion[];
}

export interface LearnerJourneyStage {
  id: string;
  stage: number;
  title: string;
  subtitle: string;
  focus: string[];
  connectorLessonIds: string[];
  grammarTopicIds: string[];
  textIds: string[];
}
