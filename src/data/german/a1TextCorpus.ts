import type { CurriculumSentence, CurriculumText } from "@/types/curriculum";

export const A1_TEXT_CORPUS: CurriculumText[] = [
  {
    id: "a1-greetings-mira",
    title: "Mira stellt sich vor",
    level: "A1",
    topic: "greetings and introductions",
    estimatedMinutes: 3,
    englishSummary: "Mira says hello, introduces herself, says where she lives, and asks another person for their name.",
    sentences: [
      { id: "s1", german: "Hallo, ich heiße Mira.", english: "Hello, my name is Mira.", vocabularyIds: ["w-hallo", "w-ich", "w-heissen"], grammarIds: ["personal-pronouns", "sein-haben"] },
      { id: "s2", german: "Ich komme aus Spanien und wohne in Berlin.", english: "I come from Spain and live in Berlin.", vocabularyIds: ["w-kommen", "w-aus", "w-wohnen", "w-und"], grammarIds: ["regular-verbs-present", "word-order-statements"] },
      { id: "s3", german: "Ich bin neu im Deutschkurs.", english: "I am new in the German course.", vocabularyIds: ["w-sein", "w-neu", "w-deutschkurs"], grammarIds: ["sein-haben", "noun-gender-basics"] },
      { id: "s4", german: "Wie heißt du?", english: "What is your name?", vocabularyIds: ["w-wie", "w-du", "w-heissen"], grammarIds: ["personal-pronouns", "w-questions"] },
      { id: "s5", german: "Freut mich, dich kennenzulernen.", english: "Nice to meet you.", vocabularyIds: ["w-freut-mich", "w-dich", "w-kennenlernen"], grammarIds: ["accusative-basics"] },
    ],
  },
  {
    id: "a1-family-age",
    title: "Meine Familie",
    level: "A1",
    topic: "family and personal information",
    estimatedMinutes: 4,
    englishSummary: "Jonas talks about his age, his family, and where his relatives live.",
    sentences: [
      { id: "s1", german: "Ich bin zwanzig Jahre alt.", english: "I am twenty years old.", vocabularyIds: ["w-zwanzig", "w-jahr", "w-alt"], grammarIds: ["sein-haben", "numbers-age"] },
      { id: "s2", german: "Meine Familie ist nicht groß.", english: "My family is not big.", vocabularyIds: ["w-meine", "w-familie", "w-nicht", "w-gross"], grammarIds: ["possessive-pronouns-basics", "negation-nicht-kein"] },
      { id: "s3", german: "Ich habe eine Mutter, einen Vater und eine Schwester.", english: "I have a mother, a father, and a sister.", vocabularyIds: ["w-haben", "w-mutter", "w-vater", "w-schwester"], grammarIds: ["articles-a1", "accusative-basics"] },
      { id: "s4", german: "Meine Schwester heißt Lea.", english: "My sister's name is Lea.", vocabularyIds: ["w-meine", "w-schwester", "w-heissen"], grammarIds: ["possessive-pronouns-basics", "sein-haben"] },
      { id: "s5", german: "Wir wohnen zusammen in einer kleinen Wohnung.", english: "We live together in a small apartment.", vocabularyIds: ["w-wir", "w-zusammen", "w-wohnung", "w-klein"], grammarIds: ["regular-verbs-present", "prepositions-place-time-a1"] },
    ],
  },
  {
    id: "a1-school-work",
    title: "Im Kurs und bei der Arbeit",
    level: "A1",
    topic: "school and work",
    estimatedMinutes: 4,
    englishSummary: "Nora studies German in the morning and works in an office in the afternoon.",
    sentences: [
      { id: "s1", german: "Am Morgen lernt Nora Deutsch.", english: "In the morning Nora learns German.", vocabularyIds: ["w-morgen-time", "w-lernen", "w-deutsch"], grammarIds: ["regular-verbs-present", "prepositions-place-time-a1"] },
      { id: "s2", german: "Der Kurs beginnt um neun Uhr.", english: "The course begins at nine o'clock.", vocabularyIds: ["w-der", "w-kurs", "w-beginnen", "w-neun", "w-uhr"], grammarIds: ["articles-a1", "prepositions-place-time-a1"] },
      { id: "s3", german: "Nora schreibt Wörter in ein Heft.", english: "Nora writes words in a notebook.", vocabularyIds: ["w-schreiben", "w-wort", "w-heft"], grammarIds: ["regular-verbs-present", "accusative-basics"] },
      { id: "s4", german: "Am Nachmittag arbeitet sie im Büro.", english: "In the afternoon she works in the office.", vocabularyIds: ["w-nachmittag", "w-arbeiten", "w-sie-she", "w-buero"], grammarIds: ["regular-verbs-present", "personal-pronouns"] },
      { id: "s5", german: "Sie hat keine Pause vor drei Uhr.", english: "She has no break before three o'clock.", vocabularyIds: ["w-haben", "w-keine", "w-pause", "w-vor", "w-drei"], grammarIds: ["negation-nicht-kein", "prepositions-place-time-a1"] },
    ],
  },
  {
    id: "a1-hobbies-weekend",
    title: "Hobbys am Wochenende",
    level: "A1",
    topic: "hobbies",
    estimatedMinutes: 4,
    englishSummary: "Three friends talk about music, football, reading, and weekend plans.",
    sentences: [
      { id: "s1", german: "Ben spielt gern Fußball.", english: "Ben likes playing football.", vocabularyIds: ["w-spielen", "w-gern", "w-fussball"], grammarIds: ["regular-verbs-present", "word-order-statements"] },
      { id: "s2", german: "Lina hört Musik und liest ein Buch.", english: "Lina listens to music and reads a book.", vocabularyIds: ["w-hoeren", "w-musik", "w-lesen", "w-buch"], grammarIds: ["common-irregular-verbs", "articles-a1"] },
      { id: "s3", german: "Am Samstag gehen wir in den Park.", english: "On Saturday we go to the park.", vocabularyIds: ["w-samstag", "w-gehen", "w-park"], grammarIds: ["accusative-basics", "prepositions-place-time-a1"] },
      { id: "s4", german: "Kannst du morgen kommen?", english: "Can you come tomorrow?", vocabularyIds: ["w-koennen", "w-du", "w-morgen"], grammarIds: ["modal-verbs-a1", "yes-no-questions"] },
      { id: "s5", german: "Ja, ich habe Zeit.", english: "Yes, I have time.", vocabularyIds: ["w-ja", "w-haben", "w-zeit"], grammarIds: ["sein-haben"] },
    ],
  },
  {
    id: "a1-cafe-breakfast",
    title: "Frühstück im Café",
    level: "A1",
    topic: "food and drinks",
    estimatedMinutes: 4,
    englishSummary: "A customer orders breakfast in a cafe and asks about the price.",
    sentences: [
      { id: "s1", german: "Guten Morgen, ich möchte einen Kaffee.", english: "Good morning, I would like a coffee.", vocabularyIds: ["w-gutenmorgen", "w-moechten", "w-kaffee"], grammarIds: ["modal-verbs-a1", "accusative-basics"] },
      { id: "s2", german: "Ich nehme auch ein Brötchen mit Käse.", english: "I will also take a roll with cheese.", vocabularyIds: ["w-nehmen", "w-auch", "w-broetchen", "w-kaese"], grammarIds: ["common-irregular-verbs", "articles-a1"] },
      { id: "s3", german: "Trinken Sie Wasser oder Tee?", english: "Are you drinking water or tea?", vocabularyIds: ["w-trinken", "w-sie-formal", "w-wasser", "w-oder", "w-tee"], grammarIds: ["yes-no-questions", "personal-pronouns"] },
      { id: "s4", german: "Nein, danke, nur Kaffee.", english: "No, thank you, only coffee.", vocabularyIds: ["w-nein", "w-danke", "w-nur", "w-kaffee"], grammarIds: ["negation-nicht-kein"] },
      { id: "s5", german: "Das macht vier Euro.", english: "That is four euros.", vocabularyIds: ["w-das", "w-machen", "w-vier", "w-euro"], grammarIds: ["word-order-statements", "numbers-age"] },
    ],
  },
  {
    id: "a1-shopping-market",
    title: "Auf dem Markt",
    level: "A1",
    topic: "shopping",
    estimatedMinutes: 4,
    englishSummary: "A person buys apples, bread, and milk at the market and pays.",
    sentences: [
      { id: "s1", german: "Ich kaufe zwei Äpfel und ein Brot.", english: "I am buying two apples and one bread.", vocabularyIds: ["w-kaufen", "w-zwei", "w-apfel", "w-brot"], grammarIds: ["regular-verbs-present", "plural-basics"] },
      { id: "s2", german: "Die Äpfel sind rot und frisch.", english: "The apples are red and fresh.", vocabularyIds: ["w-die", "w-apfel", "w-rot", "w-frisch"], grammarIds: ["plural-basics", "sein-haben"] },
      { id: "s3", german: "Haben Sie Milch?", english: "Do you have milk?", vocabularyIds: ["w-haben", "w-sie-formal", "w-milch"], grammarIds: ["yes-no-questions"] },
      { id: "s4", german: "Ich brauche keine Tasche.", english: "I do not need a bag.", vocabularyIds: ["w-brauchen", "w-keine", "w-tasche"], grammarIds: ["negation-nicht-kein", "accusative-basics"] },
      { id: "s5", german: "Der Verkäufer sagt: Das kostet sechs Euro.", english: "The seller says: That costs six euros.", vocabularyIds: ["w-verkaeufer", "w-sagen", "w-kosten", "w-sechs", "w-euro"], grammarIds: ["articles-a1", "regular-verbs-present"] },
    ],
  },
  {
    id: "a1-daily-routine",
    title: "Ein normaler Tag",
    level: "A1",
    topic: "daily routine",
    estimatedMinutes: 4,
    englishSummary: "Sara describes when she gets up, eats breakfast, works, and goes home.",
    sentences: [
      { id: "s1", german: "Sara steht um sieben Uhr auf.", english: "Sara gets up at seven o'clock.", vocabularyIds: ["w-aufstehen", "w-sieben", "w-uhr"], grammarIds: ["separable-verbs-basics", "prepositions-place-time-a1"] },
      { id: "s2", german: "Dann frühstückt sie mit ihrer Freundin.", english: "Then she has breakfast with her friend.", vocabularyIds: ["w-dann", "w-fruehstuecken", "w-ihrer", "w-freundin"], grammarIds: ["regular-verbs-present", "possessive-pronouns-basics"] },
      { id: "s3", german: "Um acht Uhr fährt sie zur Arbeit.", english: "At eight o'clock she goes to work.", vocabularyIds: ["w-acht", "w-fahren", "w-arbeit"], grammarIds: ["common-irregular-verbs", "prepositions-place-time-a1"] },
      { id: "s4", german: "Nach der Arbeit ruft sie ihre Mutter an.", english: "After work she calls her mother.", vocabularyIds: ["w-nach", "w-arbeit", "w-anrufen", "w-mutter"], grammarIds: ["separable-verbs-basics", "accusative-basics"] },
      { id: "s5", german: "Am Abend ist sie müde.", english: "In the evening she is tired.", vocabularyIds: ["w-abend", "w-sein", "w-muede"], grammarIds: ["sein-haben", "prepositions-place-time-a1"] },
    ],
  },
  {
    id: "a1-time-days",
    title: "Tage und Termine",
    level: "A1",
    topic: "time and days",
    estimatedMinutes: 4,
    englishSummary: "Tom talks about school days, free time, and an appointment on Friday.",
    sentences: [
      { id: "s1", german: "Heute ist Montag.", english: "Today is Monday.", vocabularyIds: ["w-heute", "w-montag"], grammarIds: ["sein-haben"] },
      { id: "s2", german: "Der Unterricht beginnt um halb neun.", english: "Class begins at half past eight.", vocabularyIds: ["w-unterricht", "w-beginnen", "w-halb", "w-neun"], grammarIds: ["articles-a1", "prepositions-place-time-a1"] },
      { id: "s3", german: "Am Freitag habe ich einen Termin.", english: "On Friday I have an appointment.", vocabularyIds: ["w-freitag", "w-haben", "w-termin"], grammarIds: ["accusative-basics", "prepositions-place-time-a1"] },
      { id: "s4", german: "Wann hast du frei?", english: "When are you free?", vocabularyIds: ["w-wann", "w-haben", "w-du", "w-frei"], grammarIds: ["w-questions", "sein-haben"] },
      { id: "s5", german: "Ich habe am Sonntag frei.", english: "I am free on Sunday.", vocabularyIds: ["w-sonntag", "w-frei"], grammarIds: ["prepositions-place-time-a1"] },
    ],
  },
  {
    id: "a1-home-city",
    title: "Meine Wohnung in der Stadt",
    level: "A1",
    topic: "home and city",
    estimatedMinutes: 4,
    englishSummary: "Elif describes her apartment, room, street, and nearby train station.",
    sentences: [
      { id: "s1", german: "Meine Wohnung ist in der Stadt.", english: "My apartment is in the city.", vocabularyIds: ["w-meine", "w-wohnung", "w-stadt"], grammarIds: ["possessive-pronouns-basics", "prepositions-place-time-a1"] },
      { id: "s2", german: "Das Zimmer ist hell, aber klein.", english: "The room is bright but small.", vocabularyIds: ["w-zimmer", "w-hell", "w-aber", "w-klein"], grammarIds: ["articles-a1", "sein-haben"] },
      { id: "s3", german: "Vor dem Haus ist eine Straße.", english: "In front of the house is a street.", vocabularyIds: ["w-vor", "w-haus", "w-strasse"], grammarIds: ["prepositions-place-time-a1", "articles-a1"] },
      { id: "s4", german: "Neben dem Haus ist ein Bahnhof.", english: "Next to the house is a train station.", vocabularyIds: ["w-neben", "w-haus", "w-bahnhof"], grammarIds: ["prepositions-place-time-a1", "articles-a1"] },
      { id: "s5", german: "Ich finde die Lage gut.", english: "I find the location good.", vocabularyIds: ["w-finden", "w-lage", "w-gut"], grammarIds: ["accusative-basics", "common-irregular-verbs"] },
    ],
  },
  {
    id: "a1-travel-basics",
    title: "Eine kurze Reise",
    level: "A1",
    topic: "travel basics",
    estimatedMinutes: 4,
    englishSummary: "A traveler goes to Hamburg by train and asks a simple question at the station.",
    sentences: [
      { id: "s1", german: "Morgen fahre ich nach Hamburg.", english: "Tomorrow I am traveling to Hamburg.", vocabularyIds: ["w-morgen", "w-fahren", "w-nach", "w-hamburg"], grammarIds: ["common-irregular-verbs", "word-order-statements"] },
      { id: "s2", german: "Ich nehme den Zug.", english: "I take the train.", vocabularyIds: ["w-nehmen", "w-zug"], grammarIds: ["accusative-basics", "common-irregular-verbs"] },
      { id: "s3", german: "Der Zug fährt um zehn Uhr ab.", english: "The train departs at ten o'clock.", vocabularyIds: ["w-zug", "w-abfahren", "w-zehn", "w-uhr"], grammarIds: ["separable-verbs-basics", "prepositions-place-time-a1"] },
      { id: "s4", german: "Wo ist Gleis drei?", english: "Where is platform three?", vocabularyIds: ["w-wo", "w-gleis", "w-drei"], grammarIds: ["w-questions", "sein-haben"] },
      { id: "s5", german: "Ich brauche ein Ticket.", english: "I need a ticket.", vocabularyIds: ["w-brauchen", "w-ticket"], grammarIds: ["accusative-basics", "articles-a1"] },
    ],
  },
  {
    id: "a1-health-weather",
    title: "Wetter und Befinden",
    level: "A1",
    topic: "weather and wellbeing",
    estimatedMinutes: 4,
    englishSummary: "Omar talks about the weather, being tired, and staying at home.",
    sentences: [
      { id: "s1", german: "Heute ist das Wetter kalt.", english: "Today the weather is cold.", vocabularyIds: ["w-heute", "w-wetter", "w-kalt"], grammarIds: ["articles-a1", "sein-haben"] },
      { id: "s2", german: "Omar hat Kopfschmerzen.", english: "Omar has a headache.", vocabularyIds: ["w-haben", "w-kopfschmerzen"], grammarIds: ["sein-haben", "plural-basics"] },
      { id: "s3", german: "Er trinkt Tee und bleibt zu Hause.", english: "He drinks tea and stays at home.", vocabularyIds: ["w-er", "w-trinken", "w-tee", "w-bleiben", "w-zuhause"], grammarIds: ["common-irregular-verbs", "word-order-statements"] },
      { id: "s4", german: "Er geht heute nicht zur Schule.", english: "He is not going to school today.", vocabularyIds: ["w-gehen", "w-nicht", "w-schule"], grammarIds: ["negation-nicht-kein", "word-order-statements"] },
      { id: "s5", german: "Am Abend geht es ihm besser.", english: "In the evening he feels better.", vocabularyIds: ["w-abend", "w-gehen", "w-besser"], grammarIds: ["prepositions-place-time-a1"] },
    ],
  },
  {
    id: "a1-language-class",
    title: "Im Deutschkurs",
    level: "A1",
    topic: "language class",
    estimatedMinutes: 4,
    englishSummary: "Students ask and answer simple questions in a German class.",
    sentences: [
      { id: "s1", german: "Die Lehrerin fragt: Was machst du gern?", english: "The teacher asks: What do you like doing?", vocabularyIds: ["w-lehrerin", "w-fragen", "w-was", "w-machen", "w-gern"], grammarIds: ["w-questions", "regular-verbs-present"] },
      { id: "s2", german: "Ich koche gern, aber ich tanze nicht gern.", english: "I like cooking, but I do not like dancing.", vocabularyIds: ["w-kochen", "w-aber", "w-tanzen", "w-nicht"], grammarIds: ["negation-nicht-kein", "regular-verbs-present"] },
      { id: "s3", german: "Wir lesen den Text zusammen.", english: "We read the text together.", vocabularyIds: ["w-wir", "w-lesen", "w-text", "w-zusammen"], grammarIds: ["accusative-basics", "common-irregular-verbs"] },
      { id: "s4", german: "Dann schreiben wir kurze Sätze.", english: "Then we write short sentences.", vocabularyIds: ["w-dann", "w-schreiben", "w-kurz", "w-satz"], grammarIds: ["plural-basics", "regular-verbs-present"] },
      { id: "s5", german: "Musst du die Hausaufgabe heute machen?", english: "Do you have to do the homework today?", vocabularyIds: ["w-muessen", "w-hausaufgabe", "w-heute", "w-machen"], grammarIds: ["modal-verbs-a1", "yes-no-questions"] },
      { id: "s6", german: "Schreib bitte deinen Namen.", english: "Please write your name.", vocabularyIds: ["w-schreiben"], grammarIds: ["imperative"] },
    ],
  },
];

export function getA1Text(textId: string) {
  return A1_TEXT_CORPUS.find((text) => text.id === textId);
}

export function getA1Sentence(textId: string, sentenceId: string) {
  return getA1Text(textId)?.sentences.find((sentence) => sentence.id === sentenceId);
}

export function getA1SentenceLabel(textId: string) {
  return getA1Text(textId)?.title ?? textId;
}

export function flattenA1Sentences(): Array<CurriculumSentence & { textId: string; textTitle: string }> {
  return A1_TEXT_CORPUS.flatMap((text) =>
    text.sentences.map((sentence) => ({
      ...sentence,
      textId: text.id,
      textTitle: text.title,
    }))
  );
}
