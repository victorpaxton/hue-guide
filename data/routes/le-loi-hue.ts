import type { Route } from "@/types/heritage";

import { biaQuocHoc } from "./bia-quoc-hoc";
import { cauTruongTien } from "./cau-truong-tien";
import { diemPhungThi } from "./diem-phung-thi";
import { haiBaTrung } from "./hai-ba-trung";
import { quocHoc } from "./quoc-hoc";
import { saigonMorin } from "./saigon-morin";

/**
 * Walking order from the bridge along the south bank. Coordinates are from
 * OpenStreetMap, not an on-site survey. Use the addressed art centre building
 * (way 118540998), not the similarly named node 1.3 km southwest. School
 * triggers use the Lê Lợi frontage: the Hai Bà Trưng and Quốc Học centroids
 * lie 172 m and 158 m inside the grounds respectively.
 */
export const leLoiHue: Route = {
  id: "le-loi-hue",
  name: { vi: "Đường Lê Lợi, Huế", en: "Le Loi Street, Hue" },
  stops: [cauTruongTien, saigonMorin, diemPhungThi, haiBaTrung, biaQuocHoc, quocHoc],
};
