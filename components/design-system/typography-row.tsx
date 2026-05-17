import { Text, View } from "react-native";

type TypographyRowProps = {
  token: string;
  description: string;
  size: string;
  weight: string;
  lineHeight: string;
  className: string;
};

export function TypographyRow({
  token,
  description,
  size,
  weight,
  lineHeight,
  className,
}: TypographyRowProps) {
  return (
    <View className="flex-row items-start border-b border-border/70 py-6 last:border-b-0">
      <View className="w-[28%] pr-4">
        <Text className={className}>{token}</Text>
      </View>
      <View className="w-[36%] pr-4">
        <Text className="ds-meta">{description}</Text>
      </View>
      <View className="w-[12%] pr-3">
        <Text className="ds-meta">{size}</Text>
      </View>
      <View className="w-[14%] pr-3">
        <Text className="ds-meta">{weight}</Text>
      </View>
      <View className="w-[10%]">
        <Text className="ds-meta">{lineHeight}</Text>
      </View>
    </View>
  );
}
