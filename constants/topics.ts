import { s } from "@/constants/strings";
import { collections } from "@/lib/content";
import type { Lang } from "@/types/heritage";

// The home fan and passport share marks and labels. A story supplies only the
// fan's illustrative photo; the collections still determine the actual order.
interface Topic {
  icon: number;
  label: string;
  story?: string;
}

export function guideTopics(lang: Lang) {
  const topics: Record<string, Topic> = {
    history: { icon: require("@/assets/images/atlas/fan-gate.svg"), label: s("historyTab", lang) },
    nature: {
      icon: require("@/assets/images/atlas/fan-river.svg"),
      label: s("natureTab", lang),
      story: "nature.bach-ma",
    },
    food: {
      icon: require("@/assets/images/atlas/fan-bowl.svg"),
      label: s("foodTab", lang),
      story: "food.bun-bo",
    },
    arts: {
      icon: require("@/assets/images/atlas/fan-music.svg"),
      label: s("artsTab", lang),
      story: "arts.nha-nhac",
    },
    crafts: {
      icon: require("@/assets/images/atlas/fan-craft.svg"),
      label: s("craftsTab", lang),
      story: "crafts.huong-thuy-xuan",
    },
  };
  return ["history", ...collections.map((group) => group.id)].map((id) => ({ id, ...topics[id] }));
}
