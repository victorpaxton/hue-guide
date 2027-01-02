import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { getStopPhoto } from "@/constants/images";
import { s } from "@/constants/strings";
import { colors, radius, shadow } from "@/constants/theme";
import { useGallery } from "@/hooks/useGallery";
import { useAccount } from "@/store/accountStore";
import { useAppStore } from "@/store/appStore";

interface CommunityProps {
  story: string;
  compact?: boolean;
}

export function Community({ story, compact = false }: CommunityProps) {
  const lang = useAppStore((state) => state.lang);
  const member = useAccount(state => state.member);
  const { data } = useGallery(compact || !member ? undefined : story);
  const title = s("throughEyes", lang);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      style={compact ? styles.icon : [styles.link, shadow.card]}
      onPress={() => router.push(`/gallery/${story}`)}
    >
      {compact ? (
        <Ionicons name="images-outline" size={17} color={colors.primary.indigo} />
      ) : (
        <>
          <View style={[styles.print, shadow.card]}>
            <Image source={getStopPhoto(story)} style={styles.thumb} contentFit="cover" />
          </View>
          <View className="flex-1 gap-1">
            <Text className="h4 text-indigo-deep">{title}</Text>
            <Text className="caption text-text-secondary">
              {data ? `${data.students} ${s("studentCount", lang)}` : s("footprints", lang)}
            </Text>
          </View>
          <View style={styles.stub}>
            <Ionicons name="arrow-forward" size={16} color={colors.primary.indigo} />
          </View>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  link: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.panel,
  },
  print: {
    padding: 4,
    paddingBottom: 9,
    backgroundColor: colors.neutral.card,
    transform: [{ rotate: "-7deg" }],
  },
  thumb: { width: 54, height: 48 },
  stub: {
    alignSelf: "stretch",
    justifyContent: "center",
    paddingLeft: 12,
    borderLeftWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.primary.indigo,
  },
});
