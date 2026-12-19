import type { Route } from "@/types/heritage";

import { dienDaiHung } from "./dien-dai-hung";
import { doiHaKhe } from "./doi-ha-khe";
import { thapPhuocDuyen } from "./thap-phuoc-duyen";
import { vuonThap } from "./vuon-thap";
import { xeThichQuangDuc } from "./xe-thich-quang-duc";

/**
 * South to north from the river landing. OpenStreetMap coordinates still
 * need on-site verification, particularly the car and hall: their mapped
 * points are about 40 m apart and the two 25 m trigger circles overlap.
 */
export const thienMuHue: Route = {
  id: "thien-mu-hue",
  name: { vi: "Chùa Thiên Mụ, Huế", en: "Thien Mu Pagoda, Hue" },
  stops: [doiHaKhe, thapPhuocDuyen, xeThichQuangDuc, dienDaiHung, vuonThap],
};
