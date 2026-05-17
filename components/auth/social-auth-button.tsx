import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

type SocialProvider = "google" | "facebook" | "apple";

type SocialAuthButtonProps = {
  disabled?: boolean;
  onPress?: () => void;
  provider: SocialProvider;
};

const socialConfig = {
  google: {
    label: "Continue with Google",
    icon: <FontAwesome name="google" size={28} color="#EA4335" />,
  },
  facebook: {
    label: "Continue with Facebook",
    icon: <FontAwesome name="facebook-official" size={28} color="#1877F2" />,
  },
  apple: {
    label: "Continue with Apple",
    icon: <Ionicons name="logo-apple" size={30} color="#0D132B" />,
  },
} as const;

export function SocialAuthButton({
  disabled,
  onPress,
  provider,
}: SocialAuthButtonProps) {
  const config = socialConfig[provider];

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      disabled={disabled}
      onPress={onPress}
      className="mt-4 flex-row items-center rounded-[20px] border border-border bg-white px-6 py-5"
      style={{
        opacity: disabled ? 0.65 : 1,
      }}
    >
      <View className="w-10 items-center justify-center">{config.icon}</View>
      <Text className="ml-8 font-poppins-medium text-[16px] leading-[20px] text-text-primary">
        {config.label}
      </Text>
    </TouchableOpacity>
  );
}
