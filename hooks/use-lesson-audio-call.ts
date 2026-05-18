import { useAuth, useUser } from "@clerk/expo";
import { useEffect, useRef, useState } from "react";

import {
  createLessonAudioCallSession,
  fetchStreamUserToken,
  startVisionAgentSession,
  stopVisionAgentSession,
} from "@/lib/stream";
import {
  getStreamVideoSdk,
  getStreamVideoUnavailableMessage,
  isStreamVideoSupported,
  type StreamVideoSdk,
} from "@/lib/stream-video-runtime";
import { LanguageCode, Lesson } from "@/types/learning";
import {
  CreateLessonCallResponse,
  VisionAgentStatus,
} from "@/types/stream";
import type {
  Call,
  StreamVideoClient,
} from "@stream-io/video-react-native-sdk";

type LessonAudioCallStatus =
  | "idle"
  | "loading"
  | "connecting"
  | "joined"
  | "ended"
  | "error"
  | "unsupported";

type UseLessonAudioCallOptions = {
  lesson: Lesson;
  selectedLanguageCode: LanguageCode | null;
};

async function disconnectLessonCall(
  activeCall: Call | null,
  activeClient: StreamVideoClient | null,
) {
  if (activeCall) {
    try {
      await activeCall.leave();
    } catch {
      // Ignore cleanup failures during route transitions.
    }
  }

  if (activeClient) {
    try {
      await activeClient.disconnectUser();
    } catch {
      // Ignore cleanup failures during route transitions.
    }
  }
}

function getCallErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "We couldn't connect the audio lesson right now.";
}

