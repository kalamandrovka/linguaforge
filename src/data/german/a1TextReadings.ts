import type { ComprehensionQuestion, ReadingText } from "@/types/reading";
import type { SentenceExercise } from "@/types/grammar";
import { A1_TEXT_CORPUS } from "./a1TextCorpus";
import { A1_TEXT_VOCABULARY } from "./a1TextVocabulary";

const questionMap: Record<string, ComprehensionQuestion[]> = {
  "a1-greetings-mira": [
    { question: "Wie heißt die Person?", options: ["Mira", "Lea", "Nora"], correctIndex: 0, explanation: "Im Text steht: Ich heiße Mira." },
    { question: "Wo wohnt Mira?", options: ["In Hamburg", "In Berlin", "In Spanien"], correctIndex: 1, explanation: "Mira wohnt in Berlin." },
  ],
  "a1-family-age": [
    { question: "Wie alt ist Jonas?", options: ["Zwanzig Jahre alt", "Neun Jahre alt", "Drei Jahre alt"], correctIndex: 0 },
    { question: "Wie ist seine Familie?", options: ["Sehr groß", "Nicht groß", "Nicht da"], correctIndex: 1 },
  ],
  "a1-school-work": [
    { question: "Wann beginnt der Kurs?", options: ["Um sieben Uhr", "Um neun Uhr", "Um drei Uhr"], correctIndex: 1 },
    { question: "Wo arbeitet Nora am Nachmittag?", options: ["Im Büro", "Im Park", "Im Café"], correctIndex: 0 },
  ],
  "a1-hobbies-weekend": [
    { question: "Was spielt Ben gern?", options: ["Fußball", "Musik", "Karten"], correctIndex: 0 },
    { question: "Wann gehen die Freunde in den Park?", options: ["Am Montag", "Am Samstag", "Am Freitag"], correctIndex: 1 },
  ],
  "a1-cafe-breakfast": [
    { question: "Was möchte die Person trinken?", options: ["Tee", "Wasser", "Kaffee"], correctIndex: 2 },
    { question: "Wie viel kostet es?", options: ["Vier Euro", "Sechs Euro", "Zehn Euro"], correctIndex: 0 },
  ],
  "a1-shopping-market": [
    { question: "Was kauft die Person?", options: ["Zwei Äpfel und ein Brot", "Ein Ticket", "Ein Heft"], correctIndex: 0 },
    { question: "Braucht die Person eine Tasche?", options: ["Ja", "Nein", "Der Text sagt es nicht"], correctIndex: 1 },
  ],
  "a1-daily-routine": [
    { question: "Wann steht Sara auf?", options: ["Um sieben Uhr", "Um acht Uhr", "Um zehn Uhr"], correctIndex: 0 },
    { question: "Wen ruft Sara nach der Arbeit an?", options: ["Ihre Mutter", "Ihre Lehrerin", "Den Verkäufer"], correctIndex: 0 },
  ],
  "a1-time-days": [
    { question: "Welcher Tag ist heute?", options: ["Montag", "Freitag", "Sonntag"], correctIndex: 0 },
    { question: "Wann hat die Person einen Termin?", options: ["Am Montag", "Am Freitag", "Am Sonntag"], correctIndex: 1 },
  ],
  "a1-home-city": [
    { question: "Wo ist die Wohnung?", options: ["In der Stadt", "Am Bahnhof", "Im Kurs"], correctIndex: 0 },
    { question: "Wie ist das Zimmer?", options: ["Hell, aber klein", "Kalt und dunkel", "Groß und rot"], correctIndex: 0 },
  ],
  "a1-travel-basics": [
    { question: "Wohin fährt die Person morgen?", options: ["Nach Hamburg", "Nach Berlin", "Nach Spanien"], correctIndex: 0 },
    { question: "Wann fährt der Zug ab?", options: ["Um zehn Uhr", "Um sieben Uhr", "Um halb neun"], correctIndex: 0 },
  ],
  "a1-health-weather": [
    { question: "Wie ist das Wetter heute?", options: ["Kalt", "Frisch", "Hell"], correctIndex: 0 },
    { question: "Warum geht Omar nicht zur Schule?", options: ["Er hat Kopfschmerzen", "Er kauft Äpfel", "Er fährt nach Hamburg"], correctIndex: 0 },
  ],
  "a1-language-class": [
    { question: "Was macht die Lehrerin?", options: ["Sie fragt", "Sie kauft Brot", "Sie fährt ab"], correctIndex: 0 },
    { question: "Was schreiben die Lernenden?", options: ["Kurze Sätze", "Eine E-Mail", "Tickets"], correctIndex: 0 },
  ],
};

