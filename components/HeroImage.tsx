import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import { StyleSheet, View, type ViewStyle } from "react-native";

import Animated, { type useAnimatedStyle } from "react-native-reanimated";

import type { AssetSource } from "@/constants/images";
import { colors, photoScrim, radius } from "@/constants/theme";

interface HeroImageProps {
  /** A bundled preview id or a downloaded `file://` URI — expo-image takes both. */
  source?: AssetSource;
  height: number;
  /** Laid over the scrim, bottom-aligned — a title, a caption, a badge row. */
  children?: ReactNode;
  /** Laid over the image, top-aligned — chips and badges. Never scrimmed. */
  overlay?: ReactNode;
  /** Square off the corners where the image meets a screen edge. */
  square?: boolean;
  /** Flatten the bottom corners where a footer is joined directly beneath. */
  flatBottom?: boolean;
  style?: ViewStyle;
  photoStyle?: ReturnType<typeof useAnimatedStyle<ViewStyle>>;
}

/**
 * A photograph with a gradient scrim and content over it.
 *
 * The scrim is the whole point. Text dropped straight onto a photograph is
 * legible until the moment the picture behind it is bright, and the sky is
 * bright in most of these; a gradient buys contrast without flattening the
 * image the way a flat overlay does.
 *
 * `transition` fades the image in rather than popping it, which is the
 * difference between a travel app and a form with pictures on it.
 */
export function HeroImage({
  source,
  height,
  children,
  overlay,
  square,
  flatBottom,
  photoStyle,
  style,
}: HeroImageProps) {
  return (
    <View
      style={[
        styles.frame,
        square && styles.square,
        flatBottom && styles.flatBottom,
        // Deep indigo rather than grey: an unphotographed stop should look
        // deliberate, and white text still has to read on top of it.
        !source && styles.unphotographed,
        { height },
        style,
      ]}
    >
      {source ? (
        <Animated.View style={[StyleSheet.absoluteFill, photoStyle]}>
          <Image source={source} style={StyleSheet.absoluteFill} contentFit="cover" transition={250} />
        </Animated.View>
      ) : null}

      {children ? (
        <>
          <LinearGradient
            colors={[...photoScrim.colors]}
            locations={[...photoScrim.locations]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.content}>{children}</View>
        </>
      ) : null}

      {/* Above the scrim so a chip keeps its own contrast, and outside the
          bottom-aligned content so it is not pushed around by a long title. */}
      {overlay ? <View style={styles.overlay}>{overlay}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: radius.hero,
    overflow: "hidden",
    backgroundColor: colors.neutral.surface,
    justifyContent: "flex-end",
  },
  square: {
    borderRadius: 0,
  },
  flatBottom: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  unphotographed: {
    backgroundColor: colors.primary.indigoDeep,
  },
  content: {
    padding: 18,
  },
  overlay: {
    position: "absolute",
    top: 14,
    left: 14,
    right: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
});
