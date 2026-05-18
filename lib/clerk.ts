import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { Href, Router } from "expo-router";
import { useEffect } from "react";
import { Platform } from "react-native";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}

export const clerkPublishableKey = publishableKey;

WebBrowser.maybeCompleteAuthSession();

export function useWarmUpBrowser() {
  useEffect(() => {
    if (Platform.OS !== "android") {
      return;
    }

    void WebBrowser.warmUpAsync();

    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);
}

export const oauthRedirectUrl = Linking.createURL("oauth-native-callback", {
  scheme: "vibesubscriptionapp",
});

type ClerkNavigateParams = {
  decorateUrl: (path: string) => string;
  session?: {
    currentTask?: unknown;
  } | null;
};

export async function navigateAfterClerkAuth(
  router: Router,
  params: ClerkNavigateParams,
) {
  if (params.session?.currentTask) {
    return;
  }

  const url = params.decorateUrl("/");

  if (url.startsWith("http") && typeof window !== "undefined") {
    window.location.href = url;
    return;
  }

  router.replace(url as Href);
}

export function getClerkErrorMessage(error: unknown) {
  if (typeof error !== "object" || error === null) {
    return "Something went wrong. Please try again.";
  }

  const maybeError = error as {
    errors?: {
      longMessage?: string;
      message?: string;
    }[];
  };

  const firstError = maybeError.errors?.[0];

  return (
    firstError?.longMessage ??
    firstError?.message ??
    "Something went wrong. Please try again."
  );
}
