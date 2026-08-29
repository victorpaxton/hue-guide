import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { s } from "@/constants/strings";
import { colors, fontFamily, radius } from "@/constants/theme";
import type { DownloadState } from "@/lib/assets/types";
import type { Lang } from "@/types/heritage";

interface OfflineBadgeProps {
  state: DownloadState;
  /** Manifest size, shown before the download so the cost is stated up front. */
  estimateBytes?: number;
  lang: Lang;
  onDownload: () => void;
  onRemove: () => void;
}

function mb(bytes: number): string {
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

/**
 * Download control for one destination's media.
 *
 * Sits on the destinations picker rather than inside the walk, because the one
 * place this must not happen is at the gate on mobile data. The app is fully
 * usable without it — bundled previews and text-to-speech — so this is an
 * upgrade the visitor opts into over wifi, not a gate in front of the content.
 */
export function OfflineBadge({
  state,
  estimateBytes,
  lang,
  onDownload,
  onRemove,
}: OfflineBadgeProps) {
  if (state.phase === "downloading") {
    return (
      <View style={styles.row}>
        <ActivityIndicator size="small" color={colors.primary.indigo} />
        <Text style={styles.label}>
          {s("downloading", lang)} {Math.round(state.progress * 100)}%
        </Text>
        <View style={styles.track}>
          <View
            style={[styles.fill, { width: `${Math.round(state.progress * 100)}%` }]}
          />
        </View>
      </View>
    );
  }

  if (state.phase === "ready") {
    return (
      <View style={styles.row}>
        <Ionicons name="checkmark-circle" size={16} color={colors.semantic.success} />
        <Text style={[styles.label, styles.labelReady]}>
          {s("availableOffline", lang)} · {mb(state.bytes)}
        </Text>
        <TouchableOpacity activeOpacity={0.8} onPress={onRemove} hitSlop={10}>
          <Text style={styles.remove}>{s("removeDownload", lang)}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const failed = state.phase === "failed";

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onDownload} style={styles.row}>
      <Ionicons
        name={failed ? "alert-circle-outline" : "arrow-down-circle-outline"}
        size={16}
        color={failed ? colors.semantic.error : colors.primary.indigo}
      />
      <Text style={[styles.label, failed ? styles.labelFailed : styles.labelAction]}>
        {failed ? s("downloadFailed", lang) : s("downloadOffline", lang)}
        {estimateBytes ? ` · ${mb(estimateBytes)}` : ""}
      </Text>
      <Ionicons name="chevron-forward" size={14} color={colors.neutral.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 13,
    backgroundColor: colors.neutral.card,
    borderBottomLeftRadius: radius.hero,
    borderBottomRightRadius: radius.hero,
    // Separates the footer from the photograph directly above it without
    // outlining the whole card.
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.neutral.border,
    overflow: "hidden",
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    color: colors.neutral.textSecondary,
    flex: 1,
  },
  labelAction: {
    color: colors.primary.indigo,
    fontFamily: fontFamily.semiBold,
  },
  labelReady: {
    color: colors.neutral.textPrimary,
  },
  labelFailed: {
    color: colors.semantic.error,
    fontFamily: fontFamily.semiBold,
  },
  remove: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    color: colors.neutral.textSecondary,
  },
  track: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 3,
    backgroundColor: colors.neutral.surface,
  },
  fill: {
    height: 3,
    backgroundColor: colors.primary.indigo,
  },
});