const challengeMap: Record<string, SentenceExercise[]> = {
  "a1-greetings-mira": [
    { english: "Hello, my name is Mira.", acceptedAnswers: ["Hallo, ich heiße Mira.", "Hallo, ich heisse Mira."], explanation: "This is the opening sentence of the text." },
    { english: "I live in Berlin.", acceptedAnswers: ["Ich wohne in Berlin."], explanation: "Use wohnen for where someone lives." },
    { english: "What is your name?", acceptedAnswers: ["Wie heißt du?", "Wie heisst du?"], explanation: "Wie heißt du? asks for a name." },
  ],
  "a1-family-age": [
    { english: "I am twenty years old.", acceptedAnswers: ["Ich bin zwanzig Jahre alt."], explanation: "Age uses sein + Jahre alt." },
    { english: "My family is not big.", acceptedAnswers: ["Meine Familie ist nicht groß.", "Meine Familie ist nicht gross."], explanation: "Use nicht with adjectives." },
    { english: "My sister is called Lea.", acceptedAnswers: ["Meine Schwester heißt Lea.", "Meine Schwester heisst Lea."], explanation: "heißen introduces names." },
  ],
  "a1-school-work": [
    { english: "The course begins at nine o'clock.", acceptedAnswers: ["Der Kurs beginnt um neun Uhr."], explanation: "Clock times use um." },
    { english: "Nora writes words in a notebook.", acceptedAnswers: ["Nora schreibt Wörter in ein Heft.", "Nora schreibt Woerter in ein Heft."], explanation: "Wort becomes Wörter in plural." },
    { english: "She has no break before three o'clock.", acceptedAnswers: ["Sie hat keine Pause vor drei Uhr."], explanation: "Use keine before a feminine noun." },
  ],
  "a1-hobbies-weekend": [
    { english: "Ben likes playing football.", acceptedAnswers: ["Ben spielt gern Fußball.", "Ben spielt gern Fussball."], explanation: "gern shows liking." },
    { english: "On Saturday we go to the park.", acceptedAnswers: ["Am Samstag gehen wir in den Park."], explanation: "A time phrase can stand first." },
    { english: "Can you come tomorrow?", acceptedAnswers: ["Kannst du morgen kommen?"], explanation: "Modal question: Kannst du...?" },
  ],
  "a1-cafe-breakfast": [
    { english: "I would like a coffee.", acceptedAnswers: ["Ich möchte einen Kaffee.", "Ich moechte einen Kaffee."], explanation: "Use möchte for polite ordering." },
    { english: "Are you drinking water or tea?", acceptedAnswers: ["Trinken Sie Wasser oder Tee?"], explanation: "Formal yes/no question begins with the verb." },
    { english: "That is four euros.", acceptedAnswers: ["Das macht vier Euro."], explanation: "A common service phrase for price." },
  ],
  "a1-shopping-market": [
    { english: "I buy two apples and one bread.", acceptedAnswers: ["Ich kaufe zwei Äpfel und ein Brot.", "Ich kaufe zwei Aepfel und ein Brot."], explanation: "Use the plural Äpfel after zwei." },
    { english: "Do you have milk?", acceptedAnswers: ["Haben Sie Milch?"], explanation: "Formal question starts with haben." },
    { english: "I do not need a bag.", acceptedAnswers: ["Ich brauche keine Tasche."], explanation: "keine negates the feminine noun Tasche." },
  ],
  "a1-daily-routine": [
    { english: "Sara gets up at seven o'clock.", acceptedAnswers: ["Sara steht um sieben Uhr auf."], explanation: "aufstehen splits." },
    { english: "Then she has breakfast with her friend.", acceptedAnswers: ["Dann frühstückt sie mit ihrer Freundin.", "Dann fruehstueckt sie mit ihrer Freundin."], explanation: "Dann is first, so frühstückt is second." },
    { english: "After work she calls her mother.", acceptedAnswers: ["Nach der Arbeit ruft sie ihre Mutter an."], explanation: "anrufen splits." },
  ],
  "a1-time-days": [
    { english: "Today is Monday.", acceptedAnswers: ["Heute ist Montag."], explanation: "Heute first, verb second." },
    { english: "On Friday I have an appointment.", acceptedAnswers: ["Am Freitag habe ich einen Termin."], explanation: "Use am for days." },
    { english: "When are you free?", acceptedAnswers: ["Wann hast du frei?"], explanation: "W-question word + verb + subject." },
  ],
  "a1-home-city": [
    { english: "My apartment is in the city.", acceptedAnswers: ["Meine Wohnung ist in der Stadt."], explanation: "Wohnung and Stadt are feminine." },
    { english: "The room is bright but small.", acceptedAnswers: ["Das Zimmer ist hell, aber klein."], explanation: "Zimmer is neuter." },
    { english: "Next to the house is a train station.", acceptedAnswers: ["Neben dem Haus ist ein Bahnhof."], explanation: "Use neben dem Haus for location." },
  ],
  "a1-travel-basics": [
    { english: "Tomorrow I am traveling to Hamburg.", acceptedAnswers: ["Morgen fahre ich nach Hamburg."], explanation: "Time phrase first, verb second." },
    { english: "I take the train.", acceptedAnswers: ["Ich nehme den Zug."], explanation: "Zug is masculine accusative: den Zug." },
    { english: "Where is platform three?", acceptedAnswers: ["Wo ist Gleis drei?"], explanation: "Wo asks where." },
  ],
  "a1-health-weather": [
    { english: "Today the weather is cold.", acceptedAnswers: ["Heute ist das Wetter kalt."], explanation: "Use ist for descriptions." },
    { english: "Omar has a headache.", acceptedAnswers: ["Omar hat Kopfschmerzen."], explanation: "German uses haben here." },
    { english: "He stays at home.", acceptedAnswers: ["Er bleibt zu Hause."], explanation: "bleiben means to stay." },
  ],
  "a1-language-class": [
    { english: "What do you like doing?", acceptedAnswers: ["Was machst du gern?"], explanation: "Was + verb + subject." },
    { english: "I like cooking, but I do not like dancing.", acceptedAnswers: ["Ich koche gern, aber ich tanze nicht gern."], explanation: "nicht negates the second preference." },
    { english: "Then we write short sentences.", acceptedAnswers: ["Dann schreiben wir kurze Sätze.", "Dann schreiben wir kurze Saetze."], explanation: "Dann first, verb second." },
  ],
};

