import type { ExamplePair, GrammarLesson, QuizQuestion, SentenceExercise } from "@/types/grammar";

type LessonSupplement = {
  explanationNote: string;
  rules: string[];
  examples: ExamplePair[];
  commonMistakes: string[];
  quiz: QuizQuestion[];
  sentenceExercises: SentenceExercise[];
};

const levelNotes: Record<GrammarLesson["level"], string> = {
  A1: "At A1, focus on short, correct main clauses before trying to sound fancy. German rewards clear word order: subject, conjugated verb, then the rest of the idea.",
  A2: "At A2, you start connecting ideas and describing what happened. Keep the main verb position clear, and check whether a preposition or verb requires accusative or dative.",
  B1: "At B1, grammar becomes more flexible and natural. The goal is not just correctness, but choosing a structure that makes the relationship between ideas clear.",
  B2: "This level is planned for a later beta expansion.",
  C1: "This level is planned for a later beta expansion.",
};

const fallbackByLevel: Record<"A1" | "A2" | "B1", Omit<LessonSupplement, "explanationNote">> = {
  A1: {
    rules: [
      "Build one clear idea per sentence.",
      "Keep the conjugated verb in the second position in normal statements.",
    ],
    examples: [
      { german: "Ich lerne Deutsch.", english: "I am learning German." },
      { german: "Sie hat ein Buch.", english: "She has a book." },
      { german: "Wir wohnen in Berlin.", english: "We live in Berlin." },
    ],
    commonMistakes: [
      "Translating English word order too literally.",
      "Forgetting the conjugated verb.",
      "Using the wrong article with a noun you already know.",
    ],
    quiz: [
      { prompt: "Which sentence is a correct simple main clause?", options: ["Ich Deutsch lerne.", "Ich lerne Deutsch.", "Lerne ich Deutsch.", "Deutsch ich lerne."], correctIndex: 1, explanation: "The conjugated verb 'lerne' is in position two." },
      { prompt: "Which is a basic yes/no question?", options: ["Du wohnst hier?", "Wohnst du hier?", "Hier du wohnst?", "Du hier wohnst?"], correctIndex: 1, explanation: "In yes/no questions, the conjugated verb comes first." },
    ],
    sentenceExercises: [
      { english: "I am learning German.", acceptedAnswers: ["Ich lerne Deutsch."], explanation: "Subject + conjugated verb + object." },
      { english: "She has a book.", acceptedAnswers: ["Sie hat ein Buch."], explanation: "'haben' is irregular: sie hat." },
      { english: "We live in Berlin.", acceptedAnswers: ["Wir wohnen in Berlin."], explanation: "'wohnen' is used for residence." },
    ],
  },
  A2: {
    rules: [
      "Perfect tense usually uses haben, but many motion/change verbs use sein.",
      "Dative often appears after fixed prepositions such as mit, nach, bei, seit, von, and zu.",
    ],
    examples: [
      { german: "Ich habe gestern gelernt.", english: "I studied yesterday." },
      { german: "Wir sind nach Hause gegangen.", english: "We went home." },
      { german: "Sie hilft ihrem Bruder.", english: "She helps her brother." },
    ],
    commonMistakes: [
      "Putting the past participle too early in a perfect-tense sentence.",
      "Using accusative after 'mit'.",
      "Forgetting that modal verbs send the second verb to the end.",
    ],
    quiz: [
      { prompt: "Which sentence uses Perfekt correctly?", options: ["Ich habe gekauft ein Buch.", "Ich gekauft habe ein Buch.", "Ich habe ein Buch gekauft.", "Ich bin ein Buch gekauft."], correctIndex: 2, explanation: "The participle 'gekauft' goes at the end." },
      { prompt: "Which phrase uses dative correctly?", options: ["mit den Zug", "mit dem Zug", "mit der Zug", "mit das Zug"], correctIndex: 1, explanation: "'mit' takes dative; der Zug becomes dem Zug." },
    ],
    sentenceExercises: [
      { english: "I bought a ticket.", acceptedAnswers: ["Ich habe ein Ticket gekauft."], explanation: "Perfekt with haben; participle at the end." },
      { english: "We went to the station.", acceptedAnswers: ["Wir sind zum Bahnhof gegangen."], explanation: "Motion verb 'gehen' commonly uses sein." },
      { english: "She can help tomorrow.", acceptedAnswers: ["Sie kann morgen helfen."], explanation: "Modal verb + infinitive at the end." },
    ],
  },
  B1: {
    rules: [
      "Subordinate and relative clauses place the conjugated verb at the end.",
      "Konjunktiv II is useful for polite requests and unreal situations.",
    ],
    examples: [
      { german: "Der Mann, der dort steht, ist mein Chef.", english: "The man who is standing there is my boss." },
      { german: "Das Formular wird online ausgefüllt.", english: "The form is filled out online." },
      { german: "Ich würde gern mehr lesen.", english: "I would like to read more." },
    ],
    commonMistakes: [
      "Forgetting verb-final order in subordinate clauses.",
      "Using passive when an active sentence would be clearer.",
      "Using 'würde' plus infinitive where a simple past form is expected in formal writing.",
    ],
    quiz: [
      { prompt: "Which sentence has correct relative-clause word order?", options: ["Der Mann, der dort steht, ist nett.", "Der Mann, der steht dort, ist nett.", "Der Mann, dort der steht, ist nett.", "Der Mann, der dort, steht ist nett."], correctIndex: 0, explanation: "The finite verb 'steht' goes to the end of the relative clause." },
      { prompt: "Which is a polite Konjunktiv II request?", options: ["Kannst du sofort helfen!", "Könnten Sie mir helfen?", "Du hilfst mir.", "Sie helfen mir jetzt."], correctIndex: 1, explanation: "'Könnten Sie...' is polite and natural." },
    ],
    sentenceExercises: [
      { english: "The woman who lives here is a doctor.", acceptedAnswers: ["Die Frau, die hier wohnt, ist Ärztin.", "Die Frau, die hier wohnt, ist eine Ärztin."], explanation: "Relative clause with verb at the end." },
      { english: "The report is written today.", acceptedAnswers: ["Der Bericht wird heute geschrieben."], explanation: "Present passive: werden + participle." },
      { english: "I would like to ask a question.", acceptedAnswers: ["Ich würde gern eine Frage stellen.", "Ich wuerde gern eine Frage stellen."], explanation: "Polite Konjunktiv II with würde + infinitive." },
    ],
  },
};

