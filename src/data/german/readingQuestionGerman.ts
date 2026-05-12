import type { ComprehensionQuestion } from "@/types/reading";

export const GERMAN_READING_QUESTIONS: Record<string, ComprehensionQuestion[]> = {
  "apartment-hunt": [
    { question: "Was sucht die Person?", options: ["Eine Wohnung", "Ein Ticket", "Einen Kurs"], correctIndex: 0 },
    { question: "Was ist wichtig?", options: ["Ein Balkon", "Ein Auto", "Ein Hund"], correctIndex: 0 },
  ],
  "weekend-plans": [
    { question: "Was planen die Personen?", options: ["Ein Wochenende", "Einen Umzug", "Eine Prüfung"], correctIndex: 0 },
    { question: "Was machen sie vielleicht?", options: ["Sie treffen Freunde", "Sie kaufen Brot", "Sie gehen zum Arzt"], correctIndex: 0 },
  ],
  "letter-to-friend": [
    { question: "An wen ist der Brief?", options: ["An einen Freund", "An eine Firma", "An die Polizei"], correctIndex: 0 },
    { question: "Was erzählt die Person?", options: ["Neuigkeiten aus dem Alltag", "Eine technische Anleitung", "Eine Rechnung"], correctIndex: 0 },
  ],
  "city-guide": [
    { question: "Worum geht es im Text?", options: ["Um eine Stadt", "Um eine Krankheit", "Um eine App"], correctIndex: 0 },
    { question: "Für wen ist der Text nützlich?", options: ["Für Besucher", "Für Verkäufer", "Für Kinder im Kindergarten"], correctIndex: 0 },
  ],
  "berlin-news": [
    { question: "Worüber berichtet der Text?", options: ["Über Berlin", "Über ein Café", "Über eine Familie"], correctIndex: 0 },
    { question: "Welchen Stil hat der Text?", options: ["Nachrichtenstil", "Dialog", "Einkaufsliste"], correctIndex: 0 },
  ],
  "work-email": [
    { question: "Was ist die Textsorte?", options: ["Eine E-Mail", "Ein Märchen", "Ein Fahrplan"], correctIndex: 0 },
    { question: "Worum geht es hauptsächlich?", options: ["Um Arbeit", "Um Urlaub am Meer", "Um ein Rezept"], correctIndex: 0 },
  ],
  "german-habits": [
    { question: "Worum geht es im Artikel?", options: ["Um Gewohnheiten in Deutschland", "Um Technik", "Um eine Wohnung"], correctIndex: 0 },
    { question: "Was erklärt der Text?", options: ["Kulturelle Alltagssituationen", "Nur Grammatikregeln", "Eine Zugverbindung"], correctIndex: 0 },
  ],
  "study-technology": [
    { question: "Wofür benutzen viele Studierende Apps?", options: ["Für Vokabeln und Planung", "Nur zum Kochen", "Nur zum Einkaufen"], correctIndex: 0 },
    { question: "Was ersetzen Apps nicht?", options: ["Regelmäßiges Sprechen", "Einen Kalender", "Vokabelkarten"], correctIndex: 0 },
  ],
  "a2-doctor-appointment": [
    { question: "Wohin geht die Person?", options: ["Zum Arzt", "Zum Bahnhof", "Zum Supermarkt"], correctIndex: 0 },
    { question: "Warum ist der Termin wichtig?", options: ["Die Person hat ein Problem mit der Gesundheit", "Die Person sucht eine Wohnung", "Die Person lernt kochen"], correctIndex: 0 },
  ],
  "a2-moving-apartment": [
    { question: "Was passiert im Text?", options: ["Jemand zieht um", "Jemand kauft ein Ticket", "Jemand schreibt eine Prüfung"], correctIndex: 0 },
    { question: "Was braucht man beim Umzug?", options: ["Hilfe und Kartons", "Nur Kaffee", "Einen Arzttermin"], correctIndex: 0 },
  ],
  "a2-lost-id": [
    { question: "Was hat die Person verloren?", options: ["Einen Ausweis", "Eine Wohnung", "Einen Kuchen"], correctIndex: 0 },
    { question: "Was muss die Person machen?", options: ["Das Problem melden", "Eine Suppe kochen", "Fußball spielen"], correctIndex: 0 },
  ],
  "a2-cooking-evening": [
    { question: "Was machen die Personen?", options: ["Sie kochen zusammen", "Sie fahren Zug", "Sie besuchen eine Behörde"], correctIndex: 0 },
    { question: "Worum geht es im Text?", options: ["Um einen Abend mit Essen", "Um Datenschutz", "Um eine Wohnungssuche"], correctIndex: 0 },
  ],
  "b1-university-project": [
    { question: "Worum geht es im Text?", options: ["Um ein Universitätsprojekt", "Um einen Arzttermin", "Um Einkaufen"], correctIndex: 0 },
    { question: "Was müssen die Studierenden wahrscheinlich tun?", options: ["Zusammen planen und arbeiten", "Nur schlafen", "Eine Wohnung kaufen"], correctIndex: 0 },
  ],
  "b1-remote-work": [
    { question: "Welches Thema hat der Text?", options: ["Arbeit im Homeoffice", "Essen im Café", "Reisen mit Kindern"], correctIndex: 0 },
    { question: "Was ist bei Remote-Arbeit wichtig?", options: ["Organisation und Kommunikation", "Nur Musik", "Nur Bargeld"], correctIndex: 0 },
  ],
  "b1-app-privacy": [
    { question: "Worum geht es im Text?", options: ["Um Apps und Datenschutz", "Um Fußball", "Um das Wetter"], correctIndex: 0 },
    { question: "Was sollen Nutzer beachten?", options: ["Ihre Daten", "Nur die Farbe der App", "Den Zugfahrplan"], correctIndex: 0 },
  ],
  "b1-neighborhood-festival": [
    { question: "Was findet statt?", options: ["Ein Nachbarschaftsfest", "Ein Arzttermin", "Eine Vorlesung"], correctIndex: 0 },
    { question: "Wer kann beim Fest zusammenkommen?", options: ["Menschen aus der Nachbarschaft", "Nur Touristen im Zug", "Nur Verkäufer"], correctIndex: 0 },
  ],
};
