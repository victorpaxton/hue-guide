/**
 * Bundled preview art, and the bridge to downloaded full-resolution media.
 *
 * Metro resolves `require` at build time and cannot follow a path held in data,
 * which is why assets are listed here rather than in the route data. Keys are
 * the namespaced stop ids (`dai-noi-hue.ngo-mon`) — a bare id silently matches
 * nothing and the stop degrades without an error.
 *
 * **Only previews ship in the app.** Historical stop photos are bundled at 480px and route
 * heroes at 800px, about half a megabyte for both destinations. The
 * full-resolution photos in `assets/images/stops/` and the narration in
 * `assets/audio/` are *not* bundled — they are staged by
 * `npm run build-manifest` and downloaded per destination at runtime, so a
 * visitor stores the routes they walk instead of every route that exists.
 *
 * The accessors below prefer a downloaded file and fall back to the preview, so
 * the app is complete before anything is downloaded — lower-resolution images
 * and text-to-speech narration — and upgrades in place afterwards. There is no
 * state in which a screen is blank waiting on the network.
 *
 * Files follow a convention `scripts/build-asset-manifest.ts` depends on:
 *   assets/images/routes/<routeId>.jpg          full-res hero, upload only
 *   assets/images/stops/<routeId>/<slug>.jpg    full-res photo, upload only
 *   assets/audio/<routeId>/<slug>.<lang>.mp3    narration, upload only
 *   assets/images/preview/...                   bundled
 */
import { storyPhotos } from "@/constants/storyPhotos";
import { getCollection, getRoute } from "@/lib/content";
import { localUri, rel } from "@/lib/assets/cache";

/**
 * Metro resolves a bundled asset `require` to an opaque numeric id; a
 * downloaded file is a `file://` string. Both are accepted by expo-image and
 * expo-audio, so callers do not care which they were handed.
 */
export type BundledAsset = number;
export type AssetSource = number | string;

/** Splits `dai-noi-hue.ngo-mon` into its route and stop halves. */
function split(stopId: string): { routeId: string; slug: string } {
  const dot = stopId.indexOf(".");
  return { routeId: stopId.slice(0, dot), slug: stopId.slice(dot + 1) };
}

/** Bundled 800px hero per destination. */
export const routePreviews: Partial<Record<string, BundledAsset>> = {
  "lang-khai-dinh": require("@/assets/images/preview/routes/lang-khai-dinh.jpg"),
  "lang-gia-long": require("@/assets/images/preview/routes/lang-gia-long.jpg"),
  "cung-an-dinh": require("@/assets/images/preview/routes/cung-an-dinh.jpg"),
  "duong-no": require("@/assets/images/preview/routes/duong-no.jpg"),
  "dai-noi-hue": require("@/assets/images/preview/routes/dai-noi-hue.jpg"),
  "le-loi-hue": require("@/assets/images/preview/routes/le-loi-hue.jpg"),
  "lang-tu-duc": require("@/assets/images/preview/routes/lang-tu-duc.jpg"),
  "thien-mu-hue": require("@/assets/images/preview/routes/thien-mu-hue.jpg"),
  "lang-minh-mang": require("@/assets/images/preview/routes/lang-minh-mang.jpg"),
};