const supplements: Record<string, Partial<LessonSupplement>> = {
  "personal-pronouns": {
    explanationNote: "Learn pronouns together with their verb endings. 'Sie' with a capital S is polite; lowercase 'sie' can mean she or they, so the verb ending matters.",
    examples: [
      { german: "Er arbeitet heute.", english: "He is working today." },
      { german: "Sie kommen aus Österreich.", english: "They come from Austria." },
      { german: "Sprechen Sie Englisch?", english: "Do you speak English? (formal)" },
    ],
    quiz: [
      { prompt: "Which pronoun matches 'ihr seid'?", options: ["I", "you all", "they", "she"], correctIndex: 1, explanation: "'ihr seid' means 'you all are'." },
      { prompt: "Which sentence uses formal you?", options: ["Du bist neu.", "Ihr seid neu.", "Sie sind neu.", "sie ist neu."], correctIndex: 2, explanation: "Capitalized 'Sie' with 'sind' is formal you." },
    ],
    sentenceExercises: [
      { english: "They are at home.", acceptedAnswers: ["Sie sind zu Hause."], explanation: "'sie' plural uses 'sind'." },
      { english: "Do you speak German? (formal)", acceptedAnswers: ["Sprechen Sie Deutsch?"], explanation: "Formal question: verb + Sie + object." },
    ],
  },
  "sein-haben": {
    explanationNote: "'sein' and 'haben' are short but irregular. They also appear constantly in everyday phrases, so memorize them as complete mini-sentences.",
    examples: [
      { german: "Ich habe Durst.", english: "I am thirsty." },
      { german: "Ihr seid sehr freundlich.", english: "You all are very friendly." },
      { german: "Das ist kein Problem.", english: "That is not a problem." },
    ],
    quiz: [
      { prompt: "Choose: 'Er ___ keine Zeit.'", options: ["ist", "hat", "haben", "bin"], correctIndex: 1, explanation: "'er hat' is the correct form of haben." },
      { prompt: "Which phrase is natural German?", options: ["Ich bin Durst.", "Ich habe Durst.", "Ich mache Durst.", "Ich gehe Durst."], correctIndex: 1, explanation: "German uses 'haben' for thirst." },
    ],
    sentenceExercises: [
      { english: "I am thirsty.", acceptedAnswers: ["Ich habe Durst."], explanation: "Use haben, not sein." },
      { english: "You all are friendly.", acceptedAnswers: ["Ihr seid freundlich."], explanation: "'ihr' takes 'seid'." },
    ],
  },
  "regular-verbs-present": {
    explanationNote: "Regular present-tense verbs follow a predictable pattern. First find the stem, then add the ending that matches the subject.",
    examples: [
      { german: "Du lernst schnell.", english: "You learn quickly." },
      { german: "Er kauft Brot.", english: "He buys bread." },
      { german: "Wir spielen Karten.", english: "We play cards." },
    ],
    quiz: [
      { prompt: "Choose: 'du ___ Deutsch.'", options: ["lerne", "lernst", "lernen", "lernt"], correctIndex: 1, explanation: "'du' usually takes -st." },
      { prompt: "Which subject matches 'machen'?", options: ["ich", "du", "wir", "er"], correctIndex: 2, explanation: "'wir machen' uses the infinitive-like -en ending." },
    ],
    sentenceExercises: [
      { english: "You learn quickly.", acceptedAnswers: ["Du lernst schnell."], explanation: "'du' + -st ending." },
      { english: "We play cards.", acceptedAnswers: ["Wir spielen Karten."], explanation: "'wir' + -en ending." },
    ],
  },
  "verb-position": {
    explanationNote: "The second-position verb rule is one of the most important German habits. A time phrase can come first, but the conjugated verb still comes immediately after it.",
    examples: [
      { german: "Heute arbeitet Tom zu Hause.", english: "Today Tom is working at home." },
      { german: "Am Abend lese ich ein Buch.", english: "In the evening I read a book." },
      { german: "Warum lernst du Deutsch?", english: "Why are you learning German?" },
    ],
    quiz: [
      { prompt: "Which sentence keeps the verb in position two?", options: ["Morgen ich fahre nach Bonn.", "Morgen fahre ich nach Bonn.", "Morgen nach Bonn ich fahre.", "Ich morgen fahre nach Bonn."], correctIndex: 1, explanation: "After 'Morgen', the verb 'fahre' comes next." },
      { prompt: "In a W-question, where is the conjugated verb?", options: ["first", "second after the question word", "last", "optional"], correctIndex: 1, explanation: "Question word first, verb second: Warum lernst du?" },
    ],
    sentenceExercises: [
      { english: "Today I am staying home.", acceptedAnswers: ["Heute bleibe ich zu Hause.", "Ich bleibe heute zu Hause."], explanation: "Both orders keep the verb in position two." },
      { english: "Why are you learning German?", acceptedAnswers: ["Warum lernst du Deutsch?", "Warum lernen Sie Deutsch?"], explanation: "Question word + verb + subject." },
    ],
  },
  "definite-indefinite-articles": {
    explanationNote: "Articles carry gender and case information. At A1, learn each noun with its article, then practice the common nominative and accusative forms.",
    examples: [
      { german: "Der Stuhl ist frei.", english: "The chair is free." },
      { german: "Ich brauche einen Stift.", english: "I need a pen." },
      { german: "Eine Tasche liegt hier.", english: "A bag is lying here." },
    ],
    quiz: [
      { prompt: "Which is correct for 'a table'?", options: ["ein Tisch", "eine Tisch", "ein die Tisch", "einen Tisch" ], correctIndex: 0, explanation: "'der Tisch' uses 'ein' in nominative." },
      { prompt: "Choose: 'Ich sehe ___ Mann.'", options: ["ein", "eine", "einen", "einem"], correctIndex: 2, explanation: "Masculine accusative changes to 'einen'." },
    ],
    sentenceExercises: [
      { english: "The chair is free.", acceptedAnswers: ["Der Stuhl ist frei."], explanation: "'der Stuhl' is masculine." },
      { english: "I need a pen.", acceptedAnswers: ["Ich brauche einen Stift."], explanation: "Masculine direct object uses 'einen'." },
    ],
  },
  "noun-gender-basics": {
    explanationNote: "German noun gender is partly predictable, but not fully. The safest habit is to learn nouns as article + noun + plural.",
    examples: [
      { german: "Die Lampe ist neu.", english: "The lamp is new." },
      { german: "Das Fenster ist offen.", english: "The window is open." },
      { german: "Der Schlüssel liegt hier.", english: "The key is lying here." },
    ],
    quiz: [
      { prompt: "Which learning habit is best?", options: ["Learn only the noun", "Learn article + noun + plural", "Ignore articles", "Use 'das' for everything"], correctIndex: 1, explanation: "Gender and plural must be learned with the noun." },
      { prompt: "Which noun is capitalized correctly?", options: ["der stuhl", "Der Stuhl", "der Stuhl", "Der stuhl"], correctIndex: 2, explanation: "Nouns are capitalized, articles normally are not unless sentence-initial." },
    ],
    sentenceExercises: [
      { english: "The window is open.", acceptedAnswers: ["Das Fenster ist offen."], explanation: "'Fenster' is neuter." },
      { english: "The key is here.", acceptedAnswers: ["Der Schlüssel ist hier.", "Der Schluessel ist hier."], explanation: "'Schlüssel' is masculine." },
    ],
  },
  "accusative-basics": {
    explanationNote: "The accusative marks the direct object: the thing or person directly affected by the action. The visible article change is mostly masculine: der/ein becomes den/einen.",
    examples: [
      { german: "Ich sehe den Bus.", english: "I see the bus." },
      { german: "Sie kauft eine Jacke.", english: "She buys a jacket." },
      { german: "Wir trinken das Wasser.", english: "We drink the water." },
    ],
    quiz: [
      { prompt: "Choose: 'Ich esse ___ Apfel.'", options: ["ein", "eine", "einen", "einem"], correctIndex: 2, explanation: "Masculine direct object: einen Apfel." },
      { prompt: "Which article changes in accusative?", options: ["feminine only", "neuter only", "masculine most visibly", "none"], correctIndex: 2, explanation: "Masculine der/ein becomes den/einen." },
    ],
    sentenceExercises: [
      { english: "I see the bus.", acceptedAnswers: ["Ich sehe den Bus."], explanation: "Masculine direct object uses 'den'." },
      { english: "She buys a jacket.", acceptedAnswers: ["Sie kauft eine Jacke."], explanation: "Feminine article stays 'eine'." },
    ],
  },
  "negation-nicht-kein": {
    explanationNote: "Use 'kein' to negate nouns with no article or an indefinite article. Use 'nicht' to negate verbs, adjectives, fixed expressions, or a whole idea.",
    examples: [
      { german: "Ich trinke keinen Kaffee.", english: "I do not drink coffee." },
      { german: "Das ist nicht teuer.", english: "That is not expensive." },
      { german: "Wir gehen heute nicht ins Kino.", english: "We are not going to the cinema today." },
    ],
    quiz: [
      { prompt: "Choose: 'Ich habe ___ Auto.'", options: ["nicht", "kein", "keinen", "keinem"], correctIndex: 1, explanation: "'das Auto' is neuter; no car = kein Auto." },
      { prompt: "Choose: 'Das ist ___ gut.'", options: ["kein", "keine", "nicht", "keinen"], correctIndex: 2, explanation: "Negate adjectives with 'nicht'." },
    ],
    sentenceExercises: [
      { english: "I do not drink coffee.", acceptedAnswers: ["Ich trinke keinen Kaffee."], explanation: "Masculine noun as direct object: keinen." },
      { english: "That is not expensive.", acceptedAnswers: ["Das ist nicht teuer."], explanation: "Use 'nicht' before the adjective." },
    ],
  },
  "modal-verbs-a1": {
    explanationNote: "Modal verbs change the meaning of the sentence: can, must, want to. The modal is conjugated and the main verb stays as an infinitive at the end.",
    examples: [
      { german: "Ich kann heute kommen.", english: "I can come today." },
      { german: "Du musst mehr schlafen.", english: "You must sleep more." },
      { german: "Wir wollen Deutsch üben.", english: "We want to practice German." },
    ],
    quiz: [
      { prompt: "Where does the infinitive go with a modal verb?", options: ["first", "after the subject", "at the end", "before the modal"], correctIndex: 2, explanation: "Modal verb in position two; infinitive at the end." },
      { prompt: "Choose: 'Sie ___ Deutsch sprechen.'", options: ["kann", "können", "kannst", "könnt"], correctIndex: 0, explanation: "'sie' singular uses 'kann'." },
    ],
    sentenceExercises: [
      { english: "I can come today.", acceptedAnswers: ["Ich kann heute kommen."], explanation: "Modal + infinitive." },
      { english: "We want to practice German.", acceptedAnswers: ["Wir wollen Deutsch üben.", "Wir wollen Deutsch ueben."], explanation: "'üben' stays at the end." },
    ],
  },
  "dative-basics": {
    explanationNote: "Dative often answers 'to whom?' or 'for whom?', and it appears after many fixed verbs and prepositions. Learn dative in chunks such as 'mit dem Bus' and 'ich helfe dir'.",
    examples: [
      { german: "Ich helfe dem Kind.", english: "I help the child." },
      { german: "Sie spricht mit der Lehrerin.", english: "She speaks with the teacher." },
      { german: "Das Geschenk ist für meinen Bruder, aber ich gebe es meiner Schwester.", english: "The gift is for my brother, but I give it to my sister." },
    ],
    quiz: [
      { prompt: "Which verb commonly takes dative?", options: ["sehen", "haben", "helfen", "kaufen"], correctIndex: 2, explanation: "'helfen' takes dative." },
      { prompt: "Choose: 'mit ___ Freund'", options: ["der", "den", "dem", "das"], correctIndex: 2, explanation: "'mit' takes dative; der Freund becomes dem Freund." },
    ],
    sentenceExercises: [
      { english: "I help the child.", acceptedAnswers: ["Ich helfe dem Kind."], explanation: "'helfen' takes dative." },
      { english: "She speaks with the teacher.", acceptedAnswers: ["Sie spricht mit der Lehrerin."], explanation: "'mit' + dative feminine." },
    ],
  },
  "two-way-prepositions": {
    explanationNote: "Two-way prepositions use accusative for movement toward a destination and dative for location. Ask: is it going somewhere, or is it already there?",
    examples: [
      { german: "Ich stelle die Tasse auf den Tisch.", english: "I put the cup onto the table." },
      { german: "Die Tasse steht auf dem Tisch.", english: "The cup is on the table." },
      { german: "Wir gehen in den Park.", english: "We are going into the park." },
    ],
    quiz: [
      { prompt: "Movement toward a place usually takes...", options: ["nominative", "accusative", "genitive", "no case"], correctIndex: 1, explanation: "Direction with two-way prepositions takes accusative." },
      { prompt: "Choose: 'Das Bild hängt an ___ Wand.'", options: ["die", "der", "den", "das"], correctIndex: 1, explanation: "Location: dative feminine 'der Wand'." },
    ],
    sentenceExercises: [
      { english: "I put the cup on the table.", acceptedAnswers: ["Ich stelle die Tasse auf den Tisch."], explanation: "Direction: accusative 'den Tisch'." },
      { english: "The cup is on the table.", acceptedAnswers: ["Die Tasse steht auf dem Tisch."], explanation: "Location: dative 'dem Tisch'." },
    ],
  },
  "perfect-tense-haben": {
    explanationNote: "Most verbs form the spoken past with 'haben' plus a past participle. The auxiliary is conjugated; the participle usually sits at the end.",
    examples: [
      { german: "Ich habe die E-Mail geschrieben.", english: "I wrote the email." },
      { german: "Du hast lange gewartet.", english: "You waited a long time." },
      { german: "Wir haben zusammen gekocht.", english: "We cooked together." },
    ],
    quiz: [
      { prompt: "Where does the participle usually go?", options: ["first", "second", "at the end", "before the subject"], correctIndex: 2, explanation: "In Perfekt, the participle closes the sentence frame." },
      { prompt: "Choose: 'Ich ___ Kaffee getrunken.'", options: ["bin", "habe", "hat", "ist"], correctIndex: 1, explanation: "'trinken' commonly uses haben." },
    ],
    sentenceExercises: [
      { english: "I wrote the email.", acceptedAnswers: ["Ich habe die E-Mail geschrieben."], explanation: "haben + geschrieben." },
      { english: "We cooked together.", acceptedAnswers: ["Wir haben zusammen gekocht."], explanation: "Participle at the end." },
    ],
  },
  "perfect-tense-sein": {
    explanationNote: "Use 'sein' in the perfect tense for many verbs of movement from one place to another and for changes of state, such as gehen, fahren, kommen, bleiben, and werden.",
    examples: [
      { german: "Ich bin spät angekommen.", english: "I arrived late." },
      { german: "Wir sind nach Wien gefahren.", english: "We traveled to Vienna." },
      { german: "Sie ist zu Hause geblieben.", english: "She stayed at home." },
    ],
    quiz: [
      { prompt: "Which verb often uses sein in Perfekt?", options: ["machen", "kaufen", "gehen", "lernen"], correctIndex: 2, explanation: "Movement verb 'gehen' uses sein." },
      { prompt: "Choose: 'Wir ___ nach Hause gegangen.'", options: ["haben", "sind", "hat", "seid"], correctIndex: 1, explanation: "'wir sind ... gegangen'." },
    ],
    sentenceExercises: [
      { english: "I arrived late.", acceptedAnswers: ["Ich bin spät angekommen.", "Ich bin spaet angekommen."], explanation: "Arrival uses sein." },
      { english: "We traveled to Vienna.", acceptedAnswers: ["Wir sind nach Wien gefahren."], explanation: "Movement from place to place uses sein." },
    ],
  },
  "separable-verbs": {
    explanationNote: "Separable prefixes often carry concrete meaning: auf, an, mit, zurück. In a simple main clause, the prefix moves to the end.",
    examples: [
      { german: "Ich mache das Fenster auf.", english: "I open the window." },
      { german: "Rufst du mich morgen an?", english: "Will you call me tomorrow?" },
      { german: "Wir kommen um acht zurück.", english: "We come back at eight." },
    ],
    quiz: [
      { prompt: "Choose: 'Ich ___ um sieben ___.'", options: ["stehe / auf", "auf / stehe", "stehen / auf", "stehe / an"], correctIndex: 0, explanation: "'aufstehen' separates: stehe ... auf." },
      { prompt: "Where is the prefix in a main clause?", options: ["with the subject", "at the end", "never used", "before the verb"], correctIndex: 1, explanation: "The prefix often closes the clause." },
    ],
    sentenceExercises: [
      { english: "I open the window.", acceptedAnswers: ["Ich mache das Fenster auf."], explanation: "Prefix 'auf' moves to the end." },
      { english: "Will you call me tomorrow?", acceptedAnswers: ["Rufst du mich morgen an?", "Rufen Sie mich morgen an?"], explanation: "'anrufen' separates." },
    ],
  },
  "comparative-superlative": {
    explanationNote: "Comparatives compare two things; superlatives identify the top degree. Many common adjectives add an umlaut: groß → größer, jung → jünger.",
    examples: [
      { german: "Diese Tasche ist leichter als meine.", english: "This bag is lighter than mine." },
      { german: "Der Zug ist schneller als der Bus.", english: "The train is faster than the bus." },
      { german: "Das ist der wichtigste Termin.", english: "That is the most important appointment." },
    ],
    quiz: [
      { prompt: "German uses which word for 'than' in comparisons?", options: ["wie", "als", "wenn", "ob"], correctIndex: 1, explanation: "Use 'als' with comparatives." },
      { prompt: "Choose the comparative of 'groß'.", options: ["großer", "größer", "am groß", "großeste"], correctIndex: 1, explanation: "groß → größer." },
    ],
    sentenceExercises: [
      { english: "The train is faster than the bus.", acceptedAnswers: ["Der Zug ist schneller als der Bus."], explanation: "Comparative + als." },
      { english: "This is the most important appointment.", acceptedAnswers: ["Das ist der wichtigste Termin."], explanation: "Attributive superlative with ending." },
    ],
  },
  "possessive-articles": {
    explanationNote: "Possessive articles behave like ein-words. They agree with the thing owned, not the owner: mein Vater, meine Mutter, mein Kind.",
    examples: [
      { german: "Sein Bruder wohnt in Köln.", english: "His brother lives in Cologne." },
      { german: "Ihre Tasche ist schwarz.", english: "Her bag is black." },
      { german: "Unser Auto ist alt.", english: "Our car is old." },
    ],
    quiz: [
      { prompt: "Possessive articles agree with...", options: ["the owner only", "the noun after them", "the verb", "the English translation"], correctIndex: 1, explanation: "They agree with the possessed noun." },
      { prompt: "Choose: '___ Mutter ist Ärztin.'", options: ["Mein", "Meine", "Meinen", "Meinem"], correctIndex: 1, explanation: "'die Mutter' takes 'meine'." },
    ],
    sentenceExercises: [
      { english: "Her bag is black.", acceptedAnswers: ["Ihre Tasche ist schwarz."], explanation: "'die Tasche' takes 'ihre'." },
      { english: "Our car is old.", acceptedAnswers: ["Unser Auto ist alt."], explanation: "'das Auto' takes 'unser'." },
    ],
  },
  "subordinate-weil": {
    explanationNote: "'Weil' introduces a reason. In the weil-clause, the conjugated verb moves to the end, even when the clause comes first.",
    examples: [
      { german: "Ich bleibe zu Hause, weil ich krank bin.", english: "I am staying home because I am sick." },
      { german: "Weil der Bus spät ist, nehme ich ein Taxi.", english: "Because the bus is late, I take a taxi." },
      { german: "Sie lernt viel, weil sie eine Prüfung hat.", english: "She studies a lot because she has an exam." },
    ],
    quiz: [
      { prompt: "Where is the verb in a weil-clause?", options: ["first", "second", "at the end", "missing"], correctIndex: 2, explanation: "Subordinate clauses send the finite verb to the end." },
      { prompt: "Choose the correct sentence.", options: ["Ich gehe, weil ich bin müde.", "Ich gehe, weil ich müde bin.", "Ich gehe, weil bin ich müde.", "Ich gehe, weil müde ich bin."], correctIndex: 1, explanation: "Verb-final: müde bin." },
    ],
    sentenceExercises: [
      { english: "I am staying home because I am sick.", acceptedAnswers: ["Ich bleibe zu Hause, weil ich krank bin."], explanation: "Verb-final weil-clause." },
      { english: "Because the bus is late, I take a taxi.", acceptedAnswers: ["Weil der Bus spät ist, nehme ich ein Taxi.", "Weil der Bus spaet ist, nehme ich ein Taxi."], explanation: "When the subordinate clause comes first, the main verb follows immediately." },
    ],
  },
  "relative-clauses": {
    explanationNote: "Relative clauses add information about a noun. The relative pronoun agrees with the noun it refers to, and the finite verb goes to the end of the relative clause.",
    examples: [
      { german: "Das ist der Kollege, den ich oft sehe.", english: "That is the colleague whom I often see." },
      { german: "Ich lese das Buch, das du empfohlen hast.", english: "I am reading the book that you recommended." },
      { german: "Die Stadt, in der ich wohne, ist ruhig.", english: "The city where I live is quiet." },
    ],
    quiz: [
      { prompt: "What happens to the verb in a relative clause?", options: ["It comes first", "It goes to the end", "It disappears", "It stays before the subject"], correctIndex: 1, explanation: "Relative clauses are subordinate clauses." },
      { prompt: "Choose: 'Das ist der Mann, ___ hier arbeitet.'", options: ["den", "der", "das", "dem"], correctIndex: 1, explanation: "Masculine nominative relative pronoun: der." },
    ],
    sentenceExercises: [
      { english: "That is the colleague whom I often see.", acceptedAnswers: ["Das ist der Kollege, den ich oft sehe."], explanation: "Masculine accusative relative pronoun: den." },
      { english: "The city where I live is quiet.", acceptedAnswers: ["Die Stadt, in der ich wohne, ist ruhig."], explanation: "Preposition + relative pronoun." },
    ],
  },
  "passive-voice": {
    explanationNote: "The passive is useful when the action matters more than the person doing it. German forms the process passive with werden + past participle.",
    examples: [
      { german: "Die Tür wird geschlossen.", english: "The door is being closed." },
      { german: "Der Antrag wurde gestern geprüft.", english: "The application was checked yesterday." },
      { german: "Hier wird viel gebaut.", english: "A lot is being built here." },
    ],
    quiz: [
      { prompt: "German process passive uses...", options: ["haben + infinitive", "werden + participle", "sein + zu", "machen + noun"], correctIndex: 1, explanation: "werden + Partizip II forms the passive." },
      { prompt: "Choose the passive sentence.", options: ["Anna schreibt den Brief.", "Der Brief wird geschrieben.", "Anna hat den Brief.", "Der Brief schreibt Anna."], correctIndex: 1, explanation: "The letter receives the action." },
    ],
    sentenceExercises: [
      { english: "The door is being closed.", acceptedAnswers: ["Die Tür wird geschlossen.", "Die Tuer wird geschlossen."], explanation: "werden + participle." },
      { english: "The application was checked yesterday.", acceptedAnswers: ["Der Antrag wurde gestern geprüft.", "Der Antrag wurde gestern geprueft."], explanation: "Past passive with wurde." },
    ],
  },
  "konjunktiv-ii-basics": {
    explanationNote: "Konjunktiv II helps you sound polite and talk about unreal situations. The most useful forms are hätte, wäre, könnte, and würde + infinitive.",
    examples: [
      { german: "Ich hätte gern einen Tee.", english: "I would like a tea." },
      { german: "Wenn ich reich wäre, würde ich reisen.", english: "If I were rich, I would travel." },
      { german: "Könntest du das wiederholen?", english: "Could you repeat that?" },
    ],
    quiz: [
      { prompt: "Which form is Konjunktiv II of haben?", options: ["hatte", "hätte", "habe", "haben"], correctIndex: 1, explanation: "haben → hätte." },
      { prompt: "Which request sounds most polite?", options: ["Gib mir Wasser.", "Kannst du Wasser?", "Könnten Sie mir Wasser geben?", "Du gibst Wasser."], correctIndex: 2, explanation: "'Könnten Sie...' is polite." },
    ],
    sentenceExercises: [
      { english: "I would like a tea.", acceptedAnswers: ["Ich hätte gern einen Tee.", "Ich haette gern einen Tee."], explanation: "'hätte gern' is common and polite." },
      { english: "Could you repeat that?", acceptedAnswers: ["Könntest du das wiederholen?", "Könnten Sie das wiederholen?", "Koenntest du das wiederholen?", "Koennten Sie das wiederholen?"], explanation: "Polite request with können in K2." },
    ],
  },
  "infinitive-clauses-zu": {
    explanationNote: "Infinitive clauses with 'zu' often express a goal, plan, or evaluation. They are common after expressions like 'es ist wichtig' and verbs like 'versuchen' or 'hoffen'.",
    examples: [
      { german: "Ich habe keine Zeit, lange zu warten.", english: "I do not have time to wait long." },
      { german: "Sie plant, Medizin zu studieren.", english: "She plans to study medicine." },
      { german: "Wir freuen uns, dich zu sehen.", english: "We are happy to see you." },
    ],
    quiz: [
      { prompt: "Which sentence is correct?", options: ["Ich muss zu gehen.", "Ich versuche zu gehen.", "Ich kann zu gehen.", "Ich will zu gehen."], correctIndex: 1, explanation: "'versuchen' takes zu; modals do not." },
      { prompt: "With separable verbs, where does 'zu' go?", options: ["before the prefix", "between prefix and stem", "after the verb", "nowhere"], correctIndex: 1, explanation: "aufstehen → aufzustehen." },
    ],
    sentenceExercises: [
      { english: "She plans to study medicine.", acceptedAnswers: ["Sie plant, Medizin zu studieren."], explanation: "planen + zu + infinitive." },
      { english: "We are happy to see you.", acceptedAnswers: ["Wir freuen uns, dich zu sehen.", "Wir freuen uns, Sie zu sehen."], explanation: "sich freuen + zu-clause." },
    ],
  },
  "word-order-tmp": {
    explanationNote: "Time-manner-place is a helpful default, not a prison. Use it to produce natural sentences when you are not emphasizing one element.",
    examples: [
      { german: "Ich arbeite morgen ruhig im Büro.", english: "I will work calmly in the office tomorrow." },
      { german: "Sie fährt am Montag mit dem Bus zur Universität.", english: "She goes to the university by bus on Monday." },
      { german: "Wir essen heute Abend mit Freunden im Restaurant.", english: "We are eating with friends at the restaurant this evening." },
    ],
    quiz: [
      { prompt: "Which order is the useful default?", options: ["place-manner-time", "time-manner-place", "manner-place-time", "place-time-manner"], correctIndex: 1, explanation: "Temporal, modal, local is the helpful default." },
      { prompt: "Choose the most natural sentence.", options: ["Ich fahre nach München morgen mit dem Zug.", "Ich fahre morgen mit dem Zug nach München.", "Ich mit dem Zug fahre morgen nach München.", "Nach München ich fahre morgen mit dem Zug."], correctIndex: 1, explanation: "Time, manner, place." },
    ],
    sentenceExercises: [
      { english: "I am going to Munich by train tomorrow.", acceptedAnswers: ["Ich fahre morgen mit dem Zug nach München.", "Ich fahre morgen mit dem Zug nach Muenchen."], explanation: "Time → manner → place." },
      { english: "We are eating with friends at the restaurant this evening.", acceptedAnswers: ["Wir essen heute Abend mit Freunden im Restaurant."], explanation: "Time before manner and place." },
    ],
  },
};