export const A1_TEXT_READINGS: ReadingText[] = A1_TEXT_CORPUS.map((text) => {
  const vocabularyRefs = Array.from(new Set(text.sentences.flatMap((sentence) => sentence.vocabularyIds)));
  const grammarRefs = Array.from(new Set(text.sentences.flatMap((sentence) => sentence.grammarIds)));
  const vocabulary = vocabularyRefs
    .map((id) => A1_TEXT_VOCABULARY.find((word) => word.id === id))
    .filter((word): word is (typeof A1_TEXT_VOCABULARY)[number] => Boolean(word))
    .slice(0, 8)
    .map((word) => ({
      german: word.gender ? `${word.gender} ${word.german}` : word.german,
      english: word.english,
      sourceTextId: word.sourceTextId,
      sourceSentenceId: word.sourceSentenceId,
    }));

  return {
    id: text.id,
    title: text.title,
    level: "A1",
    topic: text.topic,
    estimatedMinutes: text.estimatedMinutes,
    germanText: text.sentences.map((sentence) => sentence.german).join(" "),
    englishSummary: text.englishSummary,
    vocabulary,
    vocabularyRefs,
    grammarRefs,
    comprehensionQuestions: questionMap[text.id] ?? [],
    sentenceChallenges: challengeMap[text.id] ?? [],
  };
});
