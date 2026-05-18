import { Feather } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

import { LearningLanguage } from "@/types/learning";
import { colors } from "@/theme";

type LanguageOptionCardProps = {
  isSelected: boolean;
  language: LearningLanguage;
  onPress: () => void;
};

export function LanguageOptionCard({
  isSelected,
  language,
  onPress,
}: LanguageOptionCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={{
        borderColor: isSelected ? colors.brandPurple : "#EEF0F6",
        borderWidth: isSelected ? 2 : 1,
        boxShadow: isSelected
          ? "0 10px 24px rgba(108, 78, 245, 0.08)"
          : "0 6px 18px rgba(13, 19, 43, 0.03)",
      }}
      className="rounded-[26px] bg-white px-5 py-[18px]"
    >
      <View className="flex-row items-center">
        <View className="h-[48px] w-[48px] items-center justify-center rounded-full border border-[#EEF0F6] bg-white">
          <Text className="text-[28px] leading-[30px]">{language.flagEmoji}</Text>
        </View>

        <View className="ml-4 flex-1">
          <Text className="font-poppins-semibold text-[17px] leading-[23px] text-text-primary">
            {language.name}
          </Text>
          <Text className="mt-1 font-poppins-regular text-[14px] leading-[20px] text-text-secondary">
            {language.learnerCount} learners
          </Text>
        </View>

        {isSelected ? (
          <View className="h-[36px] w-[36px] items-center justify-center rounded-full bg-lingua-purple">
            <Feather name="check" size={20} color="#FFFFFF" />
          </View>
        ) : (
          <View className="h-[36px] w-[36px] items-center justify-center">
            <Feather name="chevron-right" size={24} color="#7B86A8" />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
