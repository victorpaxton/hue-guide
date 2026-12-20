import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { archives, centre, study } from "../minh-mang-sources";

const { story, storyCitations, question } = buildStory("mm-cau-thong-minh-chinh-truc", {
  lake: cited(
    "Từ Minh Lâu, mời bạn nhìn về phía cây cầu tiếp theo. Trước khi bước lên cầu, hãy lần theo bờ nước ôm lấy đồi mộ để thấy vì sao cái tên Tân Nguyệt, nghĩa là trăng non, hợp với hình dáng mặt hồ.[]",
    "From Minh Lâu, look towards the next bridge. Before you step onto it, follow the shore curving around the burial hill and see how it fits the name Tân Nguyệt, the new moon.[]",
    centre
  ),
  bridge: cited(
    "Bốn tiếng Thông Minh Chính Trực đã có trong bộ Đại Nam thực lục. Khi kể việc xây lăng dưới triều Thiệu Trị, bộ sử đặt cây cầu này ở giữa hồ, còn cầu đá Yển Nguyệt ở bên hữu.[]",
    "The imperial chronicle Đại Nam thực lục records the bridge’s name, Thông Minh Chính Trực. In its account of work under Thiệu Trị, it places this bridge in the middle of the lake and the stone bridge Yển Nguyệt to the right.[]",
    archives
  ),
  span: cited(
    "Theo khảo tả của Mai Khắc Ứng, cầu Thông Minh Chính Trực dài bốn mươi chín mét, rộng bốn mét. Hai hàng lan can thưa giúp bạn vẫn nhìn thấy mặt nước khi đi từ đồi Tam Tài sang phía Bửu Thành.[]",
    "Mai Khắc Ứng describes Thông Minh Chính Trực Bridge as forty-nine metres long and four metres wide. Its open railings leave the water in view as you cross from Tam Tài Hill towards Bửu Thành.[]",
    study
  ),
  sun: cited(
    "Thử ghép đường cong của mặt nước với vòng tường tròn ở phía trước. Trong cách đọc của Trần Đức Anh Sơn, Bửu Thành tròn tượng trưng cho mặt trời. Vậy là trong cùng một tầm nhìn, ta có cả mặt trời lẫn vầng trăng non.[]",
    "Put the curve of the water together with the round wall ahead. In Trần Đức Anh Sơn’s interpretation, the circular Bửu Thành enclosure represents the sun. That gives us both sun and crescent moon in a single view.[]",
    centre
  ),
  yin: pair(
    "Ông còn giải thích cách đặt hai hình ấy cạnh nhau theo quan niệm âm dương. Hồ là yếu tố âm, bao bọc lấy yếu tố dương là Bửu Thành. Bạn thử dùng mắt vẽ lại thật chậm hai đường cong ấy, một đường khép kín và một đường mở.",
    "He also interprets the pairing through the idea of yin and yang. The lake is yin, wrapping around the yang of Bửu Thành. Slowly trace the two curves with your eyes, one closed and the other open."
  ),
  plan: pair(
    "Từ đầu chuyến đi, chúng ta đã nghe chuyện Minh Mạng xem họa đồ. Sau khi ông mất, chiếu của triều Thiệu Trị nhấn mạnh việc làm theo những điều tiên đế đã định. Đến cuối cầu, trước khi đi tiếp lên các bậc đá, bạn hãy nhìn lại đường thẳng từ lầu đến nơi mình đứng.",
    "Earlier we heard how Minh Mạng reviewed the plans. After his death, an edict from Thiệu Trị’s reign stressed following the late emperor’s instructions. At the end of the bridge, before climbing the steps, look back along the line from the pavilion to where you stand."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "lake",
    pair("Hồ Tân Nguyệt gợi hình gì?", "What shape does Tân Nguyệt Lake suggest?"),
    [pair("Trăng non", "A crescent moon"), pair("Hình vuông", "A square"), pair("Bông sen", "A lotus blossom"), pair("Hình tam giác", "A triangle")],
    pair("Hồ Tân Nguyệt uốn cong như vầng trăng non quanh Bửu Thành.", "Tân Nguyệt Lake curves like a crescent around Bửu Thành.")),
  question("history", "bridge",
    pair("Sử ghi cây cầu đá nào bên hữu?", "Which stone bridge does the chronicle place to the right?"),
    [pair("Yển Nguyệt", "Yển Nguyệt"), pair("Tả Phù", "Tả Phù"), pair("Trung Đạo", "Trung Đạo"), pair("Hữu Bật", "Hữu Bật")],
    pair("Đại Nam thực lục ghi cầu Thông Minh Chính Trực ở giữa và cầu Yển Nguyệt bên hữu.", "The chronicle places Thông Minh Chính Trực in the middle and Yển Nguyệt to the right.")),
  question("place", "span",
    pair("Theo khảo tả, cầu dài bao nhiêu?", "How long is the bridge in this account?"),
    [pair("49 m", "49 m"), pair("4 m", "4 m"), pair("24 m", "24 m"), pair("90 m", "90 m")],
    pair("Mai Khắc Ứng ghi chiều dài cầu là 49 mét, chiều rộng 4 mét.", "Mai Khắc Ứng gives a length of 49 metres and a width of 4 metres.")),
  question("meaning", "sun",
    pair("Trong cách đọc ấy, Bửu Thành tượng trưng cho gì?", "In this reading, what does Bửu Thành represent?"),
    [pair("Mặt trời", "The sun"), pair("Mặt trăng", "The moon"), pair("Một dòng sông", "A river"), pair("Một ngôi sao", "A star")],
    pair("Trần Đức Anh Sơn ví Bửu Thành hình tròn với mặt trời.", "Trần Đức Anh Sơn compares the circular enclosure to the sun.")),
  question("meaning", "yin",
    pair("Theo cách giải thích này, yếu tố âm là gì?", "Which feature represents yin in this interpretation?"),
    [pair("Hồ Tân Nguyệt", "Tân Nguyệt Lake"), pair("Bửu Thành", "Bửu Thành"), pair("Minh Lâu", "Minh Lâu"), pair("Đại Hồng Môn", "Đại Hồng Môn")],
    pair("Trong cách đọc âm dương của tác giả, hồ là âm, Bửu Thành là dương.", "In the author’s reading, the lake is yin and the enclosure is yang.")),
  question("history", "plan",
    pair("Chiếu thời Thiệu Trị nhấn mạnh việc làm theo ý định của ai?", "Whose instructions did the edict under Thiệu Trị emphasise?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Gia Long", "Gia Long"), pair("Tự Đức", "Tự Đức"), pair("Khải Định", "Khải Định")],
    pair("Chiếu thời Thiệu Trị nhấn mạnh việc làm theo những điều Minh Mạng đã định.", "The edict under Thiệu Trị stressed following Minh Mạng’s instructions.")),
];

