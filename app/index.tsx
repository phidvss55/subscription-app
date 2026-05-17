import { useAuth } from "@clerk/expo";
import { Image } from "expo-image";
import { Link, Redirect } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ColorSwatch } from "@/components/design-system/color-swatch";
import { SectionCard } from "@/components/design-system/section-card";
import { TypographyRow } from "@/components/design-system/typography-row";
import { images } from "@/constants/images";
import {
  colors,
  neutralPalette,
  primaryPalette,
  semanticPalette,
  typographyScale,
} from "@/theme";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();
  const { width } = useWindowDimensions();
  const isWide = width >= 1120;

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.brandDeepPurple} />
      </View>
    );
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-5 rounded-[24px] border border-border bg-white p-5">
          <Text className="font-poppins-semibold text-[18px] leading-[24px] text-text-primary">
            Preview the onboarding screen
          </Text>
          <Text className="mt-2 font-poppins-regular text-[14px] leading-[22px] text-text-secondary">
            Open the first app screen built from the provided mobile design.
          </Text>
          <Link href="/onboarding" asChild>
            <Text className="mt-4 self-start rounded-[18px] bg-lingua-deep-purple px-5 py-3 font-poppins-semibold text-[14px] leading-[18px] text-white">
              Open onboarding
            </Text>
          </Link>

          <Link href="/language" asChild>
            <Text className="mt-3 self-start rounded-[18px] border border-border bg-surface px-5 py-3 font-poppins-semibold text-[14px] leading-[18px] text-text-primary">
              Open language selection
            </Text>
          </Link>
        </View>

        <View className={isWide ? "flex-row gap-5" : "gap-5"}>
          <View className={isWide ? "w-[49%] gap-5" : "gap-5"}>
            <SectionCard title="Brand">
              <View className="flex-row items-center gap-6">
                <Image
                  source={images.mascotLogo}
                  style={styles.logo}
                  contentFit="contain"
                />
                <Text className="font-poppins-bold text-[64px] leading-[76px] text-text-primary">
                  lingua
                </Text>
              </View>
            </SectionCard>

            <SectionCard title="Colors">
              <View>
                <Text className="ds-section-label">Primary</Text>
                <View className="mt-4 flex-row flex-wrap gap-x-4 gap-y-6">
                  {primaryPalette.map((swatch) => (
                    <ColorSwatch key={swatch.label} {...swatch} />
                  ))}
                </View>
              </View>

              <View className="mt-10">
                <Text className="ds-section-label">Semantic</Text>
                <View className="mt-4 flex-row flex-wrap gap-x-4 gap-y-6">
                  {semanticPalette.map((swatch) => (
                    <ColorSwatch key={swatch.label} {...swatch} size="small" />
                  ))}
                </View>
              </View>

              <View className="mt-10">
                <Text className="ds-section-label">Neutrals</Text>
                <View className="mt-4 flex-row flex-wrap gap-x-4 gap-y-6">
                  {neutralPalette.map((swatch) => (
                    <ColorSwatch key={swatch.label} {...swatch} size="small" />
                  ))}
                </View>
              </View>
            </SectionCard>
          </View>

          <View className={isWide ? "w-[49%]" : ""}>
            <SectionCard title="Typography" className="h-full">
              <Text className="ds-section-label">Font Family</Text>
              <Text className="mt-7 font-poppins-bold text-[64px] leading-[76px] text-text-primary">
                Poppins
              </Text>
              <Text className="mt-5 max-w-[560px] ds-body-md text-text-secondary">
                Poppins is a modern, geometric sans-serif typeface that provides
                excellent readability and a friendly personality.
              </Text>

              <View className="mt-8">
                {typographyScale.map((item) => (
                  <TypographyRow key={item.token} {...item} />
                ))}
              </View>
            </SectionCard>
          </View>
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
    paddingHorizontal: 28,
    paddingTop: 20,
    paddingBottom: 36,
  },
  logo: {
    width: 118,
    height: 118,
  },
});
