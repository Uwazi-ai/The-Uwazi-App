import { useLocalSearchParams } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useToast } from "@/components/ui/Toast";
import { ListSkeleton, LoadFailed, StateLinkRows } from "@/components/uwazi/States";
import { listStateVoterLinks } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { setMyState, useMyState } from "@/lib/my-state";
import { space, useThemeColors } from "@/lib/theme";
import { useLoad } from "@/lib/use-load";

export default function StateScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const { data, loading, failed, retry } = useLoad("states", listStateVoterLinks);
  const myState = useMyState();
  const state = data?.states.find((s) => s.code === code);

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
      {state ? (
        <View>
          <Text accessibilityRole="header" className="font-heading text-foreground" style={{ fontSize: 34, lineHeight: 40 }}>
            {state.name}
          </Text>
          <Text variant="caption" className="mb-group mt-stack">
            Official election office links.
          </Text>
          <StateLinkRows state={state} />
          {myState === state.code ? (
            <Text variant="caption" className="mt-group px-inset">
              This is your state.
            </Text>
          ) : (
            <Button
              variant="tinted"
              className="mt-group"
              onPress={() => {
                const before = myState;
                setMyState(state.code);
                toast.show({
                  message: `${state.name} is now your state`,
                  action: { label: "Undo", onPress: () => setMyState(before) },
                });
              }}
            >
              Make this my state
            </Button>
          )}
        </View>
      ) : failed ? (
        <LoadFailed what="this state" retry={retry} />
      ) : loading ? (
        <ListSkeleton rows={3} />
      ) : (
        <Text className="text-muted-foreground">We have no links for this state.</Text>
      )}
    </ScrollView>
  );
}