/** Bundled 480px photo per stop id. */
export const stopPreviews: Partial<Record<string, BundledAsset>> = {
  "lang-khai-dinh.cong-lang": require("@/assets/images/preview/lang-khai-dinh/cong-lang.jpg"),
  "lang-khai-dinh.bi-dinh": require("@/assets/images/preview/lang-khai-dinh/bi-dinh.jpg"),
  "lang-khai-dinh.cung-thien-dinh": require("@/assets/images/preview/lang-khai-dinh/cung-thien-dinh.jpg"),
  "lang-gia-long.san-chau": require("@/assets/images/preview/lang-gia-long/san-chau.jpg"),
  "lang-gia-long.buu-thanh": require("@/assets/images/preview/lang-gia-long/buu-thanh.jpg"),
  "lang-gia-long.dien-minh-thanh": require("@/assets/images/preview/lang-gia-long/dien-minh-thanh.jpg"),
  "lang-gia-long.bi-dinh": require("@/assets/images/preview/lang-gia-long/bi-dinh.jpg"),
  "cung-an-dinh.cong-chinh": require("@/assets/images/preview/cung-an-dinh/cong-chinh.jpg"),
  "cung-an-dinh.lau-khai-tuong": require("@/assets/images/preview/cung-an-dinh/lau-khai-tuong.jpg"),
  "duong-no.dinh-lang": require("@/assets/images/preview/duong-no/dinh-lang.jpg"),
  "duong-no.nha-luu-niem": require("@/assets/images/preview/duong-no/nha-luu-niem.jpg"),

  "dai-noi-hue.ngo-mon": require("@/assets/images/preview/dai-noi-hue/ngo-mon.jpg"),
  "dai-noi-hue.cau-trung-dao": require("@/assets/images/preview/dai-noi-hue/cau-trung-dao.jpg"),
  "dai-noi-hue.dien-thai-hoa": require("@/assets/images/preview/dai-noi-hue/dien-thai-hoa.jpg"),
  "dai-noi-hue.dai-cung-mon": require("@/assets/images/preview/dai-noi-hue/dai-cung-mon.jpg"),
  "dai-noi-hue.dien-kien-trung": require("@/assets/images/preview/dai-noi-hue/dien-kien-trung.jpg"),
  "dai-noi-hue.the-mieu": require("@/assets/images/preview/dai-noi-hue/the-mieu.jpg"),
  "dai-noi-hue.hien-lam-cac-cuu-dinh": require("@/assets/images/preview/dai-noi-hue/hien-lam-cac-cuu-dinh.jpg"),
  "dai-noi-hue.cung-dien-tho": require("@/assets/images/preview/dai-noi-hue/cung-dien-tho.jpg"),

  "le-loi-hue.cau-truong-tien": require("@/assets/images/preview/le-loi-hue/cau-truong-tien.jpg"),
  "le-loi-hue.saigon-morin": require("@/assets/images/preview/le-loi-hue/saigon-morin.jpg"),
  "le-loi-hue.hai-ba-trung": require("@/assets/images/preview/le-loi-hue/hai-ba-trung.jpg"),
  "le-loi-hue.bia-quoc-hoc": require("@/assets/images/preview/le-loi-hue/bia-quoc-hoc.jpg"),
  "le-loi-hue.quoc-hoc": require("@/assets/images/preview/le-loi-hue/quoc-hoc.jpg"),
  "le-loi-hue.diem-phung-thi": require("@/assets/images/preview/le-loi-hue/diem-phung-thi.jpg"),

  "thien-mu-hue.xe-thich-quang-duc": require("@/assets/images/preview/thien-mu-hue/xe-thich-quang-duc.jpg"),
  "thien-mu-hue.dien-dai-hung": require("@/assets/images/preview/thien-mu-hue/dien-dai-hung.jpg"),
  "thien-mu-hue.vuon-thap": require("@/assets/images/preview/thien-mu-hue/vuon-thap.jpg"),
  "thien-mu-hue.thap-phuoc-duyen": require("@/assets/images/preview/thien-mu-hue/thap-phuoc-duyen.jpg"),

  // Partial sets. Only stops whose Commons photograph names the feature in its
  // own title are listed; the rest fall back to HeroImage's plain indigo frame,
  // which is honest where captioning another building as this stop would not be.
  "lang-tu-duc.xung-khiem-ta": require("@/assets/images/preview/lang-tu-duc/xung-khiem-ta.jpg"),
  "lang-tu-duc.minh-khiem-duong": require("@/assets/images/preview/lang-tu-duc/minh-khiem-duong.jpg"),
  "lang-tu-duc.bi-dinh": require("@/assets/images/preview/lang-tu-duc/bi-dinh.jpg"),
  "lang-tu-duc.khiem-cung-mon": require("@/assets/images/preview/lang-tu-duc/khiem-cung-mon.jpg"),

  "lang-minh-mang.dai-hong-mon": require("@/assets/images/preview/lang-minh-mang/dai-hong-mon.jpg"),
  "lang-minh-mang.bi-dinh": require("@/assets/images/preview/lang-minh-mang/bi-dinh.jpg"),
  "lang-minh-mang.cau-thong-minh-chinh-truc": require("@/assets/images/preview/lang-minh-mang/cau-thong-minh-chinh-truc.jpg"),
  "lang-minh-mang.hien-duc-mon": require("@/assets/images/preview/lang-minh-mang/hien-duc-mon.jpg"),
  "lang-minh-mang.minh-lau": require("@/assets/images/preview/lang-minh-mang/minh-lau.jpg"),
  "lang-minh-mang.buu-thanh": require("@/assets/images/preview/lang-minh-mang/buu-thanh.jpg"),
};

export function getRoutePhoto(routeId: string): AssetSource | undefined {
  return localUri(routeId, rel.hero()) ?? routePreviews[routeId];
}

export function getStopPhoto(stopId: string): AssetSource | undefined {
  if (getCollection(stopId)) return storyPhotos[stopId]?.source;
  const { routeId, slug } = split(stopId);
  return localUri(routeId, rel.photo(slug)) ?? stopPreviews[stopId];
}

/** Prefer downloaded Vietnamese readings, then stream. English uses device speech. */
export function getStopAudio(stopId: string, lang: "vi" | "en"): AssetSource | undefined {
  const { routeId, slug } = split(stopId);
  if (lang !== "vi" || getCollection(stopId) || getRoute(routeId)?.bundledOnly) return undefined;
  return localUri(routeId, rel.audio(slug, lang));
}
