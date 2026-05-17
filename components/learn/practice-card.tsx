import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

import { colors } from "@/theme";

type PracticeCardProps = {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  subtitle: string;
  title: string;
};

export function PracticeCard({
  icon,
  onPress,
  subtitle,
  title,
}: PracticeCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={styles.card}
      className="rounded-[26px] bg-white px-5 py-5"
    >
      <View className="flex-row items-start gap-4">
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={21} color={colors.brandDeepPurple} />
        </View>

        <View className="flex-1">
          <Text className="font-poppins-semibold text-[17px] leading-[23px] text-text-primary">
            {title}
          </Text>
          <Text className="mt-2 font-poppins-regular text-[14px] leading-[21px] text-text-secondary">
            {subtitle}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = {
  card: {
    borderColor: "#EEF0F6",
    borderWidth: 1,
    boxShadow: "0 10px 30px rgba(13, 19, 43, 0.04)",
  },
  iconWrap: {
    alignItems: "center" as const,
    backgroundColor: "#F3F0FF",
    borderRadius: 18,
    height: 42,
    justifyContent: "center" as const,
    width: 42,
  },
};