export function useLessonAudioCall({
  lesson,
  selectedLanguageCode,
}: UseLessonAudioCallOptions) {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const streamVideoSupported = isStreamVideoSupported();
  const [client, setClient] = useState<StreamVideoClient | null>(null);
  const [call, setCall] = useState<Call | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [agentErrorMessage, setAgentErrorMessage] = useState<string | null>(null);
  const [agentStatus, setAgentStatus] = useState<VisionAgentStatus>("idle");
  const [sdk, setSdk] = useState<StreamVideoSdk | null>(() =>
    streamVideoSupported ? getStreamVideoSdk() : null,
  );
  const [session, setSession] = useState<CreateLessonCallResponse | null>(null);
  const [status, setStatus] = useState<LessonAudioCallStatus>(
    streamVideoSupported ? "idle" : "unsupported",
  );
  const clientRef = useRef<StreamVideoClient | null>(null);
  const callRef = useRef<Call | null>(null);
  const sessionRef = useRef<CreateLessonCallResponse | null>(null);
  const agentSessionIdRef = useRef<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      void cleanupCurrentConnection();
    };
  }, []);

  async function stopAgentSessionSafely(
    activeSession: CreateLessonCallResponse | null,
    activeAgentSessionId: string | null,
  ) {
    if (!activeSession || !activeAgentSessionId || !isSignedIn) {
      return;
    }

    try {
      const clerkToken = await loadClerkToken();
      await stopVisionAgentSession(clerkToken, {
        callId: activeSession.callId,
        callType: activeSession.callType,
        sessionId: activeAgentSessionId,
      });
    } catch {
      // Ignore agent cleanup failures during route transitions.
    }
  }

  async function cleanupCurrentConnection() {
    const activeCall = callRef.current;
    const activeClient = clientRef.current;
    const activeSession = sessionRef.current;
    const activeAgentSessionId = agentSessionIdRef.current;

    callRef.current = null;
    clientRef.current = null;
    sessionRef.current = null;
    agentSessionIdRef.current = null;

    if (isMountedRef.current) {
      setCall(null);
      setClient(null);
      setSession(null);
      setAgentErrorMessage(null);
      setAgentStatus("idle");
    }

    await stopAgentSessionSafely(activeSession, activeAgentSessionId);
    await disconnectLessonCall(activeCall, activeClient);
  }

  async function loadClerkToken() {
    const clerkToken = await getToken();

    if (!clerkToken) {
      throw new Error("Your session expired. Sign in again to start the lesson.");
    }

    return clerkToken;
  }

  async function startCall() {
    if (!isLoaded) {
      return;
    }

    if (!streamVideoSupported) {
      setErrorMessage(getStreamVideoUnavailableMessage());
      setStatus("unsupported");
      return;
    }

    if (!isSignedIn) {
      setErrorMessage("Sign in to start the Stream audio lesson.");
      setStatus("error");
      return;
    }

    setErrorMessage(null);
    setStatus("loading");

    let nextCall: Call | null = null;
    let nextClient: StreamVideoClient | null = null;
    let nextSession: CreateLessonCallResponse | null = null;
    let nextAgentSessionId: string | null = null;

    try {
      await cleanupCurrentConnection();

      const clerkToken = await loadClerkToken();
      nextSession = await createLessonAudioCallSession(clerkToken, {
        lessonId: lesson.id,
        selectedLanguageCode,
      });
      const tokenProvider = async () => {
        const refreshedClerkToken = await loadClerkToken();
        const tokenResponse = await fetchStreamUserToken(refreshedClerkToken);
        return tokenResponse.token;
      };
      const streamVideoSdk = getStreamVideoSdk();

      if (!streamVideoSdk) {
        throw new Error(getStreamVideoUnavailableMessage());
      }

      nextClient = streamVideoSdk.StreamVideoClient.getOrCreateInstance({
        apiKey: nextSession.apiKey,
        tokenProvider,
        user: nextSession.user,
      });
      nextCall = nextClient.call(nextSession.callType, nextSession.callId, {
        reuseInstance: true,
      });

      clientRef.current = nextClient;
      callRef.current = nextCall;
      sessionRef.current = nextSession;

      if (isMountedRef.current) {
        setClient(nextClient);
        setCall(nextCall);
        setSdk(streamVideoSdk);
        setSession(nextSession);
        setStatus("connecting");
      }

      await nextCall.get();
      streamVideoSdk.callManager.start({
        audioRole: "communicator",
        deviceEndpointType: "speaker",
      });
      await nextCall.join();

      if (!isMountedRef.current || callRef.current !== nextCall) {
        await disconnectLessonCall(nextCall, nextClient);
        return;
      }

      if (isMountedRef.current) {
        setStatus("joined");
        setAgentErrorMessage(null);
        setAgentStatus("connecting");
      }

      try {
        const agentSession = await startVisionAgentSession(clerkToken, {
          callId: nextSession.callId,
          callType: nextSession.callType,
        });

        nextAgentSessionId = agentSession.sessionId;

        if (!isMountedRef.current || callRef.current !== nextCall) {
          await stopAgentSessionSafely(nextSession, nextAgentSessionId);
          await disconnectLessonCall(nextCall, nextClient);
          return;
        }

        agentSessionIdRef.current = nextAgentSessionId;

        if (isMountedRef.current) {
          setAgentStatus("connected");
        }
      } catch (agentError) {
        if (isMountedRef.current && callRef.current === nextCall) {
          setAgentErrorMessage(getCallErrorMessage(agentError));
          setAgentStatus("failed");
        }
      }
    } catch (error) {
      await stopAgentSessionSafely(nextSession, nextAgentSessionId);
      await disconnectLessonCall(nextCall, nextClient);

      clientRef.current = null;
      callRef.current = null;
      sessionRef.current = null;
      agentSessionIdRef.current = null;

      if (isMountedRef.current) {
        setCall(null);
        setClient(null);
        setSdk(streamVideoSupported ? getStreamVideoSdk() : null);
        setSession(null);
        setAgentErrorMessage(null);
        setAgentStatus("idle");
        setErrorMessage(getCallErrorMessage(error));
        setStatus("error");
      }
    }
  }

  async function endCall() {
    await cleanupCurrentConnection();

    if (isMountedRef.current) {
      setAgentErrorMessage(null);
      setErrorMessage(null);
      setStatus("ended");
    }
  }

  const learnerName =
    user?.fullName?.trim() ||
    user?.primaryEmailAddress?.emailAddress ||
    session?.user.name ||
    "Learner";

  return {
    agentErrorMessage,
    agentStatus,
    call,
    client,
    endCall,
    errorMessage,
    isAuthReady: isLoaded,
    isSignedIn,
    learnerName,
    session,
    sdk,
    startCall,
    status,
    streamVideoSupported,
  };
}
