import { View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import type { ListStateVoterLinksOutput } from "@/lib/api.gen";
import { callPhone, openWeb } from "@/lib/open";

import { LinkRow, RowGroup } from "./LinkRow";

export type StateLinks = ListStateVoterLinksOutput["states"][number];

/** The official links for one state. A phone number shows only when it has been checked. */
export function StateLinkRows({ state }: { state: StateLinks }) {
  const rows: { label: string; onPress: () => void; icon: "checkmark.circle" | "doc.text" | "globe" | "phone" }[] = [];
  if (state.checkUrl) {
    const url = state.checkUrl;
    rows.push({ label: "Check your registration", icon: "checkmark.circle", onPress: () => openWeb(url) });
  }
  if (state.sampleBallotUrl) {
    const url = state.sampleBallotUrl;
    rows.push({ label: "See your official sample ballot", icon: "doc.text", onPress: () => openWeb(url) });
  }
  if (state.websiteUrl) {
    const url = state.websiteUrl;
    rows.push({ label: "Open your state's official voter lookup", icon: "globe", onPress: () => openWeb(url) });
  }
  if (state.phone) {
    const phone = state.phone;
    rows.push({ label: `Call ${phone}`, icon: "phone", onPress: () => callPhone(phone) });
  }
  return (
    <View className="gap-item">
      {rows.length > 0 ? (
        <RowGroup>
          {rows.map((row, i) => (
            <LinkRow
              key={row.label}
              label={row.label}
              icon={row.icon}
              trailing="external"
              last={i === rows.length - 1}
              onPress={row.onPress}
            />
          ))}
        </RowGroup>
      ) : (
        <Text className="text-muted-foreground">We have no official link for {state.name} yet.</Text>
      )}
      {state.phone ? null : (
        <Text variant="caption" className="px-inset">
          For help by phone, contact your local election office.
        </Text>
      )}
    </View>
  );
}

export function ListSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <View className="gap-item" accessibilityLabel="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} className="h-[72px] rounded-card bg-muted" />
      ))}
    </View>
  );
}

export function LoadFailed({ what, retry }: { what: string; retry: () => void }) {
  return (
    <View className="gap-item rounded-card bg-card p-inset">
      <Text className="font-medium text-[17px]">We could not load {what}.</Text>
      <Text variant="caption">Check your connection and try again.</Text>
      <Button variant="tinted" onPress={retry}>
        Try again
      </Button>
    </View>
  );
}
