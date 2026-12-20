import type { Route } from "@/types/heritage";

import { biDinh } from "./bi-dinh";
import { buuThanh } from "./buu-thanh";
import { chiKhiemDuong } from "./chi-khiem-duong";
import { khiemCungMon } from "./khiem-cung-mon";
import { langKhiemTho } from "./lang-khiem-tho";
import { minhKhiemDuong } from "./minh-khiem-duong";
import { xungKhiemTa } from "./xung-khiem-ta";

/**
 * OpenStreetMap coordinates, still unverified on site. The palace buildings
 * are close together: Hòa Khiêm and Lương Khiêm are covered from the gate
 * rather than adding more overlapping arrival triggers near the theatre.
 */
export const langTuDuc: Route = {
  id: "lang-tu-duc",
  name: { vi: "Lăng Vua Tự Đức, Huế", en: "Tomb of Tu Duc, Hue" },
  stops: [
    chiKhiemDuong,
    xungKhiemTa,
    khiemCungMon,
    minhKhiemDuong,
    biDinh,
    buuThanh,
    langKhiemTho,
  ],
};
