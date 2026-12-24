import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export type AppTab = {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
};

// One list for the phone tab bar and Quick view's, so they cannot drift apart.
export const tabs: AppTab[] = [
  { name: "index", title: "Rights", sf: { default: "shield", selected: "shield.fill" }, md: "shield", web: "shield" },
  {
    name: "vote",
    title: "Vote",
    sf: { default: "checkmark.square", selected: "checkmark.square.fill" },
    md: "how_to_vote",
    web: "how_to_vote",
  },
  {
    name: "more",
    title: "More",
    sf: { default: "ellipsis.circle", selected: "ellipsis.circle.fill" },
    md: "more_horiz",
    web: "more_horiz",
  },
];

export const accent = "#9bd34b";
export const accentTint = "#2a3a14";
