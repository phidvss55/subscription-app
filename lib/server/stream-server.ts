import { createClerkClient } from "@clerk/backend";
import { StreamClient, UserRequest } from "@stream-io/node-sdk";

import { getLanguageByCode } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import {
  type LanguageCode,
  type LearningLanguage,
  type Lesson,
} from "@/types/learning";
import {
  type StreamLessonCallCustomData,
  type StreamLessonUser,
} from "@/types/stream";

export function getStreamApiKey() {
  const value = process.env.STREAM_API_KEY;

  if (!value) {
    throw new Error("Missing required environment variable: STREAM_API_KEY");
  }

  return value;
}

export function getVisionAgentUrl() {
  const value = process.env.VISION_AGENT_URL?.trim() || "http://localhost:8000";
  return value.replace(/\/$/, "");
}

export function getVisionAgentIdentity() {
  return {
    userId: process.env.VISION_AGENT_USER_ID?.trim() || "lingua-teacher",
    userName: process.env.VISION_AGENT_USER_NAME?.trim() || "Lingua Teacher",
  };
}

function getStreamApiSecret() {
  const value = process.env.STREAM_API_SECRET;

  if (!value) {
    throw new Error("Missing required environment variable: STREAM_API_SECRET");
  }

  return value;
}

function getClerkSecretKey() {
  const value = process.env.CLERK_SECRET_KEY;

  if (!value) {
    throw new Error("Missing required environment variable: CLERK_SECRET_KEY");
  }

  return value;
}

function getClerkPublishableKey() {
  const value = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

  if (!value) {
    throw new Error(
      "Missing required environment variable: EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY",
    );
  }

  return value;
}

function createServerClients() {
  const clerkClient = createClerkClient({
    publishableKey: getClerkPublishableKey(),
    secretKey: getClerkSecretKey(),
  });

  const streamClient = new StreamClient(getStreamApiKey(), getStreamApiSecret());

  return { clerkClient, streamClient };
}

function buildDisplayName(clerkUser: {
  firstName?: string | null;
  fullName?: string | null;
  imageUrl?: string;
  lastName?: string | null;
  primaryEmailAddress?: {
    emailAddress?: string | null;
  } | null;
  username?: string | null;
}) {
  const composedName = [clerkUser.firstName, clerkUser.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return (
    clerkUser.fullName?.trim() ||
    composedName ||
    clerkUser.username?.trim() ||
    clerkUser.primaryEmailAddress?.emailAddress?.trim() ||
    "Learner"
  );
}

export async function authenticateClerkUser(request: Request) {
  const { clerkClient, streamClient } = createServerClients();
  const requestState = await clerkClient.authenticateRequest(request, {
    acceptsToken: "session_token",
  });

  if (!requestState.isAuthenticated) {
    throw new Response(
      JSON.stringify({
        error: "You must be signed in to start a Stream lesson.",
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
        status: 401,
      },
    );
  }

  const auth = requestState.toAuth();
  const clerkUser = await clerkClient.users.getUser(auth.userId);

  return { auth, clerkUser, streamClient };
}

export async function getStreamLessonUser(request: Request) {
  const { clerkUser, streamClient } = await authenticateClerkUser(request);

  const streamUser: UserRequest = {
    custom: {
      clerkUserId: clerkUser.id,
    },
    id: clerkUser.id,
    image: clerkUser.imageUrl,
    language: "en",
    name: buildDisplayName(clerkUser),
    role: "user",
  };

  await streamClient.upsertUsers([streamUser]);

  const serializedUser: StreamLessonUser = {
    id: streamUser.id,
    image: streamUser.image,
    name: streamUser.name ?? "Learner",
  };

  return { clerkUser, streamClient, streamUser, user: serializedUser };
}

export function buildLessonCallId({
  lessonId,
  selectedLanguageCode,
  userId,
}: {
  lessonId: string;
  selectedLanguageCode: LanguageCode;
  userId: string;
}) {
  return ["lesson", selectedLanguageCode, lessonId, userId]
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-");
}

export function getLessonContext(
  lessonId: string,
  selectedLanguageCode?: LanguageCode | null,
) {
  const lesson = getLessonById(lessonId);

  if (!lesson) {
    throw new Response(
      JSON.stringify({
        error: "We couldn't find that lesson.",
      }),
      {
        headers: {
          "Content-Type": "application/json",
        },
        status: 404,
      },
    );
  }

  const resolvedLanguageCode = selectedLanguageCode ?? lesson.languageCode;
  const language = getLanguageByCode(resolvedLanguageCode);

  return {
    language,
    lesson,
    selectedLanguageCode: resolvedLanguageCode,
  };
}

export function buildLessonCallCustomData({
  clerkUserId,
  language,
  lesson,
  selectedLanguageCode,
}: {
  clerkUserId: string;
  language: LearningLanguage;
  lesson: Lesson;
  selectedLanguageCode: LanguageCode;
}): StreamLessonCallCustomData {
  const visionAgent = getVisionAgentIdentity();

  return {
    clerkUserId,
    experience: "audio-lesson",
    languageCode: selectedLanguageCode,
    languageName: language.name,
    lessonContext: {
      language: {
        code: selectedLanguageCode,
        flagEmoji: language.flagEmoji,
        name: language.name,
        nativeName: language.nativeName,
      },
      learnerSupportLanguage: "English",
      lesson: {
        aiTeacherPrompt: lesson.aiTeacherPrompt,
        description: lesson.description,
        estimatedMinutes: lesson.estimatedMinutes,
        goals: lesson.goals,
        id: lesson.id,
        phrases: lesson.phrases,
        title: lesson.title,
        vocabulary: lesson.vocabulary,
      },
    },
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    visionAgent: {
      status: "idle",
      userId: visionAgent.userId,
      userName: visionAgent.userName,
    },
  };
}

export function handleRouteError(error: unknown) {
  if (error instanceof Response) {
    return error;
  }

  const message =
    error instanceof Error ? error.message : "Unexpected Stream server error.";

  return Response.json(
    {
      error: message,
    },
    {
      status: 500,
    },
  );
}
