import type { VocabWord } from "@/types/vocabulary";
import { A1_TEXT_VOCABULARY } from "./a1TextVocabulary";
import { EXTRA_VOCABULARY } from "./vocabularySupplement";

// 150+ German vocabulary entries across A1–B1.
// Each item includes its example sentence, gender (for nouns), plural,
// part of speech, tags, and accepted answers for input exercises.
const CORE_VOCABULARY: VocabWord[] = [
  // ───────── A1 (≈60 words) ─────────
  // Greetings & basics
  { id: "w-hallo", german: "Hallo", english: "hello", level: "A1", partOfSpeech: "phrase", exampleGerman: "Hallo, wie geht's?", exampleEnglish: "Hello, how are you?", tags: ["greetings"], acceptedAnswers: ["hello", "hi"] },
  { id: "w-tschuess", german: "Tschüss", english: "bye", level: "A1", partOfSpeech: "phrase", exampleGerman: "Tschüss, bis morgen!", exampleEnglish: "Bye, see you tomorrow!", tags: ["greetings"], acceptedAnswers: ["bye", "goodbye"] },
  { id: "w-gutenmorgen", german: "Guten Morgen", english: "good morning", level: "A1", partOfSpeech: "phrase", exampleGerman: "Guten Morgen, Frau Müller.", exampleEnglish: "Good morning, Mrs. Müller.", tags: ["greetings"], acceptedAnswers: ["good morning"] },
  { id: "w-gutenabend", german: "Guten Abend", english: "good evening", level: "A1", partOfSpeech: "phrase", exampleGerman: "Guten Abend, willkommen!", exampleEnglish: "Good evening, welcome!", tags: ["greetings"], acceptedAnswers: ["good evening"] },
  { id: "w-bitte", german: "bitte", english: "please", level: "A1", partOfSpeech: "adverb", exampleGerman: "Einen Kaffee, bitte.", exampleEnglish: "A coffee, please.", tags: ["politeness"], acceptedAnswers: ["please", "you're welcome"] },
  { id: "w-danke", german: "danke", english: "thanks", level: "A1", partOfSpeech: "adverb", exampleGerman: "Vielen Dank!", exampleEnglish: "Thank you very much!", tags: ["politeness"], acceptedAnswers: ["thanks", "thank you"] },
  { id: "w-ja", german: "ja", english: "yes", level: "A1", partOfSpeech: "adverb", exampleGerman: "Ja, das stimmt.", exampleEnglish: "Yes, that's right.", tags: ["basics"], acceptedAnswers: ["yes"] },
  { id: "w-nein", german: "nein", english: "no", level: "A1", partOfSpeech: "adverb", exampleGerman: "Nein, danke.", exampleEnglish: "No, thanks.", tags: ["basics"], acceptedAnswers: ["no"] },
  { id: "w-vielleicht", german: "vielleicht", english: "maybe", level: "A1", partOfSpeech: "adverb", exampleGerman: "Vielleicht morgen.", exampleEnglish: "Maybe tomorrow.", tags: ["basics"], acceptedAnswers: ["maybe", "perhaps"] },

  // Pronouns
  { id: "w-ich", german: "ich", english: "I", level: "A1", partOfSpeech: "pronoun", exampleGerman: "Ich bin Anna.", exampleEnglish: "I am Anna.", tags: ["pronouns"], acceptedAnswers: ["i"] },
  { id: "w-du", german: "du", english: "you (sing.)", level: "A1", partOfSpeech: "pronoun", exampleGerman: "Wie heißt du?", exampleEnglish: "What's your name?", tags: ["pronouns"], acceptedAnswers: ["you", "you (singular)"] },
  { id: "w-er", german: "er", english: "he", level: "A1", partOfSpeech: "pronoun", exampleGerman: "Er kommt aus Berlin.", exampleEnglish: "He comes from Berlin.", tags: ["pronouns"], acceptedAnswers: ["he"] },
  { id: "w-sie-she", german: "sie", english: "she", level: "A1", partOfSpeech: "pronoun", exampleGerman: "Sie ist Lehrerin.", exampleEnglish: "She is a teacher.", tags: ["pronouns"], acceptedAnswers: ["she", "they"] },
  { id: "w-wir", german: "wir", english: "we", level: "A1", partOfSpeech: "pronoun", exampleGerman: "Wir lernen Deutsch.", exampleEnglish: "We are learning German.", tags: ["pronouns"], acceptedAnswers: ["we"] },
  { id: "w-ihr", german: "ihr", english: "you (pl.)", level: "A1", partOfSpeech: "pronoun", exampleGerman: "Habt ihr Zeit?", exampleEnglish: "Do you (all) have time?", tags: ["pronouns"], acceptedAnswers: ["you", "you all", "y'all"] },

  // Common verbs
  { id: "w-sein", german: "sein", english: "to be", level: "A1", partOfSpeech: "verb", exampleGerman: "Ich bin müde.", exampleEnglish: "I am tired.", tags: ["verbs", "core"], acceptedAnswers: ["to be", "be"] },
  { id: "w-haben", german: "haben", english: "to have", level: "A1", partOfSpeech: "verb", exampleGerman: "Ich habe einen Bruder.", exampleEnglish: "I have a brother.", tags: ["verbs", "core"], acceptedAnswers: ["to have", "have"] },
  { id: "w-gehen", german: "gehen", english: "to go", level: "A1", partOfSpeech: "verb", exampleGerman: "Wir gehen nach Hause.", exampleEnglish: "We are going home.", tags: ["verbs"], acceptedAnswers: ["to go", "go", "to walk"] },
  { id: "w-kommen", german: "kommen", english: "to come", level: "A1", partOfSpeech: "verb", exampleGerman: "Er kommt aus Italien.", exampleEnglish: "He comes from Italy.", tags: ["verbs"], acceptedAnswers: ["to come", "come"] },
  { id: "w-essen", german: "essen", english: "to eat", level: "A1", partOfSpeech: "verb", exampleGerman: "Ich esse einen Apfel.", exampleEnglish: "I am eating an apple.", tags: ["verbs", "food"], acceptedAnswers: ["to eat", "eat"] },
  { id: "w-trinken", german: "trinken", english: "to drink", level: "A1", partOfSpeech: "verb", exampleGerman: "Sie trinkt Wasser.", exampleEnglish: "She is drinking water.", tags: ["verbs", "food"], acceptedAnswers: ["to drink", "drink"] },
  { id: "w-wohnen", german: "wohnen", english: "to live (reside)", level: "A1", partOfSpeech: "verb", exampleGerman: "Ich wohne in Hamburg.", exampleEnglish: "I live in Hamburg.", tags: ["verbs"], acceptedAnswers: ["to live", "live", "to reside"] },
  { id: "w-heissen", german: "heißen", english: "to be called", level: "A1", partOfSpeech: "verb", exampleGerman: "Ich heiße Tom.", exampleEnglish: "My name is Tom.", tags: ["verbs"], acceptedAnswers: ["to be called", "be called", "to be named"] },
  { id: "w-sprechen", german: "sprechen", english: "to speak", level: "A1", partOfSpeech: "verb", exampleGerman: "Ich spreche Deutsch.", exampleEnglish: "I speak German.", tags: ["verbs"], acceptedAnswers: ["to speak", "speak", "to talk"] },
  { id: "w-lernen", german: "lernen", english: "to learn", level: "A1", partOfSpeech: "verb", exampleGerman: "Wir lernen Vokabeln.", exampleEnglish: "We are learning vocabulary.", tags: ["verbs"], acceptedAnswers: ["to learn", "learn"] },
  { id: "w-machen", german: "machen", english: "to do/make", level: "A1", partOfSpeech: "verb", exampleGerman: "Was machst du?", exampleEnglish: "What are you doing?", tags: ["verbs"], acceptedAnswers: ["to do", "to make", "do", "make"] },

  // Family
  { id: "w-familie", german: "Familie", english: "family", level: "A1", partOfSpeech: "noun", gender: "die", plural: "Familien", exampleGerman: "Meine Familie ist groß.", exampleEnglish: "My family is big.", tags: ["family"], acceptedAnswers: ["family", "the family"] },
  { id: "w-mutter", german: "Mutter", english: "mother", level: "A1", partOfSpeech: "noun", gender: "die", plural: "Mütter", exampleGerman: "Meine Mutter kocht gern.", exampleEnglish: "My mother likes to cook.", tags: ["family"], acceptedAnswers: ["mother", "mom"] },
  { id: "w-vater", german: "Vater", english: "father", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Väter", exampleGerman: "Mein Vater arbeitet viel.", exampleEnglish: "My father works a lot.", tags: ["family"], acceptedAnswers: ["father", "dad"] },
  { id: "w-bruder", german: "Bruder", english: "brother", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Brüder", exampleGerman: "Ich habe einen Bruder.", exampleEnglish: "I have a brother.", tags: ["family"], acceptedAnswers: ["brother"] },
  { id: "w-schwester", german: "Schwester", english: "sister", level: "A1", partOfSpeech: "noun", gender: "die", plural: "Schwestern", exampleGerman: "Meine Schwester ist Studentin.", exampleEnglish: "My sister is a student.", tags: ["family"], acceptedAnswers: ["sister"] },
  { id: "w-kind", german: "Kind", english: "child", level: "A1", partOfSpeech: "noun", gender: "das", plural: "Kinder", exampleGerman: "Das Kind spielt im Park.", exampleEnglish: "The child plays in the park.", tags: ["family"], acceptedAnswers: ["child", "kid"] },
  { id: "w-freund", german: "Freund", english: "friend (m)", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Freunde", exampleGerman: "Mein Freund kommt heute.", exampleEnglish: "My friend is coming today.", tags: ["people"], acceptedAnswers: ["friend", "boyfriend"] },

  // Numbers (1–10)
  { id: "w-eins", german: "eins", english: "one", level: "A1", partOfSpeech: "number", exampleGerman: "Ich habe eins.", exampleEnglish: "I have one.", tags: ["numbers"], acceptedAnswers: ["one", "1"] },
  { id: "w-zwei", german: "zwei", english: "two", level: "A1", partOfSpeech: "number", exampleGerman: "Zwei Kaffee, bitte.", exampleEnglish: "Two coffees, please.", tags: ["numbers"], acceptedAnswers: ["two", "2"] },
  { id: "w-drei", german: "drei", english: "three", level: "A1", partOfSpeech: "number", exampleGerman: "Drei Bücher liegen hier.", exampleEnglish: "Three books are here.", tags: ["numbers"], acceptedAnswers: ["three", "3"] },
  { id: "w-zehn", german: "zehn", english: "ten", level: "A1", partOfSpeech: "number", exampleGerman: "Es ist zehn Uhr.", exampleEnglish: "It is ten o'clock.", tags: ["numbers", "time"], acceptedAnswers: ["ten", "10"] },

  // Time / days
  { id: "w-tag", german: "Tag", english: "day", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Tage", exampleGerman: "Heute ist ein guter Tag.", exampleEnglish: "Today is a good day.", tags: ["time"], acceptedAnswers: ["day"] },
  { id: "w-woche", german: "Woche", english: "week", level: "A1", partOfSpeech: "noun", gender: "die", plural: "Wochen", exampleGerman: "Die Woche war lang.", exampleEnglish: "The week was long.", tags: ["time"], acceptedAnswers: ["week"] },
  { id: "w-monat", german: "Monat", english: "month", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Monate", exampleGerman: "Im nächsten Monat reisen wir.", exampleEnglish: "Next month we travel.", tags: ["time"], acceptedAnswers: ["month"] },
  { id: "w-jahr", german: "Jahr", english: "year", level: "A1", partOfSpeech: "noun", gender: "das", plural: "Jahre", exampleGerman: "Ein Jahr hat zwölf Monate.", exampleEnglish: "A year has twelve months.", tags: ["time"], acceptedAnswers: ["year"] },
  { id: "w-heute", german: "heute", english: "today", level: "A1", partOfSpeech: "adverb", exampleGerman: "Heute regnet es.", exampleEnglish: "It is raining today.", tags: ["time"], acceptedAnswers: ["today"] },
  { id: "w-morgen", german: "morgen", english: "tomorrow", level: "A1", partOfSpeech: "adverb", exampleGerman: "Morgen habe ich frei.", exampleEnglish: "Tomorrow I'm off.", tags: ["time"], acceptedAnswers: ["tomorrow"] },
  { id: "w-gestern", german: "gestern", english: "yesterday", level: "A1", partOfSpeech: "adverb", exampleGerman: "Gestern war ich krank.", exampleEnglish: "Yesterday I was sick.", tags: ["time"], acceptedAnswers: ["yesterday"] },

  // Food
  { id: "w-brot", german: "Brot", english: "bread", level: "A1", partOfSpeech: "noun", gender: "das", plural: "Brote", exampleGerman: "Ich kaufe Brot.", exampleEnglish: "I buy bread.", tags: ["food"], acceptedAnswers: ["bread"] },
  { id: "w-wasser", german: "Wasser", english: "water", level: "A1", partOfSpeech: "noun", gender: "das", exampleGerman: "Ich trinke Wasser.", exampleEnglish: "I drink water.", tags: ["food", "drink"], acceptedAnswers: ["water"] },
  { id: "w-kaffee", german: "Kaffee", english: "coffee", level: "A1", partOfSpeech: "noun", gender: "der", exampleGerman: "Möchtest du Kaffee?", exampleEnglish: "Would you like coffee?", tags: ["food", "drink"], acceptedAnswers: ["coffee"] },
  { id: "w-tee", german: "Tee", english: "tea", level: "A1", partOfSpeech: "noun", gender: "der", exampleGerman: "Ich trinke gern Tee.", exampleEnglish: "I like to drink tea.", tags: ["food", "drink"], acceptedAnswers: ["tea"] },
  { id: "w-apfel", german: "Apfel", english: "apple", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Äpfel", exampleGerman: "Der Apfel ist rot.", exampleEnglish: "The apple is red.", tags: ["food", "fruit"], acceptedAnswers: ["apple"] },
  { id: "w-kaese", german: "Käse", english: "cheese", level: "A1", partOfSpeech: "noun", gender: "der", exampleGerman: "Ich mag Käse.", exampleEnglish: "I like cheese.", tags: ["food"], acceptedAnswers: ["cheese"] },

  // Colors
  { id: "w-rot", german: "rot", english: "red", level: "A1", partOfSpeech: "adjective", exampleGerman: "Das Auto ist rot.", exampleEnglish: "The car is red.", tags: ["colors"], acceptedAnswers: ["red"] },
  { id: "w-blau", german: "blau", english: "blue", level: "A1", partOfSpeech: "adjective", exampleGerman: "Der Himmel ist blau.", exampleEnglish: "The sky is blue.", tags: ["colors"], acceptedAnswers: ["blue"] },
  { id: "w-gruen", german: "grün", english: "green", level: "A1", partOfSpeech: "adjective", exampleGerman: "Das Gras ist grün.", exampleEnglish: "The grass is green.", tags: ["colors"], acceptedAnswers: ["green"] },
  { id: "w-schwarz", german: "schwarz", english: "black", level: "A1", partOfSpeech: "adjective", exampleGerman: "Sie trägt schwarz.", exampleEnglish: "She wears black.", tags: ["colors"], acceptedAnswers: ["black"] },
  { id: "w-weiss", german: "weiß", english: "white", level: "A1", partOfSpeech: "adjective", exampleGerman: "Das Papier ist weiß.", exampleEnglish: "The paper is white.", tags: ["colors"], acceptedAnswers: ["white"] },

  // Adjectives
  { id: "w-gross", german: "groß", english: "big", level: "A1", partOfSpeech: "adjective", exampleGerman: "Berlin ist groß.", exampleEnglish: "Berlin is big.", tags: ["adjectives"], acceptedAnswers: ["big", "tall", "large"] },
  { id: "w-klein", german: "klein", english: "small", level: "A1", partOfSpeech: "adjective", exampleGerman: "Die Tasse ist klein.", exampleEnglish: "The cup is small.", tags: ["adjectives"], acceptedAnswers: ["small", "little"] },
  { id: "w-gut", german: "gut", english: "good", level: "A1", partOfSpeech: "adjective", exampleGerman: "Das Essen ist gut.", exampleEnglish: "The food is good.", tags: ["adjectives"], acceptedAnswers: ["good", "well"] },
  { id: "w-schlecht", german: "schlecht", english: "bad", level: "A1", partOfSpeech: "adjective", exampleGerman: "Das Wetter ist schlecht.", exampleEnglish: "The weather is bad.", tags: ["adjectives"], acceptedAnswers: ["bad"] },
  { id: "w-neu", german: "neu", english: "new", level: "A1", partOfSpeech: "adjective", exampleGerman: "Ich habe ein neues Auto.", exampleEnglish: "I have a new car.", tags: ["adjectives"], acceptedAnswers: ["new"] },
  { id: "w-alt", german: "alt", english: "old", level: "A1", partOfSpeech: "adjective", exampleGerman: "Das Buch ist alt.", exampleEnglish: "The book is old.", tags: ["adjectives"], acceptedAnswers: ["old"] },

  // Common nouns
  { id: "w-haus", german: "Haus", english: "house", level: "A1", partOfSpeech: "noun", gender: "das", plural: "Häuser", exampleGerman: "Das Haus ist neu.", exampleEnglish: "The house is new.", tags: ["home"], acceptedAnswers: ["house"] },
  { id: "w-auto", german: "Auto", english: "car", level: "A1", partOfSpeech: "noun", gender: "das", plural: "Autos", exampleGerman: "Mein Auto ist blau.", exampleEnglish: "My car is blue.", tags: ["transport"], acceptedAnswers: ["car"] },
  { id: "w-buch", german: "Buch", english: "book", level: "A1", partOfSpeech: "noun", gender: "das", plural: "Bücher", exampleGerman: "Ich lese ein Buch.", exampleEnglish: "I am reading a book.", tags: ["objects"], acceptedAnswers: ["book"] },
  { id: "w-stadt", german: "Stadt", english: "city", level: "A1", partOfSpeech: "noun", gender: "die", plural: "Städte", exampleGerman: "Die Stadt ist schön.", exampleEnglish: "The city is beautiful.", tags: ["places"], acceptedAnswers: ["city", "town"] },
  { id: "w-land", german: "Land", english: "country", level: "A1", partOfSpeech: "noun", gender: "das", plural: "Länder", exampleGerman: "Welches Land ist das?", exampleEnglish: "Which country is that?", tags: ["places"], acceptedAnswers: ["country"] },
  { id: "w-name", german: "Name", english: "name", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Namen", exampleGerman: "Wie ist dein Name?", exampleEnglish: "What's your name?", tags: ["basics"], acceptedAnswers: ["name"] },
  { id: "w-frau", german: "Frau", english: "woman/Mrs.", level: "A1", partOfSpeech: "noun", gender: "die", plural: "Frauen", exampleGerman: "Die Frau dort ist meine Lehrerin.", exampleEnglish: "The woman there is my teacher.", tags: ["people"], acceptedAnswers: ["woman", "mrs", "mrs."] },
  { id: "w-mann", german: "Mann", english: "man", level: "A1", partOfSpeech: "noun", gender: "der", plural: "Männer", exampleGerman: "Der Mann liest Zeitung.", exampleEnglish: "The man is reading the newspaper.", tags: ["people"], acceptedAnswers: ["man"] },

  // ───────── A2 (≈55 words) ─────────
  // Transport
  { id: "w-zug", german: "Zug", english: "train", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Züge", exampleGerman: "Der Zug fährt um acht.", exampleEnglish: "The train leaves at eight.", tags: ["transport"], acceptedAnswers: ["train"] },
  { id: "w-bus", german: "Bus", english: "bus", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Busse", exampleGerman: "Ich nehme den Bus.", exampleEnglish: "I take the bus.", tags: ["transport"], acceptedAnswers: ["bus"] },
  { id: "w-fahrrad", german: "Fahrrad", english: "bicycle", level: "A2", partOfSpeech: "noun", gender: "das", plural: "Fahrräder", exampleGerman: "Mein Fahrrad ist kaputt.", exampleEnglish: "My bike is broken.", tags: ["transport"], acceptedAnswers: ["bicycle", "bike"] },
  { id: "w-flughafen", german: "Flughafen", english: "airport", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Flughäfen", exampleGerman: "Wir fahren zum Flughafen.", exampleEnglish: "We drive to the airport.", tags: ["transport", "travel"], acceptedAnswers: ["airport"] },
  { id: "w-bahnhof", german: "Bahnhof", english: "train station", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Bahnhöfe", exampleGerman: "Der Bahnhof ist groß.", exampleEnglish: "The train station is large.", tags: ["transport"], acceptedAnswers: ["train station", "station"] },

  // Weather
  { id: "w-wetter", german: "Wetter", english: "weather", level: "A2", partOfSpeech: "noun", gender: "das", exampleGerman: "Das Wetter ist schön.", exampleEnglish: "The weather is nice.", tags: ["weather"], acceptedAnswers: ["weather"] },
  { id: "w-regen", german: "Regen", english: "rain", level: "A2", partOfSpeech: "noun", gender: "der", exampleGerman: "Der Regen ist stark.", exampleEnglish: "The rain is heavy.", tags: ["weather"], acceptedAnswers: ["rain"] },
  { id: "w-schnee", german: "Schnee", english: "snow", level: "A2", partOfSpeech: "noun", gender: "der", exampleGerman: "Im Winter gibt es Schnee.", exampleEnglish: "There is snow in winter.", tags: ["weather"], acceptedAnswers: ["snow"] },
  { id: "w-sonne", german: "Sonne", english: "sun", level: "A2", partOfSpeech: "noun", gender: "die", exampleGerman: "Die Sonne scheint.", exampleEnglish: "The sun is shining.", tags: ["weather"], acceptedAnswers: ["sun"] },
  { id: "w-wind", german: "Wind", english: "wind", level: "A2", partOfSpeech: "noun", gender: "der", exampleGerman: "Heute ist viel Wind.", exampleEnglish: "There is much wind today.", tags: ["weather"], acceptedAnswers: ["wind"] },

  // Clothing
  { id: "w-hose", german: "Hose", english: "trousers", level: "A2", partOfSpeech: "noun", gender: "die", plural: "Hosen", exampleGerman: "Die Hose ist neu.", exampleEnglish: "The trousers are new.", tags: ["clothing"], acceptedAnswers: ["trousers", "pants"] },
  { id: "w-hemd", german: "Hemd", english: "shirt", level: "A2", partOfSpeech: "noun", gender: "das", plural: "Hemden", exampleGerman: "Er trägt ein weißes Hemd.", exampleEnglish: "He wears a white shirt.", tags: ["clothing"], acceptedAnswers: ["shirt"] },
  { id: "w-jacke", german: "Jacke", english: "jacket", level: "A2", partOfSpeech: "noun", gender: "die", plural: "Jacken", exampleGerman: "Die Jacke ist warm.", exampleEnglish: "The jacket is warm.", tags: ["clothing"], acceptedAnswers: ["jacket", "coat"] },
  { id: "w-schuhe", german: "Schuhe", english: "shoes", level: "A2", partOfSpeech: "noun", exampleGerman: "Die Schuhe sind teuer.", exampleEnglish: "The shoes are expensive.", tags: ["clothing"], acceptedAnswers: ["shoes"] },

  // Home
  { id: "w-wohnung", german: "Wohnung", english: "apartment", level: "A2", partOfSpeech: "noun", gender: "die", plural: "Wohnungen", exampleGerman: "Die Wohnung ist hell.", exampleEnglish: "The apartment is bright.", tags: ["home"], acceptedAnswers: ["apartment", "flat"] },
  { id: "w-zimmer", german: "Zimmer", english: "room", level: "A2", partOfSpeech: "noun", gender: "das", plural: "Zimmer", exampleGerman: "Mein Zimmer ist klein.", exampleEnglish: "My room is small.", tags: ["home"], acceptedAnswers: ["room"] },
  { id: "w-kueche", german: "Küche", english: "kitchen", level: "A2", partOfSpeech: "noun", gender: "die", plural: "Küchen", exampleGerman: "Die Küche ist modern.", exampleEnglish: "The kitchen is modern.", tags: ["home"], acceptedAnswers: ["kitchen"] },
  { id: "w-bad", german: "Bad", english: "bathroom", level: "A2", partOfSpeech: "noun", gender: "das", plural: "Bäder", exampleGerman: "Das Bad ist sauber.", exampleEnglish: "The bathroom is clean.", tags: ["home"], acceptedAnswers: ["bathroom", "bath"] },
  { id: "w-bett", german: "Bett", english: "bed", level: "A2", partOfSpeech: "noun", gender: "das", plural: "Betten", exampleGerman: "Das Bett ist bequem.", exampleEnglish: "The bed is comfortable.", tags: ["home"], acceptedAnswers: ["bed"] },
  { id: "w-tisch", german: "Tisch", english: "table", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Tische", exampleGerman: "Der Tisch steht in der Küche.", exampleEnglish: "The table is in the kitchen.", tags: ["home"], acceptedAnswers: ["table"] },
  { id: "w-stuhl", german: "Stuhl", english: "chair", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Stühle", exampleGerman: "Der Stuhl ist neu.", exampleEnglish: "The chair is new.", tags: ["home"], acceptedAnswers: ["chair"] },
  { id: "w-fenster", german: "Fenster", english: "window", level: "A2", partOfSpeech: "noun", gender: "das", plural: "Fenster", exampleGerman: "Das Fenster ist offen.", exampleEnglish: "The window is open.", tags: ["home"], acceptedAnswers: ["window"] },
  { id: "w-tuer", german: "Tür", english: "door", level: "A2", partOfSpeech: "noun", gender: "die", plural: "Türen", exampleGerman: "Bitte schließ die Tür.", exampleEnglish: "Please close the door.", tags: ["home"], acceptedAnswers: ["door"] },

  // Body / health
  { id: "w-koerper", german: "Körper", english: "body", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Körper", exampleGerman: "Der Körper braucht Wasser.", exampleEnglish: "The body needs water.", tags: ["body"], acceptedAnswers: ["body"] },
  { id: "w-kopf", german: "Kopf", english: "head", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Köpfe", exampleGerman: "Mein Kopf tut weh.", exampleEnglish: "My head hurts.", tags: ["body"], acceptedAnswers: ["head"] },
  { id: "w-hand", german: "Hand", english: "hand", level: "A2", partOfSpeech: "noun", gender: "die", plural: "Hände", exampleGerman: "Wasch deine Hände.", exampleEnglish: "Wash your hands.", tags: ["body"], acceptedAnswers: ["hand"] },
  { id: "w-fuss", german: "Fuß", english: "foot", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Füße", exampleGerman: "Mein Fuß ist müde.", exampleEnglish: "My foot is tired.", tags: ["body"], acceptedAnswers: ["foot"] },
  { id: "w-arzt", german: "Arzt", english: "doctor", level: "A2", partOfSpeech: "noun", gender: "der", plural: "Ärzte", exampleGerman: "Der Arzt ist nett.", exampleEnglish: "The doctor is nice.", tags: ["health", "jobs"], acceptedAnswers: ["doctor", "physician"] },
  { id: "w-krank", german: "krank", english: "sick", level: "A2", partOfSpeech: "adjective", exampleGerman: "Ich bin krank.", exampleEnglish: "I am sick.", tags: ["health"], acceptedAnswers: ["sick", "ill"] },
  { id: "w-gesund", german: "gesund", english: "healthy", level: "A2", partOfSpeech: "adjective", exampleGerman: "Obst ist gesund.", exampleEnglish: "Fruit is healthy.", tags: ["health"], acceptedAnswers: ["healthy"] },

  // Verbs A2
  { id: "w-kaufen", german: "kaufen", english: "to buy", level: "A2", partOfSpeech: "verb", exampleGerman: "Ich kaufe Brot.", exampleEnglish: "I am buying bread.", tags: ["verbs", "shopping"], acceptedAnswers: ["to buy", "buy"] },
  { id: "w-verkaufen", german: "verkaufen", english: "to sell", level: "A2", partOfSpeech: "verb", exampleGerman: "Wir verkaufen das Auto.", exampleEnglish: "We are selling the car.", tags: ["verbs"], acceptedAnswers: ["to sell", "sell"] },
  { id: "w-arbeiten", german: "arbeiten", english: "to work", level: "A2", partOfSpeech: "verb", exampleGerman: "Sie arbeitet als Lehrerin.", exampleEnglish: "She works as a teacher.", tags: ["verbs", "work"], acceptedAnswers: ["to work", "work"] },
  { id: "w-schreiben", german: "schreiben", english: "to write", level: "A2", partOfSpeech: "verb", exampleGerman: "Ich schreibe einen Brief.", exampleEnglish: "I am writing a letter.", tags: ["verbs"], acceptedAnswers: ["to write", "write"] },
  { id: "w-lesen", german: "lesen", english: "to read", level: "A2", partOfSpeech: "verb", exampleGerman: "Er liest die Zeitung.", exampleEnglish: "He is reading the newspaper.", tags: ["verbs"], acceptedAnswers: ["to read", "read"] },
  { id: "w-fragen", german: "fragen", english: "to ask", level: "A2", partOfSpeech: "verb", exampleGerman: "Darf ich etwas fragen?", exampleEnglish: "May I ask something?", tags: ["verbs"], acceptedAnswers: ["to ask", "ask"] },
  { id: "w-antworten", german: "antworten", english: "to answer", level: "A2", partOfSpeech: "verb", exampleGerman: "Sie antwortet schnell.", exampleEnglish: "She answers quickly.", tags: ["verbs"], acceptedAnswers: ["to answer", "answer", "to reply"] },
  { id: "w-helfen", german: "helfen", english: "to help", level: "A2", partOfSpeech: "verb", exampleGerman: "Kannst du mir helfen?", exampleEnglish: "Can you help me?", tags: ["verbs"], acceptedAnswers: ["to help", "help"] },
  { id: "w-finden", german: "finden", english: "to find", level: "A2", partOfSpeech: "verb", exampleGerman: "Ich finde die Idee gut.", exampleEnglish: "I find the idea good.", tags: ["verbs"], acceptedAnswers: ["to find", "find"] },
  { id: "w-suchen", german: "suchen", english: "to search", level: "A2", partOfSpeech: "verb", exampleGerman: "Wir suchen die Adresse.", exampleEnglish: "We are looking for the address.", tags: ["verbs"], acceptedAnswers: ["to search", "search", "to look for"] },
  { id: "w-koennen", german: "können", english: "can/be able to", level: "A2", partOfSpeech: "verb", exampleGerman: "Ich kann Deutsch sprechen.", exampleEnglish: "I can speak German.", tags: ["verbs", "modals"], acceptedAnswers: ["can", "to be able to"] },
  { id: "w-muessen", german: "müssen", english: "must/have to", level: "A2", partOfSpeech: "verb", exampleGerman: "Ich muss arbeiten.", exampleEnglish: "I have to work.", tags: ["verbs", "modals"], acceptedAnswers: ["must", "to have to"] },
  { id: "w-wollen", german: "wollen", english: "to want", level: "A2", partOfSpeech: "verb", exampleGerman: "Ich will Eis.", exampleEnglish: "I want ice cream.", tags: ["verbs", "modals"], acceptedAnswers: ["to want", "want"] },
  { id: "w-duerfen", german: "dürfen", english: "may/be allowed", level: "A2", partOfSpeech: "verb", exampleGerman: "Darf ich rein?", exampleEnglish: "May I come in?", tags: ["verbs", "modals"], acceptedAnswers: ["may", "to be allowed"] },
  { id: "w-sollen", german: "sollen", english: "should", level: "A2", partOfSpeech: "verb", exampleGerman: "Du sollst mehr schlafen.", exampleEnglish: "You should sleep more.", tags: ["verbs", "modals"], acceptedAnswers: ["should", "ought to"] },
  { id: "w-moegen", german: "mögen", english: "to like", level: "A2", partOfSpeech: "verb", exampleGerman: "Ich mag Schokolade.", exampleEnglish: "I like chocolate.", tags: ["verbs", "modals"], acceptedAnswers: ["to like", "like"] },

  // Emotions
  { id: "w-glueck", german: "Glück", english: "luck/happiness", level: "A2", partOfSpeech: "noun", gender: "das", exampleGerman: "Viel Glück!", exampleEnglish: "Good luck!", tags: ["emotions"], acceptedAnswers: ["luck", "happiness"] },
  { id: "w-froh", german: "froh", english: "glad", level: "A2", partOfSpeech: "adjective", exampleGerman: "Ich bin froh, dich zu sehen.", exampleEnglish: "I'm glad to see you.", tags: ["emotions"], acceptedAnswers: ["glad", "happy"] },
  { id: "w-traurig", german: "traurig", english: "sad", level: "A2", partOfSpeech: "adjective", exampleGerman: "Sie ist heute traurig.", exampleEnglish: "She is sad today.", tags: ["emotions"], acceptedAnswers: ["sad"] },
  { id: "w-muede", german: "müde", english: "tired", level: "A2", partOfSpeech: "adjective", exampleGerman: "Ich bin sehr müde.", exampleEnglish: "I am very tired.", tags: ["emotions"], acceptedAnswers: ["tired"] },

  // Food A2
  { id: "w-suppe", german: "Suppe", english: "soup", level: "A2", partOfSpeech: "noun", gender: "die", plural: "Suppen", exampleGerman: "Die Suppe ist heiß.", exampleEnglish: "The soup is hot.", tags: ["food"], acceptedAnswers: ["soup"] },
  { id: "w-fleisch", german: "Fleisch", english: "meat", level: "A2", partOfSpeech: "noun", gender: "das", exampleGerman: "Ich esse kein Fleisch.", exampleEnglish: "I don't eat meat.", tags: ["food"], acceptedAnswers: ["meat"] },
  { id: "w-gemuese", german: "Gemüse", english: "vegetables", level: "A2", partOfSpeech: "noun", gender: "das", exampleGerman: "Gemüse ist gesund.", exampleEnglish: "Vegetables are healthy.", tags: ["food"], acceptedAnswers: ["vegetables", "vegetable"] },

  // Adjectives A2
  { id: "w-teuer", german: "teuer", english: "expensive", level: "A2", partOfSpeech: "adjective", exampleGerman: "Das Hotel ist teuer.", exampleEnglish: "The hotel is expensive.", tags: ["adjectives"], acceptedAnswers: ["expensive"] },
  { id: "w-billig", german: "billig", english: "cheap", level: "A2", partOfSpeech: "adjective", exampleGerman: "Das Brot ist billig.", exampleEnglish: "The bread is cheap.", tags: ["adjectives"], acceptedAnswers: ["cheap"] },
  { id: "w-schnell", german: "schnell", english: "fast", level: "A2", partOfSpeech: "adjective", exampleGerman: "Der Zug ist schnell.", exampleEnglish: "The train is fast.", tags: ["adjectives"], acceptedAnswers: ["fast", "quick"] },
  { id: "w-langsam", german: "langsam", english: "slow", level: "A2", partOfSpeech: "adjective", exampleGerman: "Sprich bitte langsam.", exampleEnglish: "Please speak slowly.", tags: ["adjectives"], acceptedAnswers: ["slow"] },
  { id: "w-schwer", german: "schwer", english: "heavy/difficult", level: "A2", partOfSpeech: "adjective", exampleGerman: "Die Aufgabe ist schwer.", exampleEnglish: "The task is difficult.", tags: ["adjectives"], acceptedAnswers: ["heavy", "difficult", "hard"] },
  { id: "w-leicht", german: "leicht", english: "easy/light", level: "A2", partOfSpeech: "adjective", exampleGerman: "Das war leicht.", exampleEnglish: "That was easy.", tags: ["adjectives"], acceptedAnswers: ["easy", "light"] },
  { id: "w-warm", german: "warm", english: "warm", level: "A2", partOfSpeech: "adjective", exampleGerman: "Heute ist es warm.", exampleEnglish: "It is warm today.", tags: ["weather"], acceptedAnswers: ["warm"] },
  { id: "w-kalt", german: "kalt", english: "cold", level: "A2", partOfSpeech: "adjective", exampleGerman: "Das Wasser ist kalt.", exampleEnglish: "The water is cold.", tags: ["weather"], acceptedAnswers: ["cold"] },

  // ───────── B1 (≈40 words) ─────────
  { id: "w-arbeit", german: "Arbeit", english: "work", level: "B1", partOfSpeech: "noun", gender: "die", plural: "Arbeiten", exampleGerman: "Die Arbeit ist anstrengend.", exampleEnglish: "The work is exhausting.", tags: ["work"], acceptedAnswers: ["work", "job"] },
  { id: "w-beruf", german: "Beruf", english: "profession", level: "B1", partOfSpeech: "noun", gender: "der", plural: "Berufe", exampleGerman: "Was ist Ihr Beruf?", exampleEnglish: "What is your profession?", tags: ["work"], acceptedAnswers: ["profession", "occupation"] },
  { id: "w-firma", german: "Firma", english: "company", level: "B1", partOfSpeech: "noun", gender: "die", plural: "Firmen", exampleGerman: "Die Firma ist groß.", exampleEnglish: "The company is large.", tags: ["work"], acceptedAnswers: ["company", "firm"] },
  { id: "w-chef", german: "Chef", english: "boss", level: "B1", partOfSpeech: "noun", gender: "der", plural: "Chefs", exampleGerman: "Mein Chef ist freundlich.", exampleEnglish: "My boss is friendly.", tags: ["work"], acceptedAnswers: ["boss", "chief"] },
  { id: "w-besprechung", german: "Besprechung", english: "meeting", level: "B1", partOfSpeech: "noun", gender: "die", plural: "Besprechungen", exampleGerman: "Die Besprechung beginnt um zehn.", exampleEnglish: "The meeting starts at ten.", tags: ["work"], acceptedAnswers: ["meeting"] },
  { id: "w-erfolg", german: "Erfolg", english: "success", level: "B1", partOfSpeech: "noun", gender: "der", plural: "Erfolge", exampleGerman: "Wir wünschen viel Erfolg.", exampleEnglish: "We wish much success.", tags: ["abstract"], acceptedAnswers: ["success"] },

  // Technology
  { id: "w-computer", german: "Computer", english: "computer", level: "B1", partOfSpeech: "noun", gender: "der", plural: "Computer", exampleGerman: "Mein Computer ist langsam.", exampleEnglish: "My computer is slow.", tags: ["technology"], acceptedAnswers: ["computer"] },
  { id: "w-handy", german: "Handy", english: "mobile phone", level: "B1", partOfSpeech: "noun", gender: "das", plural: "Handys", exampleGerman: "Ich habe mein Handy verloren.", exampleEnglish: "I lost my mobile phone.", tags: ["technology"], acceptedAnswers: ["mobile phone", "cell phone", "phone"] },
  { id: "w-internet", german: "Internet", english: "internet", level: "B1", partOfSpeech: "noun", gender: "das", exampleGerman: "Das Internet ist langsam.", exampleEnglish: "The internet is slow.", tags: ["technology"], acceptedAnswers: ["internet"] },
  { id: "w-nachricht", german: "Nachricht", english: "message/news", level: "B1", partOfSpeech: "noun", gender: "die", plural: "Nachrichten", exampleGerman: "Ich habe eine Nachricht bekommen.", exampleEnglish: "I received a message.", tags: ["communication"], acceptedAnswers: ["message", "news"] },

  // Environment / society
  { id: "w-umwelt", german: "Umwelt", english: "environment", level: "B1", partOfSpeech: "noun", gender: "die", exampleGerman: "Wir müssen die Umwelt schützen.", exampleEnglish: "We must protect the environment.", tags: ["environment"], acceptedAnswers: ["environment"] },
  { id: "w-zukunft", german: "Zukunft", english: "future", level: "B1", partOfSpeech: "noun", gender: "die", exampleGerman: "In der Zukunft wird vieles anders.", exampleEnglish: "In the future much will be different.", tags: ["abstract"], acceptedAnswers: ["future"] },
  { id: "w-vergangenheit", german: "Vergangenheit", english: "past", level: "B1", partOfSpeech: "noun", gender: "die", exampleGerman: "Die Vergangenheit ist vorbei.", exampleEnglish: "The past is over.", tags: ["abstract"], acceptedAnswers: ["past"] },
  { id: "w-gesellschaft", german: "Gesellschaft", english: "society", level: "B1", partOfSpeech: "noun", gender: "die", plural: "Gesellschaften", exampleGerman: "Die Gesellschaft verändert sich.", exampleEnglish: "Society is changing.", tags: ["society"], acceptedAnswers: ["society"] },
  { id: "w-meinung", german: "Meinung", english: "opinion", level: "B1", partOfSpeech: "noun", gender: "die", plural: "Meinungen", exampleGerman: "Meiner Meinung nach hat er recht.", exampleEnglish: "In my opinion he is right.", tags: ["abstract"], acceptedAnswers: ["opinion"] },
  { id: "w-grund", german: "Grund", english: "reason", level: "B1", partOfSpeech: "noun", gender: "der", plural: "Gründe", exampleGerman: "Es gibt viele Gründe.", exampleEnglish: "There are many reasons.", tags: ["abstract"], acceptedAnswers: ["reason"] },
  { id: "w-loesung", german: "Lösung", english: "solution", level: "B1", partOfSpeech: "noun", gender: "die", plural: "Lösungen", exampleGerman: "Wir brauchen eine Lösung.", exampleEnglish: "We need a solution.", tags: ["abstract"], acceptedAnswers: ["solution"] },

  // B1 verbs
  { id: "w-erklaeren", german: "erklären", english: "to explain", level: "B1", partOfSpeech: "verb", exampleGerman: "Kannst du das erklären?", exampleEnglish: "Can you explain that?", tags: ["verbs"], acceptedAnswers: ["to explain", "explain"] },
  { id: "w-beschreiben", german: "beschreiben", english: "to describe", level: "B1", partOfSpeech: "verb", exampleGerman: "Beschreib das Bild.", exampleEnglish: "Describe the picture.", tags: ["verbs"], acceptedAnswers: ["to describe", "describe"] },
  { id: "w-ermoeglichen", german: "ermöglichen", english: "to enable", level: "B1", partOfSpeech: "verb", exampleGerman: "Das ermöglicht neue Chancen.", exampleEnglish: "That enables new opportunities.", tags: ["verbs"], acceptedAnswers: ["to enable", "enable", "to make possible"] },
  { id: "w-entscheiden", german: "entscheiden", english: "to decide", level: "B1", partOfSpeech: "verb", exampleGerman: "Du musst dich entscheiden.", exampleEnglish: "You have to decide.", tags: ["verbs"], acceptedAnswers: ["to decide", "decide"] },
  { id: "w-versuchen", german: "versuchen", english: "to try", level: "B1", partOfSpeech: "verb", exampleGerman: "Ich versuche es noch einmal.", exampleEnglish: "I'll try once more.", tags: ["verbs"], acceptedAnswers: ["to try", "try", "to attempt"] },
  { id: "w-empfehlen", german: "empfehlen", english: "to recommend", level: "B1", partOfSpeech: "verb", exampleGerman: "Ich empfehle dieses Buch.", exampleEnglish: "I recommend this book.", tags: ["verbs"], acceptedAnswers: ["to recommend", "recommend"] },
  { id: "w-bedeuten", german: "bedeuten", english: "to mean", level: "B1", partOfSpeech: "verb", exampleGerman: "Was bedeutet das?", exampleEnglish: "What does that mean?", tags: ["verbs"], acceptedAnswers: ["to mean", "mean"] },
  { id: "w-vorbereiten", german: "vorbereiten", english: "to prepare", level: "B1", partOfSpeech: "verb", exampleGerman: "Ich bereite das Essen vor.", exampleEnglish: "I am preparing the meal.", tags: ["verbs"], acceptedAnswers: ["to prepare", "prepare"] },
  { id: "w-verstehen", german: "verstehen", english: "to understand", level: "B1", partOfSpeech: "verb", exampleGerman: "Ich verstehe die Frage nicht.", exampleEnglish: "I don't understand the question.", tags: ["verbs"], acceptedAnswers: ["to understand", "understand"] },
  { id: "w-vergleichen", german: "vergleichen", english: "to compare", level: "B1", partOfSpeech: "verb", exampleGerman: "Wir vergleichen die Preise.", exampleEnglish: "We compare the prices.", tags: ["verbs"], acceptedAnswers: ["to compare", "compare"] },
  { id: "w-verbessern", german: "verbessern", english: "to improve", level: "B1", partOfSpeech: "verb", exampleGerman: "Ich möchte mein Deutsch verbessern.", exampleEnglish: "I want to improve my German.", tags: ["verbs"], acceptedAnswers: ["to improve", "improve"] },
  { id: "w-erinnern", german: "sich erinnern", english: "to remember", level: "B1", partOfSpeech: "verb", exampleGerman: "Ich erinnere mich gut.", exampleEnglish: "I remember well.", tags: ["verbs"], acceptedAnswers: ["to remember", "remember"] },
  { id: "w-vermissen", german: "vermissen", english: "to miss", level: "B1", partOfSpeech: "verb", exampleGerman: "Ich vermisse meine Familie.", exampleEnglish: "I miss my family.", tags: ["verbs"], acceptedAnswers: ["to miss", "miss"] },

  // B1 adjectives & connectives
  { id: "w-allerdings", german: "allerdings", english: "however", level: "B1", partOfSpeech: "adverb", exampleGerman: "Es ist gut, allerdings teuer.", exampleEnglish: "It is good, however expensive.", tags: ["connectives"], acceptedAnswers: ["however", "though"] },
  { id: "w-dennoch", german: "dennoch", english: "nevertheless", level: "B1", partOfSpeech: "adverb", exampleGerman: "Es regnet, dennoch gehen wir raus.", exampleEnglish: "It's raining; nevertheless we'll go out.", tags: ["connectives"], acceptedAnswers: ["nevertheless", "yet", "nonetheless"] },
  { id: "w-ausserdem", german: "außerdem", english: "moreover", level: "B1", partOfSpeech: "adverb", exampleGerman: "Außerdem ist es spät.", exampleEnglish: "Moreover, it is late.", tags: ["connectives"], acceptedAnswers: ["moreover", "besides", "in addition"] },
  { id: "w-deshalb", german: "deshalb", english: "therefore", level: "B1", partOfSpeech: "adverb", exampleGerman: "Es ist kalt, deshalb bleibe ich zu Hause.", exampleEnglish: "It is cold, therefore I'll stay home.", tags: ["connectives"], acceptedAnswers: ["therefore", "for that reason"] },
  { id: "w-trotzdem", german: "trotzdem", english: "anyway", level: "B1", partOfSpeech: "adverb", exampleGerman: "Es ist spät, trotzdem arbeite ich.", exampleEnglish: "It's late, anyway I'm working.", tags: ["connectives"], acceptedAnswers: ["anyway", "even so", "still"] },
  { id: "w-wahrscheinlich", german: "wahrscheinlich", english: "probably", level: "B1", partOfSpeech: "adverb", exampleGerman: "Wahrscheinlich kommt sie morgen.", exampleEnglish: "She is probably coming tomorrow.", tags: ["abstract"], acceptedAnswers: ["probably", "likely"] },
  { id: "w-eigentlich", german: "eigentlich", english: "actually", level: "B1", partOfSpeech: "adverb", exampleGerman: "Eigentlich habe ich keine Zeit.", exampleEnglish: "Actually, I don't have time.", tags: ["fillers"], acceptedAnswers: ["actually", "really"] },
  { id: "w-interessant", german: "interessant", english: "interesting", level: "B1", partOfSpeech: "adjective", exampleGerman: "Der Vortrag war interessant.", exampleEnglish: "The lecture was interesting.", tags: ["adjectives"], acceptedAnswers: ["interesting"] },
  { id: "w-wichtig", german: "wichtig", english: "important", level: "B1", partOfSpeech: "adjective", exampleGerman: "Das ist sehr wichtig.", exampleEnglish: "That is very important.", tags: ["adjectives"], acceptedAnswers: ["important"] },
  { id: "w-moeglich", german: "möglich", english: "possible", level: "B1", partOfSpeech: "adjective", exampleGerman: "Ist das möglich?", exampleEnglish: "Is that possible?", tags: ["adjectives"], acceptedAnswers: ["possible"] },
];

const NON_A1_VOCABULARY = [...CORE_VOCABULARY, ...EXTRA_VOCABULARY].filter((word) => word.level !== "A1");

export const VOCABULARY: VocabWord[] = [...A1_TEXT_VOCABULARY, ...NON_A1_VOCABULARY];

export function findWord(id: string) {
  return VOCABULARY.find((w) => w.id === id);
}
