import type { ReadingText } from "@/types/reading";
import { A1_TEXT_READINGS } from "./a1TextReadings";
import { GRAMMAR_TEXT_READINGS } from "./grammarTextReadings";
import { GERMAN_READING_QUESTIONS } from "./readingQuestionGerman";
import { EXTRA_READINGS } from "./readingSupplement";

const CORE_READINGS: ReadingText[] = [
  {
    id: "cafe-dialogue",
    title: "At the Cafe",
    level: "A1",
    topic: "food",
    estimatedMinutes: 4,
    germanText: "Anna: Guten Morgen! Ich möchte einen Kaffee und ein Brötchen. Kellner: Gern. Möchten Sie Milch? Anna: Ja, bitte. Kellner: Das macht drei Euro. Anna: Danke.",
    englishSummary: "Anna orders coffee and a roll at a cafe. The waiter asks if she wants milk and tells her the price.",
    vocabulary: [
      { german: "der Kaffee", english: "coffee" },
      { german: "das Brötchen", english: "bread roll" },
      { german: "die Milch", english: "milk" },
    ],
    comprehensionQuestions: [
      { question: "What does Anna order?", options: ["Tea and cake", "Coffee and a roll", "Water and soup"], correctIndex: 1, explanation: "She asks for coffee and a roll." },
      { question: "Does Anna want milk?", options: ["Yes", "No", "The text does not say"], correctIndex: 0 },
    ],
    sentenceChallenges: [
      { english: "I would like a coffee.", acceptedAnswers: ["Ich möchte einen Kaffee.", "Ich moechte einen Kaffee."], explanation: "'möchte' is a polite way to order." },
      { english: "Would you like milk?", acceptedAnswers: ["Möchten Sie Milch?", "Moechten Sie Milch?"], explanation: "Formal 'you' is 'Sie'." },
      { english: "That costs three euros.", acceptedAnswers: ["Das macht drei Euro.", "Das kostet drei Euro."], explanation: "Both phrases are natural for prices." },
    ],
  },
  {
    id: "self-introduction",
    title: "A Short Introduction",
    level: "A1",
    topic: "daily life",
    estimatedMinutes: 4,
    germanText: "Hallo, ich heiße Ben. Ich komme aus Kanada, aber ich wohne jetzt in Leipzig. Ich lerne Deutsch. Am Abend koche ich gern und höre Musik.",
    englishSummary: "Ben introduces himself, says where he is from, where he lives, and what he likes doing in the evening.",
    vocabulary: [
      { german: "heißen", english: "to be called" },
      { german: "wohnen", english: "to live" },
      { german: "der Abend", english: "evening" },
    ],
    comprehensionQuestions: [
      { question: "Where does Ben live now?", options: ["Leipzig", "Berlin", "Canada"], correctIndex: 0 },
      { question: "What is Ben learning?", options: ["French", "German", "Music"], correctIndex: 1 },
    ],
    sentenceChallenges: [
      { english: "My name is Ben.", acceptedAnswers: ["Ich heiße Ben.", "Ich heisse Ben."], explanation: "'Ich heiße' means 'my name is'." },
      { english: "I live in Leipzig.", acceptedAnswers: ["Ich wohne in Leipzig."], explanation: "Use 'wohnen' for residence." },
      { english: "I like cooking in the evening.", acceptedAnswers: ["Am Abend koche ich gern.", "Ich koche am Abend gern."], explanation: "'gern' expresses liking." },
    ],
  },
  {
    id: "family-sunday",
    title: "Sunday With Family",
    level: "A1",
    topic: "family",
    estimatedMinutes: 5,
    germanText: "Am Sonntag besucht Lara ihre Familie. Ihre Mutter kocht Suppe, ihr Vater macht Salat. Laras Bruder spielt Fußball im Park. Am Abend essen alle zusammen.",
    englishSummary: "Lara visits her family on Sunday. Everyone does something simple and they eat together in the evening.",
    vocabulary: [
      { german: "die Familie", english: "family" },
      { german: "die Suppe", english: "soup" },
      { german: "zusammen", english: "together" },
    ],
    comprehensionQuestions: [
      { question: "Who cooks soup?", options: ["Lara", "Her mother", "Her brother"], correctIndex: 1 },
      { question: "Where does the brother play football?", options: ["At school", "In the park", "At home"], correctIndex: 1 },
    ],
    sentenceChallenges: [
      { english: "Lara visits her family.", acceptedAnswers: ["Lara besucht ihre Familie."], explanation: "'besuchen' takes a direct object." },
      { english: "Her father makes salad.", acceptedAnswers: ["Ihr Vater macht Salat."], explanation: "'ihr' agrees with the possessed noun." },
      { english: "Everyone eats together.", acceptedAnswers: ["Alle essen zusammen."], explanation: "Simple main clause." },
    ],
  },
  {
    id: "daily-schedule",
    title: "My Day",
    level: "A1",
    topic: "study",
    estimatedMinutes: 5,
    germanText: "Ich stehe um sieben Uhr auf. Um acht Uhr fahre ich zur Arbeit. In der Pause trinke ich Kaffee. Nach der Arbeit lerne ich Deutsch und lese ein Buch.",
    englishSummary: "The speaker describes a simple workday with times, coffee, German study, and reading.",
    vocabulary: [
      { german: "aufstehen", english: "to get up" },
      { german: "die Pause", english: "break" },
      { german: "nach der Arbeit", english: "after work" },
    ],
    comprehensionQuestions: [
      { question: "When does the speaker get up?", options: ["At six", "At seven", "At eight"], correctIndex: 1 },
      { question: "What does the speaker do after work?", options: ["Learns German and reads", "Goes shopping", "Sleeps"], correctIndex: 0 },
    ],
    sentenceChallenges: [
      { english: "I get up at seven.", acceptedAnswers: ["Ich stehe um sieben Uhr auf.", "Ich stehe um sieben auf."], explanation: "Separable verb: 'stehe ... auf'." },
      { english: "I drink coffee during the break.", acceptedAnswers: ["In der Pause trinke ich Kaffee.", "Ich trinke in der Pause Kaffee."], explanation: "Verb remains second." },
      { english: "After work I learn German.", acceptedAnswers: ["Nach der Arbeit lerne ich Deutsch."], explanation: "After a fronted phrase, the verb comes next." },
    ],
  },
  {
    id: "apartment-hunt",
    title: "Looking for an Apartment",
    level: "A2",
    topic: "city life",
    estimatedMinutes: 6,
    germanText: "Mina sucht eine Wohnung in Hamburg. Die erste Wohnung ist hell, aber zu teuer. Die zweite Wohnung liegt neben dem Bahnhof. Mina findet die Lage praktisch, weil sie jeden Tag mit dem Zug fährt.",
    englishSummary: "Mina compares two apartments in Hamburg and likes the location near the station.",
    vocabulary: [
      { german: "die Wohnung", english: "apartment" },
      { german: "die Lage", english: "location" },
      { german: "der Bahnhof", english: "station" },
    ],
    comprehensionQuestions: [
      { question: "Why is the first apartment not ideal?", options: ["It is dark", "It is too expensive", "It is too small"], correctIndex: 1 },
      { question: "Why is the second location practical?", options: ["It is near the station", "It has a garden", "It is free"], correctIndex: 0 },
    ],
    sentenceChallenges: [
      { english: "Mina is looking for an apartment.", acceptedAnswers: ["Mina sucht eine Wohnung."], explanation: "Direct object in accusative." },
      { english: "The apartment is too expensive.", acceptedAnswers: ["Die Wohnung ist zu teuer."], explanation: "'zu' means 'too' before an adjective." },
      { english: "She travels by train every day.", acceptedAnswers: ["Sie fährt jeden Tag mit dem Zug.", "Sie faehrt jeden Tag mit dem Zug."], explanation: "'mit dem Zug' uses dative." },
    ],
  },
  {
    id: "weekend-plans",
    title: "Weekend Plans",
    level: "A2",
    topic: "travel",
    estimatedMinutes: 6,
    germanText: "Am Wochenende wollen Jonas und Eva nach München fahren. Sie haben Tickets gekauft und ein kleines Hotel gebucht. Wenn das Wetter gut ist, besuchen sie den Englischen Garten.",
    englishSummary: "Jonas and Eva plan a weekend in Munich with tickets, a hotel, and a possible visit to the English Garden.",
    vocabulary: [
      { german: "das Wochenende", english: "weekend" },
      { german: "buchen", english: "to book" },
      { german: "besuchen", english: "to visit" },
    ],
    comprehensionQuestions: [
      { question: "Where are they going?", options: ["Munich", "Hamburg", "Cologne"], correctIndex: 0 },
      { question: "What do they visit if the weather is good?", options: ["A museum", "The English Garden", "A school"], correctIndex: 1 },
    ],
    sentenceChallenges: [
      { english: "They want to travel to Munich.", acceptedAnswers: ["Sie wollen nach München fahren.", "Sie wollen nach Muenchen fahren."], explanation: "Modal verb + infinitive at the end." },
      { english: "They bought tickets.", acceptedAnswers: ["Sie haben Tickets gekauft."], explanation: "Perfekt with 'haben'." },
      { english: "If the weather is good, they visit the garden.", acceptedAnswers: ["Wenn das Wetter gut ist, besuchen sie den Garten."], explanation: "'wenn' sends the verb to the end of its clause." },
    ],
  },
  {
    id: "letter-to-friend",
    title: "A Letter to a Friend",
    level: "A2",
    topic: "daily life",
    estimatedMinutes: 6,
    germanText: "Liebe Sara, vielen Dank für deine Nachricht. Meine neue Arbeit ist interessant, aber ich muss früh aufstehen. Am Freitag habe ich frei. Möchtest du mit mir ins Kino gehen?",
    englishSummary: "A short friendly letter about new work, getting up early, and an invitation to the cinema.",
    vocabulary: [
      { german: "die Nachricht", english: "message" },
      { german: "frei haben", english: "to have time off" },
      { german: "das Kino", english: "cinema" },
    ],
    comprehensionQuestions: [
      { question: "What is interesting?", options: ["The new work", "The cinema", "The message"], correctIndex: 0 },
      { question: "When is the writer free?", options: ["Monday", "Friday", "Sunday"], correctIndex: 1 },
    ],
    sentenceChallenges: [
      { english: "Thank you for your message.", acceptedAnswers: ["Vielen Dank für deine Nachricht.", "Vielen Dank fuer deine Nachricht."], explanation: "'für' takes accusative." },
      { english: "I have to get up early.", acceptedAnswers: ["Ich muss früh aufstehen.", "Ich muss frueh aufstehen."], explanation: "Modal + infinitive." },
      { english: "Would you like to go to the cinema with me?", acceptedAnswers: ["Möchtest du mit mir ins Kino gehen?", "Moechtest du mit mir ins Kino gehen?"], explanation: "Polite invitation with 'möchtest'." },
    ],
  },
  {
    id: "city-guide",
    title: "A Small City Guide",
    level: "A2",
    topic: "city life",
    estimatedMinutes: 7,
    germanText: "Dresden liegt an der Elbe und hat eine schöne Altstadt. Viele Touristen besuchen die Frauenkirche. Im Sommer kann man am Fluss spazieren gehen oder in einem Cafe sitzen.",
    englishSummary: "A simple guide describes Dresden, its old town, a famous church, and summer activities by the river.",
    vocabulary: [
      { german: "die Altstadt", english: "old town" },
      { german: "der Fluss", english: "river" },
      { german: "spazieren gehen", english: "to go for a walk" },
    ],
    comprehensionQuestions: [
      { question: "Which river is mentioned?", options: ["Rhine", "Elbe", "Spree"], correctIndex: 1 },
      { question: "What do tourists visit?", options: ["The Frauenkirche", "A university", "A factory"], correctIndex: 0 },
    ],
    sentenceChallenges: [
      { english: "Dresden is on the Elbe.", acceptedAnswers: ["Dresden liegt an der Elbe."], explanation: "Fixed expression with location." },
      { english: "Many tourists visit the church.", acceptedAnswers: ["Viele Touristen besuchen die Kirche."], explanation: "'besuchen' does not need a preposition." },
      { english: "In summer you can walk by the river.", acceptedAnswers: ["Im Sommer kann man am Fluss spazieren gehen."], explanation: "Modal + infinitive phrase." },
    ],
  },
  {
    id: "berlin-news",
    title: "New Bike Paths in Berlin",
    level: "B1",
    topic: "news",
    estimatedMinutes: 8,
    germanText: "Berlin baut neue Radwege, damit mehr Menschen sicher mit dem Fahrrad zur Arbeit fahren können. Einige Autofahrer kritisieren die Pläne, weil Parkplätze wegfallen. Die Stadt sagt jedoch, dass sauberer Verkehr für die Zukunft wichtig ist.",
    englishSummary: "Berlin is building bike paths. Some drivers criticize the plan, but the city argues that clean transport matters for the future.",
    vocabulary: [
      { german: "der Radweg", english: "bike path" },
      { german: "kritisieren", english: "to criticize" },
      { german: "die Zukunft", english: "future" },
    ],
    comprehensionQuestions: [
      { question: "Why is Berlin building bike paths?", options: ["For safer commuting", "For a festival", "For tourists only"], correctIndex: 0 },
      { question: "What do some drivers dislike?", options: ["More trains", "Lost parking spaces", "Higher prices"], correctIndex: 1 },
    ],
    sentenceChallenges: [
      { english: "Berlin is building new bike paths.", acceptedAnswers: ["Berlin baut neue Radwege."], explanation: "Simple main clause." },
      { english: "Some drivers criticize the plans.", acceptedAnswers: ["Einige Autofahrer kritisieren die Pläne.", "Einige Autofahrer kritisieren die Plaene."], explanation: "Plural direct object." },
      { english: "The city says that clean transport is important.", acceptedAnswers: ["Die Stadt sagt, dass sauberer Verkehr wichtig ist."], explanation: "'dass' sends the verb to the end." },
    ],
  },
  {
    id: "work-email",
    title: "A Work Email",
    level: "B1",
    topic: "work",
    estimatedMinutes: 8,
    germanText: "Sehr geehrter Herr Klein, vielen Dank für Ihre schnelle Antwort. Ich habe den Bericht gelesen und würde gern einige Punkte besprechen. Könnten wir morgen um zehn Uhr telefonieren? Mit freundlichen Grüßen, Maria Weber",
    englishSummary: "Maria writes a formal email asking to discuss points from a report and schedule a phone call.",
    vocabulary: [
      { german: "der Bericht", english: "report" },
      { german: "besprechen", english: "to discuss" },
      { german: "Mit freundlichen Grüßen", english: "kind regards" },
    ],
    comprehensionQuestions: [
      { question: "What has Maria read?", options: ["A report", "A contract", "A newspaper"], correctIndex: 0 },
      { question: "What time does she suggest?", options: ["Nine", "Ten", "Three"], correctIndex: 1 },
    ],
    sentenceChallenges: [
      { english: "Thank you for your quick reply.", acceptedAnswers: ["Vielen Dank für Ihre schnelle Antwort.", "Vielen Dank fuer Ihre schnelle Antwort."], explanation: "Formal possessive 'Ihre'." },
      { english: "I would like to discuss some points.", acceptedAnswers: ["Ich würde gern einige Punkte besprechen.", "Ich wuerde gern einige Punkte besprechen."], explanation: "Polite Konjunktiv II." },
      { english: "Could we call tomorrow at ten?", acceptedAnswers: ["Könnten wir morgen um zehn Uhr telefonieren?", "Koennten wir morgen um zehn Uhr telefonieren?"], explanation: "Polite request with K2." },
    ],
  },
  {
    id: "german-habits",
    title: "Small German Habits",
    level: "B1",
    topic: "culture",
    estimatedMinutes: 8,
    germanText: "In Deutschland ist Pünktlichkeit oft wichtig, besonders bei der Arbeit oder beim Arzt. Viele Menschen trennen ihren Müll sehr genau. Außerdem ist Bargeld in manchen kleinen Geschäften immer noch beliebt, obwohl Kartenzahlung häufiger wird.",
    englishSummary: "The article explains punctuality, recycling, and cash use as common habits in Germany.",
    vocabulary: [
      { german: "die Pünktlichkeit", english: "punctuality" },
      { german: "den Müll trennen", english: "to sort trash" },
      { german: "das Bargeld", english: "cash" },
    ],
    comprehensionQuestions: [
      { question: "Where is punctuality especially important?", options: ["At work or the doctor", "At the beach", "In every cafe"], correctIndex: 0 },
      { question: "What payment method is still popular in some shops?", options: ["Cash", "Checks", "Vouchers"], correctIndex: 0 },
    ],
    sentenceChallenges: [
      { english: "Punctuality is often important in Germany.", acceptedAnswers: ["In Deutschland ist Pünktlichkeit oft wichtig.", "In Deutschland ist Puenktlichkeit oft wichtig."], explanation: "Fronted phrase + verb second." },
      { english: "Many people sort their trash.", acceptedAnswers: ["Viele Menschen trennen ihren Müll.", "Viele Menschen trennen ihren Muell."], explanation: "Separable verb not needed here: 'trennen'." },
      { english: "Card payment is becoming more common.", acceptedAnswers: ["Kartenzahlung wird häufiger.", "Kartenzahlung wird haeufiger."], explanation: "'werden' for change of state." },
    ],
  },
  {
    id: "study-technology",
    title: "Studying With Technology",
    level: "B1",
    topic: "technology",
    estimatedMinutes: 8,
    germanText: "Viele Studierende benutzen Apps, um Vokabeln zu wiederholen oder Vorlesungen zu planen. Digitale Werkzeuge können helfen, wenn man klare Ziele hat. Trotzdem ersetzen sie nicht das regelmäßige Sprechen mit echten Menschen.",
    englishSummary: "Students use apps for vocabulary and planning, but technology cannot replace regular conversation.",
    vocabulary: [
      { german: "die Vorlesung", english: "lecture" },
      { german: "das Werkzeug", english: "tool" },
      { german: "regelmäßig", english: "regularly" },
    ],
    comprehensionQuestions: [
      { question: "What do students use apps for?", options: ["Vocabulary and planning", "Cooking", "Shopping only"], correctIndex: 0 },
      { question: "What can apps not replace?", options: ["Real speaking practice", "A calendar", "Vocabulary cards"], correctIndex: 0 },
    ],
    sentenceChallenges: [
      { english: "Many students use apps.", acceptedAnswers: ["Viele Studierende benutzen Apps."], explanation: "Plural subject + plural verb." },
      { english: "Digital tools can help.", acceptedAnswers: ["Digitale Werkzeuge können helfen.", "Digitale Werkzeuge koennen helfen."], explanation: "Modal verb with infinitive." },
      { english: "They do not replace regular speaking.", acceptedAnswers: ["Sie ersetzen nicht das regelmäßige Sprechen.", "Sie ersetzen nicht das regelmaessige Sprechen."], explanation: "'nicht' negates the verb phrase." },
    ],
  },
];

function withGermanReadingQuestions(reading: ReadingText): ReadingText {
  return {
    ...reading,
    comprehensionQuestions: GERMAN_READING_QUESTIONS[reading.id] ?? reading.comprehensionQuestions,
  };
}

const NON_A1_READINGS = [...CORE_READINGS, ...EXTRA_READINGS]
  .filter((reading) => reading.level !== "A1")
  .map(withGermanReadingQuestions);

export const READINGS: ReadingText[] = [...A1_TEXT_READINGS, ...GRAMMAR_TEXT_READINGS, ...NON_A1_READINGS];

export function findReading(id: string) {
  return READINGS.find((reading) => reading.id === id);
}
