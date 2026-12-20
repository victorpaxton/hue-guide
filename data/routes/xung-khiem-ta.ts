import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { complex } from "../tu-duc-sources";

const { story, storyCitations, question } = buildStory("xung-khiem-ta", {
  intro: pair(
    "Mời bạn dừng bên Xung Khiêm Tạ và nhìn dọc theo bờ hồ. Hãy chọn một mái nhà làm mốc, rồi đưa mắt từ đó ra giữa mặt nước. Nếu thu cả khoảng hồ này lại thành một dòng suối, cảnh vật sẽ thay đổi thế nào?",
    "Pause beside Xung Khiêm Pavilion and look along the shore. Pick a roof as a starting point, then let your gaze travel out to the middle of the water. How would the scene change if you could shrink this whole lake to the width of a stream?"
  ),
  stream: cited(
    "Trước khi xây lăng, nơi đây chỉ có một dòng suối nhỏ chảy qua thung lũng. Người ta mở rộng dòng suối ấy thành hồ Lưu Khiêm, khoảng nước bạn đang nhìn từ bên nhà tạ.[]",
    "Before the tomb was built, a small stream ran through this valley. Builders widened it to form Lưu Khiêm Lake, the expanse of water you see from the pavilion.[]",
    complex
  ),
  isle: pair(
    "Khoảng đất giữa hồ cũng có tên riêng, đảo Tịnh Khiêm. Trên đảo từng có những khoảnh đất trồng hoa và cả những hang nhỏ để nuôi thú hiếm. Bạn thử phân biệt hai cái tên chỉ khác nhau một tiếng: Lưu Khiêm là hồ, Tịnh Khiêm là đảo.",
    "The land in the middle has a name of its own, Tịnh Khiêm Island. There were flower plots there and even small caves for keeping rare animals. The two names differ by just one syllable: Lưu Khiêm is the lake, Tịnh Khiêm the island."
  ),
  pair: pair(
    "Bây giờ, mời bạn trở lại với hai mái tạ trên hồ. Bên cạnh tên Xung Khiêm Tạ mà bạn đã nghe ở đầu câu chuyện còn có Dũ Khiêm Tạ. Hai tên này thường được nhắc cùng nhau khi kể về những lần vua lên đây nghỉ.",
    "Now turn back to the two pavilions on the lake. Alongside Xung Khiêm, where we began, there is Dũ Khiêm. The two names often come together in accounts of the emperor’s visits."
  ),
  visits: cited(
    "Ở hai nhà tạ này, vua Tự Đức từng ngắm hoa, đọc sách và làm thơ. Bạn thử nhìn mặt hồ từ một chỗ đứng yên thật lâu. Một người đang đọc sách, thỉnh thoảng ngẩng lên khỏi trang giấy, sẽ thấy khung cảnh khác thế nào so với chúng ta vừa đi vừa ngắm?[]",
    "Tự Đức came to these pavilions to admire flowers, read and compose poetry. Try looking out from one spot for a while. How might the view look to a reader glancing up from a page, rather than to someone walking along the shore?[]",
    complex
  ),
  view: cited(
    "Còn hồ nước có vai trò gì nếu ta nhìn cả khu lăng như một bức tranh? Trong cách bố trí theo phong thủy, hồ Lưu Khiêm được gọi là minh đường. Chính khoảng nước mở rộng này cùng hiện diện trong bố cục của cả khu tẩm điện lẫn khu mộ.[]",
    "What part does the lake play if we look at the whole complex as one landscape? In the language of traditional geomancy, the lake serves as the minh đường, the open space in front. Both the palace and burial precincts share this open expanse of water.[]",
    complex
  ),
  lotus: pair(
    "Cũng chính mặt nước được tính đến trong thế đất ấy còn là nơi trồng sen. Tùy mùa, cảnh bạn thấy sẽ khác. Ngay cả khi không có hoa, hãy thử nhìn những khoảng trống giữa bờ, đảo và hai mái tạ.",
    "The same water that figures in the formal layout is also planted with lotus. The view changes with the seasons. Even when there are no flowers, look at the stretches of open water between the bank, the island and the two roofs."
  ),
});

