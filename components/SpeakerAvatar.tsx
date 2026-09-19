import { StyleSheet, Text, View } from "react-native";

import { colors, radius } from "@/constants/theme";
import { speakers, type SpeakerId } from "@/lib/discussion";

export interface SpeakerAvatarProps {
  id: SpeakerId;
  size?: number;
  /** Rings the disc in the page colour, so overlapping avatars read as a stack. */
  ringed?: boolean;
}

/**
 * One classmate's face.
 *
 * The face is an emoji rather than bundled art: illustrations would be asset
 * files to licence, size and keep in two resolutions, and three colourful
 * portraits would fight a palette built around a single loud colour. The disc
 * behind it stays in the indigo family for that reason — the colour on this
 * screen comes from the faces, which is enough, and does not spend what gold is
 * reserved for.
 *
 * The expressions carry the personalities, which is why the screen needs no row
 * introducing who these three are.
 */
export function SpeakerAvatar({ id, size = 38, ringed = false }: SpeakerAvatarProps) {
  return (
    <View
      style={[
        styles.disc,
        tone[id],
        { width: size, height: size, borderRadius: radius.pill },
        ringed && styles.ringed,
      ]}
    >
      {/* Emoji sit high in their line box; the nudge centres the face optically. */}
      <Text style={[styles.face, { fontSize: Math.round(size * 0.52), lineHeight: size }]}>
        {speakers[id].emoji}
      </Text>
    </View>
  );
}

/**
 * One wash for all three, deliberately.
 *
 * Giving each classmate their own tinted disc was tempting and wrong: the only
 * washes available are gold, which is reserved for stamps and the passport, and
 * the semantic ones, which mean success and error. Spending either here would
 * cost more than it bought, and the faces already tell the three apart.
 */
const tone: Record<SpeakerId, { backgroundColor: string }> = {
  khoa: { backgroundColor: colors.primary.indigoWash },
  quyen: { backgroundColor: colors.primary.indigoWash },
  vy: { backgroundColor: colors.primary.indigoWash },
};

const styles = StyleSheet.create({
  disc: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  ringed: {
    borderWidth: 2,
    borderColor: colors.neutral.card,
  },
  face: {
    textAlign: "center",
  },
});
