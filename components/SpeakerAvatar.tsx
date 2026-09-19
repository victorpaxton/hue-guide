import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";

import { colors, radius } from "@/constants/theme";
import type { SpeakerId } from "@/lib/discussion";

/**
 * The three portraits.
 *
 * `require` rather than a path held in data, because Metro resolves these at
 * build time and cannot follow a string — the same constraint that shapes
 * `constants/images.ts`. They are not *in* that file because it is the bridge
 * between bundled previews and downloaded heritage media, and these are UI
 * chrome: they ship with the app, are never downloaded, and are never content.
 *
 * Stored at 144px for a disc drawn at 42 — enough for a three-times display
 * without shipping the 500px originals, which were 764 KB between them.
 */
const faces: Record<SpeakerId, number> = {
  khoa: require("@/assets/images/speakers/khoa.png"),
  quan: require("@/assets/images/speakers/quan.png"),
  vy: require("@/assets/images/speakers/vy.png"),
};

export interface SpeakerAvatarProps {
  id: SpeakerId;
  size?: number;
  /** Rings the disc in the page colour, so overlapping avatars read as a stack. */
  ringed?: boolean;
}

/** One classmate's face, clipped to a disc. */
export function SpeakerAvatar({ id, size = 42, ringed = false }: SpeakerAvatarProps) {
  return (
    <View
      style={[
        styles.disc,
        { width: size, height: size, borderRadius: radius.pill },
        ringed ? styles.ringed : styles.outlined,
      ]}
    >
      <Image source={faces[id]} style={styles.face} contentFit="cover" transition={160} />
    </View>
  );
}

const styles = StyleSheet.create({
  disc: {
    // The portraits are drawn on near-white, so on a white bubble row they
    // would have no edge at all. The hairline is what separates them; it is not
    // the bordered-card pattern the design system rules out.
    overflow: "hidden",
    backgroundColor: colors.neutral.surface,
  },
  outlined: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.neutral.border,
  },
  ringed: {
    borderWidth: 2,
    borderColor: colors.neutral.card,
  },
  face: {
    width: "100%",
    height: "100%",
  },
});
