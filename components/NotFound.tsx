import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "@/constants/theme";

interface NotFoundProps {
  what: string;
  id: string;
}

/**
 * Reached only through a bad deep link, since every other way in comes from the
 * route data itself.
 */
export function NotFound({ what, id }: NotFoundProps) {
  return (
    <View style={styles.screen}>
      <Ionicons name="compass-outline" size={44} color={colors.neutral.textSecondary} />
      <Text className="h3 mt-3">Unknown {what}</Text>
      <Text className="caption mt-1">{id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.neutral.background,
  },
});
