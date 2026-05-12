import type { ReadingText } from "@/types/reading";
import { LINGUIN_GRAMMAR_TEXTS } from "./grammarTextCorpus";

const questionMap: Record<string, ReadingText["comprehensionQuestions"]> = {
  "a2-weekend-cologne": [
    { question: "Wohin ist die Person am Samstag gefahren?", options: ["Nach Köln", "Nach Berlin", "Nach Hamburg"], correctIndex: 0 },
    { question: "Was war am interessantesten?", options: ["Das Museum", "Der Zug", "Der Bahnhof"], correctIndex: 0 },
  ],
  "a2-new-apartment": [
    { question: "Wohin stellt die Person den Tisch?", options: ["Ans Fenster", "In den Keller", "Neben den Bahnhof"], correctIndex: 0 },
    { question: "Wo liegen die Bücher?", options: ["Im Regal", "Auf der Straße", "Im Café"], correctIndex: 0 },
  ],
  "b1-office-project": [
    { question: "Was hatte der Projektleiter vorbereitet?", options: ["Alle Dateien", "Das Abendessen", "Die Reise"], correctIndex: 0 },
    { question: "Was wird jeden Abend gespeichert?", options: ["Die Daten", "Der Zug", "Das Brot"], correctIndex: 0 },
  ],
  "b2-news-report": [
    { question: "Was sagte die Ministerin?", options: ["Sie habe den Plan geprüft", "Sie kaufe ein Ticket", "Sie wohne in Köln"], correctIndex: 0 },
    { question: "Wann wird das Team die Ergebnisse veröffentlicht haben?", options: ["Bis Freitag", "Am Sonntag", "Gestern"], correctIndex: 0 },
  ],
};

const challengeMap: Record<string, ReadingText["sentenceChallenges"]> = {
  "a2-weekend-cologne": [
    { english: "On Saturday I traveled to Cologne by train.", acceptedAnswers: ["Am Samstag bin ich mit dem Zug nach Köln gefahren.", "Am Samstag bin ich mit dem Zug nach Koeln gefahren."], explanation: "Movement with fahren uses Perfekt with sein." },
    { english: "Please call me tomorrow.", acceptedAnswers: ["Ruf mich bitte morgen an."], explanation: "Imperative of anrufen splits the prefix an." },
  ],
  "a2-new-apartment": [
    { english: "I put the table by the window.", acceptedAnswers: ["Ich stelle den Tisch ans Fenster."], explanation: "Movement/direction with a two-way preposition uses accusative." },
    { english: "The table stands by the window.", acceptedAnswers: ["Der Tisch steht am Fenster."], explanation: "Location with a two-way preposition uses dative." },
  ],
  "b1-office-project": [
    { english: "Before the meeting began, Maria had read the report.", acceptedAnswers: ["Bevor die Sitzung begann, hatte Maria den Bericht gelesen."], explanation: "Plusquamperfekt uses hatte + Partizip II." },
    { english: "The data is saved every evening.", acceptedAnswers: ["Die Daten werden jeden Abend gespeichert."], explanation: "Present passive uses werden + Partizip II." },
  ],
  "b2-news-report": [
    { english: "The minister said she had reviewed the plan.", acceptedAnswers: ["Die Ministerin sagte, sie habe den Plan geprüft.", "Die Ministerin sagte, sie habe den Plan geprueft."], explanation: "Indirect speech often uses Konjunktiv I." },
    { english: "By Friday the team will have published the results.", acceptedAnswers: ["Bis Freitag wird das Team die Ergebnisse veröffentlicht haben.", "Bis Freitag wird das Team die Ergebnisse veroeffentlicht haben."], explanation: "Futur II uses werden + Partizip II + haben/sein." },
  ],
};

export const GRAMMAR_TEXT_READINGS: ReadingText[] = LINGUIN_GRAMMAR_TEXTS.map((text) => {
  const grammarRefs = Array.from(new Set(text.sentences.flatMap((sentence) => sentence.grammarIds)));

  return {
    id: text.id,
    title: text.title,
    level: text.level,
    topic: text.topic,
    estimatedMinutes: text.estimatedMinutes,
    germanText: text.sentences.map((sentence) => sentence.german).join(" "),
    englishSummary: text.englishSummary,
    vocabulary: [],
    grammarRefs,
    comprehensionQuestions: questionMap[text.id] ?? [],
    sentenceChallenges: challengeMap[text.id] ?? [],
  };
});
