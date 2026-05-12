import type { ConnectorLesson, LearnerJourneyStage } from "@/types/connector";

export const CONNECTOR_LESSONS: ConnectorLesson[] = [
  {
    id: "connector-first-look",
    title: "First look at a German text",
    stage: 0,
    level: "A1",
    topic: "reading strategy",
    summary: "Learn how to read a tiny German text before you know every word.",
    textRefs: [
      { textId: "a1-greetings-mira", sentenceId: "s1", highlight: "Hallo", grammarTopicId: "present-tense" },
      { textId: "a1-greetings-mira", sentenceId: "s2", highlight: "Berlin", grammarTopicId: "main-clauses" },
    ],
    connectorGrammarIds: ["main-clauses"],
    vocabularyIds: ["w-hallo", "w-ich", "w-heissen", "w-wohnen"],
    steps: [
      { title: "Start with what is visible", body: "Names, cities, numbers, and repeated words are anchors. In a first reading, you do not need to understand every ending." },
      { title: "Look for the action word", body: "German sentences usually have a verb near the front. In Ich heiße Mira, heiße tells you what the subject does." },
      { title: "Build meaning from chunks", body: "Hallo, ich heiße... is a survival chunk. Learn it as a whole before analyzing every grammar detail." },
    ],
    practice: [
      { english: "Hello, my name is Mira.", acceptedAnswers: ["Hallo, ich heiße Mira.", "Hallo, ich heisse Mira."], explanation: "This is a first-contact chunk from the text." },
    ],
    readingCheck: [
      { question: "Wie heißt die Person?", options: ["Mira", "Lea", "Nora"], correctIndex: 0 },
      { question: "Wo wohnt Mira?", options: ["In Berlin", "In Hamburg", "In Köln"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-survival-chunks",
    title: "Survival chunks: ich bin, ich habe",
    stage: 0,
    level: "A1",
    topic: "chunks before rules",
    summary: "Meet sein and haben as useful chunks before studying them as full verb tables.",
    textRefs: [
      { textId: "a1-family-age", sentenceId: "s1", highlight: "Ich bin", grammarTopicId: "haben-sein" },
      { textId: "a1-hobbies-weekend", sentenceId: "s5", highlight: "ich habe", grammarTopicId: "haben-sein" },
    ],
    connectorGrammarIds: ["haben-sein"],
    vocabularyIds: ["w-ich", "w-sein", "w-haben", "w-zeit", "w-alt"],
    steps: [
      { title: "Use chunks first", body: "Ich bin helps with identity, age, and state. Ich habe helps with possession and useful expressions like Zeit haben." },
      { title: "Do not memorize everything yet", body: "A zero-beginner needs high-value patterns first: ich bin, du bist, ich habe, du hast." },
      { title: "Connect chunk to meaning", body: "Ich bin zwanzig Jahre alt is an age sentence. Ja, ich habe Zeit is an availability sentence." },
    ],
    practice: [
      { english: "I am twenty years old.", acceptedAnswers: ["Ich bin zwanzig Jahre alt."], explanation: "Use ich bin for age." },
      { english: "Yes, I have time.", acceptedAnswers: ["Ja, ich habe Zeit."], explanation: "Use ich habe with Zeit." },
    ],
    readingCheck: [
      { question: "Welche Form steht im Text?", options: ["Ich bin", "Ich bist", "Ich ist"], correctIndex: 0 },
      { question: "Was bedeutet Ich habe Zeit?", options: ["Ich habe Zeit", "Ich heiße Zeit", "Ich wohne Zeit"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-people-identity",
    title: "People and identity",
    stage: 1,
    level: "A1",
    topic: "introductions",
    summary: "Notice how German introduces people, names, countries, and places.",
    textRefs: [
      { textId: "a1-greetings-mira", sentenceId: "s4", highlight: "du", grammarTopicId: "personal-pronouns" },
      { textId: "a1-greetings-mira", sentenceId: "s2", highlight: "komme aus", grammarTopicId: "present-tense" },
    ],
    connectorGrammarIds: ["personal-pronouns", "present-tense", "questions"],
    vocabularyIds: ["w-du", "w-kommen", "w-aus", "w-wie"],
    steps: [
      { title: "Find the person", body: "ich and du tell you who the sentence is about. You can understand a lot once you identify the person." },
      { title: "Notice name and origin patterns", body: "Ich heiße... gives a name. Ich komme aus... gives origin. Ich wohne in... gives where someone lives." },
      { title: "Read questions by shape", body: "Wie heißt du? begins with a question word, then the verb, then the person." },
    ],
    practice: [
      { english: "What is your name?", acceptedAnswers: ["Wie heißt du?", "Wie heisst du?"], explanation: "Wie + heißt + du." },
      { english: "I come from Spain.", acceptedAnswers: ["Ich komme aus Spanien."], explanation: "kommen aus expresses origin." },
    ],
    readingCheck: [
      { question: "Welche Frage steht im Text?", options: ["Wie heißt du?", "Wo ist Gleis drei?", "Haben Sie Milch?"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-nouns-articles",
    title: "Why nouns have articles",
    stage: 2,
    level: "A1",
    topic: "nouns and articles",
    summary: "Understand capitalization, noun chunks, and der/die/das without a heavy case table.",
    textRefs: [
      { textId: "a1-family-age", sentenceId: "s2", highlight: "Familie", grammarTopicId: "articles" },
      { textId: "a1-home-city", sentenceId: "s2", highlight: "Das Zimmer", grammarTopicId: "article-rules" },
    ],
    connectorGrammarIds: ["articles", "article-rules", "plurals"],
    vocabularyIds: ["w-familie", "w-zimmer", "w-wohnung", "w-buch"],
    steps: [
      { title: "Capital letters are clues", body: "German capitalizes nouns. If you see Familie, Zimmer, Wohnung, or Buch, you are probably looking at a thing/person/concept." },
      { title: "Learn article + noun as a pair", body: "Do not learn Zimmer alone. Learn das Zimmer. The article is part of the word's grammar identity." },
      { title: "Meaning comes before tables", body: "At the beginning, der/die/das means 'the'. Later the forms will also show case." },
    ],
    practice: [
      { english: "The room is bright but small.", acceptedAnswers: ["Das Zimmer ist hell, aber klein."], explanation: "Zimmer is a noun and appears with das." },
    ],
    readingCheck: [
      { question: "Welches Wort ist ein Nomen?", options: ["Zimmer", "aber", "ist"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-haben-things",
    title: "Having things and saying no",
    stage: 2,
    level: "A1",
    topic: "haben and kein",
    summary: "Meet haben and kein through family, shopping, and simple object sentences.",
    textRefs: [
      { textId: "a1-family-age", sentenceId: "s3", highlight: "Ich habe", grammarTopicId: "haben-sein" },
      { textId: "a1-shopping-market", sentenceId: "s4", highlight: "keine Tasche", grammarTopicId: "negation" },
    ],
    connectorGrammarIds: ["haben-sein", "negation", "articles"],
    vocabularyIds: ["w-haben", "w-mutter", "w-vater", "w-tasche", "w-keine"],
    steps: [
      { title: "haben opens object sentences", body: "Ich habe... lets a beginner talk about family, things, time, appointments, and needs." },
      { title: "kein negates nouns", body: "keine Tasche means no bag / not a bag. It is used because Tasche is a noun." },
      { title: "Notice article-like forms", body: "eine Tasche and keine Tasche look related. That is useful long before you know the full case table." },
    ],
    practice: [
      { english: "I have a sister.", acceptedAnswers: ["Ich habe eine Schwester."], explanation: "Use haben with a direct object." },
      { english: "I do not need a bag.", acceptedAnswers: ["Ich brauche keine Tasche."], explanation: "Use keine with the noun Tasche." },
    ],
    readingCheck: [
      { question: "Braucht die Person eine Tasche?", options: ["Nein", "Ja", "Der Text sagt es nicht"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-actions-verbs",
    title: "Actions: finding the verb",
    stage: 3,
    level: "A1",
    topic: "present-tense actions",
    summary: "Read routine, hobby, and work sentences by finding the changed verb.",
    textRefs: [
      { textId: "a1-school-work", sentenceId: "s1", highlight: "lernt", grammarTopicId: "present-tense" },
      { textId: "a1-hobbies-weekend", sentenceId: "s1", highlight: "spielt", grammarTopicId: "present-tense" },
    ],
    connectorGrammarIds: ["present-tense", "main-clauses"],
    vocabularyIds: ["w-lernen", "w-spielen", "w-arbeiten", "w-schreiben"],
    steps: [
      { title: "The verb carries the action", body: "lernt, spielt, arbeitet, schreibt tell you what is happening. German changes verb endings depending on the subject." },
      { title: "One present tense does a lot", body: "Nora lernt Deutsch can mean Nora learns German or Nora is learning German." },
      { title: "Read subject + verb first", body: "Before translating every word, identify who does what." },
    ],
    practice: [
      { english: "Nora learns German.", acceptedAnswers: ["Nora lernt Deutsch."], explanation: "Nora is third-person singular, so lernen becomes lernt." },
      { english: "Ben likes playing football.", acceptedAnswers: ["Ben spielt gern Fußball.", "Ben spielt gern Fussball."], explanation: "gern shows liking." },
    ],
    readingCheck: [
      { question: "Was lernt Nora?", options: ["Deutsch", "Fußball", "Kaffee"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-v2-time",
    title: "The verb-second rhythm",
    stage: 3,
    level: "A1",
    topic: "word order",
    summary: "Notice that German keeps the verb in the second slot, even after a time phrase.",
    textRefs: [
      { textId: "a1-travel-basics", sentenceId: "s1", highlight: "Morgen fahre ich", grammarTopicId: "main-clauses" },
      { textId: "a1-time-days", sentenceId: "s3", highlight: "Am Freitag habe ich", grammarTopicId: "main-clauses" },
    ],
    connectorGrammarIds: ["main-clauses", "present-tense"],
    vocabularyIds: ["w-morgen", "w-fahren", "w-freitag", "w-termin"],
    steps: [
      { title: "German likes a strong second position", body: "If a sentence starts with a time phrase, the verb still comes next." },
      { title: "Do not copy English order", body: "Morgen ich fahre feels natural from English, but German says Morgen fahre ich." },
      { title: "Use time as a reading clue", body: "Morgen, Heute, Am Freitag, and Am Abend tell you when; the verb right after tells you what happens." },
    ],
    practice: [
      { english: "Tomorrow I am traveling to Hamburg.", acceptedAnswers: ["Morgen fahre ich nach Hamburg."], explanation: "Morgen first, verb second." },
      { english: "On Friday I have an appointment.", acceptedAnswers: ["Am Freitag habe ich einen Termin."], explanation: "Am Freitag first, habe second." },
    ],
    readingCheck: [
      { question: "Welches Wort steht direkt nach Morgen?", options: ["fahre", "ich", "Hamburg"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-questions-dialogues",
    title: "How questions look",
    stage: 4,
    level: "A1",
    topic: "questions",
    summary: "Read simple dialogues by recognizing question shapes.",
    textRefs: [
      { textId: "a1-shopping-market", sentenceId: "s3", highlight: "Haben Sie", grammarTopicId: "questions" },
      { textId: "a1-travel-basics", sentenceId: "s4", highlight: "Wo ist", grammarTopicId: "interrogative-pronouns" },
    ],
    connectorGrammarIds: ["questions", "interrogative-pronouns", "personal-pronouns"],
    vocabularyIds: ["w-haben", "w-wo", "w-gleis", "w-drei"],
    steps: [
      { title: "Yes/no questions start with the verb", body: "Haben Sie Milch? can be answered yes or no. The verb comes first." },
      { title: "W-questions start with a question word", body: "Wo ist Gleis drei? asks for a place. Wo means where." },
      { title: "Formal Sie matters in public", body: "In shops, cafes, stations, and official places, Sie is the safe beginner choice." },
    ],
    practice: [
      { english: "Do you have milk? (formal)", acceptedAnswers: ["Haben Sie Milch?"], explanation: "Verb first, then formal Sie." },
      { english: "Where is platform three?", acceptedAnswers: ["Wo ist Gleis drei?"], explanation: "Wo asks where." },
    ],
    readingCheck: [
      { question: "Welche Frage fragt nach einem Ort?", options: ["Wo ist Gleis drei?", "Haben Sie Milch?", "Ich brauche ein Ticket."], correctIndex: 0 },
    ],
  },
  {
    id: "connector-simple-commands",
    title: "Tiny useful commands",
    stage: 4,
    level: "A1",
    topic: "imperative awareness",
    summary: "Meet simple command forms as useful phrases, not as a full verb system.",
    textRefs: [
      { textId: "a1-language-class", sentenceId: "s6", highlight: "Schreib", grammarTopicId: "imperative" },
    ],
    connectorGrammarIds: ["imperative", "separable-verbs"],
    vocabularyIds: [],
    steps: [
      { title: "Some commands are survival phrases", body: "A beginner can use forms like Komm bitte, Schreib das, or Ruf mich an without studying the whole imperative system yet." },
      { title: "Notice the short verb form", body: "Schreib bitte deinen Namen uses Schreib at the front. It is useful as a classroom phrase before the full imperative table appears later." },
    ],
    practice: [
      { english: "Please write your name.", acceptedAnswers: ["Schreib bitte deinen Namen."], explanation: "A useful classroom command from the app text." },
    ],
    readingCheck: [
      { question: "Welches Wort ist die Aufforderung?", options: ["Schreib", "Namen", "bitte"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-relationships",
    title: "Relationships between words",
    stage: 5,
    level: "A1",
    topic: "prepositions and objects",
    summary: "Understand small words that show place, direction, and object relationships.",
    textRefs: [
      { textId: "a1-home-city", sentenceId: "s3", highlight: "Vor dem Haus", grammarTopicId: "articles" },
      { textId: "a1-travel-basics", sentenceId: "s2", highlight: "den Zug", grammarTopicId: "articles" },
    ],
    connectorGrammarIds: ["articles", "main-clauses"],
    vocabularyIds: ["w-vor", "w-haus", "w-zug", "w-nehmen"],
    steps: [
      { title: "Small words carry relationships", body: "vor, in, nach, mit, am, and um tell you where, when, or how things connect." },
      { title: "Objects can change articles", body: "Ich nehme den Zug shows the train as the thing taken. You do not need the full case system yet; just notice den Zug as a useful chunk." },
      { title: "Read chunks, not single words", body: "Vor dem Haus and den Zug are meaning chunks. The grammar explanation can come after recognition." },
    ],
    practice: [
      { english: "In front of the house is a street.", acceptedAnswers: ["Vor dem Haus ist eine Straße.", "Vor dem Haus ist eine Strasse."], explanation: "Use the place chunk Vor dem Haus." },
      { english: "I take the train.", acceptedAnswers: ["Ich nehme den Zug."], explanation: "den Zug is the object chunk." },
    ],
    readingCheck: [
      { question: "Wo ist eine Straße?", options: ["Vor dem Haus", "Im Café", "Am Freitag"], correctIndex: 0 },
    ],
  },
  {
    id: "connector-a1-mixed-reading",
    title: "A1 consolidation reading",
    stage: 6,
    level: "A1",
    topic: "mixed A1 patterns",
    summary: "Read a mixed A1 text by combining people, actions, questions, objects, time, and negation.",
    textRefs: [
      { textId: "a1-language-class", sentenceId: "s1", highlight: "Was machst du gern", grammarTopicId: "questions" },
      { textId: "a1-language-class", sentenceId: "s2", highlight: "nicht gern", grammarTopicId: "negation" },
      { textId: "a1-language-class", sentenceId: "s4", highlight: "Dann schreiben wir", grammarTopicId: "main-clauses" },
    ],
    connectorGrammarIds: ["questions", "negation", "main-clauses", "present-tense"],
    vocabularyIds: ["w-was", "w-machen", "w-kochen", "w-tanzen", "w-schreiben"],
    steps: [
      { title: "Read for the situation first", body: "This is a classroom text. That tells you to expect questions, answers, reading, and homework." },
      { title: "Notice old patterns returning", body: "You can see a W-question, a nicht phrase, a verb-second sentence, and plural nouns." },
      { title: "Consolidation means mixing", body: "A1 mastery is not one isolated rule. It is recognizing several simple patterns in one text." },
    ],
    practice: [
      { english: "What do you like doing?", acceptedAnswers: ["Was machst du gern?"], explanation: "W-question from the class text." },
      { english: "I like cooking, but I do not like dancing.", acceptedAnswers: ["Ich koche gern, aber ich tanze nicht gern."], explanation: "nicht negates the second preference." },
    ],
    readingCheck: [
      { question: "Was macht die Lehrerin?", options: ["Sie fragt", "Sie kauft Brot", "Sie fährt ab"], correctIndex: 0 },
      { question: "Was schreiben die Lernenden?", options: ["Kurze Sätze", "Tickets", "Äpfel"], correctIndex: 0 },
    ],
  },
];

export const LEARNER_JOURNEY_STAGES: LearnerJourneyStage[] = [
  {
    id: "stage-0-first-contact",
    stage: 0,
    title: "First Contact With German",
    subtitle: "Read before you analyze.",
    focus: ["survival chunks", "names and places", "reading without every word"],
    connectorLessonIds: ["connector-first-look", "connector-survival-chunks"],
    grammarTopicIds: ["main-clauses", "haben-sein"],
    textIds: ["a1-greetings-mira", "a1-family-age"],
  },
  {
    id: "stage-1-people-identity",
    stage: 1,
    title: "People and Identity",
    subtitle: "Names, countries, languages, and introductions.",
    focus: ["ich/du", "sein", "heißen", "kommen aus", "W-questions"],
    connectorLessonIds: ["connector-people-identity"],
    grammarTopicIds: ["personal-pronouns", "present-tense", "interrogative-pronouns"],
    textIds: ["a1-greetings-mira"],
  },
  {
    id: "stage-2-things-articles",
    stage: 2,
    title: "Things and Articles",
    subtitle: "Nouns, der/die/das, ein/eine, haben, and kein.",
    focus: ["noun capitalization", "articles", "haben", "kein"],
    connectorLessonIds: ["connector-nouns-articles", "connector-haben-things"],
    grammarTopicIds: ["articles", "article-rules", "plurals", "negation"],
    textIds: ["a1-family-age", "a1-home-city", "a1-shopping-market"],
  },
  {
    id: "stage-3-actions-daily-life",
    stage: 3,
    title: "Actions and Daily Life",
    subtitle: "Find the verb and follow the sentence rhythm.",
    focus: ["present tense", "verb-second", "time expressions", "daily actions"],
    connectorLessonIds: ["connector-actions-verbs", "connector-v2-time"],
    grammarTopicIds: ["present-tense", "main-clauses", "separable-verbs"],
    textIds: ["a1-school-work", "a1-hobbies-weekend", "a1-travel-basics"],
  },
  {
    id: "stage-4-asking-answering",
    stage: 4,
    title: "Asking and Answering",
    subtitle: "Dialogues, formal Sie, question words, and useful commands.",
    focus: ["yes/no questions", "W-questions", "formal Sie", "tiny commands"],
    connectorLessonIds: ["connector-questions-dialogues", "connector-simple-commands"],
    grammarTopicIds: ["questions", "interrogative-pronouns", "imperative"],
    textIds: ["a1-shopping-market", "a1-travel-basics", "a1-language-class"],
  },
  {
    id: "stage-5-word-relationships",
    stage: 5,
    title: "Basic Relationships Between Words",
    subtitle: "Place, direction, objects, ownership, adjectives, and negation.",
    focus: ["prepositions", "simple accusative", "possessives", "nicht vs kein"],
    connectorLessonIds: ["connector-relationships"],
    grammarTopicIds: ["articles", "main-clauses", "possessive-articles", "negation"],
    textIds: ["a1-home-city", "a1-travel-basics"],
  },
  {
    id: "stage-6-a1-consolidation",
    stage: 6,
    title: "A1 Consolidation",
    subtitle: "Mixed reading with all beginner-safe patterns.",
    focus: ["mixed A1 reading", "German questions", "vocabulary from context", "simple practice"],
    connectorLessonIds: ["connector-a1-mixed-reading"],
    grammarTopicIds: ["questions", "negation", "main-clauses", "present-tense"],
    textIds: ["a1-language-class"],
  },
];

export function findConnectorLesson(id: string) {
  return CONNECTOR_LESSONS.find((lesson) => lesson.id === id);
}
