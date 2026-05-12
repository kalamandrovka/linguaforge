import type { Language } from "@/types/language";

export const LANGUAGES: Language[] = [
  { code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪", enabled: true },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", enabled: false },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", enabled: false },
  { code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹", enabled: false },
  { code: "tr", name: "Turkish", nativeName: "Türkçe", flag: "🇹🇷", enabled: false },
];

export function getLanguage(code: string) {
  return LANGUAGES.find((l) => l.code === code);
}
