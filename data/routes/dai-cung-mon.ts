import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { archives, city, heritage } from "../dai-noi-sources";
import { buildStory, pair } from "../story";

const excavation: Source = {
  publisher: "Tiền Phong · Vietnam.vn",
  title: "Tiền Phong — Huế đầu tư phục hồi cửa chính Tử Cấm Thành sau gần 80 năm bị phá hủy (Vietnam.vn, 12/04/2026)",
  url: "https://www.vietnam.vn/hue-dau-tu-phuc-hoi-cua-chinh-tu-cam-thanh-sau-gan-80-nam-bi-pha-huy",
};
const design: Source = {
  publisher: "Nhà báo & Công luận",
  title: "Nhà báo & Công luận — Phục hồi di tích Đại Cung Môn ở Huế (01/04/2026)",
  url: "https://congluan.vn/phuc-hoi-di-tich-dai-cung-mon-o-hue-10336578.html",
};

// Keep the archaeological find distinct from the April 2026 design. Neither
// project report establishes what is built or accessible on the day of a visit.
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
  south: pair(
    "Trong số mười cửa của Tử Cấm Thành, Đại Cung Môn là cửa duy nhất ở mặt Nam. Để định vị cánh cổng này, bạn có thể lần lại đường mình vừa đi, từ Ngọ Môn qua điện Thái Hòa rồi đến đây.",
    "Of the ten gates of the Forbidden Purple City, Đại Cung Môn was the only one on its southern side. To place it in your mind, trace the route we’ve just taken from Ngọ Môn, past Thái Hòa Palace, to this spot."
  ),
  founding: pair(
    "Ba công trình trên đường đi của chúng ta còn có chung một mốc lịch sử. Năm 1833, dưới triều vua Minh Mạng, triều đình cho xây dựng Đại Cung Môn và Ngọ Môn. Cũng trong đợt ấy, điện Thái Hòa được dời về phía Nam và xây lại với quy mô lớn hơn.",
    "The three landmarks on our walk share a moment in history. In 1833, during the reign of Minh Mạng, the court had both Đại Cung Môn and Ngọ Môn built. As part of the same undertaking, Thái Hòa Palace was moved south and rebuilt on a larger scale."
  ),
  workforce: pair(
    "Khi kể chuyện ở Ngọ Môn, chúng ta đã nhắc đến một vạn binh lính. Trong bộ sử Đại Nam thực lục, việc điều động lực lượng này được ghi cùng với việc xây dựng cả hai cổng và ngôi điện. Như vậy, con số một vạn là dành cho cả đợt xây dựng, chứ không riêng cánh cổng nào.",
    "At Ngọ Môn we heard about ten thousand soldiers. The imperial chronicles, Đại Nam thực lục, record their mobilization alongside the work on both gates and the palace. That figure belongs to the undertaking as a whole, rather than to either gate alone."
  ),
  finish: pair(
    "Sáu năm sau, vào năm 1839, Đại Cung Môn được sơn son thếp vàng. Nếu bạn còn nhớ sắc đỏ và những đường nét ánh vàng trên các hàng cột ở điện Thái Hòa, hãy thử hình dung hai sắc màu ấy trên cánh cổng này.",
    "Six years later, in 1839, Đại Cung Môn was lacquered red and gilded. Think back to the red and the glints of gold on the columns of Thái Hòa Palace. Try picturing those two colours on this gateway."
  ),
  loss: pair(
    "Rồi đến tháng hai năm 1947, trong chiến tranh, Đại Cung Môn bị thiêu hủy. Qua những thập niên sau đó, ngay cả phần nền móng còn lại cũng đã có nhiều thay đổi.",
    "Then, in February 1947, the gate was destroyed by fire during the war. Over the decades that followed, even the surviving foundations underwent changes."
  ),
  discovery: pair(
    "Vậy sau ngần ấy năm, người ta còn tìm được gì của công trình thời vua Minh Mạng? Câu trả lời nằm dưới mặt đất. Khi khai quật khảo cổ để chuẩn bị cho việc phục hồi Đại Cung Môn, các nhà khảo cổ đã tìm thấy một phần nền móng có từ thời Minh Mạng.",
    "After all those years, what could still be found of the gateway from Minh Mạng’s reign? The answer lay underground. During excavations in preparation for restoring Đại Cung Môn, archaeologists uncovered part of the foundations dating to his reign."
  ),
  preservation: pair(
    "Điều đáng chú ý trong phương án phục hồi được giới thiệu vào tháng tư năm 2026 là cách xử lý phần nền móng này. Theo phương án ấy, dấu tích sẽ được giữ nguyên ngay tại nơi phát hiện. Một lớp kính cường lực được dự kiến dùng để khách tham quan có thể nhìn thấy phần móng cũ bên dưới.",
    "The restoration proposal described in April 2026 takes a particular approach to this discovery. It calls for leaving the remains exactly where they were found. The plan includes a viewing panel of toughened glass so that visitors could see the old foundations below."
  ),
  frame: pair(
    "Còn phần cổng phía trên thì sao? Theo hồ sơ thiết kế được công bố trên báo chí, phương án phục hồi là một công trình năm gian theo kiểu nhà truyền thống Huế. Vật liệu được chọn làm khung là gỗ lim. Phía trên là mái lợp ngói hoàng lưu ly, loại ngói ống tráng men vàng.",
    "And what about the gate above ground? The design described in press reports calls for a traditional Huế structure with five bays. The proposed frame is ironwood. Above it, the design specifies hoàng lưu ly, tubular roof tiles covered in a yellow glaze."
  ),
  plaques: pair(
    "Trong số những chi tiết được dự kiến phục hồi có hai bức hoành phi, tức những tấm biển nằm ngang mang chữ lớn. Một bức đề tên Đại Cung Môn. Bức còn lại mang ba chữ Càn Thành Cung.",
    "Two horizontal plaques bearing large inscriptions are among the details proposed for restoration. One reads Đại Cung Môn, the name of the gate. The other reads Càn Thành Cung."
  ),
  carving: pair(
    "Có một chi tiết nữa gợi lại ngôi điện bạn vừa thăm. Bạn còn nhớ cách đặt một bài thơ bên cạnh một bức tranh ở điện Thái Hòa không? Cách trang trí ấy gọi là nhất thi nhất họa. Trong thiết kế phục hồi Đại Cung Môn, thơ và hình vẽ cũng được đặt cạnh nhau, lần này là trên các mảng gỗ chạm khắc.",
    "One more detail takes us back to the palace. Remember how a poem was paired with a painting at Thái Hòa Palace? That arrangement is called nhất thi nhất họa. The restoration design for Đại Cung Môn also pairs verse with pictures, this time in carved wooden panels."
  ),
  evidence: pair(
    "Khi nghĩ về Đại Cung Môn, bạn hãy thử tách hai hình ảnh ấy ra. Phần nền móng là dấu tích mà các nhà khảo cổ đã tìm được. Còn hình ảnh cánh cổng năm gian với mái ngói vàng là hình ảnh được mô tả trong phương án phục hồi.",
    "As you picture Đại Cung Môn, keep those two images distinct. The foundations are physical remains that archaeologists uncovered. The five-bay gateway with its yellow roof is the image described in the restoration plan."
  ),
  route: pair(
    "Từ Đại Cung Môn, trục trung tâm còn tiếp tục về phía điện Cần Chánh và điện Kiến Trung. Điểm dừng tiếp theo trong hành trình của chúng ta là điện Kiến Trung.",
    "From Đại Cung Môn, the central axis continues towards Cần Chánh Palace and Kiến Trung Palace. Our next stop on this walk is Kiến Trung Palace."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "gates",
    pair("Đại Cung Môn là lối vào chính của khu vực nào?", "Which enclosure had Đại Cung Môn as its main entrance?"),
    [pair("Tử Cấm Thành", "The Forbidden Purple City"), pair("Kinh thành Huế", "The Citadel of Huế"), pair("Hoàng thành", "The Imperial City"), pair("Sân Đại Triều Nghi", "The Great Court of Ceremonies")],
    pair("Ngọ Môn dẫn vào Hoàng thành, còn Đại Cung Môn dẫn vào Tử Cấm Thành.", "Ngọ Môn led into the Imperial City; Đại Cung Môn led into the Forbidden Purple City.")),
  question("place", "south",
    pair("Đại Cung Môn là cửa duy nhất ở mặt nào của Tử Cấm Thành?", "On which side of the Forbidden Purple City was Đại Cung Môn the only gate?"),
    [pair("Nam", "South"), pair("Bắc", "North"), pair("Đông", "East"), pair("Tây", "West")],
    pair("Trong mười cửa, chỉ Đại Cung Môn nằm ở mặt Nam.", "Of the ten gates, only Đại Cung Môn stood on the south side.")),
  question("place", "frame",
    pair("Thiết kế phục hồi chọn vật liệu gì cho bộ khung cổng?", "What material does the design specify for the gate’s frame?"),
    [pair("Gỗ lim", "Ironwood"), pair("Đồng", "Copper"), pair("Đá Thanh", "Thanh Hóa stone"), pair("Kính cường lực", "Toughened glass")],
    pair("Phương án dùng khung gỗ lim và mái ngói hoàng lưu ly.", "The design pairs an ironwood frame with a yellow-glazed tile roof.")),
  question("place", "plaques",
    pair("Ngoài Đại Cung Môn, tên nào xuất hiện trên bức hoành phi còn lại trong thiết kế?", "Besides Đại Cung Môn, which name appears on the other proposed plaque?"),
    [pair("Càn Thành Cung", "Càn Thành Cung"), pair("Thái Hòa Điện", "Thái Hòa Điện"), pair("Cần Chánh Điện", "Cần Chánh Điện"), pair("Ngọ Môn", "Ngọ Môn")],
    pair("Hai hoành phi trong phương án mang tên Đại Cung Môn và Càn Thành Cung.", "The design includes plaques reading Đại Cung Môn and Càn Thành Cung.")),
  question("place", "route",
    pair("Từ Đại Cung Môn, trục trung tâm tiếp tục về phía hai ngôi điện nào?", "Which two palaces lie further along the central axis beyond Đại Cung Môn?"),
    [pair("Cần Chánh và Kiến Trung", "Cần Chánh and Kiến Trung"), pair("Thái Hòa và Cần Chánh", "Thái Hòa and Cần Chánh"), pair("Thái Hòa và Kiến Trung", "Thái Hòa and Kiến Trung"), pair("Thái Hòa và Càn Thành", "Thái Hòa and Càn Thành")],
    pair("Bạn đã đi qua điện Thái Hòa trước khi tới đây. Phía trước là hướng điện Cần Chánh và điện Kiến Trung.", "Thái Hòa Palace is behind you. The axis continues towards Cần Chánh and Kiến Trung.")),
  question("history", "founding",
    pair("Cổng nào được xây cùng đợt với Đại Cung Môn dưới thời Minh Mạng?", "Which gate was built as part of the same undertaking as Đại Cung Môn under Minh Mạng?"),
    [pair("Ngọ Môn", "Ngọ Môn"), pair("Hiển Nhơn", "Hiển Nhơn"), pair("Chương Đức", "Chương Đức"), pair("Hòa Bình", "Hòa Bình")],
    pair("Đợt xây dựng năm 1833 gồm cả Đại Cung Môn và Ngọ Môn.", "The 1833 undertaking included both Đại Cung Môn and Ngọ Môn.")),
  question("history", "workforce",
    pair("Một vạn binh lính trong ghi chép của Đại Nam thực lục được điều động cho công việc nào?", "What was the scope of work for the ten thousand soldiers mentioned in the chronicles?"),
    [pair("Cả hai cổng và điện Thái Hòa", "Both gates and Thái Hòa Palace"), pair("Chỉ Đại Cung Môn", "Only Đại Cung Môn"), pair("Chỉ Ngọ Môn", "Only Ngọ Môn"), pair("Chỉ điện Thái Hòa", "Only Thái Hòa Palace")],
    pair("Con số này chỉ lực lượng cho cả đợt xây dựng.", "The figure refers to the combined building works.")),
  question("history", "finish",
    pair("Đại Cung Môn được trang trí như thế nào vào năm 1839?", "What finish was applied to Đại Cung Môn in 1839?"),
    [pair("Sơn son thếp vàng", "Red lacquer and gilding"), pair("Sơn trắng", "White paint"), pair("Bọc đồng", "Copper cladding"), pair("Khảm bạc", "Silver inlay")],
    pair("Sắc đỏ của sơn son đi cùng màu vàng của phần thếp.", "The finish combined red lacquer with gold leaf.")),
  question("history", "loss",
    pair("Điều gì đã xảy ra với Đại Cung Môn trong chiến tranh năm 1947?", "What happened to Đại Cung Môn during the war in 1947?"),
    [pair("Cổng bị thiêu hủy", "It was destroyed by fire"), pair("Cổng được dời đi", "It was relocated"), pair("Cổng được xây thêm hai gian", "Two bays were added"), pair("Cổng được thay toàn bộ mái", "Its entire roof was replaced")],
    pair("Công trình bị cháy vào tháng hai năm 1947.", "The gate burned down in February 1947.")),
  question("history", "discovery",
    pair("Phần nền móng được phát hiện khi khai quật có từ thời vua nào?", "To whose reign did the excavated foundations date?"),
    [pair("Minh Mạng", "Minh Mạng"), pair("Gia Long", "Gia Long"), pair("Tự Đức", "Tự Đức"), pair("Bảo Đại", "Bảo Đại")],
    pair("Các nhà khảo cổ tìm thấy một phần nền móng thời Minh Mạng.", "Archaeologists identified part of the foundations from Minh Mạng’s reign.")),
  question("meaning", "threshold",
    pair("Vì sao sau khi đi qua Ngọ Môn, khách vẫn gặp một lối vào chính khác?", "Why was there another main entrance beyond Ngọ Môn?"),
    [pair("Các vòng thành nằm lồng vào nhau", "The walled enclosures were nested"), pair("Hai cửa dẫn vào cùng một sân từ hai phía", "Both gates entered the same court from opposite sides"), pair("Cửa sau thay thế cửa trước", "The second gate replaced the first"), pair("Hai cửa là hai tên của một công trình", "The names referred to a single gate")],
    pair("Mỗi cổng dẫn vào một vòng thành khác nhau.", "Each gate led into a different enclosure.")),
  question("meaning", "life",
    pair("Đại Cung Môn nối khu vực đại lễ với không gian nào?", "What lay beyond the ceremonial grounds on the other side of Đại Cung Môn?"),
    [pair("Nơi ở và sinh hoạt của hoàng gia", "The royal family’s living quarters"), pair("Khu chợ", "A market"), pair("Nơi tập trận", "A drill ground"), pair("Trường thi", "An examination ground")],
    pair("Tử Cấm Thành dành cho đời sống của nhà vua và hoàng gia.", "The Forbidden Purple City was home to the emperor and his family.")),
  question("meaning", "preservation",
    pair("Theo phương án phục hồi, lớp kính cường lực có tác dụng gì?", "What purpose would the proposed glass panel serve?"),
    [pair("Giúp khách nhìn thấy móng cũ tại chỗ", "Let visitors see the foundations in place"), pair("Thay cho ngói lợp mái", "Replace the roof tiles"), pair("Bao quanh hai hoành phi", "Enclose the plaques"), pair("Thay cho khung gỗ", "Replace the timber frame")],
    pair("Phương án giữ dấu tích ngay tại nơi phát hiện để có thể quan sát qua kính.", "The proposal keeps the remains where they were found and allows viewing through glass.")),
  question("meaning", "carving",
    pair("Chi tiết nào trong thiết kế phục hồi gợi lại lối trang trí nhất thi nhất họa ở điện Thái Hòa?", "Which proposed detail recalls the nhất thi nhất họa decoration at Thái Hòa Palace?"),
    [pair("Thơ đi cùng hình vẽ trên gỗ chạm", "Verse paired with images on carved wood"), pair("Hai bức hoành phi", "Two name plaques"), pair("Mái ngói vàng", "Yellow roof tiles"), pair("Bộ khung năm gian", "A five-bay frame")],
    pair("Nhất thi nhất họa kết hợp thơ và tranh.", "Nhất thi nhất họa pairs a poem with a picture.")),
  question("meaning", "evidence",
    pair("Đâu là dấu tích thực tế được khai quật, khác với những chi tiết mô tả trong thiết kế?", "Which item was uncovered by excavation rather than described only as a proposed feature?"),
    [pair("Một phần nền móng", "Part of the foundations"), pair("Toàn bộ mái ngói vàng", "The entire yellow-tiled roof"), pair("Khung gỗ nguyên vẹn", "An intact timber frame"), pair("Lớp kính trưng bày", "The viewing panel")],
    pair("Móng cũ là phát hiện khảo cổ. Hình ảnh cổng năm gian thuộc phương án phục hồi.", "The foundations are an archaeological find. The five-bay gate is described in the design.")),
];

