import { ReactNode } from "react";
import { Text, View } from "react-native";

type SectionCardProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

export function SectionCard({
  title,
  children,
  className,
}: SectionCardProps) {
  const cardClassName = ["ds-card", className].filter(Boolean).join(" ");

  return (
    <View className={cardClassName}>
      <Text className="ds-section-title">{title}</Text>
      <View className="mt-2.5 ds-divider" />
      <View className="mt-8">{children}</View>
    </View>
  );
}
