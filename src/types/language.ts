export type LanguageCode = "de" | "es" | "fr" | "it" | "tr";

export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1";

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  enabled: boolean;
}

export const CEFR_LEVELS: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1"];
