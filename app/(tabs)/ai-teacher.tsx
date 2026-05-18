import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/theme";

export default function AiTeacherTabScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text className="font-poppins-semibold text-[14px] leading-[20px] text-lingua-deep-purple">
            Tab placeholder
          </Text>
          <Text className="mt-3 font-poppins-bold text-[28px] leading-[34px] text-text-primary">
            AI Teacher
          </Text>
          <Text className="mt-3 font-poppins-regular text-[15px] leading-[24px] text-text-secondary">
            This placeholder keeps the route ready for future AI voice and video
            teaching flows while the custom bottom tabs are being set up.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: colors.border,
    borderRadius: 30,
    borderWidth: 1,
    boxShadow: "0 18px 50px rgba(13, 19, 43, 0.06)",
    paddingHorizontal: 24,
    paddingVertical: 26,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingBottom: 146,
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
});
