import {
  buildLessonCallId,
  buildLessonCallCustomData,
  getLessonContext,
  getStreamApiKey,
  getStreamLessonUser,
  handleRouteError,
} from "@/lib/server/stream-server";

import { CreateLessonCallRequest } from "@/types/stream";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateLessonCallRequest;

    if (!body.lessonId) {
      return Response.json(
        {
          error: "A lesson id is required to start the audio lesson.",
        },
        {
          status: 400,
        },
      );
    }

    const { lesson, language, selectedLanguageCode } = getLessonContext(
      body.lessonId,
      body.selectedLanguageCode,
    );
    const { clerkUser, streamClient, streamUser, user } =
      await getStreamLessonUser(request);

    const callType = "default" as const;
    const callId = buildLessonCallId({
      lessonId: lesson.id,
      selectedLanguageCode,
      userId: streamUser.id,
    });
    const call = streamClient.video.call(callType, callId);
    const customData = buildLessonCallCustomData({
      clerkUserId: clerkUser.id,
      language,
      lesson,
      selectedLanguageCode,
    });
    const response = await call.getOrCreate({
      data: {
        created_by_id: streamUser.id,
        custom: customData,
        members: [{ role: "admin", user_id: streamUser.id }],
        video: false,
      },
    });
    await call.update({
      custom: customData,
    });
    await call.updateCallMembers({
      update_members: [{ role: "admin", user_id: streamUser.id }],
    });

    return Response.json({
      apiKey: getStreamApiKey(),
      callCid: response.call.cid,
      callId,
      callType,
      created: response.created,
      languageName: language.name,
      lessonTitle: lesson.title,
      user,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
