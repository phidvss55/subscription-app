import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Href, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { getLessonBackdrop, images } from "@/constants/images";
import { getLanguageByCode } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { colors } from "@/theme";

type LessonMetric = {
  color: string;
  label: string;
  value: string;
};

type AudioControlButtonProps = {
  color?: string;
  icon: keyof typeof Ionicons.glyphMap;
  isActive?: boolean;
  label: string;
  onPress: () => void;
  variant?: "danger" | "default";
};

type LessonTabButtonProps = {
  href: Href;
  icon: keyof typeof Ionicons.glyphMap;
  isActive?: boolean;
  label: string;
  onPress: (href: Href) => void;
};

function AudioControlButton({
  color,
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
        : color ?? colors.textPrimary;

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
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
}: LessonTabButtonProps) {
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

export default function LessonDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const lesson = lessonId ? getLessonById(lessonId) : null;
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [areSubtitlesEnabled, setAreSubtitlesEnabled] = useState(true);
  const [isPreviewVisible, setIsPreviewVisible] = useState(true);

  if (!lesson) {
    return null;
  }

  const language = getLanguageByCode(lesson.languageCode);
  const primaryGoal = lesson.goals[0];
  const highlightedPhrases = lesson.phrases.slice(0, 2);
  const featuredPhrase = highlightedPhrases[0];
  const activeSpeakingActivity =
    lesson.activities.find(
      (activity) =>
        activity.focus === "speaking" || activity.focus === "conversation",
    ) ?? lesson.activities[0];

  const stageHeight = Math.max(352, Math.min(height * 0.48, 456));
  const statusText = isMicEnabled ? "Listening" : "Mic paused";
  const subtitleText = `${language.flagEmoji} ${language.name} • ${lesson.title}`;

  const lessonMetrics: LessonMetric[] = [
    {
      color: colors.success,
      label: "Speaking",
      value:
        lesson.activities.some((activity) => activity.focus === "conversation") &&
        isMicEnabled
          ? "Excellent"
          : "Ready",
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

  const handleBottomTabPress = (href: Href) => {
    router.replace(href);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      <View className="flex-1 px-4 pb-3 pt-2">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              activeOpacity={0.82}
              onPress={() => router.back()}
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
                <View className="h-2.5 w-2.5 rounded-full bg-success" />
                <Text className="ml-2 font-poppins-medium text-[13px] leading-[17px] text-text-secondary">
                  {subtitleText}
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
                {lesson.estimatedMinutes}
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

        <View style={[styles.stage, { height: stageHeight }]} className="mt-5">
          <Image
            source={getLessonBackdrop(lesson.order)}
            style={styles.stageBackdrop}
            contentFit="cover"
          />
          <View style={styles.stageOverlay} />
          <View style={styles.stageLightOverlay} />

          <View className="absolute left-5 top-5 right-[112px] rounded-[24px] bg-white/84 px-4 py-3">
            <Text className="font-poppins-medium text-[12px] leading-[16px] text-lingua-deep-purple">
              {language.flagEmoji} {language.name} audio lesson
            </Text>
            <Text className="mt-1 font-poppins-semibold text-[18px] leading-[23px] text-text-primary">
              {lesson.title}
            </Text>
            <Text className="mt-1 font-poppins-regular text-[12px] leading-[18px] text-text-secondary">
              Goal: {primaryGoal?.text ?? lesson.description}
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
                {featuredPhrase?.text ?? lesson.aiTeacherPrompt.openingLine}
              </Text>
              <Text className="mt-2 font-poppins-medium text-[15px] leading-[20px] text-text-primary">
                {areSubtitlesEnabled
                  ? featuredPhrase?.translation ?? lesson.aiTeacherPrompt.openingLine
                  : lesson.aiTeacherPrompt.openingLine}
              </Text>
              <Text className="mt-2 font-poppins-regular text-[12px] leading-[18px] text-text-secondary">
                {statusText} • {activeSpeakingActivity.title}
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
            onPress={() => setIsPreviewVisible((currentValue) => !currentValue)}
          />
          <AudioControlButton
            icon={isMicEnabled ? "mic" : "mic-off-outline"}
            isActive={isMicEnabled}
            label="Mic"
            onPress={() => setIsMicEnabled((currentValue) => !currentValue)}
          />
          <AudioControlButton
            icon={areSubtitlesEnabled ? "language" : "language-outline"}
            isActive={areSubtitlesEnabled}
            label="Subtitles"
            onPress={() =>
              setAreSubtitlesEnabled((currentValue) => !currentValue)
            }
          />
          <AudioControlButton
            icon="call"
            label="End Call"
            onPress={() => router.replace("/learn")}
            variant="danger"
          />
        </View>

        <View style={styles.feedbackCard} className="mt-5 rounded-[30px] bg-white px-5 py-5">
          <Text className="font-poppins-medium text-[13px] leading-[18px] text-text-secondary">
            Lesson feedback
          </Text>
          <Text className="mt-1 font-poppins-semibold text-[17px] leading-[22px] text-text-primary">
            {primaryGoal?.text ?? lesson.description}
          </Text>

          <Text className="mt-4 font-poppins-medium text-[13px] leading-[18px] text-text-secondary">
            Teacher cue
          </Text>
          <Text className="mt-1 font-poppins-regular text-[13px] leading-[20px] text-text-secondary">
            {lesson.aiTeacherPrompt.speakingChallenge}
          </Text>

          <View className="mt-4 flex-row items-center">
            {lessonMetrics.map((metric, index) => (
              <View key={metric.label} className="flex-1 flex-row items-center">
                <FeedbackMetric {...metric} />
                {index < lessonMetrics.length - 1 ? (
                  <View className="h-12 w-px bg-border" />
                ) : null}
              </View>
            ))}
          </View>

          <Text className="mt-4 font-poppins-regular text-[12px] leading-[18px] text-text-secondary">
            {areSubtitlesEnabled
              ? lesson.aiTeacherPrompt.correctionStyle
              : lesson.aiTeacherPrompt.celebrationLine}
          </Text>
        </View>

        <View
          style={[
            styles.bottomNav,
            {
              marginTop: 14,
              paddingBottom: Math.max(insets.bottom, 10),
            },
          ]}
        >
          <LessonTabButton
            href="/"
            icon="home-outline"
            label="Home"
            onPress={handleBottomTabPress}
          />
          <LessonTabButton
            href="/learn"
            icon="book"
            isActive
            label="Learn"
            onPress={handleBottomTabPress}
          />
          <LessonTabButton
            href="/ai-teacher"
            icon="sparkles-outline"
            label="AI Teacher"
            onPress={handleBottomTabPress}
          />
          <LessonTabButton
            href="/chat"
            icon="chatbubble-outline"
            label="Chat"
            onPress={handleBottomTabPress}
          />
          <LessonTabButton
            href="/profile"
            icon="person-outline"
            label="Profile"
            onPress={handleBottomTabPress}
          />
        </View>
      </View>
    </SafeAreaView>
  );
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
