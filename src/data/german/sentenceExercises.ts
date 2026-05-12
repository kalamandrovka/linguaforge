import type { VocabSentencePrompt } from "@/types/vocabulary";
import { A1_TEXT_SENTENCE_PROMPTS } from "./a1TextSentenceExercises";
import { EXTRA_VOCAB_SENTENCE_PROMPTS } from "./sentenceExercisesSupplement";

// 40+ vocabulary-focused sentence exercises across A1–B1.
// Each exercise reuses introduced vocabulary and is tagged to grammar concepts.
const CORE_VOCAB_SENTENCE_PROMPTS: VocabSentencePrompt[] = [
  // ───── A1 ─────
  { id: "vs-1", english: "I am eating an apple.", acceptedAnswers: ["Ich esse einen Apfel."], level: "A1", targetWords: ["w-essen", "w-apfel"], grammarTags: ["accusative", "articles"], explanation: "Accusative masculine 'einen'." },
  { id: "vs-2", english: "She drinks water.", acceptedAnswers: ["Sie trinkt Wasser."], level: "A1", targetWords: ["w-trinken", "w-wasser"], grammarTags: ["regular-verbs"], explanation: "'trinken' regular verb; mass nouns often without article." },
  { id: "vs-3", english: "We are learning German.", acceptedAnswers: ["Wir lernen Deutsch."], level: "A1", targetWords: ["w-lernen"], grammarTags: ["regular-verbs"], explanation: "'lernen' regular conjugation." },
  { id: "vs-4", english: "The book is new.", acceptedAnswers: ["Das Buch ist neu."], level: "A1", targetWords: ["w-buch", "w-neu"], grammarTags: ["articles", "sein"], explanation: "Neuter article + 'sein'." },
  { id: "vs-5", english: "My father is tall.", acceptedAnswers: ["Mein Vater ist groß.", "Mein Vater ist gross."], level: "A1", targetWords: ["w-vater", "w-gross"], grammarTags: ["possessive", "sein"], explanation: "'mein' is masculine nominative." },
  { id: "vs-6", english: "I have a sister.", acceptedAnswers: ["Ich habe eine Schwester."], level: "A1", targetWords: ["w-haben", "w-schwester"], grammarTags: ["accusative", "indef-article"], explanation: "Feminine indefinite stays 'eine' in accusative." },
  { id: "vs-7", english: "Hello, how are you?", acceptedAnswers: ["Hallo, wie geht es dir?", "Hallo, wie geht's?"], level: "A1", targetWords: ["w-hallo"], grammarTags: ["phrases"], explanation: "Common greeting phrase." },
  { id: "vs-8", english: "Tomorrow I am going home.", acceptedAnswers: ["Morgen gehe ich nach Hause.", "Ich gehe morgen nach Hause."], level: "A1", targetWords: ["w-morgen", "w-gehen"], grammarTags: ["verb-position"], explanation: "Verb stays in slot 2 even after 'morgen'." },
  { id: "vs-9", english: "The car is red.", acceptedAnswers: ["Das Auto ist rot."], level: "A1", targetWords: ["w-auto", "w-rot"], grammarTags: ["articles", "adjectives"], explanation: "Predicative adjective doesn't inflect." },
  { id: "vs-10", english: "I don't have time.", acceptedAnswers: ["Ich habe keine Zeit."], level: "A1", targetWords: ["w-haben"], grammarTags: ["negation"], explanation: "Negate noun with 'kein'." },
  { id: "vs-11", english: "Where do you live?", acceptedAnswers: ["Wo wohnst du?", "Wo wohnen Sie?"], level: "A1", targetWords: ["w-wohnen"], grammarTags: ["w-questions"], explanation: "'wo' for location." },
  { id: "vs-12", english: "I am from Italy.", acceptedAnswers: ["Ich komme aus Italien.", "Ich bin aus Italien."], level: "A1", targetWords: ["w-kommen"], grammarTags: ["prepositions"], explanation: "'aus' + country name." },
  { id: "vs-13", english: "Today the weather is good.", acceptedAnswers: ["Heute ist das Wetter gut.", "Das Wetter ist heute gut."], level: "A1", targetWords: ["w-heute", "w-gut"], grammarTags: ["verb-position"], explanation: "Two valid orderings." },
  { id: "vs-14", english: "She has two children.", acceptedAnswers: ["Sie hat zwei Kinder."], level: "A1", targetWords: ["w-haben", "w-kind", "w-zwei"], grammarTags: ["plural"], explanation: "'Kind' → 'Kinder' plural; no article needed." },
  { id: "vs-15", english: "I drink coffee in the morning.", acceptedAnswers: ["Ich trinke morgens Kaffee.", "Morgens trinke ich Kaffee."], level: "A1", targetWords: ["w-trinken", "w-kaffee"], grammarTags: ["adverbs"], explanation: "'morgens' = in the mornings." },

  // ───── A2 ─────
  { id: "vs-16", english: "She can speak German.", acceptedAnswers: ["Sie kann Deutsch sprechen."], level: "A2", targetWords: ["w-koennen", "w-sprechen"], grammarTags: ["modal"], explanation: "Modal + infinitive at end." },
  { id: "vs-17", english: "We have to work tomorrow.", acceptedAnswers: ["Wir müssen morgen arbeiten.", "Wir muessen morgen arbeiten."], level: "A2", targetWords: ["w-muessen", "w-arbeiten"], grammarTags: ["modal"], explanation: "'müssen' + infinitive." },
  { id: "vs-18", english: "I am going by train to Berlin.", acceptedAnswers: ["Ich fahre mit dem Zug nach Berlin."], level: "A2", targetWords: ["w-zug"], grammarTags: ["dative", "two-way-prep"], explanation: "'mit dem Zug' is dative." },
  { id: "vs-19", english: "He lives in a small apartment.", acceptedAnswers: ["Er wohnt in einer kleinen Wohnung."], level: "A2", targetWords: ["w-wohnen", "w-wohnung", "w-klein"], grammarTags: ["dative", "adjective-endings"], explanation: "Dative feminine + adjective ending." },
  { id: "vs-20", english: "I bought a book yesterday.", acceptedAnswers: ["Ich habe gestern ein Buch gekauft.", "Gestern habe ich ein Buch gekauft."], level: "A2", targetWords: ["w-kaufen", "w-buch", "w-gestern"], grammarTags: ["perfekt"], explanation: "Perfekt with haben; participle at the end." },
  { id: "vs-21", english: "We went to the cinema.", acceptedAnswers: ["Wir sind ins Kino gegangen."], level: "A2", targetWords: ["w-gehen"], grammarTags: ["perfekt", "two-way-prep"], explanation: "Motion verb → 'sein'; 'ins' = in das (acc., direction)." },
  { id: "vs-22", english: "I get up at seven.", acceptedAnswers: ["Ich stehe um sieben auf.", "Ich stehe um sieben Uhr auf."], level: "A2", targetWords: [], grammarTags: ["separable"], explanation: "'aufstehen' separates: stehe … auf." },
  { id: "vs-23", english: "She is calling her mother.", acceptedAnswers: ["Sie ruft ihre Mutter an."], level: "A2", targetWords: ["w-mutter"], grammarTags: ["separable", "possessive"], explanation: "'anrufen' separates; 'ihre' for feminine accusative." },
  { id: "vs-24", english: "Berlin is bigger than Hamburg.", acceptedAnswers: ["Berlin ist größer als Hamburg.", "Berlin ist groesser als Hamburg."], level: "A2", targetWords: [], grammarTags: ["comparative"], explanation: "Umlaut + -er; comparison with 'als'." },
  { id: "vs-25", english: "Anna is the youngest in the family.", acceptedAnswers: ["Anna ist die jüngste in der Familie.", "Anna ist die juengste in der Familie.", "Anna ist am jüngsten in der Familie.", "Anna ist am juengsten in der Familie."], level: "A2", targetWords: ["w-familie"], grammarTags: ["superlative"], explanation: "Predicative or attributive superlative." },
  { id: "vs-26", english: "I'm helping my brother.", acceptedAnswers: ["Ich helfe meinem Bruder."], level: "A2", targetWords: ["w-helfen", "w-bruder"], grammarTags: ["dative"], explanation: "'helfen' takes the dative." },
  { id: "vs-27", english: "The shoes are too expensive.", acceptedAnswers: ["Die Schuhe sind zu teuer."], level: "A2", targetWords: ["w-schuhe", "w-teuer"], grammarTags: ["adverb"], explanation: "'zu' + adjective intensifier." },
  { id: "vs-28", english: "I am tired because I worked a lot.", acceptedAnswers: ["Ich bin müde, weil ich viel gearbeitet habe.", "Ich bin muede, weil ich viel gearbeitet habe."], level: "A2", targetWords: ["w-muede", "w-arbeiten"], grammarTags: ["weil", "perfekt"], explanation: "Subordinate clause sends verb cluster to end." },
  { id: "vs-29", english: "We bought our first car.", acceptedAnswers: ["Wir haben unser erstes Auto gekauft."], level: "A2", targetWords: ["w-kaufen", "w-auto"], grammarTags: ["possessive", "perfekt"], explanation: "'unser' + neuter ending; Perfekt." },

  // ───── B1 ─────
  { id: "vs-30", english: "We worked because we needed money.", acceptedAnswers: ["Wir haben gearbeitet, weil wir Geld gebraucht haben.", "Wir arbeiteten, weil wir Geld brauchten."], level: "B1", targetWords: ["w-arbeiten"], grammarTags: ["weil", "perfekt"], explanation: "Two clauses with 'weil'." },
  { id: "vs-31", english: "If I had more time, I would learn Italian.", acceptedAnswers: ["Wenn ich mehr Zeit hätte, würde ich Italienisch lernen.", "Wenn ich mehr Zeit haette, wuerde ich Italienisch lernen."], level: "B1", targetWords: ["w-lernen"], grammarTags: ["konjunktiv-2"], explanation: "Conditional with K2." },
  { id: "vs-32", english: "I would like to visit my friends.", acceptedAnswers: ["Ich würde gern meine Freunde besuchen.", "Ich wuerde gern meine Freunde besuchen.", "Ich möchte meine Freunde besuchen.", "Ich moechte meine Freunde besuchen."], level: "B1", targetWords: ["w-freund"], grammarTags: ["konjunktiv-2"], explanation: "würde + infinitiv or 'möchte'." },
  { id: "vs-33", english: "The letter was written by Anna.", acceptedAnswers: ["Der Brief wurde von Anna geschrieben."], level: "B1", targetWords: ["w-schreiben"], grammarTags: ["passive"], explanation: "Past process passive." },
  { id: "vs-34", english: "It is important to learn every day.", acceptedAnswers: ["Es ist wichtig, jeden Tag zu lernen."], level: "B1", targetWords: ["w-wichtig", "w-lernen"], grammarTags: ["zu-infinitiv"], explanation: "Infinitive clause with 'zu'." },
  { id: "vs-35", english: "I try to understand the article.", acceptedAnswers: ["Ich versuche, den Artikel zu verstehen."], level: "B1", targetWords: ["w-versuchen", "w-verstehen"], grammarTags: ["zu-infinitiv"], explanation: "'versuchen … zu'." },
  { id: "vs-36", english: "The man who is reading is my brother.", acceptedAnswers: ["Der Mann, der liest, ist mein Bruder."], level: "B1", targetWords: ["w-lesen", "w-bruder"], grammarTags: ["relative-clause"], explanation: "Relative clause with verb at end." },
  { id: "vs-37", english: "I recommend this restaurant.", acceptedAnswers: ["Ich empfehle dieses Restaurant."], level: "B1", targetWords: ["w-empfehlen"], grammarTags: ["accusative", "demonstrative"], explanation: "'dieses' for neuter accusative." },
  { id: "vs-38", english: "We have to compare the prices.", acceptedAnswers: ["Wir müssen die Preise vergleichen.", "Wir muessen die Preise vergleichen."], level: "B1", targetWords: ["w-vergleichen", "w-muessen"], grammarTags: ["modal"], explanation: "Modal + infinitive at end." },
  { id: "vs-39", english: "However, the weather is bad today.", acceptedAnswers: ["Allerdings ist das Wetter heute schlecht."], level: "B1", targetWords: ["w-allerdings", "w-wetter", "w-schlecht"], grammarTags: ["connective"], explanation: "Connective in slot 1; verb in slot 2." },
  { id: "vs-40", english: "I would like to improve my German.", acceptedAnswers: ["Ich möchte mein Deutsch verbessern.", "Ich moechte mein Deutsch verbessern.", "Ich würde gern mein Deutsch verbessern.", "Ich wuerde gern mein Deutsch verbessern."], level: "B1", targetWords: ["w-verbessern"], grammarTags: ["konjunktiv-2", "modal"], explanation: "Polite K2." },
  { id: "vs-41", english: "Could you help me, please?", acceptedAnswers: ["Könnten Sie mir bitte helfen?", "Könntest du mir bitte helfen?", "Koennten Sie mir bitte helfen?", "Koenntest du mir bitte helfen?"], level: "B1", targetWords: ["w-helfen"], grammarTags: ["konjunktiv-2"], explanation: "Polite request." },
  { id: "vs-42", english: "I miss my family.", acceptedAnswers: ["Ich vermisse meine Familie."], level: "B1", targetWords: ["w-vermissen", "w-familie"], grammarTags: ["accusative"], explanation: "Direct object in accusative." },
  { id: "vs-43", english: "He decided to learn Spanish.", acceptedAnswers: ["Er hat sich entschieden, Spanisch zu lernen.", "Er entschied sich, Spanisch zu lernen."], level: "B1", targetWords: ["w-entscheiden", "w-lernen"], grammarTags: ["zu-infinitiv", "reflexive"], explanation: "Reflexive 'sich entscheiden' + zu-clause." },
];

export const VOCAB_SENTENCE_PROMPTS: VocabSentencePrompt[] = [
  ...A1_TEXT_SENTENCE_PROMPTS,
  ...CORE_VOCAB_SENTENCE_PROMPTS.filter((prompt) => prompt.level !== "A1"),
  ...EXTRA_VOCAB_SENTENCE_PROMPTS,
];
