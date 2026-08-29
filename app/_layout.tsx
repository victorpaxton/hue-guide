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

import { NarrationProvider } from "@/components/NarrationProvider";
import { s } from "@/constants/strings";
import { colors, fontFamily } from "@/constants/theme";
import { routes } from "@/lib/content";
import { useAppStore } from "@/store/appStore";
import { useAssetStore } from "@/store/assetStore";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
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
        screenOptions={{
          headerStyle: { backgroundColor: colors.neutral.background },
          headerTintColor: colors.primary.indigo,
          headerShadowVisible: false,
          headerTitleStyle: {
            fontFamily: fontFamily.semiBold,
            fontSize: 16,
            color: colors.neutral.textPrimary,
          },
          contentStyle: { backgroundColor: colors.neutral.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* The stop screen carries its own title; the rest would otherwise
            present a blank header bar. */}
        <Stack.Screen name="stop/[id]" options={{ title: "" }} />
        <Stack.Screen name="guide/[id]" options={{ title: s("guideTitle", lang) }} />
        <Stack.Screen name="check/[id]" options={{ title: s("checkTitle", lang) }} />
        <Stack.Screen name="photo/[id]" options={{ title: s("takePhoto", lang) }} />
        <Stack.Screen name="settings" options={{ title: s("settingsTitle", lang) }} />
      </Stack>
    </NarrationProvider>
  );
}
