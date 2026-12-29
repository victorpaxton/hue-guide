import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { SlideInDown } from "react-native-reanimated";

import { useNarration } from "@/components/NarrationProvider";
import { s } from "@/constants/strings";
import { colors, fontFamily, motion, radius, shadow } from "@/constants/theme";
import { getStop, t } from "@/lib/content";
import { useAppStore } from "@/store/appStore";

interface MiniPlayerProps {
  tour?: {
    id: string;
    previous?: () => void;
    next?: () => void;
    pending?: boolean;
  };
}

/**
 * Playback follows the visitor across screens, so the control has to as well.
 * Arriving at a stop starts a story from the route list; without this bar the
 * only pause button lives inside that stop's own screen.
 *
 * Deep indigo rather than another white surface: this is the one element that
 * appears unbidden, on top of whatever the visitor was reading, and it has to
 * be obvious at a glance which story is talking and how to stop it.
 */
export function MiniPlayer({ tour }: MiniPlayerProps) {
  const lang = useAppStore((state) => state.lang);
  const narration = useNarration();

  const id = tour?.id ?? narration.activeStopId;
  const stop = id ? getStop(id) : undefined;
  const active = id === narration.activeStopId;
  const playing = active && narration.playing;
  if (!stop) return null;

  const percent = Math.min(100, Math.max(0, Math.round(active ? narration.progress * 100 : 0)));

  return (
    // Slides up from behind the tab bar rather than appearing: the visitor did
    // not ask for this bar, so it has to explain where it came from.
    <Animated.View
      entering={tour ? undefined : SlideInDown.duration(motion.duration.base)}
      style={[styles.bar, shadow.floating]}
    >
      <TouchableOpacity
        accessibilityRole="button"
        activeOpacity={0.85}
        onPress={() => router.push(`/stop/${stop.id}`)}
        style={styles.body}
      >
        <View className="flex-row items-center gap-1.5">
          {playing && <View style={styles.liveDot} />}
          <Text style={styles.status}>
            {playing
              ? s("nowPlaying", lang)
              : active && narration.finished
                ? s("tourReplay", lang)
                : s("nowPaused", lang)}
          </Text>
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {t(stop.name, lang)}
        </Text>
      </TouchableOpacity>

      {tour && (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={s("tourPrev", lang)}
          disabled={!tour.previous}
          onPress={tour.previous}
          style={[styles.skip, !tour.previous && styles.disabled]}
        >
          <Ionicons name="play-skip-back" size={21} color={colors.neutral.onDark} />
        </TouchableOpacity>
      )}
      <TouchableOpacity
        accessibilityRole="button"
        disabled={tour?.pending}
        accessibilityLabel={s(playing ? "pause" : "play", lang)}
        activeOpacity={0.8}
        onPress={() =>
          active && narration.finished
            ? narration.playStop(stop.id, true)
            : narration.toggle(stop.id)
        }
        hitSlop={tour ? 2 : 10}
        style={styles.button}
      >
        <Ionicons
          name={playing ? "pause" : "play"}
          size={19}
          color={colors.primary.indigoDeep}
          // Optical centring: the play triangle's mass sits left of its box.
          style={playing ? undefined : styles.playGlyph}
        />
      </TouchableOpacity>

      {tour && (
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={s("nextStop", lang)}
          disabled={!tour.next}
          onPress={tour.next}
          style={[styles.skip, !tour.next && styles.disabled]}
        >
          <Ionicons name="play-skip-forward" size={21} color={colors.neutral.onDark} />
        </TouchableOpacity>
      )}
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingLeft: 18,
    paddingRight: 10,
    paddingVertical: 11,
    backgroundColor: colors.primary.indigoDeep,
    borderRadius: radius.card,
    // Clips the progress track to the rounded corners.
    overflow: "hidden",
  },
  skip: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  disabled: { opacity: 0.3 },
  body: {
    flex: 1,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary.gold,
  },
  status: {
    fontFamily: fontFamily.medium,
    fontSize: 11,
    color: colors.neutral.onDarkMuted,
  },
  title: {
    fontFamily: fontFamily.semiBold,
    fontSize: 15,
    lineHeight: 21,
    color: colors.neutral.onDark,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.onDark,
  },
  playGlyph: {
    marginLeft: 2,
  },
  track: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  fill: {
    height: 3,
    backgroundColor: colors.primary.gold,
  },
});
