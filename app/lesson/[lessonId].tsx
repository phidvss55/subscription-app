import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Href, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { getLessonBackdrop, images } from "@/constants/images";
import { getLanguageByCode } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { useLessonAudioCall } from "@/hooks/use-lesson-audio-call";
import { useLanguageStore } from "@/store/language-store";
import { colors } from "@/theme";

type LessonMetric = {
  color: string;
  label: string;
  value: string;
};

type AudioControlButtonProps = {
  color?: string;
  disabled?: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  isActive?: boolean;
  label: string;
  onPress: () => void;
  variant?: "danger" | "default";
};

type LessonCallUiModel = {
  actionLabel: string;
  detailText: string;
  endButtonLabel: string;
  indicatorColor: string;
  isJoined: boolean;
  isMicEnabled: boolean;
  isPrimaryDisabled: boolean;
  participantLabel: string;
  statusLabel: string;
  title: string;
  userInfo: string;
};

type LessonAgentUiModel = {
  detailText: string;
  indicatorColor: string;
  statusLabel: string;
  title: string;
};

type LessonContentProps = {
  agentUi: LessonAgentUiModel;
  callUi: LessonCallUiModel;
  featuredPhraseText: string;
  featuredPhraseTranslation: string;
  highlightedPhrases: {
    id: string;
    text: string;
  }[];
  isPreviewVisible: boolean;
  lessonHeaderLabel: string;
  lessonDescription: string;
  lessonEstimatedMinutes: number;
  lessonFeedbackLine: string;
  lessonGoal: string;
  lessonMetrics: LessonMetric[];
  lessonOrder: number;
  lessonStatusLine: string;
  lessonSubtitle: string;
  lessonTitle: string;
  onBottomTabPress: (href: Href) => void;
  onCallActionPress: () => void;
  onEndCallPress: () => void;
  onMutePress: () => Promise<void> | void;
  onPreviewPress: () => void;
  onSubtitlesPress: () => void;
  onBackPress: () => void;
  stageHeight: number;
  subtitlesEnabled: boolean;
  teacherCue: string;
};

type ConnectedLessonContentProps = Omit<
  LessonContentProps,
  "agentUi" | "callUi" | "onMutePress"
> & {
  controller: ReturnType<typeof useLessonAudioCall>;
};

type DisconnectedLessonContentProps = Omit<
  LessonContentProps,
  "agentUi" | "callUi" | "onMutePress"
> & {
  controller: ReturnType<typeof useLessonAudioCall>;
};

type CallUiStateOptions = {
  callingState?:
    | "unknown"
    | "idle"
    | "ringing"
    | "joining"
    | "joined"
    | "left"
    | "reconnecting"
    | "migrating"
    | "reconnecting-failed"
    | "offline";
  errorMessage?: string | null;
  isMuted?: boolean;
  isMutePending?: boolean;
  isSpeakingWhileMuted?: boolean;
  learnerName: string;
  participantCount?: number;
  status: ReturnType<typeof useLessonAudioCall>["status"];
};

type AgentUiStateOptions = {
  errorMessage?: string | null;
  status: ReturnType<typeof useLessonAudioCall>["agentStatus"];
};

