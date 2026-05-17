import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  LayoutChangeEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors } from "@/theme";

type TabConfig = {
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
  label: string;
};

const TAB_CONFIG: Record<string, TabConfig> = {
  "ai-teacher": {
    activeIcon: "sparkles",
    inactiveIcon: "sparkles-outline",
    label: "AI Teacher",
  },
  chat: {
    activeIcon: "chatbubble",
    inactiveIcon: "chatbubble-outline",
    label: "Chat",
  },
  index: {
    activeIcon: "home",
    inactiveIcon: "home-outline",
    label: "Home",
  },
  learn: {
    activeIcon: "book",
    inactiveIcon: "book-outline",
    label: "Learn",
  },
  profile: {
    activeIcon: "person",
    inactiveIcon: "person-outline",
    label: "Profile",
  },
};

const ACTIVE_CIRCLE_SIZE = 54;

export function CustomTabBar({
  descriptors,
  navigation,
  state,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);
  const hasPositionedIndicator = useRef(false);
  const translateX = useRef(new Animated.Value(0)).current;

  const activeRoute = state.routes[state.index];
  const activeConfig = TAB_CONFIG[activeRoute.name];

  const indicatorOffset = useMemo(() => {
    if (!barWidth || state.routes.length === 0) {
      return 0;
    }

    const tabWidth = barWidth / state.routes.length;
    return state.index * tabWidth + (tabWidth - ACTIVE_CIRCLE_SIZE) / 2;
  }, [barWidth, state.index, state.routes.length]);

  useEffect(() => {
    if (!barWidth) {
      return;
    }

    if (!hasPositionedIndicator.current) {
      translateX.setValue(indicatorOffset);
      hasPositionedIndicator.current = true;
      return;
    }

    Animated.spring(translateX, {
      damping: 18,
      mass: 0.9,
      stiffness: 180,
      toValue: indicatorOffset,
      useNativeDriver: true,
    }).start();
  }, [barWidth, indicatorOffset, translateX]);

  const handleLayout = (event: LayoutChangeEvent) => {
    setBarWidth(event.nativeEvent.layout.width);
  };

  return (
    <View
      style={[
        styles.outerContainer,
        {
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
    >
      <View style={styles.shadowWrap}>
        <View style={styles.barContainer} onLayout={handleLayout}>
          {barWidth > 0 && activeConfig ? (
            <Animated.View
              pointerEvents="none"
              style={[
                styles.activeCircle,
                {
                  transform: [{ translateX }],
                },
              ]}
            >
              <Ionicons
                name={activeConfig.activeIcon}
                size={24}
                color={colors.background}
              />
            </Animated.View>
          ) : null}

          {state.routes.map((route, index) => {
            const config = TAB_CONFIG[route.name];
            const isFocused = state.index === index;
            const { options } = descriptors[route.key];

            if (!config) {
              return null;
            }

            const onPress = () => {
              const event = navigation.emit({
                canPreventDefault: true,
                target: route.key,
                type: "tabPress",
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name, route.params);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                target: route.key,
                type: "tabLongPress",
              });
            };

            return (
              <TouchableOpacity
                key={route.key}
                accessibilityLabel={options.tabBarAccessibilityLabel}
                accessibilityRole="button"
                accessibilityState={isFocused ? { selected: true } : {}}
                activeOpacity={0.82}
                onLongPress={onLongPress}
                onPress={onPress}
                style={styles.tabButton}
              >
                {isFocused ? (
                  <View style={styles.focusedSpacer} />
                ) : (
                  <View style={styles.inactiveTabContent}>
                    <Ionicons
                      name={config.inactiveIcon}
                      size={23}
                      color="#7B84A8"
                    />
                    <Text style={styles.inactiveLabel}>{config.label}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  activeCircle: {
    alignItems: "center",
    backgroundColor: colors.brandDeepPurple,
    borderRadius: 999,
    height: ACTIVE_CIRCLE_SIZE,
    justifyContent: "center",
    left: 0,
    position: "absolute",
    top: 11,
    width: ACTIVE_CIRCLE_SIZE,
    zIndex: 2,
  },
  barContainer: {
    backgroundColor: colors.background,
    borderRadius: 34,
    flexDirection: "row",
    minHeight: 86,
    overflow: "hidden",
    paddingHorizontal: 8,
    position: "relative",
  },
  focusedSpacer: {
    height: 54,
    width: 54,
  },
  inactiveLabel: {
    color: "#7B84A8",
    fontFamily: "PoppinsMedium",
    fontSize: 12,
    lineHeight: 16,
    marginTop: 6,
  },
  inactiveTabContent: {
    alignItems: "center",
    justifyContent: "center",
  },
  outerContainer: {
    backgroundColor: "transparent",
    paddingHorizontal: 12,
    paddingTop: 4,
  },
  shadowWrap: {
    borderRadius: 34,
    boxShadow: "0 -4px 30px rgba(13, 19, 43, 0.08)",
  },
  tabButton: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    minHeight: 86,
    paddingTop: 2,
  },
});
