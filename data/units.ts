import { LanguageCode, LearningUnit } from "@/types/learning";

export const units: LearningUnit[] = [
  {
    id: "es-basics",
    languageCode: "es",
    order: 1,
    title: "Spanish Basics",
    description: "Learn greetings, polite words, and simple introductions.",
    theme: "Meet your first Spanish-speaking friend.",
    icon: "sunny-outline",
    lessonIds: ["es-greetings", "es-introductions"],
  },
  {
    id: "fr-basics",
    languageCode: "fr",
    order: 1,
    title: "French Basics",
    description: "Start with polite phrases and everyday introductions.",
    theme: "Say hello with confidence in French.",
    icon: "cafe-outline",
    lessonIds: ["fr-greetings", "fr-introductions"],
  },
  {
    id: "ja-basics",
    languageCode: "ja",
    order: 1,
    title: "Japanese Basics",
    description: "Practice polite greetings and basic self-introductions.",
    theme: "Build confidence with your first Japanese phrases.",
    icon: "sparkles-outline",
    lessonIds: ["ja-greetings", "ja-introductions"],
  },
];

export function getUnitsForLanguage(languageCode: LanguageCode) {
  return units
    .filter((unit) => unit.languageCode === languageCode)
    .sort((left, right) => left.order - right.order);
}