export const daiCungMon: Stop = {
  id: "dai-noi-hue.dai-cung-mon",
  order: 4,
  name: pair("Đại Cung Môn & Tử Cấm Thành", "Đại Cung Môn & the Forbidden Purple City"),
  summary: pair("Từ nền móng thời Minh Mạng, tìm hiểu cánh cổng từng dẫn vào nơi ở của hoàng gia.", "Explore the gateway to the royal household through the foundations uncovered from Minh Mạng’s reign."),
  story,
  facts: [
    {
      label: pair("Một đợt xây dựng, ba công trình", "One undertaking, three landmarks"),
      value: pair("Năm 1833, triều đình xây Đại Cung Môn và Ngọ Môn, đồng thời dời điện Thái Hòa về phía Nam.", "In 1833 the court built Đại Cung Môn and Ngọ Môn and moved Thái Hòa Palace south."),
      sources: [archives],
    },
    {
      label: pair("Cửa duy nhất ở mặt Nam", "The only southern gate"),
      value: pair("Tử Cấm Thành có mười cửa. Chỉ Đại Cung Môn nằm ở mặt Nam.", "Of the ten gates of the Forbidden Purple City, only Đại Cung Môn was on the south side."),
      sources: [design],
    },
    {
      label: pair("Dấu tích dưới mặt đất", "A discovery underground"),
      value: pair("Một phần móng thời Minh Mạng đã được tìm thấy. Phương án công bố tháng 4 năm 2026 đề xuất giữ và trưng bày tại chỗ.", "Excavations uncovered foundations from Minh Mạng’s reign. The plan reported in April 2026 proposes displaying them in place."),
      sources: [excavation, design],
    },
  ],
  suggestedQuestions: [
    pair("Đại Cung Môn khác Ngọ Môn như thế nào?", "How did Đại Cung Môn differ from Ngọ Môn?"),
    pair("Cuộc khai quật đã tìm thấy gì?", "What did the excavation uncover?"),
    pair("Phương án phục hồi xử lý phần móng cũ ra sao?", "How does the proposal treat the old foundations?"),
  ],
  quiz,
  coords: { latitude: 16.4690411, longitude: 107.5781268 },
  coordsVerified: false,
  triggerRadiusM: 25,
  sources: [archives, heritage, city, excavation, design],
};
