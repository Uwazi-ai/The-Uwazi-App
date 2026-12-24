import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, type TextInputInstance, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { LinkRow, RowGroup } from "@/components/uwazi/LinkRow";
import { getMe, getWebLinks } from "@/lib/api.gen";
import { readable } from "@/lib/layout";
import { getMyState, setMyState } from "@/lib/my-state";
import { openWeb } from "@/lib/open";
import { signIn } from "@/lib/supabase-auth";
import { space, useThemeColors } from "@/lib/theme";
import { useLoad } from "@/lib/use-load";

export default function SignInScreen() {
  const c = useThemeColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const passwordRef = useRef<TextInputInstance>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const { data: links } = useLoad("web-links", getWebLinks);

  async function submit() {
    if (busy) return;
    if (!email.trim() || !password) {
      setProblem("Enter your email and password.");
      return;
    }
    setBusy(true);
    setProblem(null);
    try {
      await signIn(email.trim(), password);
    } catch {
      setProblem("That email and password did not match. Check them and try again.");
      setBusy(false);
      return;
    }
    // Carry the saved state over when this phone has none chosen yet.
    try {
      const me = await getMe();
      if (me.stateCode && !getMyState()) setMyState(me.stateCode);
    } catch {
      // The account is signed in either way.
    }
    setBusy(false);
    if (router.canGoBack()) router.back();
    else router.replace("/more");
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: c.background }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          ...readable,
          paddingHorizontal: space.margin,
          paddingTop: space.inset,
          paddingBottom: insets.bottom + space.group,
        }}
      >
        <Text accessibilityRole="header" className="font-heading text-foreground" style={{ fontSize: 30, lineHeight: 36 }}>
          Welcome back
        </Text>
        <Text className="mt-stack font-body text-[15px] leading-[21px] text-muted-foreground">
          Use the same email and password as on the UWAZI website.
        </Text>

        <View className="mt-group gap-item">
          <Input
            accessibilityLabel="Email"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            textContentType="username"
            autoComplete="email"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <Input
            ref={passwordRef}
            accessibilityLabel="Password"
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            textContentType="password"
            autoComplete="current-password"
            returnKeyType="go"
            onSubmitEditing={() => void submit()}
          />
          {problem ? (
            <Text accessibilityLiveRegion="polite" className="font-body text-[15px] leading-[21px] text-destructive">
              {problem}
            </Text>
          ) : null}
          <Button disabled={busy} className={busy ? "opacity-60" : undefined} onPress={() => void submit()}>
            {busy ? "Signing in" : "Sign in"}
          </Button>
        </View>

        {links ? (
          <View className="mt-group">
            <RowGroup>
              <LinkRow label="Forgot your password?" trailing="external" onPress={() => openWeb(links.forgotPassword)} />
              <LinkRow label="Create an account" detail="Opens the UWAZI website" trailing="external" last onPress={() => openWeb(links.signUp)} />
            </RowGroup>
          </View>
        ) : null}

        <Text variant="caption" className="mt-group">
          If you joined with Google or Apple, set a password with "Forgot your password?" first.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
