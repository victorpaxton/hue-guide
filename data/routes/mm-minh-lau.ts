import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { archives, centre, study } from "../minh-mang-sources";

const { story, storyCitations, question } = buildStory("mm-minh-lau", {
  bridges: pair(
    "Từ phía Hoằng Trạch Môn, bạn hãy tìm ba cây cầu dẫn về phía tòa lầu trên đồi. Theo hướng đi vào, cầu Tả Phù bên trái, cầu Hữu Bật bên phải. Cây cầu giữa, nằm đúng trên đường Thần đạo, mang tên Trung Đạo.",
    "From Hoằng Trạch Gate, look for three bridges leading towards the pavilion on the hill. As you face inwards, Tả Phù is on the left and Hữu Bật on the right. The middle bridge, on the central axis, is Trung Đạo."
  ),
  height: cited(
    "Trước khi đi lên, bạn thử đưa mắt từ mặt cầu đến mái lầu. Mai Khắc Ứng nhận xét rằng chính vì ba cây cầu nằm thấp, tòa lầu trên đồi Tam Tài trông như vươn cao hơn khi nhìn từ đây.[]",
    "Before going up, let your gaze travel from the deck of the bridge to the roof. Mai Khắc Ứng notes that the low approach of all three bridges makes the pavilion on Tam Tài Hill look taller from here.[]",
    study
  ),
  form: pair(
    "Minh Lâu nghĩa là lầu sáng. Nếu đang ở gần chân lầu, bạn thử đếm từ dưới lên. Tòa nhà có mặt bằng hình vuông, hai tầng và tám mái. Bây giờ thử nhìn sang hai bên phía sau thay vì tiếp tục nhìn lên đỉnh.",
    "Minh Lâu means the pavilion of light. If you’re near its foot, count upwards. The building has a square plan, two storeys and eight roof sections. Now look to either side behind it rather than straight up to the top."
  ),
  pillars: cited(
    "Hai trụ biểu đứng trên hai ngọn đồi Bình Sơn và Thành Sơn. Trong phần ghi chép về việc xây lăng dưới triều Thiệu Trị, Đại Nam thực lục cũng nhắc đến việc dựng cột trụ hai bên lầu. Một dòng ngắn trong sử có thể giúp bạn tìm lại cả một cặp công trình giữa cây xanh.[]",
    "Two pillars stand on the hills called Bình Sơn and Thành Sơn. In its account of construction under Thiệu Trị, the imperial chronicle also mentions the erection of pillars flanking the pavilion. A short line in the record can help you pick out a pair of structures among the trees.[]",
    archives
  ),
  meaning: cited(
    "Trần Đức Anh Sơn đọc cặp trụ như một lời nhắc rằng nhà vua đã hoàn thành công đức trước khi về cõi vĩnh hằng.[] Từ hai trụ trên cao, giờ bạn hãy nhìn xuống chân đồi để nối câu chuyện ấy với công sức xây dựng khu lăng.",
    "Trần Đức Anh Sơn reads the pillars as suggesting that the emperor had completed his life’s work before passing into eternity.[] From the two pillars high up, let your gaze drop to the foot of the hill and consider the work of shaping the grounds.",
    centre
  ),
  earth: cited(
    "Ngay từ năm 1840, lính và thợ đã được huy động để đào hồ và đắp tường thành quanh lăng.[] Khi nhìn lại mặt nước trước khi sang hồ Tân Nguyệt, bạn hãy nhớ rằng khoảng nước ấy cũng là một phần công trình họ để lại.",
    "As early as 1840, soldiers and craftspeople were called up to dig lakes and build the wall around the tomb.[] As you look back over the water before continuing to Tân Nguyệt Lake, remember that it, too, is part of the work they left behind.",
    centre
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "bridges",
    pair("Cầu nào ở giữa ba cầu dẫn đến Minh Lâu?", "Which is the middle bridge towards Minh Lâu?"),
    [pair("Trung Đạo", "Trung Đạo"), pair("Tả Phù", "Tả Phù"), pair("Hữu Bật", "Hữu Bật"), pair("Thông Minh Chính Trực", "Thông Minh Chính Trực")],
    pair("Trung Đạo nằm giữa Tả Phù và Hữu Bật.", "Trung Đạo lies between Tả Phù and Hữu Bật.")),
  question("meaning", "height",
    pair("Theo Mai Khắc Ứng, cầu thấp tạo hiệu quả gì?", "What effect does Mai Khắc Ứng attribute to the low bridges?"),
    [pair("Lầu trông cao hơn", "The pavilion looks taller"), pair("Đồi bị che khuất", "The hill disappears"), pair("Hồ trông hẹp hơn", "The lake looks narrower"), pair("Mái trông phẳng hơn", "The roof looks flatter")],
    pair("Mai Khắc Ứng cho rằng độ thấp của ba cầu làm nổi bật chiều cao của Minh Lâu.", "Mai Khắc Ứng sees the low bridges as emphasising the pavilion’s height.")),
  question("place", "form",
    pair("Hai tầng Minh Lâu có tổng cộng mấy mái?", "How many roof sections does the two-storey pavilion have?"),
    [pair("8", "8"), pair("2", "2"), pair("4", "4"), pair("6", "6")],
    pair("Minh Lâu có mặt bằng vuông, hai tầng và tám mái.", "Minh Lâu has a square plan, two storeys and eight roof sections.")),
  question("history", "pillars",
    pair("Sử triều Nguyễn nhắc đến việc dựng gì hai bên lầu?", "What does the chronicle describe on either side of the pavilion?"),
    [pair("Cột trụ", "Pillars"), pair("Gác chuông", "Bell towers"), pair("Cổng phụ", "Side gates"), pair("Nhà bia", "Stele pavilions")],
    pair("Đại Nam thực lục ghi việc dựng cột trụ hai bên lầu.", "The chronicle records pillars flanking the pavilion.")),
  question("meaning", "meaning",
    pair("Theo Trần Đức Anh Sơn, cặp trụ gợi điều gì?", "What do the pillars suggest to Trần Đức Anh Sơn?"),
    [pair("Vua đã hoàn thành công đức", "The ruler’s work was complete"), pair("Lăng vừa khởi công", "Work had just begun"), pair("Một bến đò cũ", "An old ferry landing"), pair("Hai mùa trong năm", "Two seasons")],
    pair("Tác giả liên hệ hai trụ biểu với ý niệm hoàn thành công đức.", "The author links the pillars to the idea of a ruler’s work fulfilled.")),
  question("history", "earth",
    pair("Lính và thợ được huy động làm gì năm 1840?", "What work were soldiers and craftspeople assigned in 1840?"),
    [pair("Đào hồ và đắp thành", "Digging lakes and building walls"), pair("Đúc đỉnh", "Casting urns"), pair("Sửa tháp", "Repairing a tower"), pair("Khắc văn bia của Thiệu Trị", "Carving Thiệu Trị’s inscription")],
    pair("Đào hồ và đắp La thành nằm trong công việc xây lăng năm 1840.", "Excavating lakes and building the outer wall were part of the work in 1840.")),
];

export const minhLau: Stop = {
  id: "lang-minh-mang.minh-lau",
  order: 4,
  name: pair("Minh Lâu", "Minh Lâu Pavilion"),
  summary: pair("Nhìn Minh Lâu từ ba cây cầu và tìm hai trụ biểu phía sau.", "View Minh Lâu from the three bridges and find the pillars behind it."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Ba cầu", "Three bridges"),
      value: pair("Trung Đạo nằm giữa Tả Phù và Hữu Bật.", "Trung Đạo lies between Tả Phù and Hữu Bật."),
      sources: [centre, archives],
    },
    {
      label: pair("Minh Lâu", "Pavilion"),
      value: pair("Minh Lâu có mặt bằng vuông, hai tầng và tám mái.", "Minh Lâu has a square plan, two storeys and eight roof sections."),
      sources: [centre],
    },
    {
      label: pair("Trụ biểu", "Pillars"),
      value: pair("Đại Nam thực lục ghi việc dựng cột trụ hai bên lầu.", "The chronicle records pillars flanking the pavilion."),
      sources: [archives],
    },
  ],
  suggestedQuestions: [
    pair("Cầu nào ở giữa ba cầu dẫn đến Minh Lâu?", "Which is the middle bridge towards Minh Lâu?"),
    pair("Hai tầng Minh Lâu có tổng cộng mấy mái?", "How many roof sections does the two-storey pavilion have?"),
    pair("Theo Trần Đức Anh Sơn, cặp trụ gợi điều gì?", "What do the pillars suggest to Trần Đức Anh Sơn?"),
  ],
  quiz,
  coords: { latitude: 16.38773, longitude: 107.56828 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [centre, study, archives],
};
