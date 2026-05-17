export type LanguageCode = "es" | "fr" | "ja";

export type DifficultyLevel = "beginner";

export type LessonGoal = {
  id: string;
  text: string;
};

export type VocabularyItem = {
  id: string;
  word: string;
  translation: string;
  pronunciation?: string;
  example: string;
};

export type PhraseItem = {
  id: string;
  text: string;
  translation: string;
  pronunciation?: string;
  usageTip?: string;
};

export type ActivityType =
  | "flashcards"
  | "word-bank"
  | "listen-and-repeat"
  | "speak"
  | "chat";

export type LessonActivity = {
  id: string;
  type: ActivityType;
  title: string;
  instructions: string;
  prompt: string;
  focus: "vocabulary" | "phrases" | "listening" | "speaking" | "conversation";
  targetVocabularyIds?: string[];
  targetPhraseIds?: string[];
  sampleAnswer?: string;
};

export type AITeacherPrompt = {
  systemPrompt: string;
  openingLine: string;
  speakingChallenge: string;
  correctionStyle: string;
  celebrationLine: string;
};

export type LearningLanguage = {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flagEmoji: string;
  learnerCount: string;
  accentColor: string;
  difficulty: DifficultyLevel;
  description: string;
};

export type LearningUnit = {
  id: string;
  languageCode: LanguageCode;
  order: number;
  title: string;
  description: string;
  theme: string;
  icon: string;
  lessonIds: string[];
};

export type Lesson = {
  id: string;
  unitId: string;
  languageCode: LanguageCode;
  order: number;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  xpReward: number;
  goals: LessonGoal[];
  vocabulary: VocabularyItem[];
  phrases: PhraseItem[];
  activities: LessonActivity[];
  aiTeacherPrompt: AITeacherPrompt;
};
