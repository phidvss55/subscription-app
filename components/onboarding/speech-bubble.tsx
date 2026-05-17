import { Text, View } from "react-native";

type SpeechBubbleProps = {
  text: string;
  textClassName: string;
  bubbleClassName: string;
  tailClassName: string;
  className?: string;
};

export function SpeechBubble({
  text,
  textClassName,
  bubbleClassName,
  tailClassName,
  className,
}: SpeechBubbleProps) {
  const containerClassName = ["items-center", className].filter(Boolean).join(" ");

  return (
    <View className={containerClassName}>
      <View className={["rounded-[22px] px-5 py-4", bubbleClassName].join(" ")}>
        <Text className={textClassName}>{text}</Text>
      </View>
      <View className={["-mt-1 h-4 w-4 rotate-45 rounded-[3px]", tailClassName].join(" ")} />
    </View>
  );
}
