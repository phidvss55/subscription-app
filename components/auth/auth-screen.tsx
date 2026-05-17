import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthInput } from "@/components/auth/auth-input";
import { SocialAuthButton } from "@/components/auth/social-auth-button";
import { VerificationModal } from "@/components/auth/verification-modal";
import { images } from "@/constants/images";
import { colors } from "@/theme";

type AuthMode = "signUp" | "signIn";

type AuthScreenProps = {
  mode: AuthMode;
};

const screenCopy = {
  signUp: {
    title: "Create your account",
    subtitle: "Start your language journey today ",
    sparkle: "✨",
    buttonLabel: "Sign Up",
    footerPrefix: "Already have an account? ",
    footerAction: "Log in",
    footerHref: "/sign-in" as const,
    showPassword: true,
  },
  signIn: {
    title: "Welcome back",
    subtitle: "Sign in to continue your learning journey ",
    sparkle: "✨",
    buttonLabel: "Sign In",
    footerPrefix: "Don't have an account? ",
    footerAction: "Sign up",
    footerHref: "/sign-up" as const,
    showPassword: false,
  },
} as const;

export function AuthScreen({ mode }: AuthScreenProps) {
  const router = useRouter();
  const copy = screenCopy[mode];
  const [email, setEmail] = useState("alex@gmail.com");
  const [password, setPassword] = useState("password");
  const [secureEntry, setSecureEntry] = useState(true);
  const [verificationVisible, setVerificationVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <VerificationModal
        email={email}
        visible={verificationVisible}
        onClose={() => setVerificationVisible(false)}
      />

      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.back()}
          className="mt-2 h-11 w-11 items-start justify-center"
        >
          <Ionicons name="chevron-back" size={34} color={colors.textPrimary} />
        </TouchableOpacity>

        <View className="mt-7">
          <Text className="font-poppins-bold text-[29px] leading-[35px] text-text-primary">
            {copy.title}
          </Text>
          <Text className="mt-4 font-poppins-regular text-[15px] leading-[24px] text-text-secondary">
            {copy.subtitle}
            <Text className="text-[16px]">{copy.sparkle}</Text>
          </Text>
        </View>

        <View className="relative mt-10 items-center">
          <View className="absolute left-[92px] top-[18px] h-4 w-4 rotate-45 rounded-[4px] bg-warning" />
          <View className="absolute right-[70px] top-[18px] h-4 w-4 rotate-45 rounded-[4px] bg-info" />
          <View className="absolute right-[120px] top-[56px] h-3 w-3 rotate-45 rounded-[3px] bg-warning" />
          <Image
            source={images.mascotAuth}
            style={styles.mascot}
            contentFit="contain"
          />
        </View>

        <View className="mt-2">
          <AuthInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {copy.showPassword ? (
            <View className="mt-4">
              <AuthInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={secureEntry}
                showToggle
                onToggleSecureEntry={() => setSecureEntry((current) => !current)}
              />
            </View>
          ) : null}
        </View>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setVerificationVisible(true)}
          style={styles.primaryButtonShadow}
          className="mt-6 rounded-[20px] bg-lingua-deep-purple py-6"
        >
          <Text className="text-center font-poppins-semibold text-[19px] leading-[24px] text-white">
            {copy.buttonLabel}
          </Text>
        </TouchableOpacity>

        <View className="mt-8 flex-row items-center">
          <View className="h-px flex-1 bg-border" />
          <Text className="mx-6 font-poppins-regular text-[14px] leading-[20px] text-text-secondary">
            or continue with
          </Text>
          <View className="h-px flex-1 bg-border" />
        </View>

        <SocialAuthButton provider="google" />
        <SocialAuthButton provider="facebook" />
        <SocialAuthButton provider="apple" />

        <View className="mt-16 flex-row justify-center">
          <Text className="font-poppins-regular text-[14px] leading-[20px] text-text-secondary">
            {copy.footerPrefix}
          </Text>
          <Link href={copy.footerHref} asChild>
            <Text className="font-poppins-semibold text-[14px] leading-[20px] text-lingua-deep-purple">
              {copy.footerAction}
            </Text>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 10,
    paddingBottom: 32,
  },
  mascot: {
    width: 252,
    height: 182,
  },
  primaryButtonShadow: {
    boxShadow: "0 10px 24px rgba(91, 59, 246, 0.28)",
  },
});
