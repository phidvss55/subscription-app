import {
  useAuth,
  useSSO,
  useSignIn,
  useSignUp,
} from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link, Redirect, useRouter } from "expo-router";
import { usePostHog } from "posthog-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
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
import {
  getClerkErrorMessage,
  navigateAfterClerkAuth,
  oauthRedirectUrl,
  useWarmUpBrowser,
} from "@/lib/clerk";
import { colors } from "@/theme";

type AuthMode = "signUp" | "signIn";

type AuthScreenProps = {
  mode: AuthMode;
};

type SocialProvider = "google" | "facebook" | "apple";

const socialStrategyMap = {
  apple: "oauth_apple",
  facebook: "oauth_facebook",
  google: "oauth_google",
} as const;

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
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const { startSSOFlow } = useSSO();
  const posthog = usePostHog();
  const copy = screenCopy[mode];
  useWarmUpBrowser();

  const [email, setEmail] = useState("alex@gmail.com");
  const [password, setPassword] = useState("password");
  const [secureEntry, setSecureEntry] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [oauthSubmitting, setOauthSubmitting] = useState<SocialProvider | null>(
    null,
  );
  const [submitting, setSubmitting] = useState(false);
  const [verificationPending, setVerificationPending] = useState(false);
  const [verificationVisible, setVerificationVisible] = useState(false);

  if (!isLoaded || !signIn || !signUp) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.brandDeepPurple} />
      </View>
    );
  }

  if (isSignedIn) {
    return <Redirect href="/" />;
  }

  const handlePrimaryAction = async () => {
    setErrorMessage("");
    setSubmitting(true);

    if (mode === "signUp") {
      posthog.capture("sign_up_submitted", { email });
    } else {
      posthog.capture("sign_in_submitted", { email });
    }

    try {
      if (mode === "signUp") {
        const { error } = await signUp.password({
          emailAddress: email,
          password,
        });

        if (error) {
          setErrorMessage(getClerkErrorMessage(error));
          return;
        }

        await signUp.verifications.sendEmailCode();
      } else {
        const { error } = await signIn.create({
          identifier: email,
        });

        if (error) {
          setErrorMessage(getClerkErrorMessage(error));
          return;
        }

        await signIn.emailCode.sendCode({
          emailAddress: email,
        });
      }

      setVerificationVisible(true);
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      posthog.capture("$exception", {
        $exception_list: [
          {
            type: err.name,
            value: err.message,
            stacktrace: { type: "raw", frames: err.stack ?? "" },
          },
        ],
        $exception_source: "auth_primary_action",
        mode,
      });
      setErrorMessage(getClerkErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerification = async (code: string) => {
    setErrorMessage("");
    setVerificationPending(true);

    try {
      if (mode === "signUp") {
        await signUp.verifications.verifyEmailCode({
          code,
        });

        if (signUp.status === "complete") {
          posthog.identify(email, {
            $set: { email },
            $set_once: { sign_up_date: new Date().toISOString() },
          });
          posthog.capture("sign_up_completed", { email });
          await signUp.finalize({
            navigate: async (params) => navigateAfterClerkAuth(router, params),
          });
          return;
        }
      } else {
        await signIn.emailCode.verifyCode({
          code,
        });

        if (signIn.status === "complete") {
          posthog.identify(email, { $set: { email } });
          posthog.capture("sign_in_completed", { email });
          await signIn.finalize({
            navigate: async (params) => navigateAfterClerkAuth(router, params),
          });
          return;
        }
      }

      setErrorMessage("Verification is not complete yet. Please try again.");
    } catch (error) {
      setErrorMessage(getClerkErrorMessage(error));
    } finally {
      setVerificationPending(false);
    }
  };

  const handleSocialAuth = async (provider: SocialProvider) => {
    setErrorMessage("");
    setOauthSubmitting(provider);
    posthog.capture("oauth_sign_in_started", { provider, mode });

    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: socialStrategyMap[provider],
        redirectUrl: oauthRedirectUrl,
      });

      if (createdSessionId && setActive) {
        posthog.capture("oauth_sign_in_completed", { provider, mode });
        await setActive({
          session: createdSessionId,
          navigate: async (params) => navigateAfterClerkAuth(router, params),
        });
        return;
      }

      setErrorMessage(
        "This social sign-in needs additional setup in your Clerk dashboard.",
      );
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      posthog.capture("$exception", {
        $exception_list: [
          {
            type: err.name,
            value: err.message,
            stacktrace: { type: "raw", frames: err.stack ?? "" },
          },
        ],
        $exception_source: "auth_oauth",
        provider,
        mode,
      });
      setErrorMessage(getClerkErrorMessage(error));
    } finally {
      setOauthSubmitting(null);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <VerificationModal
        email={email}
        errorMessage={errorMessage}
        onCodeChange={() => setErrorMessage("")}
        onComplete={handleVerification}
        pending={verificationPending}
        visible={verificationVisible}
        onClose={() => {
          setVerificationVisible(false);
          setErrorMessage("");
        }}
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
          disabled={submitting || verificationPending || oauthSubmitting !== null}
          onPress={handlePrimaryAction}
          style={styles.primaryButtonShadow}
          className="mt-6 rounded-[20px] bg-lingua-deep-purple py-6"
        >
          {submitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text className="text-center font-poppins-semibold text-[19px] leading-[24px] text-white">
              {copy.buttonLabel}
            </Text>
          )}
        </TouchableOpacity>

        {errorMessage && !verificationVisible ? (
          <Text className="mt-3 text-center font-poppins-regular text-[13px] leading-[20px] text-error">
            {errorMessage}
          </Text>
        ) : null}

        <View className="mt-8 flex-row items-center">
          <View className="h-px flex-1 bg-border" />
          <Text className="mx-6 font-poppins-regular text-[14px] leading-[20px] text-text-secondary">
            or continue with
          </Text>
          <View className="h-px flex-1 bg-border" />
        </View>

        <SocialAuthButton
          disabled={submitting || verificationPending || oauthSubmitting !== null}
          onPress={() => handleSocialAuth("google")}
          provider="google"
        />
        <SocialAuthButton
          disabled={submitting || verificationPending || oauthSubmitting !== null}
          onPress={() => handleSocialAuth("facebook")}
          provider="facebook"
        />
        <SocialAuthButton
          disabled={submitting || verificationPending || oauthSubmitting !== null}
          onPress={() => handleSocialAuth("apple")}
          provider="apple"
        />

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
