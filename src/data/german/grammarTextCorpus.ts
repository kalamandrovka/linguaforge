import type { CurriculumSentence, CurriculumText } from "@/types/curriculum";
import { A1_TEXT_CORPUS } from "./a1TextCorpus";

export const LINGUIN_GRAMMAR_TEXTS: CurriculumText[] = [
  {
    id: "a2-weekend-cologne",
    title: "Ein Wochenende in Köln",
    level: "A2",
    topic: "travel, weekend, and spoken past",
    estimatedMinutes: 6,
    englishSummary: "A learner tells a friend about a weekend trip to Cologne, using perfect tense, dative phrases, reflexive verbs, imperatives, and comparisons.",
    sentences: [
      { id: "s1", german: "Am Samstag bin ich mit dem Zug nach Köln gefahren.", english: "On Saturday I traveled to Cologne by train.", vocabularyIds: [], grammarIds: ["perfect-tense", "haben-sein", "dative-prepositions"] },
      { id: "s2", german: "Dort habe ich meine Freundin besucht.", english: "There I visited my friend.", vocabularyIds: [], grammarIds: ["perfect-tense", "transitive-intransitive"] },
      { id: "s3", german: "Wir haben in einem kleinen Restaurant gegessen.", english: "We ate in a small restaurant.", vocabularyIds: [], grammarIds: ["perfect-tense", "adjective-declension", "adjective-noun-combinations"] },
      { id: "s4", german: "Nach dem Essen sind wir durch die Altstadt gegangen.", english: "After eating we walked through the old town.", vocabularyIds: [], grammarIds: ["dative-prepositions", "accusative-prepositions", "perfect-tense"] },
      { id: "s5", german: "Am Sonntag musste ich früh aufstehen.", english: "On Sunday I had to get up early.", vocabularyIds: [], grammarIds: ["past-tense", "modal-verbs", "separable-verbs"] },
      { id: "s6", german: "Ruf mich bitte morgen an.", english: "Please call me tomorrow.", vocabularyIds: [], grammarIds: ["imperative", "separable-verbs", "personal-pronouns"] },
      { id: "s7", german: "Ich freue mich auf die nächste Reise.", english: "I am looking forward to the next trip.", vocabularyIds: [], grammarIds: ["reflexive-verbs", "reflexive-pronouns"] },
      { id: "s8", german: "Der Rhein ist länger als die Spree.", english: "The Rhine is longer than the Spree.", vocabularyIds: [], grammarIds: ["comparative-adjectives"] },
      { id: "s9", german: "Das Museum war am interessantesten.", english: "The museum was the most interesting.", vocabularyIds: [], grammarIds: ["comparative-adjectives", "past-tense"] },
      { id: "s10", german: "Zum Bahnhof sind wir zu Fuß gegangen.", english: "We walked to the train station.", vocabularyIds: [], grammarIds: ["preposition-article-contractions", "perfect-tense"] },
      { id: "s11", german: "Nach dem Sport duscht Anna sich.", english: "After sports Anna showers.", vocabularyIds: [], grammarIds: ["reflexive-pronouns", "reflexive-verbs"] },
    ],
  },
  {
    id: "a2-new-apartment",
    title: "Die neue Wohnung",
    level: "A2",
    topic: "home, movement, and position",
    estimatedMinutes: 6,
    englishSummary: "A short apartment-moving text that contrasts movement and location with two-way prepositions.",
    sentences: [
      { id: "s1", german: "Ich stelle den Tisch ans Fenster.", english: "I put the table by the window.", vocabularyIds: [], grammarIds: ["two-way-prepositions", "preposition-article-contractions", "verbs-with-two-way-prepositions"] },
      { id: "s2", german: "Der Tisch steht am Fenster.", english: "The table stands by the window.", vocabularyIds: [], grammarIds: ["two-way-prepositions", "preposition-article-contractions", "verbs-with-two-way-prepositions"] },
      { id: "s3", german: "Die Lampe hängt über dem Tisch.", english: "The lamp hangs above the table.", vocabularyIds: [], grammarIds: ["two-way-prepositions", "dative-prepositions"] },
      { id: "s4", german: "Wir legen die Bücher ins Regal.", english: "We put the books into the shelf.", vocabularyIds: [], grammarIds: ["two-way-prepositions", "preposition-article-contractions", "verbs-with-two-way-prepositions"] },
      { id: "s5", german: "Die Bücher liegen im Regal.", english: "The books are lying in the shelf.", vocabularyIds: [], grammarIds: ["two-way-prepositions", "verbs-with-two-way-prepositions"] },
      { id: "s6", german: "Ohne meinen Bruder kann ich den Schrank nicht tragen.", english: "Without my brother I cannot carry the wardrobe.", vocabularyIds: [], grammarIds: ["accusative-prepositions", "modal-verbs", "negation"] },
      { id: "s7", german: "Mit meiner Nachbarin trage ich die Kisten in den Keller.", english: "With my neighbor I carry the boxes into the basement.", vocabularyIds: [], grammarIds: ["dative-prepositions", "two-way-prepositions", "transitive-intransitive"] },
      { id: "s8", german: "Die schöne Wohnung hat drei Zimmer.", english: "The beautiful apartment has three rooms.", vocabularyIds: [], grammarIds: ["adjective-declension", "adjective-noun-combinations"] },
      { id: "s9", german: "Frisches Brot liegt auf dem Tisch.", english: "Fresh bread is on the table.", vocabularyIds: [], grammarIds: ["adjective-declension", "adjective-noun-combinations"] },
      { id: "s10", german: "Beim Umzug helfen uns zwei Freunde.", english: "Two friends help us during the move.", vocabularyIds: [], grammarIds: ["preposition-article-contractions", "personal-pronouns", "dative-prepositions"] },
    ],
  },
  {
    id: "b1-office-project",
    title: "Ein Projekt im Büro",
    level: "B1",
    topic: "work, projects, and clauses",
    estimatedMinutes: 8,
    englishSummary: "A workplace text with past narration, dependent clauses, relative clauses, passive voice, and infinitive clauses.",
    sentences: [
      { id: "s1", german: "Gestern arbeitete das Team lange im Büro.", english: "Yesterday the team worked late in the office.", vocabularyIds: [], grammarIds: ["past-tense", "adverbs"] },
      { id: "s2", german: "Der Projektleiter war krank, aber er hatte alle Dateien vorbereitet.", english: "The project lead was sick, but he had prepared all files.", vocabularyIds: [], grammarIds: ["past-tense", "past-perfect", "conjunctions"] },
      { id: "s3", german: "Bevor die Sitzung begann, hatte Maria den Bericht gelesen.", english: "Before the meeting began, Maria had read the report.", vocabularyIds: [], grammarIds: ["past-perfect", "dependent-clauses", "conjunctions"] },
      { id: "s4", german: "Der Bericht, den Maria gelesen hatte, war sehr wichtig.", english: "The report that Maria had read was very important.", vocabularyIds: [], grammarIds: ["relative-pronouns", "relative-clauses", "past-perfect"] },
      { id: "s5", german: "Der Kunde, dem wir helfen, wartet auf eine Antwort.", english: "The customer whom we help is waiting for an answer.", vocabularyIds: [], grammarIds: ["relative-pronouns", "relative-clauses", "n-declension"] },
      { id: "s6", german: "Wir versuchen, das Problem schnell zu lösen.", english: "We are trying to solve the problem quickly.", vocabularyIds: [], grammarIds: ["infinitive-zu", "infinitive-clauses", "adverbs"] },
      { id: "s7", german: "Ich weiß nicht, ob der Kunde heute kommt.", english: "I do not know whether the customer is coming today.", vocabularyIds: [], grammarIds: ["indirect-questions", "dependent-clauses"] },
      { id: "s8", german: "Wenn wir mehr Zeit hätten, würden wir die App testen.", english: "If we had more time, we would test the app.", vocabularyIds: [], grammarIds: ["conditional-clauses", "subjunctive"] },
      { id: "s9", german: "Die Daten werden jeden Abend gespeichert.", english: "The data is saved every evening.", vocabularyIds: [], grammarIds: ["passive"] },
      { id: "s10", german: "Der Student erklärt dem Kollegen die neue Funktion.", english: "The student explains the new function to the colleague.", vocabularyIds: [], grammarIds: ["n-declension", "declension", "adjective-declension"] },
      { id: "s11", german: "Man muss regelmäßige Backups machen.", english: "One has to make regular backups.", vocabularyIds: [], grammarIds: ["indefinite-pronouns", "adjective-formation", "modal-verbs"] },
      { id: "s12", german: "Diese Lösung ist besser als die alte.", english: "This solution is better than the old one.", vocabularyIds: [], grammarIds: ["demonstrative-pronouns", "comparative-adjectives"] },
      { id: "s13", german: "Jemand hat die falsche Datei gelöscht.", english: "Someone deleted the wrong file.", vocabularyIds: [], grammarIds: ["indefinite-pronouns", "perfect-tense", "adjective-declension"] },
      { id: "s14", german: "Die Besprechung findet trotzdem online statt.", english: "The meeting is still taking place online.", vocabularyIds: [], grammarIds: ["adverbs", "separable-verbs"] },
      { id: "s15", german: "Weil der Server langsam war, warteten alle.", english: "Because the server was slow, everyone waited.", vocabularyIds: [], grammarIds: ["dependent-clauses", "conjunctions"] },
      { id: "s16", german: "Es ist wichtig, die Daten regelmäßig zu sichern.", english: "It is important to back up the data regularly.", vocabularyIds: [], grammarIds: ["infinitive-clauses", "adjective-formation"] },
      { id: "s17", german: "Wenn ich Chef wäre, gäbe es mehr Pausen.", english: "If I were the boss, there would be more breaks.", vocabularyIds: [], grammarIds: ["conditional-clauses", "subjunctive"] },
      { id: "s18", german: "Der Journalist interviewt den Präsidenten.", english: "The journalist interviews the president.", vocabularyIds: [], grammarIds: ["n-declension", "transitive-intransitive"] },
      { id: "s19", german: "Der tägliche Bericht kommt per E-Mail.", english: "The daily report comes by email.", vocabularyIds: [], grammarIds: ["adjective-formation", "adjective-declension"] },
    ],
  },
  {
    id: "b2-news-report",
    title: "Ein Bericht in den Nachrichten",
    level: "B2",
    topic: "news, formal grammar, and advanced clauses",
    estimatedMinutes: 9,
    englishSummary: "A news-style text for advanced grammar such as indirect speech, subjunctive forms, future perfect, genitive prepositions, participle clauses, and modal particles.",
    sentences: [
      { id: "s1", german: "Die Ministerin sagte, sie habe den Plan geprüft.", english: "The minister said she had reviewed the plan.", vocabularyIds: [], grammarIds: ["indirect-speech", "subjunctive"] },
      { id: "s2", german: "Der Plan werde nächste Woche vorgestellt.", english: "The plan would be presented next week, according to the report.", vocabularyIds: [], grammarIds: ["indirect-speech", "passive", "subjunctive"] },
      { id: "s3", german: "Bis Freitag wird das Team die Ergebnisse veröffentlicht haben.", english: "By Friday the team will have published the results.", vocabularyIds: [], grammarIds: ["future-perfect"] },
      { id: "s4", german: "Während der Sitzung wurden mehrere Vorschläge diskutiert.", english: "During the meeting several proposals were discussed.", vocabularyIds: [], grammarIds: ["genitive-prepositions", "passive"] },
      { id: "s5", german: "Trotz des Regens kamen viele Besucher zur Veranstaltung.", english: "Despite the rain many visitors came to the event.", vocabularyIds: [], grammarIds: ["genitive-prepositions", "past-tense"] },
      { id: "s6", german: "Die zu prüfenden Dokumente liegen auf dem Tisch.", english: "The documents to be checked are on the table.", vocabularyIds: [], grammarIds: ["gerundiv", "adjective-declension"] },
      { id: "s7", german: "Die wartenden Gäste wurden später informiert.", english: "The waiting guests were informed later.", vocabularyIds: [], grammarIds: ["participles", "participle-clauses", "passive"] },
      { id: "s8", german: "Der gestern veröffentlichte Bericht enthält neue Zahlen.", english: "The report published yesterday contains new figures.", vocabularyIds: [], grammarIds: ["participles", "participle-clauses", "adjective-declension"] },
      { id: "s9", german: "Das ist ja interessant, aber doch etwas kompliziert.", english: "That is interesting, actually, but still somewhat complicated.", vocabularyIds: [], grammarIds: ["modal-particles"] },
      { id: "s10", german: "Er behauptete, er sei nicht informiert worden.", english: "He claimed he had not been informed.", vocabularyIds: [], grammarIds: ["indirect-speech", "subjunctive", "passive"] },
      { id: "s11", german: "Außerhalb der Stadt entsteht ein neues Zentrum.", english: "Outside the city a new center is being built.", vocabularyIds: [], grammarIds: ["genitive-prepositions", "adjective-declension"] },
      { id: "s12", german: "Je früher wir beginnen, desto schneller sind wir fertig.", english: "The earlier we begin, the faster we are finished.", vocabularyIds: [], grammarIds: ["conjunctions", "comparative-adjectives"] },
      { id: "s13", german: "Morgen wird der Sprecher die Entscheidung erklären.", english: "Tomorrow the spokesperson will explain the decision.", vocabularyIds: [], grammarIds: ["future"] },
      { id: "s14", german: "Die einzuhaltenden Fristen stehen im Vertrag.", english: "The deadlines to be observed are in the contract.", vocabularyIds: [], grammarIds: ["gerundiv-adjective", "adjective-declension"] },
      { id: "s15", german: "Die rote Tasche ist meine.", english: "The red bag is mine.", vocabularyIds: [], grammarIds: ["possessive-pronouns", "adjective-declension"] },
    ],
  },
];

export const GRAMMAR_TEXT_CORPUS: CurriculumText[] = [...A1_TEXT_CORPUS, ...LINGUIN_GRAMMAR_TEXTS];

export function getGrammarText(textId: string) {
  return GRAMMAR_TEXT_CORPUS.find((text) => text.id === textId);
}

export function getGrammarSentence(textId: string, sentenceId: string) {
  return getGrammarText(textId)?.sentences.find((sentence) => sentence.id === sentenceId);
}

export function getGrammarSentenceLabel(textId: string) {
  return getGrammarText(textId)?.title ?? textId;
}

export function flattenGrammarSentences(): Array<CurriculumSentence & { textId: string; textTitle: string }> {
  return GRAMMAR_TEXT_CORPUS.flatMap((text) =>
    text.sentences.map((sentence) => ({
      ...sentence,
      textId: text.id,
      textTitle: text.title,
    }))
  );
}
