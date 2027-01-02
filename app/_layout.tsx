import "../global.css";

import {
  BeVietnamPro_400Regular,
  BeVietnamPro_500Medium,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
  useFonts,
} from "@expo-google-fonts/be-vietnam-pro";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { AccountGate } from "@/components/AccountGate";
import { NarrationProvider } from "@/components/NarrationProvider";
import { s } from "@/constants/strings";
import { colors, fontFamily } from "@/constants/theme";
import { routes } from "@/lib/content";
import { bootAccount, useAccount } from "@/store/accountStore";
import { useAppStore } from "@/store/appStore";
import { useAssetStore } from "@/store/assetStore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(bootAccount, []);
  const member = useAccount((state) => state.member);
  const lang = useAppStore((state) => state.lang);
  const hydrateAll = useAssetStore((state) => state.hydrateAll);

  // Be Vietnam Pro, not Poppins: Poppins ships no Vietnamese subset, so tone
  // marks (ế ộ ữ) would fall back to a system face mid-sentence. One family
  // across the whole app — there is no serif any more.
  const [fontsLoaded, fontError] = useFonts({
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold,
    BeVietnamPro_700Bold,
  });

  // Falling back to the system face costs the Vietnamese diacritics their
  // proper shapes; waiting forever costs the visitor the whole app.
  const ready = fontsLoaded || Boolean(fontError);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  // Read what is already downloaded before anything renders media. Deliberately
  // in an effect rather than at module scope: expo-router renders routes under
  // Node during a web export, where the filesystem module is absent, and an
  // import-time filesystem read would fail the export.
  useEffect(() => {
    hydrateAll(routes.map((route) => route.id));
  }, [hydrateAll]);

  if (!ready) return null;

  return (
    <NarrationProvider>
      <Stack
        screenLayout={({ route, children }) =>
          route.name === "index" || route.name === "landing" ? (
            <>{children}</>
          ) : (
            <AccountGate allowGuest={["(tabs)", "tour", "stop/[id]", "check/[id]"].includes(route.name)}>
              {children}
            </AccountGate>
          )
        }
        screenOptions={{
          headerShown: !!member,
          headerStyle: { backgroundColor: colors.neutral.background },
          headerTintColor: colors.primary.indigo,
          headerShadowVisible: false,
          /**
           * Chevron only, no back text.
           *
           * iOS labels the back button with the previous route's title, and a
           * route with no title falls back to its name — which is how the
           * assistant and the settings screens came to offer a back button
           * reading "(tabs)", the literal folder name of the group underneath.
           *
           * Titling that group would fix the label, but the label is not worth
           * having: these titles are Vietnamese and long ("Kiểm tra câu
           * chuyện"), and a back word plus a screen title competes for a header
           * that has room for one of them. "minimal" also closes the whole
           * class of bug rather than this one instance — `headerBackTitleVisible`
           * is gone in native-stack 7, this is its replacement.
           */
          headerBackButtonDisplayMode: "minimal",
          headerTitleStyle: {
            fontFamily: fontFamily.semiBold,
            fontSize: 16,
            color: colors.neutral.textPrimary,
          },
          contentStyle: { backgroundColor: colors.neutral.background },
        }}
      >
        <Stack.Screen name="tour" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* The stop screen carries its own title; the rest would otherwise
            present a blank header bar. */}
        <Stack.Screen name="stop/[id]" options={{ headerShown: true, title: "" }} />
        <Stack.Screen name="check/[id]" options={{ headerShown: true, title: s("checkTitle", lang) }} />
        <Stack.Screen name="discussion/[id]" options={{ title: s("discussionTitle", lang) }} />
        <Stack.Screen name="gallery/[id]" options={{ title: s("throughEyes", lang) }} />
        <Stack.Screen name="photo/[id]" options={{ title: s("addSouvenir", lang) }} />
        <Stack.Screen name="settings" options={{ title: s("settingsTitle", lang) }} />
        <Stack.Screen name="assistant" options={{ title: s("assistantTitle", lang) }} />
      </Stack>
    </NarrationProvider>
  );
}
