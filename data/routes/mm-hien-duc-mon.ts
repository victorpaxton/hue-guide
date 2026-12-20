import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { archives, centre, study } from "../minh-mang-sources";

const { story, question } = buildStory("mm-hien-duc-mon", {
  gate: pair(
    "Mời bạn dừng trước Hiển Đức Môn. Từ Đại Hồng Môn đến đây, ta đã đi qua sân chầu và nhà bia. Cánh cổng trước mặt bạn đánh dấu một khoảng không gian khác, khu tẩm điện. Phía trên cổng còn có một vọng lâu.",
    "Pause before Hiển Đức Gate. Since Đại Hồng Gate we’ve passed the ceremonial court and the stele pavilion. This gateway marks the beginning of a different space, the worship precinct. Above the gate is a lookout pavilion."
  ),
  shape: pair(
    "Nếu có thể nhìn từ trên cao, bạn sẽ thấy một vòng tường hình vuông bao lấy khu này. Trần Đức Anh Sơn giải thích hình vuông ấy theo quan niệm trời tròn, đất vuông. Trong cách đọc này, bốn cạnh tường gợi hình ảnh mặt đất.",
    "From above you would see a square enclosure around this precinct. Trần Đức Anh Sơn interprets it through the traditional image of a round sky and a square earth. In this reading the four sides of the wall stand for the earth."
  ),
  royals: pair(
    "Ở giữa là điện Sùng Ân. Nơi đây thờ bài vị của vua Minh Mạng và bà Tá Thiên Nhân Hoàng hậu. Bạn có nhớ ở nhà bia chúng ta vừa nghe lời người con viết về cha không? Đến đây, câu chuyện của gia đình được kể qua hai bài vị cùng thờ trong điện.",
    "At the centre stands Sùng Ân Hall. It houses the memorial tablets of Minh Mạng and Empress Tá Thiên Nhân. At the stele pavilion we heard about a son writing of his father. Here the family story takes the form of two memorial tablets honoured in the same hall."
  ),
  bays: pair(
    "Mời bạn nhìn ngôi điện theo chiều ngang. Mai Khắc Ứng mô tả hai nếp nhà nối nhau: tiền điện bảy gian, chính điện năm gian. Nếu chỉ nhìn mặt trước, bạn sẽ dễ bỏ qua sự thay đổi số gian từ trước ra sau.",
    "Look across the width of the hall. Mai Khắc Ứng describes two connected buildings: a front hall with seven bays and a main hall with five. From the façade alone it’s easy to miss that change in width from front to back."
  ),
  record: pair(
    "Mộc bản Đại Nam thực lục ghi chép việc xây Hiếu Lăng dưới triều Thiệu Trị còn cho ta một cách nhìn khác. Lấy điện Sùng Ân làm tâm, phía trước có nhà ở hai bên đông và tây, phía sau cũng có hai viện tương ứng.",
    "The woodblocks of the imperial chronicle Đại Nam thực lục offer another view in their account of work under Thiệu Trị. Take Sùng Ân as the centre. Buildings stood to the east and west in front of it, with a corresponding pair behind."
  ),
  exit: pair(
    "Hãy nối hai cổng với nhau bằng một đường tưởng tượng qua giữa điện. Hiển Đức Môn mở đầu, Hoằng Trạch Môn khép lại khu thờ tự. Qua cổng sau, đường trục vẫn tiếp tục, nhưng thay cho sân và tường, bạn sẽ gặp mặt nước và những cây cầu.",
    "Imagine a line through the hall connecting its two gates. Hiển Đức begins the precinct and Hoằng Trạch closes it. Beyond the rear gate the axis continues, but courtyards and walls give way to water and bridges."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "gate",
    pair("Cổng nào mở đầu khu tẩm điện?", "Which gate begins the worship precinct?"),
    [pair("Hiển Đức Môn", "Hiển Đức Môn"), pair("Hoằng Trạch Môn", "Hoằng Trạch Môn"), pair("Đại Hồng Môn", "Đại Hồng Môn"), pair("Tả Hồng Môn", "Tả Hồng Môn")],
    pair("Hiển Đức Môn là cửa trước khu tẩm điện.", "Hiển Đức is the front gate of the worship precinct.")),
  question("meaning", "shape",
    pair("Theo cách giải thích ấy, hình vuông tượng trưng cho gì?", "In this interpretation, what does the square represent?"),
    [pair("Đất", "Earth"), pair("Trời", "Sky"), pair("Mặt trăng", "Moon"), pair("Mặt trời", "Sun")],
    pair("Trần Đức Anh Sơn liên hệ vòng tường vuông với quan niệm đất vuông.", "Trần Đức Anh Sơn links the enclosure to the traditional idea of a square earth.")),
  question("history", "royals",
    pair("Ai được thờ cùng vua Minh Mạng ở điện Sùng Ân?", "Who is honoured alongside Minh Mạng in Sùng Ân Hall?"),
    [pair("Tá Thiên Nhân Hoàng hậu", "Empress Tá Thiên Nhân"), pair("Hoàng hậu Nam Phương", "Empress Nam Phương"), pair("Vua Gia Long", "Gia Long"), pair("Vua Thiệu Trị", "Thiệu Trị")],
    pair("Điện Sùng Ân thờ bài vị vua Minh Mạng và Tá Thiên Nhân Hoàng hậu.", "Sùng Ân Hall honours Minh Mạng and Empress Tá Thiên Nhân.")),
  question("place", "bays",
    pair("Theo Mai Khắc Ứng, tiền điện có mấy gian?", "How many bays does Mai Khắc Ứng count in the front hall?"),
    [pair("7", "7"), pair("5", "5"), pair("3", "3"), pair("9", "9")],
    pair("Mai Khắc Ứng mô tả tiền điện bảy gian, chính điện năm gian.", "Mai Khắc Ứng describes seven bays in front and five in the main hall.")),
  question("history", "record",
    pair("Tư liệu nào ghi cách bố trí các nhà quanh điện?", "Which record describes the buildings around the hall?"),
    [pair("Mộc bản Đại Nam thực lục", "Woodblocks of Đại Nam thực lục"), pair("Bia tháp Phước Duyên", "Phước Duyên Tower inscription"), pair("Khiêm Cung Ký", "Khiêm Cung Ký"), pair("Chiếu thoái vị", "Abdication decree")],
    pair("Mộc bản Đại Nam thực lục mô tả hai cặp công trình trước và sau điện.", "The chronicle describes paired buildings before and behind the hall.")),
  question("meaning", "exit",
    pair("Hoằng Trạch Môn đánh dấu sự chuyển tiếp nào?", "What transition does Hoằng Trạch Gate mark?"),
    [pair("Từ khu thờ ra phía hồ", "From the worship precinct towards the lake"), pair("Từ cổng chính vào sân chầu", "Main gate to court"), pair("Từ sân chầu vào nhà bia", "Court to stele pavilion"), pair("Từ cầu vào khu mộ", "Bridge to burial enclosure")],
    pair("Hoằng Trạch Môn khép lại khu tẩm điện và mở ra phía hồ.", "Hoằng Trạch Gate ends the worship precinct and opens towards the lake.")),
];

export const hienDucMon: Stop = {
  id: "lang-minh-mang.hien-duc-mon",
  order: 3,
  name: pair("Hiển Đức Môn và điện Sùng Ân", "Hiển Đức Gate and Sùng Ân Hall"),
  summary: pair("Hai cổng, một ngôi điện và những cặp nhà đối xứng quanh sân.", "Two gates frame a hall and pairs of buildings around its courtyards."),
  story,
  facts: [
    {
      label: pair("Bài vị", "Memorial tablets"),
      value: pair("Điện Sùng Ân thờ bài vị vua Minh Mạng và Tá Thiên Nhân Hoàng hậu.", "Sùng Ân Hall honours Minh Mạng and Empress Tá Thiên Nhân."),
      sources: [centre],
    },
    {
      label: pair("Hai nếp nhà", "Two halls"),
      value: pair("Mai Khắc Ứng mô tả tiền điện bảy gian, chính điện năm gian.", "Mai Khắc Ứng describes seven bays in front and five in the main hall."),
      sources: [study],
    },
    {
      label: pair("Mộc bản", "Woodblocks"),
      value: pair("Mộc bản Đại Nam thực lục mô tả hai cặp công trình trước và sau điện.", "The chronicle describes paired buildings before and behind the hall."),
      sources: [archives],
    },
  ],
  suggestedQuestions: [
    pair("Cổng nào mở đầu khu tẩm điện?", "Which gate begins the worship precinct?"),
    pair("Ai được thờ cùng vua Minh Mạng ở điện Sùng Ân?", "Who is honoured alongside Minh Mạng in Sùng Ân Hall?"),
    pair("Tư liệu nào ghi cách bố trí các nhà quanh điện?", "Which record describes the buildings around the hall?"),
  ],
  quiz,
  coords: { latitude: 16.38761, longitude: 107.5695 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [centre, archives, study],
};
