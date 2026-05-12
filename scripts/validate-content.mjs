import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const issues = [];

const corpusSource = read("src/data/german/a1TextCorpus.ts");
const grammarCorpusSource = read("src/data/german/grammarTextCorpus.ts");
const vocabSource = read("src/data/german/a1TextVocabulary.ts");
const grammarSource = read("src/data/german/a1TextGrammar.ts");
const linguinGrammarSource = read("src/data/german/linguinGrammarSources.ts");
const learnerJourneySource = read("src/data/german/learnerJourney.ts");
const a1ReadingSource = read("src/data/german/a1TextReadings.ts");
const grammarReadingSource = read("src/data/german/grammarTextReadings.ts");
const questionOverrideSource = read("src/data/german/readingQuestionGerman.ts");
const sentencePromptSource = read("src/data/german/a1TextSentenceExercises.ts");
const pathwayGeneratorSource = read("src/lib/pathwayGenerator.ts");
const textLearningSource = read("src/lib/textLearning.ts");
const textLearningTypeSource = read("src/types/textLearning.ts");
const readingDetailSource = read("src/app/reading/[textId]/page.tsx");
const grammarDetailSource = read("src/app/grammar/[lessonId]/page.tsx");
const foundationDetailSource = read("src/app/grammar/foundation/[lessonId]/page.tsx");
const interactiveTextSource = read("src/components/InteractiveGermanText.tsx");
const germanLookupSource = read("src/lib/germanLookup.ts");

const sentences = new Map();

for (const source of [corpusSource, grammarCorpusSource]) {
  let currentTextId = "";

  for (const line of source.split(/\r?\n/)) {
    const textMatch = line.match(/id: "((?:a1|a2|b1|b2)-[^"]+)"/);
    if (textMatch) currentTextId = textMatch[1];

    const sentenceMatch = line.match(/\{ id: "(s\d+)".*?german: "([^"]+)".*?english: "([^"]*)".*?vocabularyIds: \[([^\]]*)\].*?grammarIds: \[([^\]]*)\]/);
    if (currentTextId && sentenceMatch) {
      const [, sentenceId, german, english, vocabList, grammarList] = sentenceMatch;
      const vocabularyIds = Array.from(vocabList.matchAll(/"([^"]+)"/g)).map((match) => match[1]);
      const grammarIds = Array.from(grammarList.matchAll(/"([^"]+)"/g)).map((match) => match[1]);
      sentences.set(`${currentTextId}/${sentenceId}`, { german, english, vocabularyIds, grammarIds });
      if (!english.trim()) {
        issues.push(`Interactive sentence ${currentTextId}/${sentenceId} is missing an English meaning.`);
      }
    }
  }
}

const seenVocabulary = new Map();
for (const line of vocabSource.split(/\r?\n/)) {
  const wordMatch = line.match(/textWord\(\{ id: "([^"]+)".*?german: "([^"]+)".*?sourceTextId: "([^"]+)".*?sourceSentenceId: "([^"]+)"/);
  if (!wordMatch) continue;

  const [, id, german, sourceTextId, sourceSentenceId] = wordMatch;
  const sourceKey = `${sourceTextId}/${sourceSentenceId}`;
  const sourceSentence = sentences.get(sourceKey);
  const normalizedGerman = german
    .toLowerCase()
    .replace(/^der |^die |^das /, "")
    .replace(/\s+/g, " ")
    .trim();

  if (seenVocabulary.has(normalizedGerman)) {
    issues.push(`Duplicate A1 vocabulary word "${german}" in ${id}; first seen in ${seenVocabulary.get(normalizedGerman)}.`);
  } else {
    seenVocabulary.set(normalizedGerman, id);
  }

  if (!sourceSentence) {
    issues.push(`Vocabulary item ${id} references missing source sentence ${sourceKey}.`);
  } else if (!sourceSentence.vocabularyIds.includes(id)) {
    issues.push(`Vocabulary item ${id} references ${sourceKey}, but that sentence does not list the word id.`);
  }
}

const grammarRefs = Array.from(grammarSource.matchAll(/sourceExample\("([^"]+)", "([^"]+)"\)/g)).map(
  (match) => `${match[1]}/${match[2]}`
);
const seenGrammarRefs = new Set();
for (const ref of grammarRefs) {
  if (!sentences.has(ref)) issues.push(`Grammar example references missing source sentence ${ref}.`);
  if (seenGrammarRefs.has(ref)) issues.push(`Duplicate grammar source example ${ref}.`);
  seenGrammarRefs.add(ref);
}

const linguinRefs = Array.from(linguinGrammarSource.matchAll(/ref\("([^"]+)", "([^"]+)", "([^"]+)"\)/g)).map((match) => ({
  key: `${match[1]}/${match[2]}`,
  highlight: match[3],
}));
const seenLinguinRefs = new Set();
for (const { key, highlight } of linguinRefs) {
  const sourceSentence = sentences.get(key);
  if (!sourceSentence) {
    issues.push(`Linguin grammar topic references missing source sentence ${key}.`);
    continue;
  }
  if (seenLinguinRefs.has(key)) issues.push(`Duplicate Linguin grammar source example ${key}.`);
  seenLinguinRefs.add(key);
  if (!sourceSentence.german.includes(highlight)) {
    issues.push(`Linguin grammar highlight "${highlight}" does not appear in ${key}: "${sourceSentence.german}".`);
  }
}

