import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { PressableScale } from "@/components/PressableScale";
import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, fontFamily, motion, radius, shadow } from "@/constants/theme";
import { t } from "@/lib/content";
import { formatDistance } from "@/lib/geo";
import type { Lang, Stop } from "@/types/heritage";

interface StopCardProps {
  stop: Stop;
  lang: Lang;
  distanceM?: number;
  isNearest: boolean;
  isListened: boolean;
  isStamped: boolean;
  guest: boolean;
  /** Position in the list, used to stagger the entrance. */
  index?: number;
  onPress: () => void;
  onImHere: () => void;
  onEarnStamp: () => void;
}

export function StopCard({
  stop,
  lang,
  distanceM,
  isNearest,
  isListened,
  isStamped,
  guest,
  index = 0,
  onPress,
  onImHere,
  onEarnStamp,
}: StopCardProps) {
  // The card's action follows the stop's state: get me there, then reward the
  // listening. Once the story has been heard, "I'm here" has nothing left to do
  // and the stamp is the only thing outstanding.
  const stampReady = isListened && !isStamped;
  const photo = getStopPhoto(stop.id);
  const inRange = distanceM !== undefined && distanceM <= stop.triggerRadiusM;

  return (
    // Staggered rather than all at once: eight cards appearing together is a
    // page load, eight cards arriving in sequence is a list being dealt out.
    <Animated.View entering={FadeInDown.delay(index * motion.stagger).duration(motion.duration.base)}>
      <PressableScale
        onPress={onPress}
        style={[styles.card, shadow.card, isNearest && styles.cardNearest]}
      >
      <View className="flex-row gap-3">
        <View>
          {photo ? (
            <Image source={photo} style={styles.thumb} contentFit="cover" transition={200} />
          ) : (
            <View style={[styles.thumb, styles.thumbEmpty]} />
          )}

          {/* On the thumbnail rather than beside the title: it reads as a
              position in a sequence, and it frees the title's full width. */}
          <View
            style={[
              styles.orderBadge,
              isStamped && styles.orderStamped,
              isNearest && !isStamped && styles.orderNearest,
            ]}
          >
            {isStamped ? (
              <Ionicons name="ribbon" size={12} color={colors.neutral.onDark} />
            ) : (
              <Text
                style={[styles.orderText, isNearest && styles.orderTextOnDark]}
              >
                {stop.order}
              </Text>
            )}
          </View>
        </View>

        <View className="flex-1 justify-center">
          <Text className="h4" numberOfLines={1}>
            {t(stop.name, lang)}
          </Text>

          <Text className="body-sm text-text-secondary mt-1" numberOfLines={2}>
            {t(stop.summary, lang)}
          </Text>
        </View>
      </View>

      <View className="flex-row items-center justify-between gap-3 mt-3">
        {inRange ? (
          <View style={styles.herePill}>
            <View style={styles.hereDot} />
            <Text style={styles.hereText}>{s("youAreHere", lang)}</Text>
          </View>
        ) : (
          <View className="flex-row items-center gap-1.5 flex-1">
            {distanceM !== undefined && (
              <>
                <Ionicons
                  name="navigate-outline"
                  size={12}
                  color={colors.neutral.textSecondary}
                />
                <Text className="caption">{formatDistance(distanceM)}</Text>
              </>
            )}
          </View>
        )}

        {isStamped ? (
          <View style={styles.doneRow}>
            <Ionicons name="checkmark-circle" size={13} color={colors.primary.gold} />
            <Text style={styles.doneText}>{s("stampEarned", lang)}</Text>
          </View>
        ) : stampReady ? (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onEarnStamp}
            hitSlop={8}
            style={[styles.action, styles.actionPrimary]}
          >
            <Text style={[styles.actionText, styles.actionTextPrimary]}>
              {s(guest ? "practice" : "startCheck", lang)}
            </Text>
            <Ionicons name="arrow-forward" size={12} color={colors.neutral.onDark} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onImHere}
            hitSlop={8}
            style={styles.action}
          >
            <Ionicons name="play" size={12} color={colors.neutral.textPrimary} />
            <Text style={styles.actionText}>{s("imHere", lang)}</Text>
          </TouchableOpacity>
        )}
      </View>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.neutral.card,
    borderRadius: radius.card,
    padding: 14,
    // Transparent rather than absent, so the nearest card's ring does not
    // change the layout when it appears.
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  cardNearest: {
    borderColor: colors.primary.indigo,
    backgroundColor: colors.primary.indigoWash,
  },
  thumb: {
    width: 82,
    height: 82,
    borderRadius: radius.panel,
    backgroundColor: colors.neutral.surface,
  },
  thumbEmpty: {
    backgroundColor: colors.primary.indigoWash,
  },
  orderBadge: {
    position: "absolute",
    top: -5,
    left: -5,
    minWidth: 24,
    height: 24,
    paddingHorizontal: 6,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.card,
    borderWidth: 2,
    borderColor: colors.neutral.card,
    ...shadow.card,
  },
  orderNearest: {
    backgroundColor: colors.primary.indigo,
  },
  orderStamped: {
    backgroundColor: colors.primary.gold,
  },
  orderText: {
    fontFamily: fontFamily.bold,
    fontSize: 12,
    color: colors.neutral.textSecondary,
  },
  orderTextOnDark: {
    color: colors.neutral.onDark,
  },
  herePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.primary.indigo,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  hereDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.neutral.onDark,
  },
  hereText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 11,
    color: colors.neutral.onDark,
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  actionPrimary: {
    backgroundColor: colors.primary.indigo,
  },
  actionText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    color: colors.neutral.textPrimary,
  },
  actionTextPrimary: {
    color: colors.neutral.onDark,
  },
  doneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  doneText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    color: colors.primary.gold,
  },
});
