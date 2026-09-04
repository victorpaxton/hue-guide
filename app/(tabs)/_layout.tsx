import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AssistantFab } from "@/components/AssistantFab";
import { MiniPlayer } from "@/components/MiniPlayer";
import { s } from "@/constants/strings";
import { colors, fontFamily, radius, shadow, tabBar } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

/**
 * A floating tab bar rather than a docked one.
 *
 * Detaching it from the bottom edge is what makes the content read as a page
 * the bar is sitting on rather than a pane bolted above a toolbar, and it gives
 * the mini player somewhere to park that does not look like a second toolbar.
 *
 * The cost is that content no longer stops where the bar starts, so every tab
 * screen has to pad its own scroll view — `tabScreenPadding` exists so the
 * three of them cannot drift apart.
 */
export default function TabsLayout() {
  const lang = useAppStore((state) => state.lang);
  const insets = useSafeAreaInsets();

  const barBottom = insets.bottom + tabBar.gap;

  return (
    <View style={styles.root}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary.indigo,
          tabBarInactiveTintColor: colors.neutral.textSecondary,
          tabBarLabelStyle: {
            fontFamily: fontFamily.semiBold,
            fontSize: 11,
            marginTop: 2,
          },
          tabBarItemStyle: { paddingTop: 8 },
          tabBarStyle: {
            position: "absolute",
            left: tabBar.inset,
            right: tabBar.inset,
            bottom: barBottom,
            height: tabBar.height,
            paddingBottom: 8,
            backgroundColor: colors.neutral.card,
            borderRadius: radius.card,
            // The default hairline draws across the floating card's top edge.
            borderTopWidth: 0,
            ...shadow.floating,
          },
        }}
      >
        <Tabs.Screen
          name="route"
          options={{
            title: s("routeTitle", lang),
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "footsteps" : "footsteps-outline"}
                color={color}
                size={21}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="passport"
          options={{
            title: s("passportTitle", lang),
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "ribbon" : "ribbon-outline"} color={color} size={21} />
            ),
          }}
        />
      </Tabs>

      {/* Outside the Tabs so both survive a tab switch, and inset to the same
          margin so all of it reads as one stack of floating furniture.

          A column, so the assistant button rides on top of the mini player
          rather than needing to know how tall the player is — and drops back
          down on its own when nothing is playing and MiniPlayer renders null. */}
      <View
        style={[
          styles.floating,
          { bottom: barBottom + tabBar.height + tabBar.playerGap },
        ]}
        pointerEvents="box-none"
      >
        <View style={styles.fabRow} pointerEvents="box-none">
          <AssistantFab />
        </View>
        <MiniPlayer />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  floating: {
    position: "absolute",
    left: tabBar.inset,
    right: tabBar.inset,
    gap: tabBar.playerGap,
  },
  // Right-aligned so the button clears the mini player's title rather than
  // sitting over the middle of it.
  fabRow: {
    alignItems: "flex-end",
  },
});
