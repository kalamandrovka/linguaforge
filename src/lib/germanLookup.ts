import { GRAMMAR_LESSONS } from "@/data/german/grammar";
import { getGrammarSentence } from "@/data/german/grammarTextCorpus";
import { VOCABULARY } from "@/data/german/vocabulary";
import type { CurriculumSentence } from "@/types/curriculum";
import type { PartOfSpeech, VocabWord } from "@/types/vocabulary";
import { normalizeTextWord, tokenizeText } from "./textLearning";

export interface WordLookupResult {
  surface: string;
  lemma: string;
  translation: string;
  partOfSpeech: PartOfSpeech | "unknown";
  article?: string;
  plural?: string;
  infinitive?: string;
  exampleGerman?: string;
  exampleEnglish?: string;
  sourceTextId?: string;
  sourceSentenceId?: string;
  found: boolean;
  note?: string;
}

export interface SentenceMeaningResult {
  textId?: string;
  sentenceId?: string;
  german: string;
  meaning: string;
  simpleGermanExplanation: string;
  grammarNotes: string[];
  wordBreakdown: WordLookupResult[];
}

const ARTICLE_LOOKUP: Record<string, WordLookupResult> = {
  der: article("der", "the", "bestimmter Artikel; oft maskulin im Nominativ"),
  die: article("die", "the", "bestimmter Artikel; feminin oder Plural"),
  das: article("das", "the", "bestimmter Artikel; neutrum"),
  den: article("den", "the", "bestimmter Artikel; oft maskulin im Akkusativ"),
  dem: article("dem", "the", "bestimmter Artikel; Dativ"),
  ein: article("ein", "a/an", "unbestimmter Artikel; maskulin oder neutrum"),
  eine: article("eine", "a/an", "unbestimmter Artikel; feminin"),
  einen: article("einen", "a/an", "unbestimmter Artikel; maskulin im Akkusativ"),
  kein: article("kein", "no/not a", "Negativartikel"),
  keine: article("keine", "no/not a", "Negativartikel; feminin oder Plural"),
};

const FORM_TO_LEMMA: Record<string, string> = {
  bin: "sein",
  bist: "sein",
  ist: "sein",
  sind: "sein",
  seid: "sein",
  habe: "haben",
  hast: "haben",
  hat: "haben",
  haben: "haben",
  habt: "haben",
  heiße: "heißen",
  heisst: "heißen",
  heißt: "heißen",
  wohne: "wohnen",
  wohnst: "wohnen",
  wohnt: "wohnen",
  komme: "kommen",
  kommst: "kommen",
  kommt: "kommen",
  lernt: "lernen",
  lerne: "lernen",
  machst: "machen",
  macht: "machen",
  kaufe: "kaufen",
  kauft: "kaufen",
  trinkt: "trinken",
  trinke: "trinken",
  fährt: "fahren",
  fahre: "fahren",
  nimmst: "nehmen",
  nimmt: "nehmen",
  nehme: "nehmen",
  kannst: "können",
  kann: "können",
  musst: "müssen",
  muss: "müssen",
  möchte: "möchten",
  möchtest: "möchten",
};

function article(surface: string, translation: string, note: string): WordLookupResult {
  return {
    surface,
    lemma: surface,
    translation,
    partOfSpeech: "article",
    found: true,
    note,
  };
}

function displayWord(word: VocabWord): WordLookupResult {
  return {
    surface: word.german,
    lemma: word.infinitive ?? word.german,
    translation: word.english,
    partOfSpeech: word.partOfSpeech,
    article: word.gender,
    plural: word.plural,
    infinitive: word.infinitive ?? (word.partOfSpeech === "verb" ? word.german : undefined),
    exampleGerman: word.exampleGerman,
    exampleEnglish: word.exampleEnglish,
    sourceTextId: word.sourceTextId,
    sourceSentenceId: word.sourceSentenceId,
    found: true,
  };
}

