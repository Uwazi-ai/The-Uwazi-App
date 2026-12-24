import { router } from "expo-router";
import { FlatList, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { LinkRow, SectionTitle } from "@/components/uwazi/LinkRow";
import { ListSkeleton, LoadFailed, StateLinkRows } from "@/components/uwazi/States";
import { listStateVoterLinks } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { useMyState } from "@/lib/my-state";
import { useTabScreenPadding } from "@/lib/tab-insets";
import { space, useThemeColors } from "@/lib/theme";
import { useLoad } from "@/lib/use-load";

export default function VoteScreen() {
  const c = useThemeColors();
  const padding = useTabScreenPadding();
  const { data, loading, failed, retry } = useLoad("states", listStateVoterLinks);
  const myState = useMyState();
  const states = data?.states ?? [];
  const mine = states.find((s) => s.code === myState);

  return (
    <FlatList
      data={states}
      keyExtractor={(state) => state.code}
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: c.background }}
      contentContainerStyle={{ ...readable, ...padding, paddingHorizontal: space.margin }}
      renderItem={({ item, index }) => (
        <View
          className="overflow-hidden bg-card"
          style={{
            borderTopLeftRadius: index === 0 ? 22 : 0,
            borderTopRightRadius: index === 0 ? 22 : 0,
            borderBottomLeftRadius: index === states.length - 1 ? 22 : 0,
            borderBottomRightRadius: index === states.length - 1 ? 22 : 0,
          }}
        >
          <LinkRow
            label={item.name}
            last={index === states.length - 1}
            onPress={() => router.push({ pathname: "/state/[code]", params: { code: item.code } })}
          />
        </View>
      )}
      ListHeaderComponent={
        <View>
          <Text accessibilityRole="header" className="font-heading text-foreground" style={{ fontSize: 34, lineHeight: 40 }}>
            Vote
          </Text>
          <Text variant="caption" className="mt-stack">
            Official election office links only.
          </Text>
          <View className="mt-group">
            {mine ? (
              <View>
                <SectionTitle>{mine.name}</SectionTitle>
                <StateLinkRows state={mine} />
              </View>
            ) : data ? (
              <View className="gap-item rounded-card bg-card p-inset">
                <Text className="font-medium text-[17px]">Choose your state to keep its links here.</Text>
                <Button onPress={() => router.push("/choose-state")}>Choose your state</Button>
              </View>
            ) : null}
          </View>
          {states.length > 0 ? (
            <View className="mt-group">
              <SectionTitle>All states</SectionTitle>
            </View>
          ) : null}
        </View>
      }
      ListEmptyComponent={failed ? <LoadFailed what="the state links" retry={retry} /> : loading ? <ListSkeleton /> : undefined}
    />
  );
}
