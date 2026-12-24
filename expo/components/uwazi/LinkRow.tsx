import type { SFSymbol } from "expo-symbols";
import { SymbolView } from "expo-symbols";
import { Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

type LinkRowProps = {
  label: string;
  detail?: string;
  icon?: SFSymbol;
  trailing?: "chevron" | "external";
  last?: boolean;
  onPress: () => void;
};

/** One tappable row of a grouped list. The whole row is the target. */
export function LinkRow({ label, detail, icon, trailing = "chevron", last, onPress }: LinkRowProps) {
  const c = useThemeColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} className="active:bg-secondary">
      <View className="min-h-[56px] flex-row items-center gap-item px-inset py-item">
        {icon ? <SymbolView {...symbolProps(icon)} size={22} tintColor={c.primary} /> : null}
        <View className="flex-1">
          <Text className="font-medium text-[17px] leading-[22px]">{label}</Text>
          {detail ? <Text className="font-body text-[13px] leading-[18px] text-muted-foreground">{detail}</Text> : null}
        </View>
        <SymbolView
          {...symbolProps(trailing === "external" ? "arrow.up.right" : "chevron.right", {
            android: trailing === "external" ? "open_in_new" : "chevron_right",
          })}
          size={16}
          tintColor={c.mutedForeground}
        />
      </View>
      {last ? null : <View className="ml-inset h-hairline bg-border" />}
    </Pressable>
  );
}

export function RowGroup({ children }: { children: React.ReactNode }) {
  return <View className="overflow-hidden rounded-card bg-card">{children}</View>;
}

export function SectionTitle({ children }: { children: string }) {
  return <Text className="mb-item font-semibold text-[13px] text-muted-foreground">{children}</Text>;
}