export const cauThongMinhChinhTruc: Stop = {
  id: "lang-minh-mang.cau-thong-minh-chinh-truc",
  order: 5,
  name: pair("Cầu Thông Minh Chính Trực và hồ Tân Nguyệt", "Thông Minh Chính Trực Bridge and Tân Nguyệt Lake"),
  summary: pair("Một cây cầu thẳng giữa đường cong của hồ Tân Nguyệt.", "A straight bridge across the curve of Tân Nguyệt Lake."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Tân Nguyệt", "Crescent"),
      value: pair("Hồ Tân Nguyệt uốn cong như vầng trăng non quanh Bửu Thành.", "Tân Nguyệt Lake curves like a crescent around Bửu Thành."),
      sources: [centre],
    },
    {
      label: pair("Hai cầu", "Two bridges"),
      value: pair("Đại Nam thực lục ghi cầu Thông Minh Chính Trực ở giữa và cầu Yển Nguyệt bên hữu.", "The chronicle places Thông Minh Chính Trực in the middle and Yển Nguyệt to the right."),
      sources: [archives],
    },
    {
      label: pair("Kích thước", "Dimensions"),
      value: pair("Mai Khắc Ứng ghi chiều dài cầu là 49 mét, chiều rộng 4 mét.", "Mai Khắc Ứng gives a length of 49 metres and a width of 4 metres."),
      sources: [study],
    },
  ],
  suggestedQuestions: [
    pair("Hồ Tân Nguyệt gợi hình gì?", "What shape does Tân Nguyệt Lake suggest?"),
    pair("Theo khảo tả, cầu dài bao nhiêu?", "How long is the bridge in this account?"),
    pair("Theo cách giải thích này, yếu tố âm là gì?", "Which feature represents yin in this interpretation?"),
  ],
  quiz,
  coords: { latitude: 16.38781, longitude: 107.56766 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [centre, archives, study],
};
