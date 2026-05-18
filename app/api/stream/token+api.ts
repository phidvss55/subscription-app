import {
  getStreamApiKey,
  getStreamLessonUser,
  handleRouteError,
} from "@/lib/server/stream-server";

export async function POST(request: Request) {
  try {
    const { streamClient, streamUser, user } = await getStreamLessonUser(request);
    const token = streamClient.generateUserToken({
      user_id: streamUser.id,
      validity_in_seconds: 60 * 60,
    });

    return Response.json({
      apiKey: getStreamApiKey(),
      token,
      user,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
