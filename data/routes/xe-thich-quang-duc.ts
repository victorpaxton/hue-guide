import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { archives, guide } from "../thien-mu-sources";

const { story, question } = buildStory("xe-thich-quang-duc", {
  warning: pair(
    "Câu chuyện này có nhắc đến việc Hòa thượng Thích Quảng Đức tự thiêu. Nếu không muốn nghe tiếp, bạn có thể bỏ qua điểm dừng này và đi đến điện Đại Hùng.",
    "This story mentions the self-immolation of Thích Quảng Đức. If you prefer not to listen, you can skip this stop and continue to Đại Hùng Hall."
  ),
  display: pair(
    "Ở chùa Thiên Mụ, theo lối bên hông điện ra phía vườn, có một gian trưng bày chiếc xe Austin. Trang Khám Phá Huế giới thiệu hiện vật này là một chiếc Austin A95 Westminster. Bạn có thể đứng ở ngoài và nghe tiếp, không cần đến sát xe.",
    "At Thiên Mụ Pagoda, the path beside the hall leads towards the garden and a shelter displaying an Austin. The local Khám Phá Huế directory identifies it as an Austin A95 Westminster. You can stay outside and listen without going up to the car."
  ),
  may: pair(
    "Để hiểu vì sao một chiếc xe lại gợi nhớ đến cuộc đấu tranh đòi bình đẳng tôn giáo, mời bạn trở về Huế tháng năm 1963. Theo Trung tâm Lưu trữ quốc gia IV, ngày 8 tháng 5, Phật tử tập trung mừng lễ Phật đản. Cuộc diễu hành với cờ Phật giáo chuyển thành cuộc biểu tình đòi bình đẳng tôn giáo.",
    "To understand why a car recalls a campaign for religious equality, go back to Huế in May 1963. National Archives Centre IV records that on 8 May Buddhists gathered for Vesak, celebrating the Buddha’s birth. A procession with Buddhist flags turned into a demonstration for religious equality."
  ),
  flags: pair(
    "Hai ngày sau, các vị đại diện Phật giáo đưa ra năm nguyện vọng. Một trong những điều họ yêu cầu là được tự do treo cờ tôn giáo của mình. Họ cũng yêu cầu chấm dứt việc bắt bớ tín đồ. Những yêu cầu cụ thể ấy giúp ta hiểu chữ bình đẳng trong bối cảnh lúc đó.",
    "Two days later, Buddhist representatives presented five requests. One was the freedom to fly their religious flag. They also called for an end to arrests of believers. These specific requests help explain what equality meant in that moment."
  ),
  saigon: pair(
    "Từ Huế, câu chuyện chuyển đến Sài Gòn. Tại đó, sáng 11 tháng 6 năm 1963, Hòa thượng Thích Quảng Đức tự thiêu để phản đối sự đàn áp Phật giáo dưới chính quyền Ngô Đình Diệm. Xin bạn dành một chút yên lặng để tưởng nhớ ông.",
    "From Huế the story moves to Sài Gòn. There, on the morning of 11 June 1963, Thích Quảng Đức died by self-immolation in protest against the persecution of Buddhists under Ngô Đình Diệm’s government. Please take a quiet moment to remember him."
  ),
  letter: pair(
    "Có một tư liệu giúp ta nghe chính lời ông. Trong hồ sơ số 2670, Trung tâm Lưu trữ quốc gia IV dẫn tờ số 100 ghi lại di nguyện của Hòa thượng. Lời nhắn ấy hướng đến Tổng thống Ngô Đình Diệm.",
    "A document lets us hear his own words. National Archives Centre IV cites sheet 100 of file 2670 for the monk’s final message. He addressed it to President Ngô Đình Diệm."
  ),
  appeal: pair(
    "Trong lời nhắn, ông đề nghị Tổng thống mở lòng với đồng bào và thực hiện mạnh mẽ hơn chính sách bình đẳng tôn giáo. Khi rời gian trưng bày, bạn hãy nhớ đến lời đề nghị ấy cùng với hình ảnh chiếc xe.",
    "In that message he asked the president to show compassion for his fellow citizens and do more to put religious equality into practice. As you leave the display, remember that appeal alongside the image of the car."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "display",
    pair("Chiếc Austin được trưng bày ở đâu?", "Where is the Austin displayed?"),
    [pair("Chùa Thiên Mụ", "Thiên Mụ Pagoda"), pair("Ga Huế", "Huế Station"), pair("Trường Quốc Học", "Quốc Học School"), pair("Điện Hòa Khiêm", "Hòa Khiêm Hall")],
    pair("Chiếc Austin A95 Westminster được trưng bày ở chùa Thiên Mụ, Huế.", "The Austin A95 Westminster is displayed at Thiên Mụ Pagoda in Huế.")),
  question("history", "may",
    pair("Phật tử tập trung ngày 8 tháng 5 nhân dịp nào?", "What occasion brought Buddhists together on 8 May?"),
    [pair("Lễ Phật đản", "Vesak"), pair("Lễ Vu Lan", "Ullambana"), pair("Tết Nguyên đán", "Lunar New Year"), pair("Lễ dựng tháp", "A tower dedication")],
    pair("Ngày 8 tháng 5 năm 1963, Phật tử tập trung mừng lễ Phật đản.", "Buddhists gathered for Vesak on 8 May 1963.")),
  question("meaning", "flags",
    pair("Một trong năm nguyện vọng liên quan đến quyền nào?", "Which freedom was among the five requests?"),
    [pair("Tự do treo cờ tôn giáo", "Flying a religious flag freely"), pair("Đặt tên đường", "Naming streets"), pair("Mở tuyến xe", "Opening a bus route"), pair("Quản lý bến đò", "Running a ferry landing")],
    pair("Các đại diện Phật giáo yêu cầu được tự do treo cờ tôn giáo.", "Buddhist representatives asked for the freedom to fly their religious flag.")),
  question("place", "saigon",
    pair("Câu chuyện chuyển từ Huế đến thành phố nào vào tháng sáu?", "Which city does the story move to in June?"),
    [pair("Sài Gòn", "Sài Gòn"), pair("Quy Nhơn", "Quy Nhơn"), pair("Đà Nẵng", "Đà Nẵng"), pair("Nha Trang", "Nha Trang")],
    pair("Sự kiện ngày 11 tháng 6 diễn ra ở Sài Gòn, khác với nơi trưng bày xe ở Huế.", "The event of 11 June took place in Sài Gòn, distinct from the car’s display in Huế.")),
  question("history", "letter",
    pair("Hòa thượng gửi lời trong di nguyện đến ai?", "Whom did the monk address in his final message?"),
    [pair("Tổng thống Ngô Đình Diệm", "President Ngô Đình Diệm"), pair("Người xem triển lãm", "Exhibition visitors"), pair("Một nhà báo", "A journalist"), pair("Một nhà lưu trữ", "An archivist")],
    pair("Trung tâm Lưu trữ quốc gia IV dẫn di nguyện từ hồ sơ 2670, tờ 100.", "National Archives Centre IV cites file 2670, sheet 100 for the final message.")),
  question("meaning", "appeal",
    pair("Di nguyện nhấn mạnh điều gì?", "What did the final message emphasise?"),
    [pair("Bình đẳng tôn giáo", "Religious equality"), pair("Tu bổ chùa", "Pagoda repairs"), pair("Bảo quản xe", "Car preservation"), pair("Xây nhà trưng bày", "Building an exhibition space")],
    pair("Hòa thượng kêu gọi thực hiện mạnh mẽ hơn chính sách bình đẳng tôn giáo.", "The monk called for stronger action on religious equality.")),
];

export const xeThichQuangDuc: Stop = {
  id: "thien-mu-hue.xe-thich-quang-duc",
  order: 3,
  name: pair("Chiếc Austin và Hòa thượng Thích Quảng Đức", "The Austin and Thích Quảng Đức"),
  summary: pair("Chiếc xe ở Huế và lời kêu gọi bình đẳng tôn giáo năm 1963. Có nhắc đến tự thiêu.", "The car in Huế and a 1963 appeal for religious equality. Mentions self-immolation."),
  story,
  facts: [
    {
      label: pair("Hiện vật", "Exhibit"),
      value: pair("Chiếc Austin A95 Westminster được trưng bày ở chùa Thiên Mụ, Huế.", "The Austin A95 Westminster is displayed at Thiên Mụ Pagoda in Huế."),
      sources: [guide],
    },
    {
      label: pair("Nguyện vọng", "Request"),
      value: pair("Các đại diện Phật giáo yêu cầu được tự do treo cờ tôn giáo.", "Buddhist representatives asked for the freedom to fly their religious flag."),
      sources: [archives],
    },
    {
      label: pair("Tư liệu", "Archive"),
      value: pair("Trung tâm Lưu trữ quốc gia IV dẫn di nguyện từ hồ sơ 2670, tờ 100.", "National Archives Centre IV cites file 2670, sheet 100 for the final message."),
      sources: [archives],
    },
  ],
  suggestedQuestions: [
    pair("Chiếc Austin được trưng bày ở đâu?", "Where is the Austin displayed?"),
    pair("Một trong năm nguyện vọng liên quan đến quyền nào?", "Which freedom was among the five requests?"),
    pair("Hòa thượng gửi lời trong di nguyện đến ai?", "Whom did the monk address in his final message?"),
  ],
  quiz,
  coords: { latitude: 16.45325, longitude: 107.54458 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [archives, guide],
};
