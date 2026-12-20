import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { archives, gate, inner } from "../dai-noi-sources";

const { story, question } = buildStory("dai-cung-mon", {
  gates: pair(
    "Bạn còn nhớ cánh cổng đầu tiên chúng ta đi qua khi bắt đầu hành trình không? Đó là Ngọ Môn, cổng chính phía Nam của Hoàng thành. Qua sân Đại Triều Nghi và điện Thái Hòa, giờ đây chúng ta đến vị trí của một cánh cổng khác. Đó là Đại Cung Môn, lối vào chính của Tử Cấm Thành.",
    "Do you remember the first gate on our walk? That was Ngọ Môn, the main southern entrance to the Imperial City. Beyond the Great Court of Ceremonies and Thái Hòa Palace, we’ve reached the site of another gateway. This was Đại Cung Môn, the Great Palace Gate, the main entrance to the Forbidden Purple City."
  ),
  threshold: pair(
    "Tại sao đã qua cổng chính của Hoàng thành mà lại còn một cổng chính nữa? Để trả lời, bạn hãy hình dung ba vòng thành nằm lồng vào nhau. Ngoài cùng là Kinh thành Huế. Bên trong Kinh thành là Hoàng thành. Sâu hơn nữa, ở phía trong Hoàng thành, mới là Tử Cấm Thành.",
    "Why a second main gate when we’ve already passed through one? Picture three walled enclosures, one inside the next. The outermost is the Citadel of Huế. Within the Citadel lies the Imperial City. And within the Imperial City is a third enclosure, the Forbidden Purple City."
  ),
  life: pair(
    "Bạn vừa đi qua nơi triều đình tổ chức các buổi đại lễ. Còn Tử Cấm Thành là nơi ở và sinh hoạt của nhà vua cùng hoàng gia. Đại Cung Môn nối hai không gian ấy. Nếu ở sân chầu, chúng ta hình dung nhà vua trong một buổi đại triều, thì từ đây, câu chuyện sẽ dần chuyển sang đời sống bên trong hoàng cung.",
    "You’ve just walked through the grounds where the court held its great ceremonies. The Forbidden Purple City was where the emperor and his family lived. Đại Cung Môn connected those two spaces. In the courtyard we pictured the emperor at a grand audience. From here our story turns towards life inside the imperial household."
  ),
  founding: pair(
    "Ba công trình trên đường đi của chúng ta còn có chung một mốc lịch sử. Năm 1833, dưới triều vua Minh Mạng, triều đình cho xây dựng Đại Cung Môn và Ngọ Môn. Cũng trong đợt ấy, điện Thái Hòa được dời về phía Nam và xây lại với quy mô lớn hơn.",
    "The three landmarks on our walk share a moment in history. In 1833, during the reign of Minh Mạng, the court had both Đại Cung Môn and Ngọ Môn built. As part of the same undertaking, Thái Hòa Palace was moved south and rebuilt on a larger scale."
  ),
  workforce: pair(
    "Khi kể chuyện ở Ngọ Môn, chúng ta đã nhắc đến một vạn binh lính. Trong bộ sử Đại Nam thực lục, việc điều động lực lượng này được ghi cùng với việc xây dựng cả hai cổng và ngôi điện. Như vậy, con số một vạn là dành cho cả đợt xây dựng, chứ không riêng cánh cổng nào.",
    "At Ngọ Môn we heard about ten thousand soldiers. The imperial chronicles, Đại Nam thực lục, record their mobilization alongside the work on both gates and the palace. That figure belongs to the undertaking as a whole, rather than to either gate alone."
  ),
  structure: pair(
    "Muốn hình dung cánh cổng cũ, bạn hãy bắt đầu từ mặt đất. Theo mô tả của Trung tâm Bảo tồn Di tích Cố đô Huế, mỗi cột gỗ đều có đế đá kê bên dưới. Có tất cả hai mươi bốn cột. Cổng rộng năm gian, mái lợp ngói hoàng lưu ly, phía trước treo biển đề ba chữ Đại Cung Môn.",
    "To picture the old gateway, start at ground level. The Huế Monuments Conservation Centre describes a stone base beneath each wooden column. There were twenty-four columns in all. The gateway spanned five bays, with yellow glazed roof tiles and a tablet bearing the name Đại Cung Môn on the front."
  ),
  procession: pair(
    "Ngày thường, cấm y vệ canh giữ cửa này cả ngày lẫn đêm. Đến ngày đại lễ, trước cửa còn có kiệu vua và các đồ nghi trượng. Quan văn, quan võ và binh lính chờ ở ngoài để đón nhà vua từ điện Cần Chánh hoặc cung Càn Thành. Bạn thử đi ngược chiều đoàn rước ấy trong trí tưởng tượng. Chúng ta đang tiến dần về phía những nơi nhà vua từng sống và làm việc.",
    "Guards watched this gate day and night. For great ceremonies the imperial palanquin and ceremonial regalia were set out here. Civil and military officials and soldiers waited outside to escort the emperor from Cần Chánh Hall or Càn Thành Palace. Picture walking against the direction of that procession. We’re moving towards the places where emperors lived and worked."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "gates",
    pair("Đại Cung Môn là lối vào chính của khu vực nào?", "Which enclosure had Đại Cung Môn as its main entrance?"),
    [pair("Tử Cấm Thành", "The Forbidden Purple City"), pair("Kinh thành Huế", "The Citadel of Huế"), pair("Hoàng thành", "The Imperial City"), pair("Sân Đại Triều Nghi", "The Great Court of Ceremonies")],
    pair("Ngọ Môn dẫn vào Hoàng thành, còn Đại Cung Môn dẫn vào Tử Cấm Thành.", "Ngọ Môn led into the Imperial City; Đại Cung Môn led into the Forbidden Purple City.")),
  question("meaning", "threshold",
    pair("Vì sao sau khi đi qua Ngọ Môn, khách vẫn gặp một lối vào chính khác?", "Why was there another main entrance beyond Ngọ Môn?"),
    [pair("Các vòng thành nằm lồng vào nhau", "The walled enclosures were nested"), pair("Hai cửa dẫn vào cùng một sân từ hai phía", "Both gates entered the same court from opposite sides"), pair("Cửa sau thay thế cửa trước", "The second gate replaced the first"), pair("Hai cửa là hai tên của một công trình", "The names referred to a single gate")],
    pair("Mỗi cổng dẫn vào một vòng thành khác nhau.", "Each gate led into a different enclosure.")),
  question("meaning", "life",
    pair("Đại Cung Môn nối khu vực đại lễ với không gian nào?", "What lay beyond the ceremonial grounds on the other side of Đại Cung Môn?"),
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
  question("place", "structure",
    pair("Cột gỗ của Đại Cung Môn đặt trên gì?", "What supported the wooden columns of Đại Cung Môn?"),
    [pair("Đế đá", "Stone bases"), pair("Chân đồng", "Bronze feet"), pair("Cọc tre", "Bamboo stakes"), pair("Bệ sứ", "Porcelain stands")],
    pair("Mỗi cột trong số 24 cột gỗ của cổng có đế đá bên dưới.", "Each of the gate’s 24 wooden columns rested on a stone base.")),
];

export const daiCungMon: Stop = {
  id: "dai-noi-hue.dai-cung-mon",
  order: 4,
  name: pair("Đại Cung Môn & Tử Cấm Thành", "Đại Cung Môn & the Forbidden Purple City"),
  summary: pair("Hình dung cổng phía nam Tử Cấm Thành và đoàn rước vua đi dự đại lễ.", "Picture the southern gate of the Forbidden Purple City as an imperial procession forms."),
  story,
  facts: [
    {
      label: pair("Hai cổng", "Two gates"),
      value: pair("Ngọ Môn dẫn vào Hoàng thành, còn Đại Cung Môn dẫn vào Tử Cấm Thành.", "Ngọ Môn led into the Imperial City; Đại Cung Môn led into the Forbidden Purple City."),
      sources: [gate, inner],
    },
    {
      label: pair("Năm 1833", "The year 1833"),
      value: pair("Đợt xây dựng năm 1833 gồm cả Đại Cung Môn và Ngọ Môn.", "The 1833 undertaking included both Đại Cung Môn and Ngọ Môn."),
      sources: [archives],
    },
    {
      label: pair("Kết cấu", "Structure"),
      value: pair("Mỗi cột trong số 24 cột gỗ của cổng có đế đá bên dưới.", "Each of the gate’s 24 wooden columns rested on a stone base."),
      sources: [inner],
    },
  ],
  suggestedQuestions: [
    pair("Đại Cung Môn là lối vào chính của khu vực nào?", "Which enclosure had Đại Cung Môn as its main entrance?"),
    pair("Đại Cung Môn nối khu vực đại lễ với không gian nào?", "What lay beyond the ceremonial grounds on the other side of Đại Cung Môn?"),
    pair("Một vạn binh lính trong ghi chép của Đại Nam thực lục được điều động cho công việc nào?", "What was the scope of work for the ten thousand soldiers mentioned in the chronicles?"),
  ],
  quiz,
  coords: { latitude: 16.4690411, longitude: 107.5781268 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [inner, archives, gate],
};
