import {
  type AITeacherPrompt,
  type LanguageCode,
  type LessonGoal,
  type PhraseItem,
  type VocabularyItem,
} from "@/types/learning";

export type StreamLessonUser = {
  id: string;
  image?: string;
  name: string;
};

export type VisionAgentStatus = "idle" | "connecting" | "connected" | "failed";

export type StreamLessonLanguageContext = {
  code: LanguageCode;
  flagEmoji: string;
  name: string;
  nativeName: string;
};

export type StreamLessonSummary = {
  aiTeacherPrompt: AITeacherPrompt;
  description: string;
  estimatedMinutes: number;
  goals: LessonGoal[];
  id: string;
  phrases: PhraseItem[];
  title: string;
  vocabulary: VocabularyItem[];
};

export type StreamLessonContext = {
  language: StreamLessonLanguageContext;
  learnerSupportLanguage: "English";
  lesson: StreamLessonSummary;
};

export type StreamLessonCallCustomData = {
  clerkUserId: string;
  experience: "audio-lesson";
  languageCode: LanguageCode;
  languageName: string;
  lessonContext: StreamLessonContext;
  lessonId: string;
  lessonTitle: string;
  visionAgent: {
    status: VisionAgentStatus;
    userId: string;
    userName: string;
  };
};

export type CreateLessonCallRequest = {
  lessonId: string;
  selectedLanguageCode?: LanguageCode | null;
};

export type CreateLessonCallResponse = {
  apiKey: string;
  callCid: string;
  callId: string;
  callType: "default";
  created: boolean;
  languageName: string;
  lessonTitle: string;
  user: StreamLessonUser;
};

export type StreamTokenResponse = {
  apiKey: string;
  token: string;
  user: StreamLessonUser;
};

export type StartVisionAgentSessionRequest = {
  callId: string;
  callType: "default";
};

export type StartVisionAgentSessionResponse = {
  agentUserId: string;
  agentUserName: string;
  callId: string;
  callType: "default";
  sessionId: string;
  sessionStartedAt: string;
};

export type StopVisionAgentSessionRequest = {
  callId: string;
  callType: "default";
  sessionId: string;
};

export type StopVisionAgentSessionResponse = {
  callId: string;
  callType: "default";
  sessionId: string;
  stopped: true;
};
