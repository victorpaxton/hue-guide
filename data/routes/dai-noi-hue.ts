import type { Route } from "@/types/heritage";

import { cauTrungDao } from "./cau-trung-dao";
import { cungDienTho } from "./cung-dien-tho";
import { daiCungMon } from "./dai-cung-mon";
import { dienKienTrung } from "./dien-kien-trung";
import { dienThaiHoa } from "./dien-thai-hoa";
import { hienLamCacCuuDinh } from "./hien-lam-cac-cuu-dinh";
import { ngoMon } from "./ngo-mon";
import { theMieu } from "./the-mieu";

/**
 * The Đại Nội walking route.
 *
 * All coordinates still need on-site verification. Trung Đạo Bridge uses
 * the midpoint between Ngọ Môn and Thái Hòa Palace, not a GPS survey.
 *
 * Re-measuring proximity with the corrected coordinates: the original
 * docstring's claim of stops sitting ~15m apart doesn't hold up — the
 * closest real pair is Thai Hoa Palace ↔ Dai Cung Mon at ~51m, followed by
 * Ngo Mon ↔ Trung Dao and Trung Dao ↔ Thai Hoa at ~68m each, and The Mieu ↔
 * Hien Lam Cac at ~64m. `triggerRadiusM` has been tightened accordingly so
 * only the Thai Hoa/Dai Cung Mon pair still overlaps slightly (by design —
 * they're genuinely that close on the ground); everything else now clears.
 */
export const daiNoiHue: Route = {
  id: "dai-noi-hue",
  name: { vi: "Đại Nội Huế", en: "Hue Imperial City" },
  stops: [
    ngoMon,
    cauTrungDao,
    dienThaiHoa,
    daiCungMon,
    dienKienTrung,
    theMieu,
    hienLamCacCuuDinh,
    cungDienTho,
  ],
};