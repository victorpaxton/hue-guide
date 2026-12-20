import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { heritage, urns } from "../dai-noi-sources";

const { story, storyCitations, question } = buildStory("the-mieu", {
  temple: cited(
    "Ở điện Kiến Trung, chúng ta vừa nghe chuyện sinh hoạt của hoàng gia. Bây giờ, mời bạn dừng trước Thế Miếu, một trong những nơi thờ các vua chúa Nguyễn trong Hoàng thành. Cùng với Thế Miếu còn có Triệu Miếu, Thái Miếu, Hưng Miếu và điện Phụng Tiên.[] Giữa những tên gọi ấy, có cách nào để nhớ riêng ngôi miếu trước mặt bạn?",
    "At Kiến Trung we heard about the daily life of the royal family. Here at Thế Miếu, we’ve come to one of the sanctuaries honouring Nguyễn rulers in the Imperial City, alongside Triệu Miếu, Thái Miếu, Hưng Miếu and Phụng Tiên Hall.[] With so many names, what might help you remember this particular temple?",
    heritage
  ),
  centre: cited(
    "Bạn thử tìm gian giữa, nơi đặt án thờ vua Gia Long. Để hình dung vị trí của gian ấy từ ngoài sân, hãy nối Miếu Môn với Hiển Lâm Các rồi kéo dài đường thẳng đó qua Cao đỉnh, chiếc đỉnh đồng ở chính giữa. Đường ấy dẫn đến gian thờ vua Gia Long.[]",
    "Look for the central bay, where Gia Long’s altar stands. To locate it from the courtyard, imagine drawing a line from Miếu Môn through Hiển Lâm Pavilion and on past Cao Urn, the bronze vessel in the centre. That line leads to Gia Long’s altar.[]",
    urns
  ),
  order: cited(
    "Vì sao lại có những chiếc đỉnh ngoài sân để ta lần theo? Vào năm 1835, vua Minh Mạng ra lệnh đúc chín đỉnh đồng. Ngay khi ấy, nhà vua đã định vị trí của từng chiếc trước miếu, lấy Cao đỉnh làm mốc ở giữa.[] Bạn hãy thử nhìn hàng đỉnh như một phần của cách sắp đặt cả sân và miếu.",
    "Why are there bronze urns in the courtyard to guide our eyes? In 1835, when Minh Mạng ordered nine of them cast, he already specified where each should stand before the temple, with Cao Urn in the middle.[] Try looking at the row of vessels and the temple as parts of a single arrangement.",
    urns
  ),
  dedication: cited(
    "Đến tháng giêng năm 1837, chính Minh Mạng chủ trì lễ khánh thành và đặt Cửu Đỉnh trước sân Thế Miếu.[] Nếu nhìn dọc hàng đỉnh, bạn có nhận thấy một chiếc không đứng thẳng hàng với những chiếc còn lại không?",
    "In the first lunar month of 1837, Minh Mạng himself presided over the inauguration and installation of the nine urns before Thế Miếu.[] As you look along the row, can you pick out the one that stands out of line?",
    urns
  ),
  honour: cited(
    "Đó là Cao đỉnh, chiếc đỉnh duy nhất được đặt nhích lên phía trước ba mét. Cách đặt riêng ấy được hiểu là để tôn vinh Gia Long, vị vua sáng lập triều Nguyễn.[] Như vậy, ngay cả khoảng cách giữa những chiếc đỉnh cũng gợi cho ta một cách đọc thứ bậc trong không gian thờ tự.",
    "It’s Cao Urn, the only one set three metres forward. This placement is understood as a tribute to Gia Long, founder of the Nguyễn dynasty.[] Even the spacing of the vessels can suggest how rank was expressed in a place of worship.",
    urns
  ),
  pairs: cited(
    "Từ Cao đỉnh, bạn thử lần sang hai chiếc gần nhất: Nhân đỉnh đối diện án thờ vua Minh Mạng, còn Chương đỉnh đối diện án thờ vua Thiệu Trị. Xa hơn một chút, Anh đỉnh ứng với vua Tự Đức và Nghị đỉnh ứng với vua Kiến Phúc.[] Khi sang Hiển Lâm Các, chúng ta sẽ trở lại với hai chiếc đỉnh ở gần giữa để tìm mặt trời và mặt trăng.",
    "From Cao Urn, look to its neighbours. Nhân Urn faces Minh Mạng’s altar, while Chương Urn faces Thiệu Trị’s. Farther out, Anh Urn corresponds to Tự Đức and Nghị Urn to Kiến Phúc.[] At Hiển Lâm Pavilion we’ll return to the centre of the row to look for the sun and the moon.",
    urns
  ),
});

