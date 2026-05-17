import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { LanguageCode } from "@/types/learning";

type LanguageStore = {
  hasHydrated: boolean;
  selectedLanguageCode: LanguageCode | null;
  clearSelectedLanguage: () => void;
  setHasHydrated: (hasHydrated: boolean) => void;
  setSelectedLanguage: (languageCode: LanguageCode) => void;
};

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      hasHydrated: false,
      selectedLanguageCode: null,
      clearSelectedLanguage: () => set({ selectedLanguageCode: null }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setSelectedLanguage: (selectedLanguageCode) => set({ selectedLanguageCode }),
    }),
    {
      name: "language-storage",
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      partialize: (state) => ({
        selectedLanguageCode: state.selectedLanguageCode,
      }),
    },
  ),
);