function uniqueBy<T>(items: T[], key: (item: T) => string): T[] {
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    const value = key(item);
    if (seen.has(value)) continue;
    seen.add(value);
    result.push(item);
  }
  return result;
}

function minimumFor(lesson: GrammarLesson) {
  return lesson.level === "A1" || lesson.level === "A2" || lesson.level === "B1"
    ? fallbackByLevel[lesson.level]
    : undefined;
}

export function enrichGrammarLesson(lesson: GrammarLesson): GrammarLesson {
  const fallback = minimumFor(lesson);
  if (!fallback) return lesson;
  const supplement = supplements[lesson.id] ?? {};
  const explanationNote = supplement.explanationNote ?? levelNotes[lesson.level];

  return {
    ...lesson,
    explanation: `${lesson.explanation}\n\nLearner note: ${explanationNote}`,
    rules: uniqueBy([...lesson.rules, ...(supplement.rules ?? []), ...fallback.rules], (rule) => rule),
    examples: uniqueBy([...lesson.examples, ...(supplement.examples ?? []), ...fallback.examples], (example) => example.german),
    commonMistakes: uniqueBy([...lesson.commonMistakes, ...(supplement.commonMistakes ?? []), ...fallback.commonMistakes], (mistake) => mistake),
    quiz: uniqueBy([...lesson.quiz, ...(supplement.quiz ?? []), ...fallback.quiz], (question) => question.prompt),
    sentenceExercises: uniqueBy(
      [...lesson.sentenceExercises, ...(supplement.sentenceExercises ?? []), ...fallback.sentenceExercises],
      (exercise) => exercise.english
    ),
  };
}
