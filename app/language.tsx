import { useAuth } from "@clerk/expo";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link, Redirect, useRouter } from "expo-router";
import { usePostHog } from "posthog-react-native";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LanguageOptionCard } from "@/components/language/language-option-card";
import { images } from "@/constants/images";
import { languages } from "@/data/languages";
import { useLanguageStore } from "@/store/language-store";
import { LanguageCode } from "@/types/learning";
import { colors } from "@/theme";

export default function LanguageScreen() {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const posthog = usePostHog();
  const { hasHydrated, selectedLanguageCode, setSelectedLanguage } =
    useLanguageStore();
  const [query, setQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState<LanguageCode>("es");
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchChange = useCallback(
    (text: string) => {
      setQuery(text);
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
      if (text.trim().length > 0) {
        searchTimerRef.current = setTimeout(() => {
          posthog.capture("language_searched", { query: text.trim() });
        }, 600);
      }
    },
    [posthog],
  );

  useEffect(() => {
    if (selectedLanguageCode) {
      setSelectedCode(selectedLanguageCode);
    }
  }, [selectedLanguageCode]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredLanguages = normalizedQuery
    ? languages.filter((language) =>
        [language.name, language.nativeName, language.description]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : languages;

  const selectedLanguage =
    languages.find((language) => language.code === selectedCode) ?? languages[0];

  if (!isLoaded || !hasHydrated) {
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
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-row items-center justify-center">
          <Link href="/" asChild>
            <TouchableOpacity
              activeOpacity={0.85}
              className="absolute left-0 h-[42px] w-[42px] items-start justify-center"
            >
              <Feather name="chevron-left" size={30} color={colors.textPrimary} />
            </TouchableOpacity>
          </Link>

          <Text className="font-poppins-semibold text-[18px] leading-[24px] text-text-primary">
            Choose a language
          </Text>
        </View>

        <View className="mt-8 flex-row items-center rounded-[24px] border border-border bg-surface px-5">
          <Feather name="search" size={22} color="#8A94B2" />
          <TextInput
            value={query}
            onChangeText={handleSearchChange}
            placeholder="Search languages"
            placeholderTextColor="#8A94B2"
            underlineColorAndroid="transparent"
            style={styles.searchInput}
          />
        </View>

        <Text className="mt-8 font-poppins-semibold text-[16px] leading-[22px] text-text-primary">
          Popular
        </Text>

        <View className="mt-4 gap-[14px]">
          {filteredLanguages.length > 0 ? (
            filteredLanguages.map((language) => (
              <LanguageOptionCard
                key={language.code}
                language={language}
                isSelected={language.code === selectedCode}
                onPress={() => setSelectedCode(language.code)}
              />
            ))
          ) : (
            <View className="rounded-[26px] border border-border bg-surface px-5 py-6">
              <Text className="font-poppins-semibold text-[16px] leading-[22px] text-text-primary">
                No languages found
              </Text>
              <Text className="mt-1 font-poppins-regular text-[14px] leading-[21px] text-text-secondary">
                Try searching for Spanish, French, or Japanese.
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            posthog.capture("language_confirmed", {
              language_code: selectedCode,
              language_name: selectedLanguage.name,
            });
            setSelectedLanguage(selectedCode);
            router.replace("/");
          }}
          style={styles.confirmButtonShadow}
          className="mt-5 rounded-[26px] bg-lingua-deep-purple px-6 py-[18px]"
        >
          <Text className="text-center font-poppins-semibold text-[17px] leading-[22px] text-white">
            Continue with {selectedLanguage.name}
          </Text>
        </TouchableOpacity>

        <View style={styles.earthContainer} className="mt-7">
          <Image
            source={images.earth}
            style={styles.earthImage}
            contentFit="cover"
            contentPosition="bottom center"
          />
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
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 0,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 16,
    paddingLeft: 14,
    color: colors.textPrimary,
    fontFamily: "PoppinsRegular",
    fontSize: 16,
    lineHeight: 22,
  },
  confirmButtonShadow: {
    boxShadow: "0 14px 30px rgba(91, 59, 246, 0.22)",
  },
  earthContainer: {
    height: 184,
    overflow: "hidden",
  },
  earthImage: {
    width: "100%",
    height: "100%",
  },
});
