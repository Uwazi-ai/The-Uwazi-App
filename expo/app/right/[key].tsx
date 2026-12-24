import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { ListSkeleton, LoadFailed } from "@/components/uwazi/States";
import { listRightsCards } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { rightsHues, space, useThemeColors } from "@/lib/theme";
import { useLoad } from "@/lib/use-load";

export default function RightDetailScreen() {
  const { key, state } = useLocalSearchParams<{ key: string; state?: string }>();
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const rights = useLoad("rights", listRightsCards);
  const card = rights.data?.cards.find((item) => item.key === key && (item.stateCode ?? "") === (state ?? ""));
  const hue = card ? rightsHues[card.color] : undefined;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: c.background }}
      contentContainerStyle={{
        ...readable,
        paddingHorizontal: space.margin,
        paddingTop: space.inset,
        paddingBottom: insets.bottom + space.group,
      }}
    >
      {card ? (
        <View>
          <Text className="font-semibold text-[13px]" style={{ color: hue?.ink ?? c.primary }}>
            {card.tag}
          </Text>
          <Text accessibilityRole="header" className="mt-stack font-heading text-foreground" style={{ fontSize: 34, lineHeight: 40 }}>
            {card.title}
          </Text>
          <Text className="mt-inset font-medium text-[17px] leading-[24px]">{card.blurb}</Text>
          {card.detail ? <Text className="mt-inset text-[17px] leading-[24px] text-foreground/90">{card.detail}</Text> : null}
          {card.source ? (
            <View className="mt-group rounded-card bg-card p-inset">
              <Text className="font-semibold text-[13px] text-muted-foreground">Source</Text>
              <Text className="mt-inline text-[15px] leading-[21px]">{card.source}</Text>
            </View>
          ) : null}
        </View>
      ) : rights.failed ? (
        <LoadFailed what="this card" retry={rights.retry} />
      ) : rights.loading ? (
        <ListSkeleton rows={3} />
      ) : (
        <Text className="text-muted-foreground">This card is no longer available.</Text>
      )}
    </ScrollView>
  );
}
