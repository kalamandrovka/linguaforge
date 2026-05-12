import { GRAMMAR_LESSONS } from "@/data/german/grammar";
import { GRAMMAR_TEXT_CORPUS, getGrammarText } from "@/data/german/grammarTextCorpus";
import { READINGS } from "@/data/german/readings";
import { VOCABULARY } from "@/data/german/vocabulary";
import type { CurriculumSentence } from "@/types/curriculum";
import type { CEFRLevel } from "@/types/language";
import type { UserProgress } from "@/types/progress";
import type { ReadingText } from "@/types/reading";
import type {
  CanDoSkill,
  Checkpoint,
  GrammarHighlight,
  PersonalVocabularyItem,
  ReadingExamQuestion,
  SentenceReconstructionExercise,
  TextDifficulty,
  TextLearningStep,
  TextProgress,
  TutorContext,
  WeaknessCategory,
  WeaknessMapEntry,
  WritingTask,
} from "@/types/textLearning";
import { addDays, todayISO } from "./utils";

const WORD_SPLIT = /([\s.,!?;:"()]+)/;
const BASIC_STOP_WORDS = new Set([
  "am",
  "im",
  "in",
  "und",
  "oder",
  "aber",
  "der",
  "die",
  "das",
  "ein",
  "eine",
  "einen",
  "dem",
  "den",
  "zu",
  "mit",
  "nach",
  "vor",
  "um",
  "ich",
  "du",
  "er",
  "sie",
  "wir",
  "sie",
  "es",
  "ist",
  "bin",
  "hat",
  "habe",
  "haben",
]);

const CATEGORY_BY_GRAMMAR: Array<[WeaknessCategory, string[]]> = [
  ["articles", ["article", "articles", "gender", "plural", "adjective-declension"]],
  ["verb-endings", ["present", "sein-haben", "regular-verbs", "irregular", "modal", "separable"]],
  ["word-order", ["word-order", "questions", "clauses", "conjunctions", "infinitive"]],
  ["negation", ["negation", "nicht", "kein"]],
  ["accusative", ["accusative", "declension"]],
  ["prepositions", ["preposition", "two-way", "dative-prepositions", "genitive-prepositions"]],
];

export function normalizeTextWord(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFC")
    .replace(/[.,!?;:"()]/g, "")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .trim();
}

export function personalVocabularyKey(textId: string, word: string): string {
  return `${textId}:${normalizeTextWord(word)}`;
}

export function tokenizeText(text: string): string[] {
  return text.split(WORD_SPLIT).filter(Boolean);
}

export function getSentencesForReading(reading: ReadingText): Array<CurriculumSentence & { textTitle: string }> {
  const corpusText = getGrammarText(reading.id);
  if (corpusText) {
    return corpusText.sentences.map((sentence) => ({ ...sentence, textTitle: corpusText.title }));
  }

  return reading.germanText
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean)
    .map((german, index) => ({
      id: `s${index + 1}`,
      german,
      english: "",
      vocabularyIds: reading.vocabularyRefs ?? [],
      grammarIds: reading.grammarRefs ?? [],
      textTitle: reading.title,
    }));
}

export function getGrammarHighlightsForText(textId: string): GrammarHighlight[] {
  const exampleHighlights = GRAMMAR_LESSONS.flatMap((lesson) =>
    lesson.examples
      .filter((example) => example.sourceTextId === textId && example.sourceSentenceId && example.highlight)
      .map((example, index) => ({
        id: `${lesson.id}-${example.sourceSentenceId}-${index}`,
        textId,
        sentenceId: example.sourceSentenceId ?? "s1",
        grammarTopicId: lesson.id,
        highlightedText: example.highlight ?? "",
        explanation: `${lesson.title}: ${lesson.summary}`,
        lessonId: lesson.id,
      }))
  );

  const seen = new Set<string>();
  return exampleHighlights.filter((highlight) => {
    const key = `${highlight.textId}/${highlight.sentenceId}/${highlight.grammarTopicId}/${highlight.highlightedText}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return Boolean(highlight.highlightedText);
  });
}

export function inferWeaknessFromGrammar(grammarIds: string[]): WeaknessCategory[] {
  const categories = new Set<WeaknessCategory>();
  for (const grammarId of grammarIds) {
    for (const [category, tokens] of CATEGORY_BY_GRAMMAR) {
      if (tokens.some((token) => grammarId.includes(token))) categories.add(category);
    }
  }
  return Array.from(categories);
}

function getKnownWordIds(progress: UserProgress): Set<string> {
  const known = new Set<string>();
  for (const [wordId, card] of Object.entries(progress.srs)) {
    if (card.repetitions >= 2 || card.lastGrade === "easy") known.add(wordId);
  }
  for (const item of Object.values(progress.personalVocabulary ?? {})) {
    if (item.status === "known" || item.status === "mastered") known.add(item.normalizedWord);
  }
  return known;
}

function countTextWords(reading: ReadingText): { total: number; known: number; unknown: number } {
  const tokens = tokenizeText(reading.germanText)
    .map(normalizeTextWord)
    .filter((token) => token.length > 1 && !BASIC_STOP_WORDS.has(token));
  const unique = Array.from(new Set(tokens));
  return { total: unique.length, known: 0, unknown: unique.length };
}

export function calculateTextDifficulty(reading: ReadingText, progress: UserProgress): TextDifficulty {
  const knownWordIds = getKnownWordIds(progress);
  const referencedWords = reading.vocabularyRefs ?? [];
  const personalKnownWords = Object.values(progress.personalVocabulary ?? {})
    .filter((item) => item.sourceTextId === reading.id && (item.status === "known" || item.status === "mastered"))
    .map((item) => item.normalizedWord);
  const knownRefs = referencedWords.filter((id) => knownWordIds.has(id)).length + personalKnownWords.length;
  const totalRefs = Math.max(referencedWords.length, countTextWords(reading).total, 1);
  const knownPercentage = Math.min(100, Math.round((knownRefs / totalRefs) * 100));
  const sentences = getSentencesForReading(reading);
  const averageSentenceLength = Math.round(
    sentences.reduce((sum, sentence) => sum + tokenizeText(sentence.german).filter((token) => normalizeTextWord(token)).length, 0) /
      Math.max(1, sentences.length)
  );
  const grammarTargetCount = new Set(reading.grammarRefs ?? sentences.flatMap((sentence) => sentence.grammarIds)).size;
  const readiness =
    knownPercentage >= 70 && grammarTargetCount <= 6
      ? "ready"
      : knownPercentage >= 40 || reading.level === progress.selectedLevel
        ? "stretch"
        : "difficult";

  return {
    textId: reading.id,
    readiness,
    knownWords: knownRefs,
    unknownWords: Math.max(0, totalRefs - knownRefs),
    knownPercentage,
    averageSentenceLength,
    grammarTargetCount,
    recommendedLevel: reading.level,
  };
}

export function getOrCreateTextProgress(progress: UserProgress, textId: string, knownPercentage: number): TextProgress {
  const existing = progress.textProgress?.[textId];
  if (existing) return existing;
  return {
    textId,
    firstReadKnownPercentage: knownPercentage,
    currentKnownPercentage: knownPercentage,
    knownWordIds: [],
    unknownWordIds: [],
    grammarPatternsUnlocked: [],
    rereadCount: 0,
    completedSteps: ["text"],
    lastReadAt: todayISO(),
  };
}

export function withTextStep(progress: UserProgress, textId: string, step: TextLearningStep, knownPercentage?: number): UserProgress {
  const base = getOrCreateTextProgress(progress, textId, knownPercentage ?? 0);
  const completedSteps = Array.from(new Set([...base.completedSteps, step]));
  const nextProgress: TextProgress = {
    ...base,
    completedSteps,
    currentKnownPercentage: Math.max(base.currentKnownPercentage, knownPercentage ?? base.currentKnownPercentage),
    rereadCount: step === "reread" ? base.rereadCount + 1 : base.rereadCount,
    lastReadAt: todayISO(),
  };
  return { ...progress, textProgress: { ...(progress.textProgress ?? {}), [textId]: nextProgress } };
}

export function saveUnknownWordToProgress(
  progress: UserProgress,
  input: { word: string; sourceTextId: string; sourceSentenceId: string; sentenceContext: string }
): UserProgress {
  const normalizedWord = normalizeTextWord(input.word);
  if (!normalizedWord || BASIC_STOP_WORDS.has(normalizedWord)) return progress;
  const id = personalVocabularyKey(input.sourceTextId, input.word);
  const current = progress.personalVocabulary?.[id];
  const item: PersonalVocabularyItem = current ?? {
    id,
    word: input.word.replace(/[.,!?;:"()]/g, ""),
    normalizedWord,
    sourceTextId: input.sourceTextId,
    sourceSentenceId: input.sourceSentenceId,
    sentenceContext: input.sentenceContext,
    status: "unknown",
    addedAt: todayISO(),
    nextReviewAt: todayISO(),
    reviewInterval: 1,
    ease: 2.3,
  };
  const textProgress = getOrCreateTextProgress(progress, input.sourceTextId, 0);
  const completedSteps: TextLearningStep[] = Array.from(new Set<TextLearningStep>([...textProgress.completedSteps, "vocabulary"]));
  return {
    ...progress,
    personalVocabulary: { ...(progress.personalVocabulary ?? {}), [id]: { ...item, status: current?.status ?? "unknown" } },
    textProgress: {
      ...(progress.textProgress ?? {}),
      [input.sourceTextId]: {
        ...textProgress,
        unknownWordIds: Array.from(new Set([...textProgress.unknownWordIds, id])),
        completedSteps,
      },
    },
  };
}

export function markPersonalWordKnownInProgress(progress: UserProgress, itemId: string): UserProgress {
  const item = progress.personalVocabulary?.[itemId];
  if (!item) return progress;
  const textProgress = getOrCreateTextProgress(progress, item.sourceTextId, 0);
  const unknownWordIds = textProgress.unknownWordIds.filter((id) => id !== itemId);
  const knownWordIds = Array.from(new Set([...textProgress.knownWordIds, itemId]));
  const total = Math.max(1, knownWordIds.length + unknownWordIds.length);
  const completedSteps: TextLearningStep[] = Array.from(new Set<TextLearningStep>([...textProgress.completedSteps, "vocabulary"]));
  return {
    ...progress,
    personalVocabulary: {
      ...(progress.personalVocabulary ?? {}),
      [itemId]: { ...item, status: "known", lastReviewedAt: todayISO(), nextReviewAt: addDays(todayISO(), 6), reviewInterval: 6 },
    },
    textProgress: {
      ...(progress.textProgress ?? {}),
      [item.sourceTextId]: {
        ...textProgress,
        knownWordIds,
        unknownWordIds,
        currentKnownPercentage: Math.max(textProgress.currentKnownPercentage, Math.round((knownWordIds.length / total) * 100)),
        completedSteps,
      },
    },
  };
}

export function unlockGrammarPatternInProgress(progress: UserProgress, textId: string, grammarTopicId: string): UserProgress {
  const textProgress = getOrCreateTextProgress(progress, textId, 0);
  const completedSteps: TextLearningStep[] = Array.from(new Set<TextLearningStep>([...textProgress.completedSteps, "patterns"]));
  return {
    ...progress,
    textProgress: {
      ...(progress.textProgress ?? {}),
      [textId]: {
        ...textProgress,
        grammarPatternsUnlocked: Array.from(new Set([...textProgress.grammarPatternsUnlocked, grammarTopicId])),
        completedSteps,
      },
    },
  };
}

export function recordWeaknessInProgress(
  progress: UserProgress,
  category: WeaknessCategory,
  evidence: { sourceId: string; sourceType: "text" | "grammar" | "vocabulary" | "reading" | "checkpoint"; note: string; recommendedReviewId?: string }
): UserProgress {
  const existing: WeaknessMapEntry = progress.weaknessMap?.[category] ?? {
    category,
    score: 0,
    evidence: [],
    recommendedReviewIds: [],
  };
  const next: WeaknessMapEntry = {
    ...existing,
    score: Math.min(100, existing.score + 12),
    evidence: [
      ...existing.evidence,
      {
        id: `${category}-${Date.now()}`,
        sourceId: evidence.sourceId,
        sourceType: evidence.sourceType,
        note: evidence.note,
        date: todayISO(),
      },
    ].slice(-8),
    recommendedReviewIds: evidence.recommendedReviewId
      ? Array.from(new Set([...existing.recommendedReviewIds, evidence.recommendedReviewId]))
      : existing.recommendedReviewIds,
  };
  return { ...progress, weaknessMap: { ...(progress.weaknessMap ?? {}), [category]: next } };
}

export function getPersonalVocabularyForText(progress: UserProgress, textId: string): PersonalVocabularyItem[] {
  return Object.values(progress.personalVocabulary ?? {}).filter((item) => item.sourceTextId === textId);
}

export function getSentenceReconstructionExercises(reading: ReadingText): SentenceReconstructionExercise[] {
  return getSentencesForReading(reading)
    .slice(0, 3)
    .map((sentence) => {
      const chunks = sentence.german
        .replace(/[.!?]$/g, "")
        .split(/\s+/)
        .filter(Boolean);
      return {
        id: `rebuild-${reading.id}-${sentence.id}`,
        textId: reading.id,
        sentenceId: sentence.id,
        targetSentence: sentence.german,
        chunks,
        grammarTopicIds: sentence.grammarIds,
      };
    });
}

export function getReadingExamQuestions(reading: ReadingText): ReadingExamQuestion[] {
  return reading.comprehensionQuestions.slice(0, 2).map((question, index) => ({
    id: `exam-${reading.id}-${index + 1}`,
    textId: reading.id,
    type: index === 0 ? "multiple-choice" : "richtig-falsch",
    question: index === 0 ? question.question : `Richtig oder falsch: ${question.options[question.correctIndex]}`,
    options: index === 0 ? question.options : ["Richtig", "Falsch"],
    correctIndex: 0,
    sourceSentenceId: `s${index + 1}`,
  }));
}

export function getCheckpointForReading(reading: ReadingText): Checkpoint {
  const relatedGrammarIds = reading.grammarRefs ?? [];
  const relatedVocabularyIds = reading.vocabularyRefs ?? [];
  return {
    id: `checkpoint-${reading.id}`,
    type: "mixed",
    title: `Mini checkpoint: ${reading.title}`,
    relatedTextIds: [reading.id],
    relatedGrammarIds,
    relatedVocabularyIds,
    questions: getReadingExamQuestions(reading),
  };
}

export function getWritingTaskForReading(reading: ReadingText): WritingTask {
  const topic = reading.topic.toLowerCase();
  const prompt =
    topic.includes("family")
      ? "Schreibe 5 Sätze über deine Familie."
      : topic.includes("food") || topic.includes("shopping")
        ? "Schreibe 5 Sätze über Essen oder Einkaufen."
        : topic.includes("travel") || topic.includes("city")
          ? "Schreibe 5 Sätze über deine Stadt oder eine Reise."
          : "Schreibe 5 einfache Sätze über dich.";
  return {
    id: `write-${reading.id}`,
    textId: reading.id,
    promptGerman: prompt,
    supportEnglish: "Use the text as a model. Reuse words and sentence patterns you already saw.",
    targetGrammarIds: reading.grammarRefs ?? [],
    targetVocabularyIds: reading.vocabularyRefs ?? [],
  };
}

export function generateTutorResponse(action: string, context: TutorContext): string {
  const text = GRAMMAR_TEXT_CORPUS.find((item) => item.id === context.textId);
  const sentence = text?.sentences.find((item) => item.id === context.sentenceId);
  const selected = context.selectedWord ? ` You selected "${context.selectedWord}".` : "";
  const grammar = context.relatedGrammarIds.slice(0, 3).join(", ");

  if (action === "sentence") {
    return sentence
      ? `This sentence means: "${sentence.english}"${selected} Notice the main verb and the subject first; that gives you the core meaning.`
      : "Choose a sentence first, and I can explain it in beginner-friendly English.";
  }
  if (action === "article") {
    return selected
      ? `Look at the noun near "${context.selectedWord}". German nouns often travel with an article. At A1, learn the article together with the noun as one chunk.`
      : "Tap a noun or an article in the text, and I will explain why der, die, das, ein, or eine appears there.";
  }
  if (action === "easier") {
    return sentence ? `Simpler version: ${sentence.german.split(",")[0]}. Focus on that first part before adding details.` : "Pick a sentence and I will simplify it.";
  }
  if (action === "quiz") {
    return sentence ? `Mini quiz: What is the main verb in "${sentence.german}"? Hint: in a normal statement it is usually in position 2.` : "Pick a sentence to get a quick quiz.";
  }
  if (action === "similar") {
    return sentence ? `Similar sentence: Ich lerne Deutsch. You can swap the subject or place, but keep the verb in the second position.` : "Choose a sentence and I will create a similar A1-style sentence.";
  }
  return grammar
    ? `This pattern connects to: ${grammar}. The important idea is meaning first, rule second: find what the sentence is doing, then name the grammar.`
    : "This text is your source. Read it, notice one pattern, then practice that pattern before rereading.";
}

export function getCanDoSkills(progress: UserProgress): CanDoSkill[] {
  const completedTexts = new Set(Object.entries(progress.readings).filter(([, value]) => value.status === "completed").map(([id]) => id));
  const skillSeeds: Omit<CanDoSkill, "status">[] = [
    {
      id: "can-introduce-myself",
      level: "A1",
      title: "I can introduce myself.",
      relatedTextIds: ["a1-greetings-mira"],
      relatedGrammarIds: ["sein-haben", "personal-pronouns"],
      relatedVocabularyIds: ["w-hallo", "w-ich", "w-heissen"],
    },
    {
      id: "can-talk-family",
      level: "A1",
      title: "I can talk about my family.",
      relatedTextIds: ["a1-family-age"],
      relatedGrammarIds: ["articles-a1", "possessive-pronouns-basics"],
      relatedVocabularyIds: ["w-familie", "w-mutter", "w-vater"],
    },
    {
      id: "can-order-food",
      level: "A1",
      title: "I can order food and drinks.",
      relatedTextIds: ["a1-cafe-breakfast", "a1-shopping-market"],
      relatedGrammarIds: ["modal-verbs-a1", "accusative-basics"],
      relatedVocabularyIds: ["w-kaffee", "w-broetchen", "w-kaufen"],
    },
    {
      id: "can-understand-routine",
      level: "A1",
      title: "I can understand a simple daily routine.",
      relatedTextIds: ["a1-daily-routine", "a1-time-days"],
      relatedGrammarIds: ["separable-verbs-basics", "prepositions-place-time-a1"],
      relatedVocabularyIds: ["w-aufstehen", "w-uhr", "w-arbeit"],
    },
  ];

  return skillSeeds.map((skill) => {
    const done = skill.relatedTextIds.filter((id) => completedTexts.has(id)).length;
    return {
      ...skill,
      status: done === skill.relatedTextIds.length ? "completed" : done > 0 ? "in-progress" : "available",
    };
  });
}

export function getTextLearningMetrics(progress: UserProgress) {
  const difficulties = READINGS.map((reading) => ({ reading, difficulty: calculateTextDifficulty(reading, progress) }));
  const recommended = difficulties
    .filter(({ reading }) => progress.readings[reading.id]?.status !== "completed")
    .sort((a, b) => {
      const rank = { ready: 0, stretch: 1, difficult: 2 } as const;
      return rank[a.difficulty.readiness] - rank[b.difficulty.readiness] || a.reading.estimatedMinutes - b.reading.estimatedMinutes;
    })[0];
  const textProgress = Object.values(progress.textProgress ?? {});
  const understanding =
    textProgress.length > 0
      ? Math.round(textProgress.reduce((sum, item) => sum + item.currentKnownPercentage, 0) / textProgress.length)
      : 0;
  const grammarUnlocked = new Set(textProgress.flatMap((item) => item.grammarPatternsUnlocked)).size;
  const personalWords = Object.values(progress.personalVocabulary ?? {});
  const weakAreas = Object.values(progress.weaknessMap ?? {})
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return {
    recommendedText: recommended?.reading,
    recommendedDifficulty: recommended?.difficulty,
    understanding,
    textProgress,
    personalWords,
    grammarUnlocked,
    weakAreas,
    canDoSkills: getCanDoSkills(progress),
    nextCheckpoint: recommended?.reading ? getCheckpointForReading(recommended.reading) : null,
  };
}