const quiz: QuizQuestion[] = [
  question("history", "stream",
    pair("Hồ Lưu Khiêm hình thành từ đâu?", "What was enlarged to make Lưu Khiêm Lake?"),
    [pair("Một con suối", "A stream"), pair("Một giếng nước", "A well"), pair("Một hào thành", "A moat"), pair("Một bể đá", "A stone tank")],
    pair("Dòng suối cũ được mở rộng thành hồ.", "A stream was widened into a lake.")),
  question("place", "isle",
    pair("Đảo giữa hồ mang tên gì?", "What is the island called?"),
    [pair("Tịnh Khiêm", "Tịnh Khiêm"), pair("Xung Khiêm", "Xung Khiêm"), pair("Dũ Khiêm", "Dũ Khiêm"), pair("Giáng Khiêm", "Giáng Khiêm")],
    pair("Đảo Tịnh Khiêm nằm giữa hồ Lưu Khiêm.", "Tịnh Khiêm Island lies in Lưu Khiêm Lake.")),
  question("place", "pair",
    pair("Nhà tạ nào cùng nằm trên hồ với Xung Khiêm Tạ?", "Which pavilion shares the lake with Xung Khiêm?"),
    [pair("Dũ Khiêm Tạ", "Dũ Khiêm Tạ"), pair("Chí Khiêm Đường", "Chí Khiêm Đường"), pair("Bi Đình", "Bi Đình"), pair("Hòa Khiêm Điện", "Hòa Khiêm Điện")],
    pair("Xung Khiêm Tạ và Dũ Khiêm Tạ cùng nằm trên hồ.", "Xung Khiêm and Dũ Khiêm are both lake pavilions.")),
  question("history", "visits",
    pair("Ngoài ngắm hoa, vua làm gì ở các nhà tạ?", "Besides admiring flowers, what did the emperor do here?"),
    [pair("Đọc sách và làm thơ", "Read and wrote poetry"), pair("Duyệt binh", "Reviewed troops"), pair("Chấm thi", "Marked exams"), pair("Tiếp sứ thần", "Received envoys")],
    pair("Hai nhà tạ là nơi vua ngắm hoa, đọc sách và làm thơ.", "The emperor enjoyed flowers, books and poetry at the two pavilions.")),
  question("meaning", "view",
    pair("Yếu tố nào giữ vai trò minh đường ở đây?", "What serves as the minh đường here?"),
    [pair("Hồ Lưu Khiêm", "Lưu Khiêm Lake"), pair("Núi Dương Xuân", "Dương Xuân Hill"), pair("Bi Đình", "Stele pavilion"), pair("Cổng gỗ", "Wooden gate")],
    pair("Khoảng hồ chung cho cả hai khu chính.", "The lake serves both main precincts.")),
  question("meaning", "lotus",
    pair("Ngoài vai trò trong bố cục, hồ còn được dùng để trồng gì?", "What else was grown in the lake?"),
    [pair("Sen", "Lotus"), pair("Thông", "Pine"), pair("Tre", "Bamboo"), pair("Mai", "Apricot trees")],
    pair("Sen là một phần cảnh quan hồ.", "Lotus is part of the lake landscape.")),
];

export const xungKhiemTa: Stop = {
  id: "lang-tu-duc.xung-khiem-ta",
  order: 2,
  name: pair("Xung Khiêm Tạ và hồ Lưu Khiêm", "Xung Khiêm Pavilion and Lưu Khiêm Lake"),
  summary: pair("Từ dòng suối nhỏ đến mặt hồ chung của cả hai khu lăng.", "Follow a small stream’s transformation into a lake shared by both precincts."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Nguồn nước", "Origins"),
      value: pair("Dòng suối cũ được mở rộng thành hồ.", "A stream was widened into a lake."),
      sources: [complex],
    },
    {
      label: pair("Giữa hồ", "Mid-lake"),
      value: pair("Đảo Tịnh Khiêm nằm giữa hồ Lưu Khiêm.", "Tịnh Khiêm Island lies in Lưu Khiêm Lake."),
      sources: [complex],
    },
    {
      label: pair("Thú vui của vua", "Imperial pastimes"),
      value: pair("Hai nhà tạ là nơi vua ngắm hoa, đọc sách và làm thơ.", "The emperor enjoyed flowers, books and poetry at the two pavilions."),
      sources: [complex],
    },
  ],
  suggestedQuestions: [
    pair("Hồ Lưu Khiêm hình thành từ đâu?", "What was enlarged to make Lưu Khiêm Lake?"),
    pair("Nhà tạ nào cùng nằm trên hồ với Xung Khiêm Tạ?", "Which pavilion shares the lake with Xung Khiêm?"),
    pair("Yếu tố nào giữ vai trò minh đường ở đây?", "What serves as the minh đường here?"),
  ],
  quiz,
  coords: { latitude: 16.43278, longitude: 107.56695 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [complex],
};
