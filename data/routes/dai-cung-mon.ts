import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { archives, exhibition, heritage, palace } from "../dai-noi-sources";

const { story, storyCitations, question } = buildStory("dai-cung-mon", {
  gates: cited(
    "Từ Ngọ Môn, cổng chính phía nam Hoàng thành,[] bạn vừa đi qua điện Thái Hòa để đến vị trí Đại Cung Môn.[] Nếu nhìn lại đường vừa đi, bạn sẽ thấy ngôi điện nằm giữa hai cổng trên cùng một đường trục.",
    "From Ngọ Môn, the southern entrance to the Imperial City,[] you’ve walked past Thái Hòa Palace to the site of Đại Cung Môn.[] Look back along our route and picture the palace between the two gates on a single axis.",
    heritage, palace
  ),
  threshold: cited(
    "Vì sao trên cùng một đường đi lại có nhiều lớp cổng? Bạn hãy thử vẽ trong trí nhớ ba vòng thành lồng vào nhau: ngoài cùng là Kinh thành Huế, bên trong là Hoàng thành, sâu hơn nữa là Tử Cấm Thành.[]",
    "Why do we keep coming to gates along the same route? Picture three enclosures nested one inside the next: the Citadel surrounds the Imperial City, and within it lies the Forbidden Purple City.[]",
    exhibition
  ),
  life: cited(
    "Từ Ngọ Môn đến điện Thái Hòa là nơi triều đình cử hành các đại lễ, còn Tử Cấm Thành dành cho đời sống của nhà vua và hoàng gia.[] Cùng đi theo một đường trục, nhưng từ đây bạn có thể bắt đầu hình dung một ngày trong hoàng cung khi sân chầu không có đại lễ.",
    "The court held its great ceremonies between Ngọ Môn and Thái Hòa Palace, while the Forbidden Purple City housed the emperor and his family.[] Following the same axis, we can now start to picture a day in the imperial household when no great ceremony was taking place.",
    heritage
  ),
  founding: pair(
    "Ba công trình trên đường đi của chúng ta còn có chung một mốc lịch sử. Năm 1833, dưới triều vua Minh Mạng, triều đình cho xây dựng Đại Cung Môn và Ngọ Môn. Cũng trong đợt ấy, điện Thái Hòa được dời về phía Nam và xây lại với quy mô lớn hơn.",
    "The three landmarks on our walk share a moment in history. In 1833, during the reign of Minh Mạng, the court had both Đại Cung Môn and Ngọ Môn built. As part of the same undertaking, Thái Hòa Palace was moved south and rebuilt on a larger scale."
  ),
  workforce: cited(
    "Khi kể chuyện ở Ngọ Môn, chúng ta đã nhắc đến một vạn binh lính. Trong bộ sử Đại Nam thực lục, việc điều động lực lượng này được ghi cùng với việc xây dựng cả hai cổng và ngôi điện. Như vậy, con số một vạn là dành cho cả đợt xây dựng, chứ không riêng cánh cổng nào.[]",
    "At Ngọ Môn we heard about ten thousand soldiers. The imperial chronicles, Đại Nam thực lục, record their mobilization alongside the work on both gates and the palace. That figure belongs to the undertaking as a whole, rather than to either gate alone.[]",
    archives
  ),
  halls: cited(
    "Đi tiếp từ Đại Cung Môn theo đường trục, trong cách bố trí cũ bạn sẽ gặp điện Cần Chánh trước rồi mới đến điện Càn Thành.[] Hai tên gọi nghe gần giống nhau, nhưng nếu nhớ một nơi gắn với công việc, một nơi gắn với đời sống hằng ngày, bạn sẽ dễ phân biệt hơn.",
    "Continuing from Đại Cung Môn along the old axis, you would have reached Cần Chánh Hall before Càn Thành Hall.[] The names sound alike, but it helps to associate one with the work of governing and the other with daily life.",
    palace
  ),
  next: cited(
    "Cho đến đầu thế kỷ hai mươi, các vua Nguyễn chủ yếu ở điện Càn Thành, còn điện Cần Chánh là nơi thiết triều và giải quyết việc lớn.[] Rồi có một vị vua chọn nơi ở khác ngay trên đường trục này. Để tìm hiểu lựa chọn của Khải Định, mời bạn đi tiếp đến điện Kiến Trung.",
    "Until the early twentieth century the Nguyễn emperors lived mainly in Càn Thành Hall, while Cần Chánh was where they held court and dealt with affairs of state.[] One emperor chose a different home on this same axis. To explore Khải Định’s choice, continue towards Kiến Trung Palace.",
    palace
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "gates",
    pair("Ngôi điện nào nằm giữa Ngọ Môn và Đại Cung Môn?", "Which palace stood between Ngọ Môn and Đại Cung Môn?"),
    [pair("Thái Hòa", "Thái Hòa"), pair("Kiến Trung", "Kiến Trung"), pair("Cần Chánh", "Cần Chánh"), pair("Càn Thành", "Càn Thành")],
    pair("Điện Thái Hòa nằm giữa hai cổng trên trục hoàng cung.", "Thái Hòa Palace stood between the two gates on the palace axis.")),
  question("meaning", "threshold",
    pair("Vì sao đường đi qua nhiều lớp cổng?", "What explains the succession of gates?"),
    [pair("Các vòng thành nằm lồng vào nhau", "The walled enclosures were nested"), pair("Hai cửa dẫn vào cùng một sân từ hai phía", "Both gates entered the same court from opposite sides"), pair("Cửa sau thay thế cửa trước", "The second gate replaced the first"), pair("Hai cửa là hai tên của một công trình", "The names referred to a single gate")],
    pair("Kinh thành bao lấy Hoàng thành, bên trong là Tử Cấm Thành.", "The Citadel surrounds the Imperial City, with the Forbidden Purple City inside.")),
  question("meaning", "life",
    pair("Tử Cấm Thành dành cho việc gì?", "What was the Forbidden Purple City used for?"),
    [pair("Nơi ở và sinh hoạt của hoàng gia", "The royal family’s living quarters"), pair("Khu chợ", "A market"), pair("Nơi tập trận", "A drill ground"), pair("Trường thi", "An examination ground")],
    pair("Tử Cấm Thành dành cho đời sống của nhà vua và hoàng gia.", "The Forbidden Purple City was home to the emperor and his family.")),
  question("history", "founding",
    pair("Cổng nào được xây cùng đợt với Đại Cung Môn dưới thời Minh Mạng?", "Which gate was built as part of the same undertaking as Đại Cung Môn under Minh Mạng?"),
    [pair("Ngọ Môn", "Ngọ Môn"), pair("Hiển Nhơn", "Hiển Nhơn"), pair("Chương Đức", "Chương Đức"), pair("Hòa Bình", "Hòa Bình")],
    pair("Đợt xây dựng năm 1833 gồm cả Đại Cung Môn và Ngọ Môn.", "The 1833 undertaking included both Đại Cung Môn and Ngọ Môn.")),
  question("history", "workforce",
    pair("Một vạn binh lính trong ghi chép của Đại Nam thực lục được điều động cho công việc nào?", "What was the scope of work for the ten thousand soldiers mentioned in the chronicles?"),
    [pair("Cả hai cổng và điện Thái Hòa", "Both gates and Thái Hòa Palace"), pair("Chỉ Đại Cung Môn", "Only Đại Cung Môn"), pair("Chỉ Ngọ Môn", "Only Ngọ Môn"), pair("Chỉ điện Thái Hòa", "Only Thái Hòa Palace")],
    pair("Con số này chỉ lực lượng cho cả đợt xây dựng.", "The figure refers to the combined building works.")),
  question("place", "halls",
    pair("Đi từ Đại Cung Môn theo trục cũ, bạn gặp điện nào trước điện Càn Thành?", "Which hall preceded Càn Thành on the old axis from Đại Cung Môn?"),
    [pair("Cần Chánh", "Cần Chánh"), pair("Khôn Thái", "Khôn Thái"), pair("Kiến Trung", "Kiến Trung"), pair("Diên Thọ", "Diên Thọ")],
    pair("Điện Cần Chánh nằm giữa Đại Cung Môn và điện Càn Thành.", "Cần Chánh stood between Đại Cung Môn and Càn Thành.")),
];

export const daiCungMon: Stop = {
  id: "dai-noi-hue.dai-cung-mon",
  order: 4,
  name: pair("Đại Cung Môn & Tử Cấm Thành", "Đại Cung Môn & the Forbidden Purple City"),
  summary: pair("Lần theo trục hoàng cung từ sân đại lễ đến nơi vua ở và làm việc.", "Follow the palace axis from the ceremonial grounds to where emperors lived and worked."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Hai cổng", "Two gates"),
      value: pair("Trên trục hoàng cung, điện Thái Hòa nằm giữa Ngọ Môn và Đại Cung Môn.", "Thái Hòa stood between Ngọ Môn and Đại Cung Môn on the palace axis."),
      sources: [palace],
    },
    {
      label: pair("Năm 1833", "The year 1833"),
      value: pair("Đợt xây dựng năm 1833 gồm cả Đại Cung Môn và Ngọ Môn.", "The 1833 undertaking included both Đại Cung Môn and Ngọ Môn."),
      sources: [archives],
    },
    {
      label: pair("Tử Cấm Thành", "Forbidden Purple City"),
      value: pair("Đây là nơi ở và sinh hoạt của hoàng gia.", "The royal family lived here."),
      sources: [heritage],
    },
  ],
  suggestedQuestions: [
    pair("Tử Cấm Thành dành cho việc gì?", "What was the Forbidden Purple City used for?"),
    pair("Hai cổng nào được xây năm 1833?", "Which two gates were built in 1833?"),
  ],
  quiz,
  coords: { latitude: 16.4690411, longitude: 107.5781268 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [heritage, palace, exhibition, archives],
};
