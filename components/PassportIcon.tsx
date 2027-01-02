import { Image } from "expo-image";

import { colors } from "@/constants/theme";

interface PassportIconProps {
  size: number;
  color?: string;
}

/** The booklet is the passport. Ribbons represent the individual stamps inside. */
export function PassportIcon({ size, color = colors.primary.goldWash }: PassportIconProps) {
  return (
    <Image
      accessible={false}
      source={require("@/assets/images/atlas/passport.svg")}
      tintColor={color}
      style={{ width: size, height: size }}
    />
  );
}
