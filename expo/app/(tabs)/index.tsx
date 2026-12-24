import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, Pressable, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { ListSkeleton, LoadFailed } from "@/components/uwazi/States";
import { listRightsCards, listStateVoterLinks, type ListRightsCardsOutput } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { useMyState } from "@/lib/my-state";
import { symbolProps } from "@/lib/symbols";
import { useTabScreenPadding } from "@/lib/tab-insets";
import { rightsHues, space, useThemeColors } from "@/lib/theme";
import { useLoad } from "@/lib/use-load";

type RightsCard = ListRightsCardsOutput["cards"][number];

function Card({ card }: { card: RightsCard }) {
  const hue = rightsHues[card.color] ?? rightsHues["lime"];
  const c = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${card.title}. ${card.blurb}`}
      onPress={() => router.push({ pathname: "/right/[key]", params: { key: card.key, state: card.stateCode ?? "" } })}
      className="rounded-card p-inset active:opacity-80"
      style={{ backgroundColor: hue?.wash ?? c.card, minHeight: card.large ? 188 : 0 }}
    >
      <Text className="font-semibold text-[13px]" style={{ color: hue?.ink ?? c.primary }}>
        {card.tag}
      </Text>
      <View className="flex-1 justify-end pt-item">
        <Text
          className="font-heading text-foreground"
          style={card.large ? { fontSize: 34, lineHeight: 40 } : { fontSize: 22, lineHeight: 28 }}
        >
          {card.title}
        </Text>
        <Text className="mt-stack font-body text-[15px] leading-[21px] text-foreground/80">{card.blurb}</Text>
      </View>
    </Pressable>
  );
}

export default function RightsScreen() {
  const c = useThemeColors();
  const padding = useTabScreenPadding();
  const rights = useLoad("rights", listRightsCards);
  const states = useLoad("states", listStateVoterLinks);
  const myState = useMyState();
  const stateName = states.data?.states.find((s) => s.code === myState)?.name ?? myState;

  const all = rights.data?.cards ?? [];
  const cards = all.filter((card) => card.stateCode === null || card.stateCode === myState);
  const hasStateCards = cards.some((card) => card.stateCode !== null);

  return (
    <FlatList
      data={cards}
      keyExtractor={(card) => `${card.stateCode ?? "all"}-${card.key}`}
      renderItem={({ item }) => <Card card={item} />}
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: c.background }}
      contentContainerStyle={{ ...readable, ...padding, paddingHorizontal: space.margin, gap: space.item }}
      ListHeaderComponent={
        <View className="pb-stack">
          <Text className="font-heading text-[15px] text-primary">UWAZI</Text>
          <Text accessibilityRole="header" className="mt-stack font-heading text-foreground" style={{ fontSize: 34, lineHeight: 40 }}>
            Know your rights
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={myState ? `Your state is ${stateName}. Change it.` : "Choose your state"}
            onPress={() => router.push("/choose-state")}
            className="mt-inset min-h-[48px] flex-row items-center gap-stack self-start rounded-control bg-secondary px-inset active:opacity-80"
          >
            <SymbolView {...symbolProps("mappin")} size={18} tintColor={c.primary} />
            <Text className="font-semibold text-[15px]">{myState ? stateName : "Choose your state"}</Text>
            <SymbolView {...symbolProps("chevron.down")} size={14} tintColor={c.mutedForeground} />
          </Pressable>
          {rights.data && myState && !hasStateCards ? (
            <Text variant="caption" className="mt-item">
              These rights apply in every state. See the Vote tab for official {stateName} links.
            </Text>
          ) : null}
          {rights.data && !myState ? (
            <Text variant="caption" className="mt-item">
              These rights apply in every state. Choose yours to see state rules.
            </Text>
          ) : null}
        </View>
      }
      ListEmptyComponent={
        rights.failed ? <LoadFailed what="your rights" retry={rights.retry} /> : rights.loading ? <ListSkeleton rows={4} /> : undefined
      }
      ListFooterComponent={
        cards.length > 0 ? (
          <Text variant="caption" className="pt-item">
            Each card names its source. UWAZI is nonpartisan and does not endorse candidates or parties.
          </Text>
        ) : undefined
      }
    />
  );
}
