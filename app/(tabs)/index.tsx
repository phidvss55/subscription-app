import AsyncStorage from "@react-native-async-storage/async-storage";
import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { usePostHog } from "posthog-react-native";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { getLanguageByCode } from "@/data/languages";
import { getLessonsForLanguage } from "@/data/lessons";
import { getUnitsForLanguage } from "@/data/units";
import { useLanguageStore } from "@/store/language-store";
import { colors } from "@/theme";

type TodayPlanItem = {
  accentColor: string;
  icon: keyof typeof Ionicons.glyphMap;
  status: "complete" | "pending";
  subtitle: string;
  title: string;
};

export default function HomeTabScreen() {
  const router = useRouter();
  const posthog = usePostHog();
  const { user } = useUser();
  const { clearSelectedLanguage, selectedLanguageCode } = useLanguageStore();
  const [isClearingStorage, setIsClearingStorage] = useState(false);

  const selectedLanguage = useMemo(() => {
    return selectedLanguageCode ? getLanguageByCode(selectedLanguageCode) : null;
  }, [selectedLanguageCode]);

  const languageUnits = useMemo(() => {
    return selectedLanguageCode ? getUnitsForLanguage(selectedLanguageCode) : [];
  }, [selectedLanguageCode]);

  const languageLessons = useMemo(() => {
    return selectedLanguageCode
      ? getLessonsForLanguage(selectedLanguageCode)
      : [];
  }, [selectedLanguageCode]);

  const currentUnit = languageUnits[0] ?? null;
  const currentLesson = languageLessons[0] ?? null;

  const learnerName = useMemo(() => {
    const emailFallback =
      user?.primaryEmailAddress?.emailAddress?.split("@")[0] ?? "friend";

    return (
      user?.firstName ??
      user?.fullName?.split(" ")[0] ??
      emailFallback
    );
  }, [user]);

  const streakCount = useMemo(() => {
    if (!currentLesson) {
      return 0;
    }

    return currentLesson.activities.length * 3;
  }, [currentLesson]);

  const dailyGoal = useMemo(() => {
    if (!currentLesson) {
      return { currentXp: 0, targetXp: 20 };
    }

    return {
      currentXp: currentLesson.xpReward + 5,
      targetXp: currentLesson.xpReward + 10,
    };
  }, [currentLesson]);

  const todayPlanItems = useMemo<TodayPlanItem[]>(() => {
    if (!currentLesson) {
      return [];
    }

    const aiConversationActivity =
      currentLesson.activities.find((activity) => activity.type === "chat") ??
      currentLesson.activities[0];

    return [
      {
        accentColor: colors.brandDeepPurple,
        icon: "book",
        status: "complete",
        subtitle: currentLesson.description,
        title: "Lesson",
      },
      {
        accentColor: colors.brandDeepPurple,
        icon: "headset",
        status: "pending",
        subtitle:
          aiConversationActivity?.title ?? "Practice with your AI teacher",
        title: "AI Conversation",
      },
      {
        accentColor: "#FF6262",
        icon: "chatbubble-ellipses",
        status: "pending",
        subtitle: `${currentLesson.vocabulary.length} words`,
        title: "New words",
      },
    ];
  }, [currentLesson]);

  const lessonMeta = currentUnit
    ? `A1 • Unit ${currentUnit.order}`
    : "A1 • Beginner";
  const nextUpFocus =
    currentLesson?.activities.find(
      (activity) =>
        activity.focus === "conversation" || activity.focus === "speaking",
    )?.focus ??
    currentLesson?.activities[0]?.focus ??
    "speaking";

  const progressRatio =
    dailyGoal.targetXp > 0 ? dailyGoal.currentXp / dailyGoal.targetXp : 0;

  useEffect(() => {
    if (todayPlanItems.length > 0) {
      posthog.capture("today_plan_viewed", {
        language_code: selectedLanguageCode,
        plan_items_count: todayPlanItems.length,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLanguageCode]);

  const handleClearStorage = async () => {
    setIsClearingStorage(true);
    posthog.capture("storage_cleared");

    try {
      await AsyncStorage.clear();
      clearSelectedLanguage();
      router.replace("/language");
    } finally {
      setIsClearingStorage(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-4">
            <View className="h-[42px] w-[42px] items-center justify-center rounded-full bg-[#FFF3DA]">
              <Text className="text-[26px]">{selectedLanguage?.flagEmoji ?? "🌍"}</Text>
            </View>

            <Text className="font-poppins-semibold text-[17px] leading-[22px] text-text-primary">
              Hola, {learnerName}! 👋
            </Text>
          </View>

          <View className="flex-row items-center gap-4">
            <View className="flex-row items-center gap-1.5">
              <Image
                source={images.streakFire}
                style={styles.streakIcon}
                contentFit="contain"
              />
              <Text className="font-poppins-medium text-[17px] leading-[20px] text-text-primary">
                {streakCount}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              className="h-9 w-9 items-center justify-center"
            >
              <Ionicons
                name="notifications-outline"
                size={25}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View className="mt-8 rounded-[28px] bg-[#FFF8EF] px-5 py-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-1 pr-4">
              <Text className="font-poppins-medium text-[15px] leading-[20px] text-text-primary">
                Daily goal
              </Text>
              <View className="mt-3 flex-row items-end gap-2">
                <Text className="font-poppins-bold text-[42px] leading-[42px] text-text-primary">
                  {dailyGoal.currentXp}
                </Text>
                <Text className="pb-1 font-poppins-medium text-[17px] leading-[20px] text-[#7A86A8]">
                  / {dailyGoal.targetXp} XP
                </Text>
              </View>
            </View>

            <Image
              source={images.treasure}
              style={styles.treasureImage}
              contentFit="contain"
            />
          </View>

          <View className="mt-5 h-[8px] rounded-full bg-[#FFE2C2]">
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(progressRatio, 1) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.heroCard}>
          <View className="max-w-[150px]">
            <Text className="font-poppins-medium text-[15px] leading-[20px] text-white/90">
              Continue learning
            </Text>
            <Text className="mt-3 font-poppins-bold text-[21px] leading-[28px] text-white">
              {selectedLanguage?.name ?? "Language"}
            </Text>
            <Text className="mt-1 font-poppins-medium text-[15px] leading-[20px] text-white/80">
              {lessonMeta}
            </Text>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => {
                posthog.capture("lesson_continue_tapped", {
                  language_code: selectedLanguageCode,
                  lesson_id: currentLesson?.id,
                });
                router.push("/learn");
              }}
              className="mt-7 self-start rounded-[18px] bg-white px-6 py-3.5"
            >
              <Text className="font-poppins-semibold text-[16px] leading-[20px] text-lingua-deep-purple">
                Continue
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.heroArtwork}>
            <View style={styles.heroCircleLarge} />
            <View style={styles.heroCircleSmall} />
            <View style={styles.heroHillLeft} />
            <View style={styles.heroHillCenter} />
            <Image
              source={images.palace}
              style={styles.palaceImage}
              contentFit="contain"
            />
          </View>
        </View>

        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-poppins-semibold text-[18px] leading-[24px] text-text-primary">
            Today&apos;s plan
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/learn")}
          >
            <Text className="font-poppins-semibold text-[17px] leading-[22px] text-lingua-deep-purple">
              View all
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mt-6 gap-5">
          {todayPlanItems.map((item) => (
            <View
              key={item.title}
              className="flex-row items-center justify-between"
            >
              <View className="flex-row items-center gap-4 pr-4">
                <View
                  style={[
                    styles.planIconWrap,
                    {
                      backgroundColor: item.accentColor,
                    },
                  ]}
                >
                  <Ionicons name={item.icon} size={23} color="#FFFFFF" />
                </View>

                <View className="max-w-[190px]">
                  <Text className="font-poppins-semibold text-[16px] leading-[22px] text-text-primary">
                    {item.title}
                  </Text>
                  <Text className="mt-1 font-poppins-regular text-[14px] leading-[20px] text-[#7A86A8]">
                    {item.subtitle}
                  </Text>
                </View>
              </View>

              <View
                style={
                  item.status === "complete"
                    ? styles.planStatusComplete
                    : styles.planStatusPending
                }
              >
                {item.status === "complete" ? (
                  <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                ) : null}
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            posthog.capture("ai_video_call_tapped", {
              language_code: selectedLanguageCode,
              focus: nextUpFocus,
            });
            router.push("/ai-teacher");
          }}
          className="mt-10 flex-row items-center justify-between rounded-[28px] bg-[#F7FBEF] px-5 py-5"
        >
          <View className="flex-1 pr-4">
            <Text className="font-poppins-medium text-[15px] leading-[20px] text-[#6B7280]">
              Next up
            </Text>
            <Text className="mt-2 font-poppins-bold text-[18px] leading-[24px] text-text-primary">
              AI Video Call
            </Text>
            <Text className="mt-1 font-poppins-regular text-[15px] leading-[21px] text-[#6B7280]">
              Practice {nextUpFocus}
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            <Image
              source={
                user?.imageUrl ? { uri: user.imageUrl } : images.videoTutorAvatar
              }
              style={styles.tutorAvatar}
              contentFit="cover"
            />
            <View style={styles.videoButton}>
              <Ionicons name="videocam" size={18} color="#FFFFFF" />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => void handleClearStorage()}
          disabled={isClearingStorage}
          style={styles.actionButton}
        >
          <Text className="text-center font-poppins-semibold text-[15px] leading-[20px] text-white">
            {isClearingStorage ? "Clearing storage..." : "Clear async storage"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  actionButton: {
    backgroundColor: "#5B3BF6",
    borderRadius: 22,
    boxShadow: "0 14px 28px rgba(91, 59, 246, 0.24)",
    marginTop: 22,
    paddingHorizontal: 20,
    paddingVertical: 17,
  },
  contentContainer: {
    paddingBottom: 150,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  heroArtwork: {
    alignItems: "flex-end",
    bottom: 0,
    height: 170,
    position: "absolute",
    right: -2,
    width: 220,
  },
  heroCard: {
    backgroundColor: "#6B46FF",
    borderRadius: 28,
    marginTop: 28,
    minHeight: 212,
    overflow: "hidden",
    paddingHorizontal: 24,
    paddingTop: 24,
    position: "relative",
  },
  heroCircleLarge: {
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderRadius: 999,
    height: 170,
    position: "absolute",
    right: -10,
    top: -4,
    width: 170,
  },
  heroCircleSmall: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 999,
    height: 92,
    position: "absolute",
    right: 58,
    top: 42,
    width: 92,
  },
  heroHillCenter: {
    backgroundColor: "#4E2ED5",
    borderTopLeftRadius: 86,
    borderTopRightRadius: 68,
    bottom: -18,
    height: 74,
    position: "absolute",
    right: 10,
    width: 178,
  },
  heroHillLeft: {
    backgroundColor: "#5736E6",
    borderTopLeftRadius: 66,
    borderTopRightRadius: 54,
    bottom: 8,
    height: 48,
    position: "absolute",
    right: 132,
    width: 94,
  },
  palaceImage: {
    bottom: -6,
    height: 162,
    position: "absolute",
    right: 2,
    width: 188,
  },
  planIconWrap: {
    alignItems: "center",
    borderRadius: 14,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  planStatusComplete: {
    alignItems: "center",
    backgroundColor: colors.brandDeepPurple,
    borderRadius: 999,
    height: 28,
    justifyContent: "center",
    width: 28,
  },
  planStatusPending: {
    borderColor: "#A8B0CC",
    borderRadius: 999,
    borderWidth: 2,
    height: 28,
    width: 28,
  },
  progressFill: {
    backgroundColor: "#FF8A00",
    borderRadius: 999,
    height: 8,
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  streakIcon: {
    height: 27,
    width: 27,
  },
  treasureImage: {
    height: 108,
    width: 108,
  },
  tutorAvatar: {
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    height: 90,
    width: 90,
  },
  videoButton: {
    alignItems: "center",
    backgroundColor: "#5CC10F",
    borderRadius: 999,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
});
