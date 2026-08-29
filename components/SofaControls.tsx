import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { s } from "@/constants/strings";
import { colors, fontFamily, radius } from "@/constants/theme";
import type { SofaWalk } from "@/hooks/useProximity";
import type { Lang, Stop } from "@/types/heritage";

interface SofaControlsProps {
  walk: SofaWalk;
  stops: Stop[];
  lang: Lang;
}

/**
 * Steering for the simulated walk, shown only while sofa mode is driving.
 *
 * Testing stop six should not cost five stops of waiting, and the walk running
 * off the end of the route should not need a settings round-trip to restart.
 */
export function SofaControls({ walk, stops, lang }: SofaControlsProps) {
  return (
    <View style={styles.panel}>
      <View className="flex-row items-center gap-3">
        {/* A walk that is switched on but standing still looks broken unless it
            says why it is waiting. */}
        {walk.blocked ? (
          <View className="flex-row items-center gap-1.5 flex-1">
            <Ionicons name="hourglass-outline" size={13} color={colors.primary.indigo} />
            <Text style={styles.waiting}>{s("sofaWaiting", lang)}</Text>
          </View>
        ) : (
          <Text className="caption flex-1">{s("sofaWalk", lang)}</Text>
        )}

        <TouchableOpacity activeOpacity={0.8} onPress={walk.toggle} style={styles.action}>
          <Ionicons
            name={walk.running ? "pause" : "play"}
            size={13}
            color={colors.neutral.textPrimary}
          />
          <Text style={styles.actionLabel}>
            {walk.running ? s("sofaPause", lang) : s("sofaRun", lang)}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.8} onPress={walk.restart} style={styles.action}>
          <Ionicons name="refresh" size={13} color={colors.neutral.textPrimary} />
          <Text style={styles.actionLabel}>{s("sofaRestart", lang)}</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center gap-2">
        <Text className="caption">{s("sofaJump", lang)}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.jumps}>
          {stops.map((stop, index) => (
            <TouchableOpacity
              key={stop.id}
              activeOpacity={0.8}
              onPress={() => walk.seekToStop(index)}
              style={styles.jump}
            >
              <Text style={styles.jumpLabel}>{stop.order}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.primary.indigoWash,
    borderRadius: radius.panel,
    padding: 14,
    gap: 12,
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.neutral.card,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  actionLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    color: colors.neutral.textPrimary,
  },
  waiting: {
    flex: 1,
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    color: colors.primary.indigo,
  },
  jumps: {
    gap: 8,
  },
  jump: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: colors.neutral.card,
  },
  jumpLabel: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    color: colors.primary.indigo,
  },
});
