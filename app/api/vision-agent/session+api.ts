import {
  getStreamLessonUser,
  getVisionAgentIdentity,
  getVisionAgentUrl,
  handleRouteError,
} from "@/lib/server/stream-server";
import {
  type StartVisionAgentSessionRequest,
  type StopVisionAgentSessionRequest,
} from "@/types/stream";

type VisionAgentApiErrorResponse = {
  detail?: string;
  error?: string;
};

async function parseVisionAgentError(response: Response, fallbackMessage: string) {
  try {
    const payload = (await response.json()) as VisionAgentApiErrorResponse;
    return payload.detail ?? payload.error ?? fallbackMessage;
  } catch {
    return fallbackMessage;
  }
}

async function getAuthorizedLessonCall(
  request: Request,
  callId: string,
  callType: "default",
) {
  const { clerkUser, streamClient } = await getStreamLessonUser(request);
  const call = streamClient.video.call(callType, callId);
  const response = await call.get();
  const ownerId = response.call.custom?.clerkUserId;

  if (ownerId !== clerkUser.id) {
    throw Response.json(
      {
        error: "You do not have access to control that lesson agent.",
      },
      {
        status: 403,
      },
    );
  }

  return {
    call,
    streamClient,
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as StartVisionAgentSessionRequest;

    if (!body.callId || !body.callType) {
      return Response.json(
        {
          error: "A call id and call type are required to start the lesson agent.",
        },
        {
          status: 400,
        },
      );
    }

    const { call, streamClient } = await getAuthorizedLessonCall(
      request,
      body.callId,
      body.callType,
    );
    const visionAgent = getVisionAgentIdentity();

    await streamClient.upsertUsers([
      {
        id: visionAgent.userId,
        language: "en",
        name: visionAgent.userName,
        role: "admin",
      },
    ]);
    await call.updateCallMembers({
      update_members: [{ role: "admin", user_id: visionAgent.userId }],
    });
    await call.goLive();

    const response = await fetch(
      `${getVisionAgentUrl()}/calls/${encodeURIComponent(body.callId)}/sessions`,
      {
        body: JSON.stringify({
          call_type: body.callType,
        }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      },
    );

    if (!response.ok) {
      throw new Error(
        await parseVisionAgentError(
          response,
          "We couldn't start the AI teacher right now.",
        ),
      );
    }

    const payload = (await response.json()) as {
      call_id: string;
      session_id: string;
      session_started_at: string;
    };

    return Response.json({
      agentUserId: visionAgent.userId,
      agentUserName: visionAgent.userName,
      callId: payload.call_id,
      callType: body.callType,
      sessionId: payload.session_id,
      sessionStartedAt: payload.session_started_at,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const body = (await request.json()) as StopVisionAgentSessionRequest;

    if (!body.callId || !body.callType || !body.sessionId) {
      return Response.json(
        {
          error:
            "A call id, call type, and session id are required to stop the lesson agent.",
        },
        {
          status: 400,
        },
      );
    }

    const { call } = await getAuthorizedLessonCall(
      request,
      body.callId,
      body.callType,
    );
    const visionAgent = getVisionAgentIdentity();

    const response = await fetch(
      `${getVisionAgentUrl()}/calls/${encodeURIComponent(body.callId)}/sessions/${encodeURIComponent(body.sessionId)}`,
      {
        method: "DELETE",
      },
    );

    if (!response.ok && response.status !== 404) {
      throw new Error(
        await parseVisionAgentError(
          response,
          "We couldn't stop the AI teacher cleanly.",
        ),
      );
    }

    try {
      await call.stopLive();
    } catch {
      // Ignore cleanup failures if the call was already no longer live.
    }

    try {
      await call.updateCallMembers({
        remove_members: [visionAgent.userId],
      });
    } catch {
      // Ignore cleanup failures if the agent member was already removed.
    }

    return Response.json({
      callId: body.callId,
      callType: body.callType,
      sessionId: body.sessionId,
      stopped: true,
    });
  } catch (error) {
    return handleRouteError(error);
  }
}
