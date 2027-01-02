import type { Route } from "@/types/heritage";

import { langKhaiDinh } from "./lang-khai-dinh";
import { langGiaLong } from "./lang-gia-long";
import { cungAnDinh } from "./cung-an-dinh";
import { duongNo } from "./duong-no";
import { daiNoiHue } from "./dai-noi-hue";
import { langMinhMang } from "./lang-minh-mang";
import { langTuDuc } from "./lang-tu-duc";
import { leLoiHue } from "./le-loi-hue";
import { thienMuHue } from "./thien-mu-hue";

/**
 * Every destination the app knows about.
 *
 * Stop ids are namespaced by route (`dai-noi-hue.ngo-mon`) because they are the
 * keys under which stamps and listening progress are persisted. Two destinations
 * both naming a stop `ngo-mon` — plausible, the name recurs across Vietnamese
 * citadels — would otherwise have one visitor's stamp silently satisfy the other.
 */
export const routes: Route[] = [
  daiNoiHue,
  leLoiHue,
  thienMuHue,
  langGiaLong,
  langMinhMang,
  langTuDuc,
  langKhaiDinh,
  cungAnDinh,
  duongNo,
];
