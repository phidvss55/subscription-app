import { useAuth } from "@clerk/expo";
import { Image } from "expo-image";
import { Link, Redirect } from "expo-router";
import { usePostHog } from "posthog-react-native";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SpeechBubble } from "@/components/onboarding/speech-bubble";
import { images } from "@/constants/images";
import { colors } from "@/theme";

export default function OnboardingScreen() {
  const { isLoaded, isSignedIn } = useAuth();
  const posthog = usePostHog();

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.brandDeepPurple} />
      </View>
    );
  }

  if (isSignedIn) {
    return <Redirect href="/" />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View className="items-center">
          <View className="mt-1 flex-row items-center gap-3">
            <Image
              source={images.mascotLogo}
              style={styles.headerLogo}
              contentFit="contain"
            />
            <Text className="font-poppins-bold text-[36px] leading-[42px] text-text-primary">
              muolingo
            </Text>
          </View>
        </View>

        <View className="mt-8 px-2">
          <Text className="font-poppins-bold text-[31px] leading-[39px] text-text-primary">
            Your AI language
          </Text>
          <Text className="mt-1 font-poppins-bold text-[31px] leading-[39px] text-lingua-purple">
            teacher.
          </Text>
          <Text className="mt-5 max-w-[292px] font-poppins-regular text-[15px] leading-[27px] text-text-secondary">
            Real conversations, personalized lessons, anytime, anywhere.
          </Text>
        </View>

        <View className="relative mt-10 min-h-[410px] justify-end">
          <SpeechBubble
            text="Hello!"
            className="absolute left-2 top-4 -rotate-[7deg]"
            bubbleClassName="bg-[#EEF5FF]"
            tailClassName="bg-[#EEF5FF]"
            textClassName="font-poppins-medium text-[23px] leading-[28px] text-black"
          />
          <SpeechBubble
            text="¡Hola!"
            className="absolute right-0 top-5 rotate-[9deg]"
            bubbleClassName="bg-[#F5F3FF]"
            tailClassName="bg-[#F5F3FF]"
            textClassName="font-poppins-semibold text-[23px] leading-[28px] text-lingua-deep-purple"
          />
          <SpeechBubble
            text="你好!"
            className="absolute right-3 top-[154px]"
            bubbleClassName="bg-[#FFF5EE]"
            tailClassName="bg-[#FFF5EE]"
            textClassName="font-poppins-semibold text-[23px] leading-[28px] text-[#FF6B4A]"
          />

          <View className="items-center">
            <Image
              source={images.mascotWelcome}
              style={styles.heroMascot}
              contentFit="contain"
            />
          </View>
        </View>

        <Link href="/" asChild>
          <Text className="mt-3 self-center font-poppins-medium text-[14px] leading-[20px] text-text-secondary">
            Back to home
          </Text>
        </Link>

        <Link href="/sign-up" asChild>
          <TouchableOpacity
            activeOpacity={0.9}
            className="mt-9"
            onPress={() => posthog.capture("onboarding_get_started_tapped")}
          >
            <View style={styles.buttonShadow}>
              <View className="rounded-[22px] bg-lingua-deep-purple px-7 py-6">
                <View className="flex-row items-center justify-center">
                  <Text className="font-poppins-semibold text-[18px] leading-[24px] text-white">
                    Get Started
                  </Text>
                  <Text className="ml-24 font-poppins-medium text-[30px] leading-[30px] text-white">
                    ›
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </Link>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 34,
    paddingTop: 14,
    paddingBottom: 26,
  },
  headerLogo: {
    width: 52,
    height: 52,
  },
  heroMascot: {
    width: 345,
    height: 345,
  },
  buttonShadow: {
    borderRadius: 22,
    boxShadow: "0 10px 24px rgba(91, 59, 246, 0.28)",
  },
});
