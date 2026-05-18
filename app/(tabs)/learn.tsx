import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  LessonCardStatus,
  LessonPathCard,
} from "@/components/learn/lesson-path-card";
import { PracticeCard } from "@/components/learn/practice-card";
import { getLessonBackdrop, getLessonBadge, images } from "@/constants/images";
import { getLanguageByCode } from "@/data/languages";
import { getLessonById, getLessonsForLanguage } from "@/data/lessons";
import { getUnitsForLanguage } from "@/data/units";
import { useLanguageStore } from "@/store/language-store";
import { colors } from "@/theme";
import { ActivityType, Lesson } from "@/types/learning";

type LearnViewMode = "lessons" | "practice";

const practiceIconByActivity: Record<
  ActivityType,
  keyof typeof Ionicons.glyphMap
> = {
  chat: "chatbubble-ellipses-outline",
  flashcards: "albums-outline",
  "listen-and-repeat": "headset-outline",
  speak: "mic-outline",
  "word-bank": "grid-outline",
};

export default function LearnTabScreen() {
  const router = useRouter();
  const { selectedLanguageCode } = useLanguageStore();
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<LearnViewMode>("lessons");

  const selectedLanguage = useMemo(() => {
    return selectedLanguageCode
      ? getLanguageByCode(selectedLanguageCode)
      : null;
  }, [selectedLanguageCode]);

  const unit = useMemo(() => {
    if (!selectedLanguageCode) {
      return null;
    }

    return getUnitsForLanguage(selectedLanguageCode)[0] ?? null;
  }, [selectedLanguageCode]);

  const languageLessons = useMemo(() => {
    if (!selectedLanguageCode) {
      return [];
    }

    return getLessonsForLanguage(selectedLanguageCode);
  }, [selectedLanguageCode]);

  useEffect(() => {
    if (languageLessons.length === 0) {
      setSelectedLessonId(null);
      return;
    }

    const defaultLesson =
      languageLessons.find((lesson) => lesson.order === 3) ??
      languageLessons[0];

    setSelectedLessonId((currentValue) => {
      const lessonStillExists = languageLessons.some(
        (lesson) => lesson.id === currentValue,
      );

      return lessonStillExists ? currentValue : defaultLesson.id;
    });
  }, [languageLessons]);

  const selectedLesson = useMemo(() => {
    return selectedLessonId ? (getLessonById(selectedLessonId) ?? null) : null;
  }, [selectedLessonId]);

  const progressIndex = selectedLesson?.order ?? 1;
  const totalLessons = languageLessons.length;
  const heroLesson = selectedLesson ?? languageLessons[0] ?? null;

  const practiceActivities = heroLesson?.activities.slice(0, 3) ?? [];

  const getLessonStatus = (lesson: Lesson): LessonCardStatus => {
    if (lesson.order < progressIndex) {
      return "completed";
    }

    if (lesson.id === heroLesson?.id) {
      return "in-progress";
    }

    return "upcoming";
  };

  const getLessonSubtitle = (lesson: Lesson) => {
    const status = getLessonStatus(lesson);

    if (status === "in-progress") {
      return "In progress";
    }

    if (status === "upcoming") {
      return `0 / ${lesson.goals.length + lesson.activities.length} lessons`;
    }

    return undefined;
  };

  const handleLessonPress = (lesson: Lesson) => {
    setSelectedLessonId(lesson.id);
    setViewMode("lessons");
    router.push(`/lesson/${lesson.id}`);
  };

  const openSelectedLesson = () => {
    if (!heroLesson) {
      return;
    }

    router.push(`/lesson/${heroLesson.id}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            activeOpacity={0.82}
            onPress={() => router.push("/")}
            className="h-11 w-11 items-start justify-center"
          >
            <Ionicons
              name="chevron-back"
              size={31}
              color={colors.textPrimary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.82}
            onPress={openSelectedLesson}
            className="h-11 w-11 items-center justify-center"
          >
            <Ionicons
              name="bookmark-outline"
              size={24}
              color={colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <View className="mt-1 px-1">
          <Text className="font-poppins-semibold text-[33px] leading-[38px] text-text-primary">
            {heroLesson?.title ?? "Lessons"}
          </Text>
          <Text className="mt-2 font-poppins-medium text-[16px] leading-[22px] text-[#6B7290]">
            Unit {unit?.order ?? 3} • {progressIndex} / {totalLessons || 6}{" "}
            lessons
          </Text>
        </View>

        <View style={styles.heroWrap} className="mt-5">
          {heroLesson ? (
            <Image
              source={getLessonBackdrop(heroLesson.order)}
              style={styles.heroBackdrop}
              contentFit="cover"
            />
          ) : null}

          <View style={styles.heroCloudOne} />
          <View style={styles.heroCloudTwo} />
          <View style={styles.heroCloudThree} />

          <View className="absolute left-4 top-5 rounded-full bg-white/82 px-4 py-2">
            <Text className="font-poppins-medium text-[13px] leading-[17px] text-text-primary">
              {selectedLanguage?.flagEmoji ?? "🌍"}{" "}
              {selectedLanguage?.name ?? "Language"}
            </Text>
          </View>

          <Image
            source={images.mascotWelcome}
            style={styles.heroMascot}
            contentFit="contain"
          />

          {heroLesson ? (
            <Image
              source={getLessonBadge(heroLesson.order)}
              style={styles.heroBadge}
              contentFit="contain"
            />
          ) : null}

          <TouchableOpacity
            activeOpacity={0.92}
            onPress={openSelectedLesson}
            className="absolute bottom-4 left-4 rounded-[18px] bg-white px-5 py-3"
          >
            <Text className="font-poppins-semibold text-[15px] leading-[19px] text-lingua-deep-purple">
              Open lesson
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.segmentWrap} className="-mt-4">
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setViewMode("lessons")}
            style={viewMode === "lessons" ? styles.segmentActive : undefined}
            className="flex-1 items-center rounded-[24px] px-4 py-4"
          >
            <Text
              className={`font-poppins-semibold text-[16px] leading-[22px] ${
                viewMode === "lessons"
                  ? "text-lingua-deep-purple"
                  : "text-text-secondary"
              }`}
            >
              Lessons
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setViewMode("practice")}
            style={viewMode === "practice" ? styles.segmentActive : undefined}
            className="flex-1 items-center rounded-[24px] px-4 py-4"
          >
            <Text
              className={`font-poppins-semibold text-[16px] leading-[22px] ${
                viewMode === "practice"
                  ? "text-lingua-deep-purple"
                  : "text-text-secondary"
              }`}
            >
              Practice
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mt-7 gap-4">
          {viewMode === "lessons"
            ? languageLessons.map((lesson) => (
                <LessonPathCard
                  key={lesson.id}
                  isSelected={lesson.id === heroLesson?.id}
                  lesson={lesson}
                  onPress={() => handleLessonPress(lesson)}
                  status={getLessonStatus(lesson)}
                  statusImage={getLessonBadge(lesson.order)}
                  subtitle={getLessonSubtitle(lesson)}
                />
              ))
            : practiceActivities.map((activity) => (
                <PracticeCard
                  key={activity.id}
                  icon={practiceIconByActivity[activity.type]}
                  onPress={openSelectedLesson}
                  subtitle={activity.instructions}
                  title={activity.title}
                />
              ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingBottom: 150,
    paddingHorizontal: 18,
    paddingTop: 8,
  },
  heroBackdrop: {
    height: "100%",
    opacity: 0.3,
    position: "absolute",
    width: "100%",
  },
  heroBadge: {
    bottom: 16,
    height: 118,
    position: "absolute",
    right: 18,
    width: 118,
  },
  heroCloudOne: {
    backgroundColor: "#FFFFFF",
    borderRadius: 999,
    height: 62,
    left: -12,
    opacity: 0.9,
    position: "absolute",
    top: 48,
    width: 136,
  },
  heroCloudThree: {
    backgroundColor: "#F6FBFF",
    borderRadius: 999,
    height: 50,
    opacity: 0.95,
    position: "absolute",
    right: 70,
    top: 22,
    width: 118,
  },
  heroCloudTwo: {
    backgroundColor: "#F6FBFF",
    borderRadius: 999,
    height: 56,
    opacity: 0.92,
    position: "absolute",
    right: -10,
    top: 84,
    width: 144,
  },
  heroMascot: {
    bottom: 0,
    height: 210,
    left: 14,
    position: "absolute",
    width: 210,
  },
  heroWrap: {
    backgroundColor: "#EAF4FF",
    borderRadius: 34,
    height: 248,
    overflow: "hidden",
    position: "relative",
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  segmentActive: {
    backgroundColor: "#FFFFFF",
    boxShadow: "0 10px 30px rgba(91, 59, 246, 0.10)",
  },
  segmentWrap: {
    backgroundColor: "#FFFFFF",
    borderColor: "#EEF0F6",
    borderRadius: 28,
    borderWidth: 1,
    boxShadow: "0 18px 38px rgba(13, 19, 43, 0.08)",
    flexDirection: "row",
    padding: 7,
  },
});
