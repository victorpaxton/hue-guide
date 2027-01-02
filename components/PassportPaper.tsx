import type { ReactNode } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

import { colors, fontFamily, shadow } from "@/constants/theme";
interface PassportPaperProps {
  title: string;
  portrait?: ReactNode;
  children: ReactNode;
}

export function PassportPaper({ title, portrait, children }: PassportPaperProps) {
  return (
    <View style={[styles.paper, shadow.raised]}>
      <View style={styles.frame}>
        <View className="flex-row items-center gap-3">
          <View className="flex-1">
            <Text style={styles.imprint}>HUẾ GUIDE</Text>
            <Text style={passportType.title}>{title}</Text>
          </View>
          {portrait}
        </View>
        {children}
      </View>
    </View>
  );
}

export const passportType = StyleSheet.create({
  title: {
    fontFamily: Platform.select({
      web: 'Georgia, "Times New Roman", serif',
      ios: "Georgia",
      default: "serif",
    }),
    fontSize: 30,
    lineHeight: 39,
    fontWeight: "bold",
    color: colors.primary.indigoDeep,
  },
  field: {
    minHeight: 44,
    paddingVertical: 8,
    paddingHorizontal: 0,
    fontSize: 16,
    fontFamily: fontFamily.regular,
    color: colors.neutral.textPrimary,
    borderBottomWidth: 1,
    borderColor: colors.map.stoneEdge,
  },
});

const styles = StyleSheet.create({
  paper: { width: "100%", backgroundColor: colors.neutral.background, padding: 6, borderRadius: 5 },
  frame: { borderWidth: 1, borderColor: colors.map.stoneEdge, padding: 18, gap: 15, borderRadius: 2 },
  imprint: { fontFamily: fontFamily.bold, fontSize: 11, letterSpacing: 3, color: colors.primary.indigo },
});
