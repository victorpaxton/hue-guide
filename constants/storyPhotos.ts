import type { Localized } from "@/types/heritage";

interface StoryPhoto {
  source: number;
  artist: string;
  url: string;
  license: string;
  licenseUrl?: string;
  caption?: Localized;
}

/** Bundled only. Contextual images are not evidence for the stories or quizzes. */
export const storyPhotos: Partial<Record<string, StoryPhoto>> = {
  "nature.song-huong": {
    source: require("@/assets/images/preview/topics/nature.song-huong.jpg"),
    artist: "© CEphoto, Uwe Aranas",
    url: "https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Perfume-River-02.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  "nature.tam-giang": {
    source: require("@/assets/images/preview/topics/nature.tam-giang.jpg"),
    artist: "Christophe95",
    url: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Tam_Giang_Lagoon.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  "nature.bach-ma": {
    source: require("@/assets/images/preview/topics/nature.bach-ma.jpg"),
    artist: "Duncan Wright",
    url: "https://commons.wikimedia.org/wiki/File:Bach_Ma_NP2.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "food.tra-sen": {
    source: require("@/assets/images/preview/topics/food.tra-sen.jpg"),
    artist: "VuThiAnh",
    url: "https://commons.wikimedia.org/wiki/File:Tra_sen_-_Vietnamese_Lotus_Tea.JPG",
    license: "Public domain",
    caption: { vi: "Trà sen chụp tại Hà Nội", en: "Lotus tea photographed in Hanoi" },
  },
  "food.bun-bo": {
    source: require("@/assets/images/preview/topics/food.bun-bo.jpg"),
    artist: "Kham Tran - www.khamtran.com",
    url: "https://commons.wikimedia.org/wiki/File:Bun-Bo-Hue-from-Huong-Giang-2011.jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    caption: { vi: "Bún bò Huế tại Springvale, Úc", en: "Bún bò Huế in Springvale, Australia" },
  },
  "food.com-hen": {
    source: require("@/assets/images/preview/topics/food.com-hen.jpg"),
    artist: "Trinhthunga09",
    url: "https://commons.wikimedia.org/wiki/File:Com-hen-hue.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  "food.banh-beo": {
    source: require("@/assets/images/preview/topics/food.banh-beo.jpg"),
    artist: "Nha Nghi La from Ho Chi Minh, Viet Nam",
    url: "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_b%C3%A8o_ch%C3%A9n.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  "food.banh-nam": {
    source: require("@/assets/images/preview/topics/food.banh-nam.jpg"),
    artist: "Chainwit.",
    url: "https://commons.wikimedia.org/wiki/File:B%C3%A1nh_n%E1%BA%ADm_-_Hu%E1%BA%BF_(2024)02.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
  },
  "food.banh-loc": {
    source: require("@/assets/images/preview/topics/food.banh-loc.jpg"),
    artist: "Khương Việt Hà (Viethavvh)",
    url: "https://commons.wikimedia.org/wiki/File:Banh_bot_loc.JPG",
    license: "Public domain",
    caption: { vi: "Bánh bột lọc tại Hà Nội", en: "Bánh bột lọc in Hanoi" },
  },
  "food.che-hue": {
    source: require("@/assets/images/preview/topics/food.che-hue.jpg"),
    artist: "Phương Huy",
    url: "https://commons.wikimedia.org/wiki/File:L%E1%BB%85_h%E1%BB%99i_%E1%BA%A9m_th%E1%BB%B1c_C%E1%BB%ADa_Vi%E1%BB%87t_th4n2023_%C4%91%E1%BA%B7c_s%E1%BA%A3n_m%C3%B3n_ch%C3%A8_Hu%E1%BA%BF_(ch%C3%A8_h%E1%BA%A1t_sen)_(1).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    caption: { vi: "Chè hạt sen Huế tại lễ hội ẩm thực Cửa Việt", en: "Huế lotus seed dessert at the Cửa Việt food festival" },
  },
  "arts.ca-hue": {
    source: require("@/assets/images/preview/topics/arts.ca-hue.jpg"),
    artist: "NguCung12",
    url: "https://commons.wikimedia.org/wiki/File:Bu%E1%BB%95i_bi%E1%BB%83u_di%E1%BB%85n_ca_Hu%E1%BA%BF_trong_kh%C3%B4ng_gian_th%C3%ADnh_ph%C3%B2ng.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  "arts.nha-nhac": {
    source: require("@/assets/images/preview/topics/arts.nha-nhac.jpg"),
    artist: "Lưu Ly",
    url: "https://commons.wikimedia.org/wiki/File:Nh%C3%A3_nh%E1%BA%A1c_cung_%C4%91%C3%ACnh_Hu%E1%BA%BF.JPG",
    license: "Public domain",
  },
  "arts.ho-gia-gao": {
    source: require("@/assets/images/preview/topics/arts.ho-gia-gao.jpg"),
    artist: "Phương Huy",
    url: "https://commons.wikimedia.org/wiki/File:Thi%E1%BB%81n_vi%E1%BB%87n_Tr%C3%BAc_L%C3%A2m_(ph%C3%B9_%C4%91i%C3%AAu_ng%C6%B0%E1%BB%9Di_gi%C3%A3_g%E1%BA%A1o).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    caption: { vi: "Phù điêu cảnh giã gạo", en: "Relief depicting rice pounding" },
  },
  "arts.ao-dai": {
    source: require("@/assets/images/preview/topics/arts.ao-dai.jpg"),
    artist: "Esmée Winnubst",
    url: "https://commons.wikimedia.org/wiki/File:4.4_Hue-29_(36458185762).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  "arts.cau-ngu": {
    source: require("@/assets/images/preview/topics/arts.cau-ngu.jpg"),
    artist: "Tran Trong Nhan",
    url: "https://commons.wikimedia.org/wiki/File:Thu%E1%BA%ADn_An_Beach,_Hu%E1%BA%BF,_Vietnam.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    caption: { vi: "Bãi biển Thuận An, không phải cảnh lễ hội", en: "Thuận An beach, not the festival" },
  },
  "crafts.huong-thuy-xuan": {
    source: require("@/assets/images/preview/topics/crafts.huong-thuy-xuan.jpg"),
    artist: "© CEphoto, Uwe Aranas",
    url: "https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Incense-stick-sale-near-Tomb-of-Emperor-T%E1%BB%B1-%C4%90%E1%BB%A9c-01.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    caption: { vi: "Hương gần Lăng Vua Tự Đức", en: "Incense near Tự Đức’s tomb" },
  },
  "crafts.hoa-thanh-tien": {
    source: require("@/assets/images/preview/topics/crafts.hoa-thanh-tien.jpg"),
    artist: "Lưu Ly",
    url: "https://commons.wikimedia.org/wiki/File:Hoa_giay_Thanh_Tien.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "crafts.tranh-sinh": {
    source: require("@/assets/images/preview/topics/crafts.tranh-sinh.jpg"),
    artist: "Tranh dân gian",
    url: "https://commons.wikimedia.org/wiki/File:Tranh_lang_sinh.JPG",
    license: "Public domain",
  },
  "crafts.gom-phuoc-tich": {
    source: require("@/assets/images/preview/topics/crafts.gom-phuoc-tich.jpg"),
    artist: "Duy Nguyen",
    url: "https://commons.wikimedia.org/wiki/File:Ph%C6%B0%E1%BB%9Bc_T%C3%ADch_-_panoramio_(19).jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    caption: { vi: "Hiện vật trưng bày ở Phước Tích", en: "Exhibit in Phước Tích" },
  },
  "crafts.bao-la": {
    source: require("@/assets/images/preview/topics/crafts.bao-la.jpg"),
    artist: "McKay Savage",
    url: "https://commons.wikimedia.org/wiki/File:Vietnam_08_-_140_-_Mekong_-_basket_making_(3185088277).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    caption: { vi: "Minh họa: đan giỏ ở vùng Mê Kông, không phải Bao La", en: "Illustration: basket weaving in the Mekong region, not Bao La" },
  },
  "crafts.det-deng": {
    source: require("@/assets/images/preview/topics/crafts.det-deng.jpg"),
    artist: "Daderot",
    url: "https://commons.wikimedia.org/wiki/File:Skirt,_Ta-oi,_Thua_Thien_Hue,_1984,_handmade_cotton,_lead_beads_strong_on_the_weft_thread_-_Vietnamese_Women%27s_Museum_-_Hanoi,_Vietnam_-_DSC03925.JPG",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    caption: { vi: "Váy Tà Ôi, Thừa Thiên Huế, 1984 · Bảo tàng Phụ nữ Việt Nam", en: "Tà Ôi skirt, Thừa Thiên Huế, 1984 · Vietnamese Women’s Museum" },
  },
  "crafts.non-phu-cam": {
    source: require("@/assets/images/preview/topics/crafts.non-phu-cam.jpg"),
    artist: "Cyril Doussin",
    url: "https://commons.wikimedia.org/wiki/File:Making_conical_hats_-_Hue_countryside.jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    caption: { vi: "Minh họa: làm nón ở vùng quê Huế", en: "Illustration: hat making in rural Huế" },
  },
};
