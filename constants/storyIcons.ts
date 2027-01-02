import type { Ionicons } from "@expo/vector-icons";

// Original category cards use symbols until rights-cleared photos are available.
const icons: Partial<Record<string, keyof typeof Ionicons.glyphMap>> = {
  "nature.song-huong": "water-outline",
  "nature.tam-giang": "boat-outline",
  "nature.bach-ma": "leaf-outline",
  "food.banh-hue-ngay-tet": "gift-outline",
  "food.tom-chua-hue": "restaurant-outline",
  "arts.trong-lung-tung": "musical-notes-outline",
  "food.tra-sen": "cafe-outline",
  "food.bun-bo": "restaurant-outline",
  "food.com-hen": "fish-outline",
  "food.banh-beo": "ellipse-outline",
  "food.banh-nam": "layers-outline",
  "food.banh-loc": "nutrition-outline",
  "food.che-hue": "ice-cream-outline",
  "arts.ca-hue": "musical-notes-outline",
  "arts.nha-nhac": "musical-note-outline",
  "arts.ho-gia-gao": "mic-outline",
  "arts.ao-dai": "shirt-outline",
  "arts.cau-ngu": "boat-outline",
  "crafts.huong-thuy-xuan": "flame-outline",
  "crafts.hoa-thanh-tien": "flower-outline",
  "crafts.tranh-sinh": "color-palette-outline",
  "crafts.gom-phuoc-tich": "flask-outline",
  "crafts.bao-la": "basket-outline",
  "crafts.det-deng": "grid-outline",
  "crafts.non-phu-cam": "sunny-outline",
};

export function storyIcon(id: string) {
  return icons[id] ?? "book-outline";
}
