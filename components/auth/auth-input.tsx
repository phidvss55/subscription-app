import { Ionicons } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

type AuthInputProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  secureTextEntry?: boolean;
  showToggle?: boolean;
  onToggleSecureEntry?: () => void;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "sentences";
};

export function AuthInput({
  label,
  value,
  onChangeText,
  secureTextEntry,
  showToggle,
  onToggleSecureEntry,
  keyboardType = "default",
  autoCapitalize = "sentences",
}: AuthInputProps) {
  return (
    <View className="rounded-[20px] border border-border bg-white px-6 py-4">
      <Text className="font-poppins-medium text-[14px] leading-[18px] text-[#7F89A8]">
        {label}
      </Text>
      <View className="mt-3 flex-row items-center">
        <TextInput
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          className="flex-1 font-poppins-medium text-[17px] leading-[22px] text-text-primary"
          placeholderTextColor="#A5AEC6"
        />
        {showToggle ? (
          <TouchableOpacity onPress={onToggleSecureEntry} activeOpacity={0.8}>
            <Ionicons
              name={secureTextEntry ? "eye-outline" : "eye-off-outline"}
              size={24}
              color="#7F89A8"
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}
