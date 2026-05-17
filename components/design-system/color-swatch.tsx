import { Text, View } from "react-native";

type ColorSwatchProps = {
  label: string;
  value: string;
  className: string;
  size?: "large" | "small";
};

export function ColorSwatch({
  label,
  value,
  className,
  size = "large",
}: ColorSwatchProps) {
  const swatchClassName = [
    "rounded-[16px]",
    size === "large" ? "h-[104px]" : "h-[82px]",
    className,
  ].join(" ");

  return (
    <View className={size === "large" ? "w-[23%] min-w-[140px]" : "w-[18%] min-w-[112px]"}>
      <View className={swatchClassName} />
      <Text className="mt-3 ds-body-sm uppercase">{label}</Text>
      <Text className="mt-0.5 ds-body-sm">{value}</Text>
    </View>
  );
}
