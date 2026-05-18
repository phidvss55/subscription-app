import { LanguageCode, LearningUnit } from "@/types/learning";

export const units: LearningUnit[] = [
  {
    id: "es-basics",
    languageCode: "es",
    order: 3,
    title: "At the Cafe",
    description:
      "Move from greetings to practical Spanish conversations for daily life.",
    theme: "Order confidently, ask for help, and chat with new friends.",
    icon: "cafe-outline",
    lessonIds: [
      "es-greetings",
      "es-daily-life",
      "es-cafe",
      "es-travel",
      "es-shopping",
      "es-family",
    ],
  },
  {
    id: "fr-basics",
    languageCode: "fr",
    order: 3,
    title: "Au Cafe",
    description:
      "Build everyday French confidence through travel, shopping, and cafe scenes.",
    theme: "Practice warm French phrases you can use right away.",
    icon: "cafe-outline",
    lessonIds: [
      "fr-greetings",
      "fr-daily-life",
      "fr-cafe",
      "fr-travel",
      "fr-shopping",
      "fr-family",
    ],
  },
  {
    id: "ja-basics",
    languageCode: "ja",
    order: 3,
    title: "Cafe Practice",
    description:
      "Learn polite Japanese for introductions, simple errands, and friendly chats.",
    theme: "Use short, useful phrases for daily beginner moments.",
    icon: "cafe-outline",
    lessonIds: [
      "ja-greetings",
      "ja-daily-life",
      "ja-cafe",
      "ja-travel",
      "ja-shopping",
      "ja-family",
    ],
  },
];

export function getUnitsForLanguage(languageCode: LanguageCode) {
  return units
    .filter((unit) => unit.languageCode === languageCode)
    .sort((left, right) => left.order - right.order);
}
