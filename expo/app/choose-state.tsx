import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { FlatList, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { ListSkeleton, LoadFailed } from "@/components/uwazi/States";
import { listStateVoterLinks } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { setMyState, useMyState } from "@/lib/my-state";
import { symbolProps } from "@/lib/symbols";
import { space, useThemeColors } from "@/lib/theme";
import { useLoad } from "@/lib/use-load";

export default function ChooseStateScreen() {
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const { data, loading, failed, retry } = useLoad("states", listStateVoterLinks);
  const myState = useMyState();

  return (
    <FlatList
      data={data?.states ?? []}
      keyExtractor={(state) => state.code}
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: c.background }}
      contentContainerStyle={{
        ...readable,
        paddingHorizontal: space.margin,
        paddingTop: space.inset,
        paddingBottom: insets.bottom + space.group,
      }}
      renderItem={({ item }) => {
        const selected = item.code === myState;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => {
              setMyState(item.code);
              router.back();
            }}
            className="active:bg-secondary"
          >
            <View className="min-h-[52px] flex-row items-center px-stack">
              <Text className={selected ? "flex-1 font-semibold text-[17px] text-primary" : "flex-1 text-[17px]"}>{item.name}</Text>
              {selected ? <SymbolView {...symbolProps("checkmark")} size={18} tintColor={c.primary} /> : null}
            </View>
            <View className="ml-stack h-hairline bg-border" />
          </Pressable>
        );
      }}
      ListHeaderComponent={
        <Text variant="caption" className="pb-item">
          Kept on this phone only.
        </Text>
      }
      ListEmptyComponent={failed ? <LoadFailed what="the states" retry={retry} /> : loading ? <ListSkeleton /> : undefined}
    />
  );
}
