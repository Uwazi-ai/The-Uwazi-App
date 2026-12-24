import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { space } from "@/lib/theme";

/** Padding for a tab screen's scroll content: the iPhone tab bar insets it itself, Android and Quick view do not. */
export function useTabScreenPadding(): { paddingTop: number; paddingBottom: number } {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  if (Platform.OS === "ios") return { paddingTop: space.inset, paddingBottom: space.group };
  return { paddingTop: insets.top + space.inset, paddingBottom: clearance + space.group };
}