function AudioControlButton({
  color,
  disabled = false,
  icon,
  isActive = false,
  label,
  onPress,
  variant = "default",
}: AudioControlButtonProps) {
  const iconColor =
    variant === "danger"
      ? "#FFFFFF"
      : isActive
        ? colors.brandDeepPurple
        : (color ?? colors.textPrimary);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      disabled={disabled}
      onPress={onPress}
      style={disabled ? styles.disabledButton : undefined}
      className="items-center gap-2"
    >
      <View
        style={[
          styles.controlButton,
          variant === "danger"
            ? styles.endCallButton
            : isActive
              ? styles.activeControlButton
              : null,
        ]}
      >
        <Ionicons
          name={icon}
          size={variant === "danger" ? 28 : 29}
          color={iconColor}
        />
      </View>

      <Text
        className={`font-poppins-medium text-[13px] leading-[17px] ${
          variant === "danger" ? "text-[#7C7F93]" : "text-text-secondary"
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function FeedbackMetric({ color, label, value }: LessonMetric) {
  return (
    <View className="flex-1 items-center px-2">
      <Text className="font-poppins-medium text-[13px] leading-[18px] text-text-primary">
        {label}
      </Text>
      <Text
        style={{ color }}
        className="mt-2 font-poppins-semibold text-[14px] leading-[18px]"
      >
        {value}
      </Text>
    </View>
  );
}

function LessonTabButton({
  href,
  icon,
  isActive = false,
  label,
  onPress,
}: {
  href: Href;
  icon: keyof typeof Ionicons.glyphMap;
  isActive?: boolean;
  label: string;
  onPress: (href: Href) => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress(href)}
      className="flex-1 items-center justify-center py-2"
    >
      <Ionicons
        name={icon}
        size={28}
        color={isActive ? colors.brandDeepPurple : "#697493"}
      />
      <Text
        className={`mt-2 font-poppins-medium text-[12px] leading-[16px] ${
          isActive ? "text-lingua-deep-purple" : "text-[#697493]"
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function buildLessonCallUi({
  callingState,
  errorMessage,
  isMuted = false,
  isMutePending = false,
  isSpeakingWhileMuted = false,
  learnerName,
  participantCount = 0,
  status,
}: CallUiStateOptions): LessonCallUiModel {
  const userInfo = `Signed in as ${learnerName}`;
  const participantLabel =
    participantCount > 1
      ? `${participantCount} people are in this lesson room.`
      : "This is your personal lesson room.";

  if (status === "loading") {
    return {
      actionLabel: "Preparing...",
      detailText: "Creating your private Stream lesson room.",
      endButtonLabel: "Back",
      indicatorColor: colors.info,
      isJoined: false,
      isMicEnabled: false,
      isPrimaryDisabled: true,
      participantLabel: "We will connect your audio session in a moment.",
      statusLabel: "Loading",
      title: "Preparing audio lesson",
      userInfo,
    };
  }

  if (
    status === "connecting" ||
    callingState === "joining" ||
    callingState === "reconnecting" ||
    callingState === "migrating"
  ) {
    return {
      actionLabel: "Connecting...",
      detailText: "Joining the Stream audio room for this lesson.",
      endButtonLabel: "End Call",
      indicatorColor: colors.info,
      isJoined: false,
      isMicEnabled: false,
      isPrimaryDisabled: true,
      participantLabel:
        "Your microphone will be ready once the room finishes connecting.",
      statusLabel: "Connecting",
      title: "Connecting to Stream",
      userInfo,
    };
  }

  if (
    status === "error" ||
    callingState === "reconnecting-failed" ||
    callingState === "offline"
  ) {
    return {
      actionLabel: "Try Again",
      detailText:
        errorMessage ??
        "We couldn't keep the Stream audio lesson connected. Try again.",
      endButtonLabel: "Back",
      indicatorColor: colors.error,
      isJoined: false,
      isMicEnabled: false,
      isPrimaryDisabled: false,
      participantLabel: "You can create a fresh lesson room when you're ready.",
      statusLabel: "Error",
      title: "Connection issue",
      userInfo,
    };
  }

  if (status === "unsupported") {
    return {
      actionLabel: "Dev Build Needed",
      detailText:
        errorMessage ??
        "Stream audio lessons use native modules, so they cannot run inside Expo Go.",
      endButtonLabel: "Back",
      indicatorColor: colors.error,
      isJoined: false,
      isMicEnabled: false,
      isPrimaryDisabled: true,
      participantLabel:
        "Create a development build, then connect with `npx expo start --dev-client`.",
      statusLabel: "Expo Go",
      title: "Development build required",
      userInfo,
    };
  }

  if (status === "ended" || callingState === "left") {
    return {
      actionLabel: "Start Again",
      detailText:
        "The Stream audio lesson has ended. You can jump back in anytime.",
      endButtonLabel: "Back to Learn",
      indicatorColor: "#98A2B3",
      isJoined: false,
      isMicEnabled: false,
      isPrimaryDisabled: false,
      participantLabel: "Your last lesson room has been closed cleanly.",
      statusLabel: "Ended",
      title: "Audio lesson ended",
      userInfo,
    };
  }

  if (status === "joined" || callingState === "joined") {
    const mutedDetail = isSpeakingWhileMuted
      ? "You are connected, but we detected speech while muted."
      : "You are live in the Stream audio lesson.";

    return {
      actionLabel: "Joined",
      detailText: isMuted
        ? "Your microphone is muted. Unmute anytime to keep practicing."
        : mutedDetail,
      endButtonLabel: "End Call",
      indicatorColor: colors.success,
      isJoined: true,
      isMicEnabled: !isMuted,
      isPrimaryDisabled: true,
      participantLabel,
      statusLabel: isMutePending
        ? "Updating mic"
        : isMuted
          ? "Muted"
          : "Joined",
      title: isMuted ? "Muted but connected" : "Audio lesson joined",
      userInfo,
    };
  }

  return {
    actionLabel: "Start Lesson",
    detailText:
      "Start the Stream audio room to join this lesson with your signed-in learner profile.",
    endButtonLabel: "Back",
    indicatorColor: "#98A2B3",
    isJoined: false,
    isMicEnabled: false,
    isPrimaryDisabled: false,
    participantLabel:
      "We'll create a lesson room tied to this lesson and your selected language.",
    statusLabel: "Ready",
    title: "Ready to start",
    userInfo,
  };
}

function buildLessonAgentUi({
  errorMessage,
  status,
}: AgentUiStateOptions): LessonAgentUiModel {
  if (status === "connecting") {
    return {
      detailText:
        "Inviting the AI teacher into this Stream lesson now. Audio will start as soon as the agent joins.",
      indicatorColor: colors.info,
      statusLabel: "connecting",
      title: "Connecting AI teacher",
    };
  }

  if (status === "connected") {
    return {
      detailText:
        "Your AI teacher is in the room and ready to coach this lesson with live audio.",
      indicatorColor: colors.success,
      statusLabel: "connected",
      title: "AI teacher joined",
    };
  }

  if (status === "failed") {
    return {
      detailText:
        errorMessage ??
        "The lesson room is live, but the AI teacher could not join this time. End the call and try again.",
      indicatorColor: colors.error,
      statusLabel: "failed",
      title: "AI teacher unavailable",
    };
  }

  return {
    detailText:
      "The AI teacher stays idle until your Stream audio room connects, then joins automatically.",
    indicatorColor: "#98A2B3",
    statusLabel: "idle",
    title: "Waiting to invite AI teacher",
  };
}

function LessonDetailContent({
  agentUi,
  callUi,
  featuredPhraseText,
  featuredPhraseTranslation,
  highlightedPhrases,
  isPreviewVisible,
  lessonHeaderLabel,
  lessonDescription,
  lessonEstimatedMinutes,
  lessonFeedbackLine,
  lessonGoal,
  lessonMetrics,
  lessonOrder,
  lessonStatusLine,
  lessonSubtitle,
  lessonTitle,
  onBackPress,
  onBottomTabPress,
  onCallActionPress,
  onEndCallPress,
  onMutePress,
  onPreviewPress,
  onSubtitlesPress,
  stageHeight,
  subtitlesEnabled,
  teacherCue,
}: LessonContentProps) {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      <View className="flex-1 pt-2">
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={onBackPress}
                className="h-11 w-11 items-center justify-center rounded-full"
              >
                <Ionicons
                  name="chevron-back"
                  size={29}
                  color={colors.textPrimary}
                />
              </TouchableOpacity>

              <View>
                <Text className="font-poppins-semibold text-[17px] leading-[22px] text-text-primary">
                  AI Teacher
                </Text>
                <View className="mt-1 flex-row items-center">
                  <View
                    style={{ backgroundColor: callUi.indicatorColor }}
                    className="h-2.5 w-2.5 rounded-full"
                  />
                  <Text className="ml-2 font-poppins-medium text-[13px] leading-[17px] text-text-secondary">
                    {lessonSubtitle}
                  </Text>
                </View>
              </View>
            </View>

            <View className="flex-row items-center gap-3">
              <View style={styles.headerActionButton}>
                <Ionicons
                  name="videocam-outline"
                  size={22}
                  color={colors.textPrimary}
                />
              </View>
              <View style={styles.headerActionButton}>
                <Text className="font-poppins-semibold text-[16px] leading-[20px] text-text-primary">
                  {lessonEstimatedMinutes}
                </Text>
              </View>
              <View style={styles.headerActionButton}>
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color={colors.textPrimary}
                />
              </View>
            </View>
          </View>

          <View
            style={[styles.stage, { height: stageHeight }]}
            className="mt-5"
          >
            <Image
              source={getLessonBackdrop(lessonOrder)}
              style={styles.stageBackdrop}
              contentFit="cover"
            />
            <View style={styles.stageOverlay} />
            <View style={styles.stageLightOverlay} />

            <View className="absolute left-5 top-5 right-[112px] rounded-[24px] bg-white/84 px-4 py-3">
              <Text className="font-poppins-medium text-[12px] leading-[16px] text-lingua-deep-purple">
                {lessonHeaderLabel} audio lesson
              </Text>
              <Text className="mt-1 font-poppins-semibold text-[18px] leading-[23px] text-text-primary">
                {lessonTitle}
              </Text>
              <Text className="mt-1 font-poppins-regular text-[12px] leading-[18px] text-text-secondary">
                Goal: {lessonGoal}
              </Text>
            </View>

            {isPreviewVisible ? (
              <View style={styles.previewCard}>
                <Image
                  source={images.videoTutorAvatar}
                  style={styles.previewImage}
                  contentFit="cover"
                />
              </View>
            ) : (
              <View style={styles.previewHiddenCard}>
                <Ionicons
                  name="mic-outline"
                  size={24}
                  color={colors.brandDeepPurple}
                />
                <Text className="mt-2 font-poppins-medium text-[11px] leading-[14px] text-text-secondary">
                  Audio only
                </Text>
              </View>
            )}

            <Image
              source={images.mascotWelcome}
              style={styles.teacherMascot}
              contentFit="contain"
            />

            <View style={styles.responseBubble}>
              <View className="flex-1 pr-3">
                <Text className="font-poppins-semibold text-[18px] leading-[23px] text-text-primary">
                  {featuredPhraseText}
                </Text>
                <Text className="mt-2 font-poppins-medium text-[15px] leading-[20px] text-text-primary">
                  {subtitlesEnabled
                    ? featuredPhraseTranslation
                    : lessonDescription}
                </Text>
                <Text className="mt-2 font-poppins-regular text-[12px] leading-[18px] text-text-secondary">
                  {callUi.statusLabel} • {lessonStatusLine}
                </Text>
              </View>

              <View className="items-center justify-center">
                <Ionicons
                  name="volume-medium"
                  size={31}
                  color={colors.brandDeepPurple}
                />
              </View>
            </View>

            <View className="absolute bottom-5 left-5 right-5 flex-row flex-wrap gap-2">
              {highlightedPhrases.map((phrase) => (
                <View
                  key={phrase.id}
                  className="rounded-full bg-white/88 px-3 py-2"
                >
                  <Text className="font-poppins-medium text-[12px] leading-[16px] text-text-primary">
                    {phrase.text}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View className="mt-5 flex-row items-start justify-between px-1">
            <AudioControlButton
              icon={isPreviewVisible ? "videocam" : "videocam-off-outline"}
              isActive={isPreviewVisible}
              label="Camera"
              onPress={onPreviewPress}
            />
            <AudioControlButton
              disabled={!callUi.isJoined}
              icon={callUi.isMicEnabled ? "mic" : "mic-off-outline"}
              isActive={callUi.isMicEnabled}
              label="Mic"
              onPress={() => {
                void onMutePress();
              }}
            />
            <AudioControlButton
              icon={subtitlesEnabled ? "language" : "language-outline"}
              isActive={subtitlesEnabled}
              label="Subtitles"
              onPress={onSubtitlesPress}
            />
            <AudioControlButton
              icon="call"
              label={callUi.endButtonLabel}
              onPress={onEndCallPress}
              variant="danger"
            />
          </View>

          <View
            style={styles.feedbackCard}
            className="mt-5 rounded-[30px] bg-white px-5 py-5"
          >
            <Text className="font-poppins-medium text-[13px] leading-[18px] text-text-secondary">
              Lesson feedback
            </Text>
            <Text className="mt-1 font-poppins-semibold text-[17px] leading-[22px] text-text-primary">
              {lessonGoal}
            </Text>

            <Text className="mt-4 font-poppins-medium text-[13px] leading-[18px] text-text-secondary">
              Teacher cue
            </Text>
            <Text className="mt-1 font-poppins-regular text-[13px] leading-[20px] text-text-secondary">
              {teacherCue}
            </Text>

            <View className="mt-4 rounded-[24px] bg-[#F6F1FF] px-4 py-4">
              <Text className="font-poppins-medium text-[12px] leading-[16px] text-lingua-deep-purple">
                Stream audio
              </Text>
              <Text className="mt-1 font-poppins-semibold text-[16px] leading-[20px] text-text-primary">
                {callUi.title}
              </Text>
              <Text className="mt-1 font-poppins-regular text-[13px] leading-[19px] text-text-secondary">
                {callUi.detailText}
              </Text>
              <Text className="mt-3 font-poppins-medium text-[12px] leading-[16px] text-text-primary">
                {callUi.userInfo}
              </Text>
              <Text className="mt-1 font-poppins-regular text-[12px] leading-[17px] text-text-secondary">
                {callUi.participantLabel}
              </Text>

              <TouchableOpacity
                activeOpacity={0.9}
                disabled={callUi.isPrimaryDisabled}
                onPress={onCallActionPress}
                style={
                  callUi.isPrimaryDisabled ? styles.disabledButton : undefined
                }
                className="mt-4 self-start rounded-full bg-lingua-deep-purple px-5 py-3"
              >
                <Text className="font-poppins-semibold text-[13px] leading-[17px] text-white">
                  {callUi.actionLabel}
                </Text>
              </TouchableOpacity>
            </View>

            <View className="mt-4 rounded-[24px] bg-[#FFF5E8] px-4 py-4">
              <View className="flex-row items-center">
                <View
                  style={{ backgroundColor: agentUi.indicatorColor }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <Text className="ml-2 font-poppins-medium text-[12px] leading-[16px] text-[#B65B00]">
                  AI teacher • {agentUi.statusLabel}
                </Text>
              </View>
              <Text className="mt-1 font-poppins-semibold text-[16px] leading-[20px] text-text-primary">
                {agentUi.title}
              </Text>
              <Text className="mt-1 font-poppins-regular text-[13px] leading-[19px] text-text-secondary">
                {agentUi.detailText}
              </Text>
            </View>

            <View className="mt-4 flex-row items-center">
              {lessonMetrics.map((metric, index) => (
                <View
                  key={metric.label}
                  className="flex-1 flex-row items-center"
                >
                  <FeedbackMetric {...metric} />
                  {index < lessonMetrics.length - 1 ? (
                    <View className="h-12 w-px bg-border" />
                  ) : null}
                </View>
              ))}
            </View>

            <Text className="mt-4 font-poppins-regular text-[12px] leading-[18px] text-text-secondary">
              {lessonFeedbackLine}
            </Text>
          </View>
        </ScrollView>

        <View style={styles.bottomNavOuter}>
          <View
            style={[
              styles.bottomNav,
              {
                paddingBottom: Math.max(insets.bottom, 10),
              },
            ]}
          >
            <LessonTabButton
              href="/"
              icon="home-outline"
              label="Home"
              onPress={onBottomTabPress}
            />
            <LessonTabButton
              href="/learn"
              icon="book"
              isActive
              label="Learn"
              onPress={onBottomTabPress}
            />
            <LessonTabButton
              href="/ai-teacher"
              icon="sparkles-outline"
              label="AI Teacher"
              onPress={onBottomTabPress}
            />
            <LessonTabButton
              href="/chat"
              icon="chatbubble-outline"
              label="Chat"
              onPress={onBottomTabPress}
            />
            <LessonTabButton
              href="/profile"
              icon="person-outline"
              label="Profile"
              onPress={onBottomTabPress}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

function ConnectedLessonDetailContent({
  controller,
  ...props
}: ConnectedLessonContentProps) {
  const { useCallCallingState, useMicrophoneState, useParticipants } =
    controller.sdk!.useCallStateHooks();
  const callingState = useCallCallingState();
  const participants = useParticipants();
  const {
    isSpeakingWhileMuted,
    microphone,
    optimisticIsMute,
    isTogglePending,
  } = useMicrophoneState({
    optimisticUpdates: true,
  });
  const callUi = buildLessonCallUi({
    callingState,
    errorMessage: controller.errorMessage,
    isMuted: optimisticIsMute,
    isMutePending: isTogglePending,
    isSpeakingWhileMuted,
    learnerName: controller.learnerName,
    participantCount: participants.length,
    status: controller.status,
  });
  const agentUi = buildLessonAgentUi({
    errorMessage: controller.agentErrorMessage,
    status: controller.agentStatus,
  });

  return (
    <LessonDetailContent
      {...props}
      agentUi={agentUi}
      callUi={callUi}
      onMutePress={async () => {
        await microphone.toggle();
      }}
    />
  );
}

function DisconnectedLessonDetailContent({
  controller,
  ...props
}: DisconnectedLessonContentProps) {
  const callUi = buildLessonCallUi({
    errorMessage: controller.errorMessage,
    learnerName: controller.learnerName,
    status: controller.status,
  });
  const agentUi = buildLessonAgentUi({
    errorMessage: controller.agentErrorMessage,
    status: controller.agentStatus,
  });

  return (
    <LessonDetailContent
      {...props}
      agentUi={agentUi}
      callUi={callUi}
      onMutePress={async () => {}}
    />
  );
}

function LessonDetailScreenContent({ lessonId }: { lessonId: string }) {
  const router = useRouter();
  const { height } = useWindowDimensions();
  const { selectedLanguageCode } = useLanguageStore();
  const lesson = getLessonById(lessonId)!;
  const [areSubtitlesEnabled, setAreSubtitlesEnabled] = useState(true);
  const [isPreviewVisible, setIsPreviewVisible] = useState(true);

  const language = getLanguageByCode(lesson.languageCode);
  const controller = useLessonAudioCall({
    lesson,
    selectedLanguageCode,
  });
  const primaryGoal = lesson.goals[0];
  const highlightedPhrases = lesson.phrases.slice(0, 2);
  const featuredPhrase = highlightedPhrases[0];
  const activeSpeakingActivity =
    lesson.activities.find(
      (activity) =>
        activity.focus === "speaking" || activity.focus === "conversation",
    ) ?? lesson.activities[0];
  const stageHeight = Math.max(352, Math.min(height * 0.48, 456));
  const lessonSubtitle = `${language.flagEmoji} ${language.name} • ${lesson.title}`;

  const lessonMetrics: LessonMetric[] = [
    {
      color: colors.success,
      label: "Speaking",
      value:
        controller.status === "joined"
          ? "Live"
          : lesson.activities.some(
                (activity) => activity.focus === "conversation",
              )
            ? "Ready"
            : "Warm up",
    },
    {
      color: colors.info,
      label: "Pronunciation",
      value: featuredPhrase?.pronunciation ? "Great" : "Warm up",
    },
    {
      color: colors.brandDeepPurple,
      label: "Grammar",
      value: lesson.difficulty === "beginner" ? "Good" : "Focused",
    },
  ];

  const sharedProps = {
    featuredPhraseTranslation:
      featuredPhrase?.translation ?? lesson.aiTeacherPrompt.openingLine,
    featuredPhraseText:
      featuredPhrase?.text ?? lesson.aiTeacherPrompt.openingLine,
    highlightedPhrases: highlightedPhrases.map((phrase) => ({
      id: phrase.id,
      text: phrase.text,
    })),
    isPreviewVisible,
    lessonHeaderLabel: `${language.flagEmoji} ${language.name}`,
    lessonDescription: lesson.description,
    lessonEstimatedMinutes: lesson.estimatedMinutes,
    lessonFeedbackLine: areSubtitlesEnabled
      ? lesson.aiTeacherPrompt.correctionStyle
      : lesson.aiTeacherPrompt.celebrationLine,
    lessonGoal: primaryGoal?.text ?? lesson.description,
    lessonMetrics,
    lessonOrder: lesson.order,
    lessonStatusLine: activeSpeakingActivity.title,
    lessonSubtitle,
    lessonTitle: lesson.title,
    onBackPress: () => router.back(),
    onBottomTabPress: (href: Href) => {
      router.replace(href);
    },
    onCallActionPress: () => {
      void controller.startCall();
    },
    onEndCallPress: () => {
      if (
        controller.status === "idle" ||
        controller.status === "ended" ||
        controller.status === "error" ||
        controller.status === "unsupported"
      ) {
        router.replace("/learn");
        return;
      }

      void controller.endCall();
    },
    onPreviewPress: () => {
      setIsPreviewVisible((currentValue) => !currentValue);
    },
    onSubtitlesPress: () => {
      setAreSubtitlesEnabled((currentValue) => !currentValue);
    },
    stageHeight,
    subtitlesEnabled: areSubtitlesEnabled,
    teacherCue: lesson.aiTeacherPrompt.speakingChallenge,
  } satisfies Omit<DisconnectedLessonContentProps, "controller">;

  if (controller.sdk && controller.client && controller.call) {
    const { StreamCall, StreamVideo } = controller.sdk;

    return (
      <StreamVideo client={controller.client}>
        <StreamCall call={controller.call}>
          <ConnectedLessonDetailContent
            {...sharedProps}
            controller={controller}
          />
        </StreamCall>
      </StreamVideo>
    );
  }

  return (
    <DisconnectedLessonDetailContent {...sharedProps} controller={controller} />
  );
}

export default function LessonDetailScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = lessonId ? getLessonById(lessonId) : null;

  if (!lessonId || !lesson) {
    return null;
  }

  return <LessonDetailScreenContent lessonId={lessonId} />;
}

const styles = StyleSheet.create({
  activeControlButton: {
    backgroundColor: "#F2EDFF",
    borderColor: "#D8CDFF",
  },
  bottomNav: {
    backgroundColor: "#FFFFFF",
    borderRadius: 34,
    boxShadow: "0 -4px 30px rgba(13, 19, 43, 0.08)",
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingTop: 10,
  },
  bottomNavOuter: {
    paddingBottom: 12,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  controlButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E9ECF4",
    borderRadius: 999,
    borderWidth: 1,
    boxShadow: "0 12px 28px rgba(13, 19, 43, 0.08)",
    height: 76,
    justifyContent: "center",
    width: 76,
  },
  disabledButton: {
    opacity: 0.55,
  },
  endCallButton: {
    backgroundColor: colors.error,
    borderColor: colors.error,
  },
  feedbackCard: {
    borderColor: "#EEF0F6",
    borderWidth: 1,
    boxShadow: "0 16px 40px rgba(13, 19, 43, 0.08)",
  },
  headerActionButton: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E8EBF3",
    borderRadius: 999,
    borderWidth: 1,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  previewCard: {
    borderColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 24,
    borderWidth: 3,
    height: 148,
    overflow: "hidden",
    position: "absolute",
    right: 18,
    top: 22,
    width: 112,
  },
  previewHiddenCard: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 2,
    height: 104,
    justifyContent: "center",
    position: "absolute",
    right: 22,
    top: 24,
    width: 104,
  },
  previewImage: {
    height: "100%",
    width: "100%",
  },
  scrollContent: {
    paddingBottom: 8,
    paddingHorizontal: 16,
  },
  responseBubble: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    bottom: 58,
    boxShadow: "0 18px 42px rgba(13, 19, 43, 0.14)",
    flexDirection: "row",
    left: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    position: "absolute",
    right: 18,
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  stage: {
    backgroundColor: "#E8DDD1",
    borderRadius: 36,
    overflow: "hidden",
    position: "relative",
  },
  stageBackdrop: {
    height: "100%",
    opacity: 0.45,
    position: "absolute",
    transform: [{ scale: 1.16 }],
    width: "100%",
  },
  stageLightOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
  },
  stageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(97, 70, 42, 0.20)",
  },
  teacherMascot: {
    bottom: 102,
    height: 320,
    left: -8,
    position: "absolute",
    width: 320,
  },
});
