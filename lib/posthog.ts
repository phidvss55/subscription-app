import Constants from "expo-constants";
import PostHog from "posthog-react-native";

const apiKey = Constants.expoConfig?.extra?.posthogProjectToken as
  | string
  | undefined;
const host = Constants.expoConfig?.extra?.posthogHost as string | undefined;
const isConfigured = !!apiKey && apiKey !== "phc_your_project_token_here";

if (__DEV__ && !isConfigured) {
  console.warn(
    "PostHog: POSTHOG_PROJECT_TOKEN is not configured. Analytics will be disabled.",
  );
}

export const posthog = new PostHog(apiKey ?? "placeholder_key", {
  host,
  disabled: !isConfigured,
  captureAppLifecycleEvents: true,
  debug: __DEV__,
  flushAt: 20,
  flushInterval: 10000,
});