function normalizedCandidates(surface: string): string[] {
  const clean = surface.replace(/[.,!?;:"()]/g, "").trim();
  const lower = clean.toLowerCase();
  const mappedLemma = FORM_TO_LEMMA[lower];
  const normalized = normalizeTextWord(clean);
  const candidates = new Set([lower, normalized, mappedLemma, normalizeTextWord(mappedLemma ?? "")].filter(Boolean));
  if (lower.endsWith("e")) candidates.add(`${lower}n`);
  if (lower.endsWith("st")) candidates.add(`${lower.slice(0, -2)}en`);
  if (lower.endsWith("t")) candidates.add(`${lower.slice(0, -1)}en`);
  if (lower.endsWith("en")) candidates.add(lower);
  return Array.from(candidates);
}

export function lookupGermanWord(surface: string): WordLookupResult {
  const clean = surface.replace(/[.,!?;:"()]/g, "").trim();
  if (!clean) {
    return {
      surface,
      lemma: surface,
      translation: "Keine gespeicherte Bedeutung gefunden.",
      partOfSpeech: "unknown",
      found: false,
    };
  }

  const lower = clean.toLowerCase();
  const articleResult = ARTICLE_LOOKUP[lower];
  if (articleResult) return { ...articleResult, surface: clean };

  const candidates = normalizedCandidates(clean);
  const exact = VOCABULARY.find((word) => candidates.includes(word.german.toLowerCase()) || candidates.includes(normalizeTextWord(word.german)));
  if (exact) return { ...displayWord(exact), surface: clean };

  const byInfinitive = VOCABULARY.find((word) => word.infinitive && candidates.includes(normalizeTextWord(word.infinitive)));
  if (byInfinitive) return { ...displayWord(byInfinitive), surface: clean };

  const byAccepted = VOCABULARY.find((word) => word.acceptedAnswers.some((answer) => candidates.includes(normalizeTextWord(answer))));
  if (byAccepted) return { ...displayWord(byAccepted), surface: clean };

  return {
    surface: clean,
    lemma: clean,
    translation: "Keine gespeicherte Bedeutung gefunden.",
    partOfSpeech: "unknown",
    found: false,
    note: "Dieses Wort ist noch nicht in der gespeicherten Vokabelliste.",
  };
}

export function getGrammarNotes(grammarIds: string[] = []): string[] {
  return grammarIds
    .map((id) => GRAMMAR_LESSONS.find((lesson) => lesson.id === id))
    .filter((lesson): lesson is (typeof GRAMMAR_LESSONS)[number] => Boolean(lesson))
    .slice(0, 3)
    .map((lesson) => `${lesson.title}: ${lesson.summary}`);
}

export function buildSentenceMeaning(input: {
  textId?: string;
  sentenceId?: string;
  german: string;
  english?: string;
  grammarIds?: string[];
}): SentenceMeaningResult {
  const source = input.textId && input.sentenceId ? getGrammarSentence(input.textId, input.sentenceId) : undefined;
  const sentence: Partial<CurriculumSentence> = source ?? {};
  const german = sentence.german ?? input.german;
  const grammarIds = sentence.grammarIds ?? input.grammarIds ?? [];
  const words = tokenizeText(german)
    .map((token) => token.trim())
    .filter((token) => token && normalizeTextWord(token))
    .map(lookupGermanWord);

  return {
    textId: input.textId,
    sentenceId: input.sentenceId,
    german,
    meaning: sentence.english ?? input.english ?? "Keine gespeicherte Satzbedeutung gefunden.",
    simpleGermanExplanation: buildSimpleGermanExplanation(grammarIds),
    grammarNotes: getGrammarNotes(grammarIds),
    wordBreakdown: words.filter((word, index, all) => all.findIndex((item) => normalizeTextWord(item.lemma) === normalizeTextWord(word.lemma)) === index).slice(0, 8),
  };
}

function buildSimpleGermanExplanation(grammarIds: string[]): string {
  if (grammarIds.some((id) => id.includes("word-order"))) return "Achte auf das Verb: Im Hauptsatz steht es meistens auf Position 2.";
  if (grammarIds.some((id) => id.includes("question"))) return "Das ist eine Frage. Das Fragewort oder das Verb steht am Anfang.";
  if (grammarIds.some((id) => id.includes("article") || id.includes("gender"))) return "Achte auf Nomen und Artikel. Lerne das Nomen zusammen mit der/die/das.";
  if (grammarIds.some((id) => id.includes("negation"))) return "Der Satz zeigt eine Verneinung mit nicht oder kein.";
  if (grammarIds.some((id) => id.includes("accusative"))) return "Der Satz hat ein direktes Objekt. Im Deutschen kann sich der Artikel ändern.";
  if (grammarIds.some((id) => id.includes("preposition"))) return "Achte auf die Präposition: Sie verbindet Wörter mit Ort, Zeit oder Richtung.";
  return "Lies zuerst die Bedeutung. Danach achte auf das Muster im deutschen Satz.";
}

export function getGermanLessonIntro(title: string, topic: string): string {
  return `In dieser Lektion liest du zuerst deutsche Beispiele. Dann achtest du auf das Muster: ${title}. Das Thema ist ${topic}. Nutze die Wort- und Satzhilfe, wenn du Bedeutung brauchst.`;
}

export function getGermanRuleSummary(rule: string, index: number): string {
  const lower = rule.toLowerCase();
  if (lower.includes("verb")) return `Regel ${index}: Achte auf das Verb und seine Position im Satz.`;
  if (lower.includes("article") || lower.includes("der") || lower.includes("die") || lower.includes("das")) return `Regel ${index}: Lerne Nomen immer mit Artikel.`;
  if (lower.includes("question")) return `Regel ${index}: Fragen haben ein klares Anfangssignal: Fragewort oder Verb.`;
  if (lower.includes("negat") || lower.includes("nicht") || lower.includes("kein")) return `Regel ${index}: Verneinung steht nah bei dem Wort oder der Idee, die verneint wird.`;
  if (lower.includes("case") || lower.includes("accusative")) return `Regel ${index}: Der Artikel kann sich ändern, wenn ein Nomen Objekt ist.`;
  return `Regel ${index}: Lies das Beispiel und erkenne das Muster im deutschen Satz.`;
}

export function getGermanMistakeSummary(mistake: string, index: number): string {
  const lower = mistake.toLowerCase();
  if (lower.includes("article") || lower.includes("gender") || lower.includes("der") || lower.includes("die") || lower.includes("das")) {
    return `Fehler ${index}: Artikel und Nomen zusammen lernen.`;
  }
  if (lower.includes("verb") || lower.includes("position") || lower.includes("order")) {
    return `Fehler ${index}: Auf Verbposition und Wortstellung achten.`;
  }
  if (lower.includes("nicht") || lower.includes("kein") || lower.includes("negat")) {
    return `Fehler ${index}: Nicht und kein nicht verwechseln.`;
  }
  if (lower.includes("case") || lower.includes("accusative") || lower.includes("dative")) {
    return `Fehler ${index}: Der Kasus kann den Artikel verändern.`;
  }
  return `Fehler ${index}: Vergleiche den Satz mit dem Beispiel und achte auf das Muster.`;
}
