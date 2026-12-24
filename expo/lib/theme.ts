import { DarkTheme, DefaultTheme, type Theme } from "expo-router";
import { colorScheme, useColorScheme } from "nativewind";
import { type ColorValue, DynamicColorIOS, Platform, StyleSheet } from "react-native";

export { innerRadius, radius } from "./radius";

// Spacing steps in pt; the same names as the Tailwind spacing tokens.
export const space = { inline: 4, stack: 8, item: 12, inset: 16, margin: 20, group: 32, pause: 48, hero: 96 } as const;

// One device pixel: the width of every separator line (`border-hairline`, `h-hairline` in classes).
export const hairline = StyleSheet.hairlineWidth;

// Hex mirror of the RGB channels in global.css — change a token in both places.
const uwaziDark = {
  background: "#080808",
  foreground: "#f6f6f8",
  card: "#111111",
  cardForeground: "#f6f6f8",
  primary: "#9bd34b",
  primaryForeground: "#0a0a0a",
  secondary: "#1a1a1a",
  secondaryForeground: "#f6f6f8",
  muted: "#1a1a1a",
  mutedForeground: "#a0a0a8",
  destructive: "#ff453a",
  destructiveForeground: "#000000",
  border: "#262626",
  input: "#1c1c1c",
} as const;

// UWAZI is one dark appearance, so both schemes hold the same values.
export const palette = { light: uwaziDark, dark: uwaziDark } as const;

// Rights card hues: one lightness family, each with a deep wash of itself for the card ground.
export const rightsHues: Record<string, { ink: string; wash: string }> = {
  coral: { ink: "#ff8a73", wash: "#2a1512" },
  sky: { ink: "#6cc4f5", wash: "#0f2230" },
  violet: { ink: "#b79cff", wash: "#1d1830" },
  teal: { ink: "#4fd1b8", wash: "#0d2622" },
  pink: { ink: "#f58ac0", wash: "#2b1422" },
  amber: { ink: "#f2b84b", wash: "#2a200c" },
  blue: { ink: "#7aa7ff", wash: "#111d33" },
  lime: { ink: "#9bd34b", wash: "#18230c" },
};

export const fonts = {
  heading: "Axis-Extrabold",
  body: "Inter-400",
  medium: "Inter-500",
  semibold: "Inter-600",
  bold: "Inter-700",
} as const;

export type ColorScheme = keyof typeof palette;
export type ThemeColors = (typeof palette)[ColorScheme];

// NativeWind's store is what `dark:` utilities read, so hook colors and utilities cannot disagree.
export function useAppColorScheme(): ColorScheme {
  return useColorScheme().colorScheme === "dark" ? "dark" : "light";
}

export function useThemeColors(): ThemeColors {
  return palette[useAppColorScheme()];
}

/**
 * A color with a light and a dark value, for style props on every platform (`DynamicColorIOS` throws on Android).
 *
 * iOS swaps it natively when the appearance changes. Android and web return the value for the scheme at the time
 * of the call, so call it while rendering a component that re-renders on a scheme change (one using `useThemeColors`).
 */
export function dynamicColor(light: string, dark: string): ColorValue {
  if (Platform.OS === "ios") return DynamicColorIOS({ light, dark });
  return colorScheme.get() === "dark" ? dark : light;
}

function navigationTheme(scheme: ColorScheme, base: Theme): Theme {
  const colors = palette[scheme];
  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

export const navigationThemes: Record<ColorScheme, Theme> = {
  light: navigationTheme("light", DefaultTheme),
  dark: navigationTheme("dark", DarkTheme),
};
