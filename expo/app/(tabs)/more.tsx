import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { LinkRow, RowGroup, SectionTitle } from "@/components/uwazi/LinkRow";
import { ListSkeleton, LoadFailed } from "@/components/uwazi/States";
import { getMe, getWebLinks } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { openWeb } from "@/lib/open";
import { useTabScreenPadding } from "@/lib/tab-insets";
import { space, useThemeColors } from "@/lib/theme";
import { supabase } from "@/integrations/supabase/client";
import { useSession } from "@/lib/supabase-auth";
import { useLoad } from "@/lib/use-load";

export default function MoreScreen() {
  const c = useThemeColors();
  const padding = useTabScreenPadding();
  const { data, loading, failed, retry } = useLoad("web-links", getWebLinks);
  const router = useRouter();
  const { session, loading: sessionLoading } = useSession();
  const userId = session?.user.id ?? null;
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    setName(null);
    if (!userId) return;
    let live = true;
    getMe()
      .then((me) => {
        if (live) setName(me.displayName);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [userId]);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: c.background }}
      contentContainerStyle={{ ...readable, ...padding, paddingHorizontal: space.margin }}
    >
      <Text accessibilityRole="header" className="font-heading text-foreground" style={{ fontSize: 34, lineHeight: 40 }}>
        More
      </Text>
      {sessionLoading ? null : (
        <View className="mt-group">
          <SectionTitle>Your account</SectionTitle>
          {session ? (
            <View>
              <Text className="mb-item font-body text-[15px] leading-[21px] text-muted-foreground">
                {`Signed in as ${name ?? session.user.email ?? "your UWAZI account"}.`}
              </Text>
              <RowGroup>
                <LinkRow
                  label="Sign out"
                  icon="rectangle.portrait.and.arrow.right"
                  last
                  onPress={() => {
                    // This phone only: the website and other devices stay signed in.
                    void supabase.auth.signOut({ scope: "local" });
                  }}
                />
              </RowGroup>
            </View>
          ) : (
            <RowGroup>
              <LinkRow
                label="Sign in"
                detail="Use your UWAZI account"
                icon="person.circle"
                last
                onPress={() => router.push("/sign-in")}
              />
            </RowGroup>
          )}
        </View>
      )}
      <View className="mt-group">
        {data ? (
          <View>
            <SectionTitle>UWAZI on the web</SectionTitle>
            <RowGroup>
              <LinkRow label="Free Rides" detail="Rides to the polls" icon="car" trailing="external" onPress={() => openWeb(data.rides)} />
              <LinkRow label="Ask UWAZI" detail="Civic questions, answered" icon="sparkles" trailing="external" onPress={() => openWeb(data.ask)} />
              <LinkRow label="Learn" detail="Short civic lessons" icon="book" trailing="external" onPress={() => openWeb(data.learn)} />
              <LinkRow label="My Ballot" detail="Your contests and notes" icon="doc.text" trailing="external" last onPress={() => openWeb(data.ballot)} />
            </RowGroup>
            <View className="mt-group">
              <SectionTitle>About</SectionTitle>
              <RowGroup>
                <LinkRow label="Privacy Policy" icon="lock" trailing="external" onPress={() => openWeb(data.privacy)} />
                <LinkRow label="Terms of Service" icon="doc.text" trailing="external" last onPress={() => openWeb(data.terms)} />
              </RowGroup>
            </View>
          </View>
        ) : failed ? (
          <LoadFailed what="these links" retry={retry} />
        ) : loading ? (
          <ListSkeleton rows={5} />
        ) : null}
      </View>
      <Text variant="caption" className="mt-group">
        UWAZI is nonpartisan. We do not endorse candidates or parties.
      </Text>
    </ScrollView>
  );
}
