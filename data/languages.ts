import { LanguageCode, LearningLanguage } from "@/types/learning";

export const languages: LearningLanguage[] = [
  {
    code: "es",
    name: "Spanish",
    nativeName: "Espanol",
    flagEmoji: "🇪🇸",
    learnerCount: "28.4M",
    accentColor: "#F97316",
    difficulty: "beginner",
    description: "Warm, practical beginner lessons for greetings and daily conversation.",
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Francais",
    flagEmoji: "🇫🇷",
    learnerCount: "19.4M",
    accentColor: "#2563EB",
    difficulty: "beginner",
    description: "Friendly starter lessons focused on simple travel and social phrases.",
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "Nihongo",
    flagEmoji: "🇯🇵",
    learnerCount: "12.7M",
    accentColor: "#E11D48",
    difficulty: "beginner",
    description: "Short beginner lessons that introduce polite phrases and self-introductions.",
  },
];

export const languagesByCode: Record<LanguageCode, LearningLanguage> = {
  es: languages[0],
  fr: languages[1],
  ja: languages[2],
};

export function getLanguageByCode(code: LanguageCode) {
  return languagesByCode[code];
}
