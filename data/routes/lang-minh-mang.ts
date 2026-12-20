import type { Route } from "@/types/heritage";

import { biDinh } from "./mm-bi-dinh";
import { buuThanh } from "./mm-buu-thanh";
import { cauThongMinhChinhTruc } from "./mm-cau-thong-minh-chinh-truc";
import { daiHongMon } from "./mm-dai-hong-mon";
import { hienDucMon } from "./mm-hien-duc-mon";
import { minhLau } from "./mm-minh-lau";

// Walking order along the Thần đạo. Map coordinates await on-site verification.
export const langMinhMang: Route = {
  id: "lang-minh-mang",
  name: { vi: "Lăng Vua Minh Mạng, Huế", en: "Tomb of Minh Mang, Hue" },
  stops: [
    daiHongMon,
    biDinh,
    hienDucMon,
    minhLau,
    cauThongMinhChinhTruc,
    buuThanh,
  ],
};