const topicCount = (linguinGrammarSource.match(/topic\(\{/g) ?? []).length;
if (topicCount < 50) {
  issues.push(`Expected Linguin full grammar source map to include at least 50 topics; found ${topicCount}.`);
}

const topicLevels = (linguinGrammarSource.match(/level: "(?:A1|A2|B1|B2|C1|C2)"/g) ?? []).length;
if (topicLevels < topicCount) {
  issues.push(`Every Linguin grammar reference topic needs a CEFR level (${topicLevels}/${topicCount}).`);
}

const connectorRefs = Array.from(learnerJourneySource.matchAll(/\{ textId: "([^"]+)", sentenceId: "([^"]+)", highlight: "([^"]+)"/g)).map((match) => ({
  key: `${match[1]}/${match[2]}`,
  highlight: match[3],
}));
for (const { key, highlight } of connectorRefs) {
  const sourceSentence = sentences.get(key);
  if (!sourceSentence) {
    issues.push(`Connector lesson references missing source sentence ${key}.`);
    continue;
  }
  if (!sourceSentence.german.includes(highlight)) {
    issues.push(`Connector lesson highlight "${highlight}" does not appear in ${key}: "${sourceSentence.german}".`);
  }
}

const connectorCount = (learnerJourneySource.match(/id: "connector-/g) ?? []).length;
const connectorTextRefBlocks = (learnerJourneySource.match(/textRefs: \[/g) ?? []).length;
if (connectorTextRefBlocks < connectorCount) {
  issues.push(`Every connector lesson must declare textRefs (${connectorTextRefBlocks}/${connectorCount}).`);
}

const bannedEarlyGrammar = [
  "perfect-tense",
  "past-perfect",
  "future-perfect",
  "passive",
  "subjunctive",
  "indirect-speech",
  "relative-clauses",
  "conditional-clauses",
  "modal-particles",
  "participle-clauses",
  "genitive-prepositions",
];
for (const banned of bannedEarlyGrammar) {
  const earlyConnectorPattern = new RegExp(`connectorGrammarIds: \\[[^\\]]*"${banned}"`, "m");
  if (earlyConnectorPattern.test(learnerJourneySource)) {
    issues.push(`A1 learner journey includes advanced grammar topic too early: ${banned}.`);
  }
}

if (!/function buildA1Items[\s\S]*type: "text"[\s\S]*type: "connector"[\s\S]*type: "grammar"[\s\S]*type: "vocabulary"/.test(pathwayGeneratorSource)) {
  issues.push("Pathway generator should preserve text-first order: text -> connector -> grammar -> vocabulary.");
}

if (!/previousCompleted/.test(pathwayGeneratorSource)) {
  issues.push("Pathway regeneration must preserve previously completed pathway items.");
}

for (const required of [
  "calculateTextDifficulty",
  "saveUnknownWordToProgress",
  "markPersonalWordKnownInProgress",
  "getGrammarHighlightsForText",
  "getSentenceReconstructionExercises",
  "getReadingExamQuestions",
  "generateTutorResponse",
  "getTextLearningMetrics",
]) {
  if (!textLearningSource.includes(`function ${required}`)) {
    issues.push(`Text-first learning layer is missing ${required}.`);
  }
}

for (const requiredModel of [
  "TextProgress",
  "PersonalVocabularyItem",
  "GrammarHighlight",
  "WeaknessMapEntry",
  "Checkpoint",
  "CanDoSkill",
  "TutorContext",
]) {
  if (!textLearningTypeSource.includes(`interface ${requiredModel}`)) {
    issues.push(`Text-first learning model is missing ${requiredModel}.`);
  }
}

if (!/personalVocabularyKey/.test(textLearningSource) || !/if \(!normalizedWord/.test(textLearningSource)) {
  issues.push("Personal vocabulary should be keyed and deduplicated by text plus normalized word.");
}

if (!/getReadingExamQuestions/.test(readingDetailSource) || !/German Reading Exam Mode/.test(readingDetailSource)) {
  issues.push("Reading detail page must expose German reading exam mode from text content.");
}

if (!/getSentenceReconstructionExercises/.test(readingDetailSource)) {
  issues.push("Reading detail page must use sentence reconstruction exercises from real text sentences.");
}

if (!/generateTutorResponse/.test(readingDetailSource)) {
  issues.push("Reading detail page must include the local text-aware tutor model.");
}

if (!/InteractiveGermanText/.test(readingDetailSource)) {
  issues.push("Reading detail page must use the reusable InteractiveGermanText component.");
}

if (!/InteractiveGermanText/.test(grammarDetailSource) || !/InteractiveGermanText/.test(foundationDetailSource)) {
  issues.push("Grammar lesson pages must use the reusable InteractiveGermanText component.");
}

for (const requiredLookup of ["lookupGermanWord", "buildSentenceMeaning", "Keine gespeicherte Bedeutung gefunden", "FORM_TO_LEMMA"]) {
  if (!germanLookupSource.includes(requiredLookup)) {
    issues.push(`German meaning lookup is missing ${requiredLookup}.`);
  }
}

for (const requiredComponent of ["WordMeaningPopover", "SentenceMeaningPanel", "onDoubleClick", "Satzhilfe"]) {
  if (!interactiveTextSource.includes(requiredComponent)) {
    issues.push(`Interactive German text component is missing ${requiredComponent}.`);
  }
}

if (!/getGermanLessonIntro/.test(grammarDetailSource) || !/English support/.test(grammarDetailSource)) {
  issues.push("Grammar lessons should show German-first explanations with English support hidden on demand.");
}

const lessonCount = Array.from(grammarSource.matchAll(/id: "([^"]+)"/g)).filter((match) => !match[1].startsWith("s")).length;
const sourceTextCount = (grammarSource.match(/sourceTextIds:/g) ?? []).length;
if (sourceTextCount < lessonCount) {
  issues.push(`Expected every A1 grammar lesson to declare sourceTextIds (${sourceTextCount}/${lessonCount}).`);
}

const englishQuestionPattern = /question: "(?:What|Where|When|Who|Why|How|Does|Do|Which)\b/g;
for (const [name, source] of [
  ["a1TextReadings.ts", a1ReadingSource],
  ["grammarTextReadings.ts", grammarReadingSource],
  ["readingQuestionGerman.ts", questionOverrideSource],
]) {
  const matches = source.match(englishQuestionPattern);
  if (matches) issues.push(`${name} contains English-looking reading question prompts: ${matches.join(", ")}.`);
}

for (const promptMatch of sentencePromptSource.matchAll(/targetWords: \[([^\]]*)\]/g)) {
  const targetWords = Array.from(promptMatch[1].matchAll(/"([^"]+)"/g)).map((match) => match[1]);
  for (const targetWord of targetWords) {
    if (![...seenVocabulary.values()].includes(targetWord)) {
      issues.push(`A1 sentence prompt references vocabulary item ${targetWord}, which is not in the A1 text vocabulary.`);
    }
  }
}

if (issues.length > 0) {
  console.error("Content validation failed:");
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(`Content validation passed: ${seenVocabulary.size} A1 text vocabulary items, ${grammarRefs.length} grammar examples, ${sentences.size} corpus sentences.`);
