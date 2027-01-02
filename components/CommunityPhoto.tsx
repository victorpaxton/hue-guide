import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { s } from "@/constants/strings";
import { colors } from "@/constants/theme";
import { post } from "@/lib/accountApi";
import { communityImages } from "@/lib/mediaReads";
import { useAppStore } from "@/store/appStore";

interface CommunityPhotoProps {
  revision: string;
  own: boolean;
}

export function CommunityPhoto({ revision, own }: CommunityPhotoProps) {
  const lang = useAppStore((state) => state.lang);
  const generation = useAppStore((state) => state.generation);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [uri, setUri] = useState<string>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    let src: string | undefined;
    communityImages
      .read(revision, async () => (await post("souvenir", { action: "read", revision })).blob())
      .then((file) => {
        if (current) {
          src = URL.createObjectURL(file);
          setUri(src);
        }
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
      if (src) URL.revokeObjectURL(src);
    };
  }, [revision]);
  async function report() {
    setState("sending");
    try {
      await post("souvenir", { action: "report", generation, revision });
      communityImages.clear();
      setState("sent");
    } catch {
      setState("error");
    }
  }
  return (
    <>
      <View style={styles.picture}>
        {uri ? (
          <Image style={StyleSheet.absoluteFill} source={{ uri }} contentFit="contain" cachePolicy="none" />
        ) : failed ? (
          <Text className="caption">{s("photoUnavailable", lang)}</Text>
        ) : (
          <ActivityIndicator color={colors.primary.indigo} />
        )}
      </View>
      {!own && (
        <Pressable
          accessibilityRole="button"
          onPress={report}
          disabled={state === "sent" || state === "sending"}
          style={styles.report}
        >
          <Ionicons
            name={state === "sent" ? "checkmark" : "flag-outline"}
            size={13}
            color={colors.primary.indigo}
          />
          <Text className="caption text-indigo">
            {s(state === "sent" ? "photoReported" : state === "error" ? "retry" : "reportPhoto", lang)}
          </Text>
        </Pressable>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  picture: {
    aspectRatio: 4 / 3,
    backgroundColor: colors.neutral.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  report: {
    flexDirection: "row",
    gap: 6,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 6,
  },
});
