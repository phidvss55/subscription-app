import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { ImageSourcePropType, Text, TouchableOpacity, View } from "react-native";

import { colors } from "@/theme";
import { Lesson } from "@/types/learning";

export type LessonCardStatus = "completed" | "in-progress" | "upcoming";

type LessonPathCardProps = {
  isSelected: boolean;
  lesson: Lesson;
  onPress: () => void;
  status: LessonCardStatus;
  statusImage?: ImageSourcePropType;
  subtitle?: string;
};

export function LessonPathCard({
  isSelected,
  lesson,
  onPress,
  status,
  statusImage,
  subtitle,
}: LessonPathCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[
        styles.card,
        isSelected ? styles.selectedCard : null,
      ]}
      className="flex-row items-center justify-between rounded-[26px] bg-white px-5 py-5"
    >
      <View className="flex-1 pr-4">
        <Text className="font-poppins-medium text-[15px] leading-[20px] text-text-secondary">
          Lesson {lesson.order}
        </Text>
        <Text className="mt-2 font-poppins-semibold text-[17px] leading-[24px] text-text-primary">
          {lesson.title}
        </Text>
        {subtitle ? (
          <Text
            className={`mt-2 font-poppins-medium text-[14px] leading-[19px] ${
              status === "in-progress"
                ? "text-lingua-deep-purple"
                : "text-text-secondary"
            }`}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {status === "completed" ? (
        <View style={styles.completedBadge}>
          <Ionicons name="checkmark" size={22} color="#FFFFFF" />
        </View>
      ) : null}

      {status === "in-progress" && statusImage ? (
        <View style={styles.progressBadgeWrap}>
          <Image
            source={statusImage}
            style={styles.progressBadge}
            contentFit="contain"
          />
        </View>
      ) : null}

      {status === "upcoming" ? (
        <View className="h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FF]">
          <Ionicons name="lock-closed-outline" size={20} color="#61709A" />
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = {
  card: {
    borderColor: "#EEF0F6",
    borderWidth: 1,
    boxShadow: "0 10px 30px rgba(13, 19, 43, 0.04)",
  },
  completedBadge: {
    alignItems: "center" as const,
    backgroundColor: colors.success,
    borderRadius: 999,
    height: 36,
    justifyContent: "center" as const,
    width: 36,
  },
  progressBadge: {
    height: 44,
    width: 44,
  },
  progressBadgeWrap: {
    alignItems: "center" as const,
    justifyContent: "center" as const,
    width: 52,
  },
  selectedCard: {
    borderColor: "#A897FF",
    borderWidth: 2,
    boxShadow: "0 14px 36px rgba(91, 59, 246, 0.10)",
  },
};
