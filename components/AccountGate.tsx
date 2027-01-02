import { router } from "expo-router";
import { type ReactNode } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { PrimaryButton } from "@/components/PrimaryButton";
import { SignIn } from "@/components/SignIn";
import { s } from "@/constants/strings";
import { colors } from "@/constants/theme";
import { useAccount } from "@/store/accountStore";
import { useAppStore } from "@/store/appStore";

interface AccountGateProps {
  children: ReactNode;
  allowGuest?: boolean;
}

// Resolve the session before starting playback so a returning member's first
// story is recorded against the right passport.
export function AccountGate({ children, allowGuest = false }: AccountGateProps) {
  const { member, checking, unavailable } = useAccount();
  const lang = useAppStore((state) => state.lang);
  if (checking)
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator color={colors.primary.indigo} />
      </View>
    );
  if (allowGuest && !member) return <>{children}</>;
  if (unavailable)
    return (
      <View className="flex-1 items-center justify-center gap-4 px-6 bg-background">
        <Text className="body-md text-center">{s("accountUnavailable", lang)}</Text>
        <PrimaryButton label={s("reloadView", lang)} onPress={() => window.location.reload()} />
        <PrimaryButton
          variant="ghost"
          label={s("backToExplore", lang)}
          onPress={() => router.replace("/")}
        />
      </View>
    );
  return member ? (
    <View key={member.id} className="flex-1">
      {children}
    </View>
  ) : (
    <SignIn />
  );
}
