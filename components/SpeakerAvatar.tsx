import { StyleSheet, Text, View } from "react-native";

import { colors, fontFamily, fontSize, radius } from "@/constants/theme";
import { speakers, type SpeakerId } from "@/lib/discussion";

export interface SpeakerAvatarProps {
  id: SpeakerId;
  size?: number;
  /** Rings the disc in the page colour, so overlapping avatars read as a stack. */
  ringed?: boolean;
}

/**
 * One classmate's initial in a disc.
 *
 * Three speakers have to be told apart and the palette has exactly one loud
 * colour, so they are separated by tone within indigo rather than by three
 * competing hues. Reaching for a second bright colour here would also spend the
 * one thing gold is reserved for — stamps and the passport.
 */
export function SpeakerAvatar({ id, size = 36, ringed = false }: SpeakerAvatarProps) {
  const disc = {
    width: size,
    height: size,
    borderRadius: radius.pill,
    ...tone[id],
    ...(ringed ? { borderWidth: 2, borderColor: colors.neutral.card } : null),
  };

  return (
    <View style={[styles.disc, disc]}>
      <Text
        style={[
          styles.letter,
          { fontSize: size < 30 ? fontSize.caption : fontSize.bodySm },
          id === "vy" && styles.letterOnWash,
        ]}
      >
        {speakers[id].name.charAt(0)}
      </Text>
    </View>
  );
}

const tone: Record<SpeakerId, { backgroundColor: string; borderColor?: string; borderWidth?: number }> = {
  khoa: { backgroundColor: colors.primary.indigo },
  quyen: { backgroundColor: colors.primary.indigoDeep },
  vy: {
    backgroundColor: colors.primary.indigoWash,
    borderColor: colors.primary.indigo,
    borderWidth: 1,
  },
};

const styles = StyleSheet.create({
  disc: {
    alignItems: "center",
    justifyContent: "center",
  },
  letter: {
    fontFamily: fontFamily.bold,
    color: colors.neutral.onDark,
  },
  letterOnWash: {
    color: colors.primary.indigoDeep,
  },
});
