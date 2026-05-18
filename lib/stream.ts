import {
  CreateLessonCallRequest,
  CreateLessonCallResponse,
  StartVisionAgentSessionRequest,
  StartVisionAgentSessionResponse,
  StopVisionAgentSessionRequest,
  StopVisionAgentSessionResponse,
  StreamTokenResponse,
} from "@/types/stream";

type ErrorResponse = {
  error?: string;
};

async function parseErrorMessage(response: Response) {
  try {
    const payload = (await response.json()) as ErrorResponse;
    return payload.error ?? "Something went wrong while contacting Stream.";
  } catch {
    return "Something went wrong while contacting Stream.";
  }
}

async function requestStreamJson<TResponse>(
  method: "DELETE" | "POST",
  path: string,
  token: string,
  body?: unknown,
) {
  const response = await fetch(path, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  return (await response.json()) as TResponse;
}

async function postStreamJson<TResponse>(
  path: string,
  token: string,
  body?: unknown,
) {
  return requestStreamJson<TResponse>("POST", path, token, body);
}

async function deleteStreamJson<TResponse>(
  path: string,
  token: string,
  body?: unknown,
) {
  return requestStreamJson<TResponse>("DELETE", path, token, body);
}

export function createLessonAudioCallSession(
  token: string,
  body: CreateLessonCallRequest,
) {
  return postStreamJson<CreateLessonCallResponse>("/api/stream/call", token, body);
}

export function fetchStreamUserToken(token: string) {
  return postStreamJson<StreamTokenResponse>("/api/stream/token", token);
}

export function startVisionAgentSession(
  token: string,
  body: StartVisionAgentSessionRequest,
) {
  return postStreamJson<StartVisionAgentSessionResponse>(
    "/api/vision-agent/session",
    token,
    body,
  );
}

export function stopVisionAgentSession(
  token: string,
  body: StopVisionAgentSessionRequest,
) {
  return deleteStreamJson<StopVisionAgentSessionResponse>(
    "/api/vision-agent/session",
    token,
    body,
  );
}