const quiz: QuizQuestion[] = [
  question("meaning", "temple",
    pair("Thế Miếu thuộc nhóm công trình nào trong Hoàng thành?", "Which group of buildings does Thế Miếu belong to?"),
    [pair("Nơi thờ vua chúa Nguyễn", "Sanctuaries honouring Nguyễn rulers"), pair("Nhà ở", "Residences"), pair("Nhà hát", "Theatres"), pair("Kho tàng", "Storehouses")],
    pair("Thế Miếu là một trong các nơi thờ vua chúa Nguyễn.", "Thế Miếu is one of the sanctuaries honouring Nguyễn rulers.")),
  question("place", "centre",
    pair("Gian giữa Thế Miếu đặt án thờ vị vua nào?", "Whose altar stands in the central bay of Thế Miếu?"),
    [pair("Gia Long", "Gia Long"), pair("Minh Mạng", "Minh Mạng"), pair("Thiệu Trị", "Thiệu Trị"), pair("Tự Đức", "Tự Đức")],
    pair("Gian giữa Thế Miếu là nơi đặt án thờ vua Gia Long.", "Gia Long’s altar occupies the central bay of Thế Miếu.")),
  question("history", "order",
    pair("Ai ra lệnh đúc chín đỉnh đồng năm 1835?", "Who ordered the nine bronze urns cast in 1835?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Gia Long", "Gia Long"), pair("Khải Định", "Khải Định"), pair("Duy Tân", "Duy Tân")],
    pair("Năm 1835, Minh Mạng ra lệnh đúc chín đỉnh.", "Minh Mạng ordered the casting in 1835.")),
  question("history", "dedication",
    pair("Lễ đặt Cửu Đỉnh trước Thế Miếu diễn ra năm nào?", "In which year were the urns installed before Thế Miếu?"),
    [pair("1837", "1837"), pair("1835", "1835"), pair("1802", "1802"), pair("1945", "1945")],
    pair("Lễ đặt Cửu Đỉnh diễn ra vào tháng giêng năm 1837.", "The installation took place in the first lunar month of 1837.")),
  question("meaning", "honour",
    pair("Vì sao Cao đỉnh được đặt nhích lên trước?", "What does the forward position of Cao Urn signify?"),
    [pair("Tôn vinh vị vua sáng lập", "Honouring the founding emperor"), pair("Đánh dấu cổng ra", "Marking an exit"), pair("Chỉ hướng đông", "Indicating east"), pair("Đánh dấu chỗ đứng của lính", "Marking a guard post")],
    pair("Cao đỉnh được đặt nhích lên ba mét để tôn vinh vua Gia Long.", "Cao Urn stands three metres forward in honour of Gia Long.")),
  question("place", "pairs",
    pair("Đỉnh nào đối diện án thờ vua Minh Mạng?", "Which urn faces Minh Mạng’s altar?"),
    [pair("Nhân đỉnh", "Nhân Urn"), pair("Chương đỉnh", "Chương Urn"), pair("Anh đỉnh", "Anh Urn"), pair("Nghị đỉnh", "Nghị Urn")],
    pair("Nhân đỉnh đối diện án thờ vua Minh Mạng.", "Nhân Urn faces Minh Mạng’s altar.")),
];

export const theMieu: Stop = {
  id: "dai-noi-hue.the-mieu",
  order: 6,
  name: pair("Thế Miếu", "Thế Miếu (Dynastic Temple)"),
  summary: pair("Từ gian giữa thờ vua Gia Long, lần theo những án thờ đối diện các đỉnh đồng.", "Follow the imperial altars from Gia Long’s central bay to the bronze urns opposite."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Gian giữa", "Central bay"),
      value: pair("Gian giữa Thế Miếu là nơi đặt án thờ vua Gia Long.", "Gia Long’s altar occupies the central bay of Thế Miếu."),
      sources: [urns],
    },
    {
      label: pair("Lễ đặt đỉnh", "Installation"),
      value: pair("Lễ đặt Cửu Đỉnh diễn ra vào tháng giêng năm 1837.", "The installation took place in the first lunar month of 1837."),
      sources: [urns],
    },
    {
      label: pair("Khoảng cách", "Spacing"),
      value: pair("Cao đỉnh được đặt nhích lên ba mét để tôn vinh vua Gia Long.", "Cao Urn stands three metres forward in honour of Gia Long."),
      sources: [urns],
    },
  ],
  suggestedQuestions: [
    pair("Thế Miếu thuộc nhóm công trình nào trong Hoàng thành?", "Which group of buildings does Thế Miếu belong to?"),
    pair("Gian giữa Thế Miếu đặt án thờ vị vua nào?", "Whose altar stands in the central bay of Thế Miếu?"),
    pair("Ai ra lệnh đúc chín đỉnh đồng năm 1835?", "Who ordered the nine bronze urns cast in 1835?"),
  ],
  quiz,
  coords: { latitude: 16.4671621, longitude: 107.5767333 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [heritage, urns],
};
