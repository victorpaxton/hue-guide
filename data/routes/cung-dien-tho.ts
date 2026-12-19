import type { QuizQuestion, Source, Stop } from "@/types/heritage";

import { exhibition, heritage } from "../dai-noi-sources";
import { buildStory, pair } from "../story";

const residence: Source = {
  publisher: "Thông tấn xã Việt Nam · VietnamPlus",
  title: "VietnamPlus — Cung Diên Thọ - nơi ở của các Hoàng thái hậu, Thái Hoàng thái hậu triều Nguyễn",
  url: "https://www.vietnamplus.vn/cung-dien-tho-noi-o-cua-cac-hoang-thai-hau-thai-hoang-thai-hau-trieu-nguyen-post1109969.vnp",
};

const { story, question } = buildStory("cung-dien-tho", {
  welcome: pair(
    "Chúng ta đã đến cung Diên Thọ, điểm dừng cuối cùng trong hành trình khám phá Đại Nội Huế. Ở đây, mời bạn dành thời gian cho hai nơi rất khác nhau trong cùng một khuôn viên. Một nơi để đón khách, còn một nơi để ngồi ngắm cảnh và hóng mát. Cả hai đều gắn với đời sống của những người phụ nữ trong hoàng gia.",
    "Welcome to Diên Thọ Palace, the last stop on our walk through the Imperial City of Huế. Here, take a little time to explore two very different places within the same grounds. One was a place to receive guests. The other was a place to enjoy the view and catch the breeze. Both belonged to the daily lives of women in the imperial family."
  ),
  titles: pair(
    "Khi tìm hiểu về cung Diên Thọ, bạn sẽ thường gặp hai danh xưng gần giống nhau. Hoàng thái hậu là mẹ của nhà vua. Còn Thái hoàng thái hậu là bà của nhà vua. Qua nhiều đời vua Nguyễn, cung Diên Thọ từng là nơi ở của cả Hoàng thái hậu và Thái hoàng thái hậu.",
    "Two similar titles come up in the story of Diên Thọ. Hoàng thái hậu, or empress dowager, refers here to the emperor’s mother. Thái hoàng thái hậu, or grand empress dowager, refers to his grandmother. Over successive Nguyễn reigns, both mothers and grandmothers of emperors lived here."
  ),
  location: pair(
    "Nếu hình dung lại đường đi hôm nay, bạn sẽ thấy chúng ta đã rời trục giữa của Hoàng thành. Cung Diên Thọ nằm về phía Tây của Tử Cấm Thành. Phía Bắc cung Diên Thọ là cung Trường Sanh, còn phía Nam là điện Phụng Tiên.",
    "Think back over our walk. We’ve moved away from the central axis of the Imperial City. Diên Thọ lies west of the Forbidden Purple City. Trường Sanh Palace is to the north of Diên Thọ, and Phụng Tiên Hall is to the south."
  ),
  residences: pair(
    "Diên Thọ và Trường Sanh là hai cung thuộc khu vực dành cho các Hoàng thái hậu và Thái hoàng thái hậu. Có một cái tên nữa rất dễ nhầm với Trường Sanh. Đó là Trường Thọ. Bạn thử đoán xem cái tên này liên quan thế nào đến nơi mình đang đứng?",
    "Diên Thọ and Trường Sanh were both residences for empress dowagers and grand empress dowagers. There’s another name that sounds very much like Trường Sanh: Trường Thọ. Can you guess how that name is connected with the place where you’re standing?"
  ),
  founding: pair(
    "Trường Thọ chính là tên ban đầu của cung Diên Thọ. Đầu năm 1803, vua Gia Long cho khởi công xây dựng cung Trường Thọ làm nơi ở riêng cho mẹ mình. Bà tên là Nguyễn Thị Hoàn, người đầu tiên sống ở đây với tư cách chủ nhân của cung.",
    "Trường Thọ was the original name of Diên Thọ. Early in 1803, Emperor Gia Long ordered the construction of Trường Thọ Palace as a private residence for his mother. Her name was Nguyễn Thị Hoàn, and she was the first woman to preside over this household."
  ),
  name: pair(
    "Phải hơn một thế kỷ sau ngày khởi dựng, dưới triều vua Khải Định, cung mới mang tên Diên Thọ. Đó là tên chúng ta vẫn dùng ngày nay.",
    "More than a century passed before the residence took the name Diên Thọ during the reign of Khải Định. That’s the name we still use today."
  ),
  household: pair(
    "Và nếu người đầu tiên ở đây là mẹ vua Gia Long, thì vị Hoàng thái hậu cuối cùng làm chủ cung Diên Thọ là bà Từ Cung, mẹ vua Bảo Đại. Bạn có thể còn nhớ câu chuyện về gia đình vua Bảo Đại ở điện Kiến Trung. Đến đây, chúng ta biết thêm nơi ở của mẹ ông.",
    "The first resident was Gia Long’s mother. The last empress dowager to preside over Diên Thọ was Từ Cung, the mother of Bảo Đại. You may remember hearing about Bảo Đại’s family at Kiến Trung Palace. Here we find another part of that family’s story: his mother’s home."
  ),
  styles: pair(
    "Bây giờ, bạn hãy nhìn quanh khuôn viên. Vì sao những ngôi nhà trong cùng một cung lại khác nhau đến vậy? Qua các đời vua Minh Mạng, Tự Đức, Thành Thái và những đời vua khác, nhiều công trình đã được xây thêm hoặc sửa sang. Những lần xây dựng, cải tạo vào các thời kỳ khác nhau đã để lại nhiều kiểu kiến trúc trong cùng khuôn viên.",
    "Now look around the grounds. Why do the buildings within a single residence look so different? During the reigns of Minh Mạng, Tự Đức, Thành Thái and others, buildings were added or altered. Those successive rounds of construction and renovation brought several architectural styles together here."
  ),
  complex: pair(
    "Khi nói đến cung Diên Thọ, chúng ta đang nói đến cả một quần thể gồm khoảng hai mươi công trình lớn nhỏ. Trong đó có chính điện Diên Thọ, điện Thọ Ninh, lầu Tịnh Minh, gác Khương Ninh và tạ Trường Du.",
    "The name Diên Thọ Palace covers a complex of about twenty structures of different sizes. They include Diên Thọ Main Hall, Thọ Ninh Hall, Tịnh Minh Tower, Khương Ninh Pavilion and the waterside pavilion called Trường Du."
  ),
  screen: pair(
    "Hãy bắt đầu với chính điện Diên Thọ. Ở phía trước chính điện có một bức bình phong. Bạn có thể lấy bức bình phong này làm mốc để nhận ra ngôi nhà chính giữa nhiều công trình trong cung.",
    "Let’s start with Diên Thọ Main Hall. A screen wall stands in front of it. You can use that wall as a landmark to pick out the main hall among the many buildings in the complex."
  ),
  hall: pair(
    "Chính điện là nơi Hoàng thái hậu sinh hoạt và tiếp khách. Nếu bạn còn nhớ câu hỏi lúc đầu, đây chính là nơi thứ nhất chúng ta muốn tìm. Còn khi muốn ra ngắm cảnh và đón gió, bà sẽ đến đâu?",
    "The empress dowager used the main hall for daily life and for receiving guests. That answers the first part of our opening question. Where would she go when she wanted to enjoy the view and feel the breeze?"
  ),
  pond: pair(
    "Bạn hãy tìm một mặt hồ hình chữ nhật trong khuôn viên. Trên hồ là một công trình bằng gỗ có tên Trường Du Tạ, hay tạ Trường Du. Tòa thủy tạ này được dựng vào năm 1849.",
    "Look for a rectangular pond in the grounds. A wooden structure stands over the water. It’s called Trường Du Tạ, or Trường Du waterside pavilion. It was built in 1849."
  ),
  breeze: pair(
    "Chính tại tạ Trường Du, các bà thái hậu có thể hóng mát và ngắm cảnh. Nếu có thời gian, bạn hãy dừng lại bên hồ một lát. Từ đây, hãy thử nhìn trở lại những mái nhà trong cung. Khung cảnh có gì khác so với lúc bạn đứng trước chính điện?",
    "Trường Du was where the empress dowagers could take the air and admire the view. If you have a moment, pause beside the pond. Look back towards the rooftops. How different does the residence feel from here, compared with your view from the main hall?"
  ),
  theatre: pair(
    "Trong cung còn có một nơi mà chỉ nhìn ngôi nhà hôm nay, bạn khó đoán được trước kia người ta từng làm gì ở đó. Đó là lầu Tịnh Minh. Trước khi có tòa lầu này, trên cùng nền đất từng có Thông Minh Đường, một nhà hát tuồng của triều Nguyễn trong Đại Nội.",
    "There’s another place in the complex where the building you see today gives little away about what once happened there. It’s Tịnh Minh Tower. Before the tower stood here, the site was occupied by Thông Minh Đường, a Nguyễn court theatre for tuồng, a form of Vietnamese classical drama."
  ),
  tower: pair(
    "Lầu Tịnh Minh được xây năm 1927, dưới thời vua Bảo Đại. Từ tạ Trường Du dựng vào giữa thế kỷ mười chín đến tòa lầu này là gần tám mươi năm. Chỉ một quãng đi bộ trong cung đã đưa chúng ta qua hai thời kỳ kiến trúc khác nhau.",
    "Tịnh Minh Tower was built in 1927, during Bảo Đại’s reign. Nearly eighty years separate the waterside pavilion from the tower. A short walk through the grounds has taken us between two different periods of building."
  ),
  farewell: pair(
    "Hành trình của chúng ta bắt đầu ở Ngọ Môn và khép lại tại cung Diên Thọ. Trước khi rời Đại Nội, bạn muốn mang theo hình ảnh nào nhất? Có thể là cánh cổng đầu tiên bạn bước qua, một chi tiết nhỏ trên thân đỉnh đồng, hay mặt nước bên tạ Trường Du. Cảm ơn bạn đã cùng tôi đi qua tám điểm dừng trong Đại Nội Huế. Chúc bạn có thêm nhiều kỷ niệm đẹp ở Huế.",
    "Our walk began at Ngọ Môn and ends here at Diên Thọ. Before you leave the Imperial City, which image would you like to take with you? Perhaps the first gate you walked through, a small detail on a bronze urn, or the water beside Trường Du Pavilion. Thank you for joining me at all eight stops. I hope you enjoy the rest of your time in Huế."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "location",
    pair("Cung Diên Thọ nằm về phía nào của Tử Cấm Thành?", "Where is Diên Thọ relative to the Forbidden Purple City?"),
    [pair("Phía Tây", "West"), pair("Phía Đông", "East"), pair("Phía Bắc", "North"), pair("Phía Nam", "South")],
    pair("Cung nằm phía Tây Tử Cấm Thành, giữa cung Trường Sanh và điện Phụng Tiên.", "It lies to the west, between Trường Sanh Palace and Phụng Tiên Hall.")),
  question("place", "residences",
    pair("Ngoài Diên Thọ, cung nào cũng thuộc khu vực dành cho các bà thái hậu?", "Which other palace was also a residence for empress dowagers?"),
    [pair("Trường Sanh", "Trường Sanh"), pair("Kiến Trung", "Kiến Trung"), pair("Thái Hòa", "Thái Hòa"), pair("Cần Chánh", "Cần Chánh")],
    pair("Diên Thọ và Trường Sanh là hai cung riêng biệt.", "Diên Thọ and Trường Sanh are two distinct residences.")),
  question("place", "complex",
    pair("Cụm công trình nào cùng thuộc cung Diên Thọ?", "Which group of buildings belongs to the Diên Thọ complex?"),
    [pair("Lầu Tịnh Minh và gác Khương Ninh", "Tịnh Minh Tower and Khương Ninh Pavilion"), pair("Thế Miếu và Hiển Lâm Các", "Thế Miếu and Hiển Lâm Pavilion"), pair("Ngọ Môn và lầu Ngũ Phụng", "Ngọ Môn and Ngũ Phụng Pavilion"), pair("Điện Thái Hòa và Đại Cung Môn", "Thái Hòa Palace and Đại Cung Môn")],
    pair("Cả lầu Tịnh Minh và gác Khương Ninh đều nằm trong khuôn viên cung.", "Both Tịnh Minh and Khương Ninh are part of the residence.")),
  question("place", "screen",
    pair("Chi tiết nào được gợi ý làm mốc nhận ra chính điện Diên Thọ?", "What landmark does the guide suggest for finding the main hall?"),
    [pair("Bức bình phong phía trước", "The screen wall in front"), pair("Chín đỉnh đồng", "Nine bronze urns"), pair("Các trụ đá Phẩm Sơn", "Stone rank markers"), pair("Cầu Trung Đạo", "Trung Đạo Bridge")],
    pair("Bình phong nằm phía trước chính điện.", "The screen wall stands in front of the main hall.")),
  question("place", "pond",
    pair("Tạ Trường Du được dựng ở đâu?", "Where was Trường Du Pavilion built?"),
    [pair("Trên hồ hình chữ nhật", "Over a rectangular pond"), pair("Trên nền nhà hát tuồng", "On a theatre site"), pair("Trên cổng chính", "Above the main gate"), pair("Trong chính điện", "Inside the main hall")],
    pair("Tòa thủy tạ bằng gỗ nằm trên mặt hồ trong cung.", "The wooden pavilion stands over the palace pond.")),
  question("history", "founding",
    pair("Cung Diên Thọ có tên gì khi vua Gia Long cho khởi dựng?", "What was the original name of the residence commissioned by Gia Long?"),
    [pair("Trường Thọ", "Trường Thọ"), pair("Trường Sanh", "Trường Sanh"), pair("Thọ Ninh", "Thọ Ninh"), pair("Trường Du", "Trường Du")],
    pair("Trường Thọ là tên đầu tiên của cung được xây cho mẹ vua Gia Long.", "Trường Thọ was the original name of the palace built for Gia Long’s mother.")),
  question("history", "name",
    pair("Cung mang tên Diên Thọ từ triều vua nào?", "During whose reign did the residence take the name Diên Thọ?"),
    [pair("Khải Định", "Khải Định"), pair("Gia Long", "Gia Long"), pair("Minh Mạng", "Minh Mạng"), pair("Bảo Đại", "Bảo Đại")],
    pair("Tên Diên Thọ được dùng từ thời Khải Định, hơn một thế kỷ sau khi khởi dựng.", "The present name dates to Khải Định’s reign, over a century after construction began.")),
  question("history", "household",
    pair("Vị Hoàng thái hậu cuối cùng làm chủ cung Diên Thọ là ai?", "Who was the last empress dowager to preside over Diên Thọ?"),
    [pair("Bà Từ Cung, mẹ vua Bảo Đại", "Từ Cung, Bảo Đại’s mother"), pair("Mẹ vua Gia Long", "Gia Long’s mother"), pair("Mẹ vua Minh Mạng", "Minh Mạng’s mother"), pair("Mẹ vua Khải Định", "Khải Định’s mother")],
    pair("Câu chuyện nối nơi ở của vua Bảo Đại với nơi ở của mẹ ông, bà Từ Cung.", "Từ Cung connects the story of Bảo Đại’s home with that of his mother’s residence.")),
  question("history", "theatre",
    pair("Công trình nào từng ở trên nền đất của lầu Tịnh Minh?", "What once occupied the site of Tịnh Minh Tower?"),
    [pair("Nhà hát tuồng Thông Minh Đường", "Thông Minh Đường theatre"), pair("Tạ Trường Du", "Trường Du Pavilion"), pair("Điện Thọ Ninh", "Thọ Ninh Hall"), pair("Gác Khương Ninh", "Khương Ninh Pavilion")],
    pair("Thông Minh Đường là nhà hát tuồng có trước tòa lầu.", "The court theatre stood there before the tower.")),
  question("history", "tower",
    pair("Tạ Trường Du và lầu Tịnh Minh được xây theo thứ tự nào?", "In what order were Trường Du Pavilion and Tịnh Minh Tower built?"),
    [pair("Tạ có trước lầu gần tám mươi năm", "The pavilion was built nearly eighty years earlier"), pair("Lầu có trước tạ gần tám mươi năm", "The tower was built nearly eighty years earlier"), pair("Cùng xây năm 1927", "Both were built in 1927"), pair("Cùng xây năm 1849", "Both were built in 1849")],
    pair("Tạ Trường Du có từ giữa thế kỷ 19, lầu Tịnh Minh được xây năm 1927.", "The pavilion dates to the mid-nineteenth century; the tower was built in 1927.")),
  question("meaning", "titles",
    pair("Danh xưng Thái hoàng thái hậu chỉ ai trong câu chuyện?", "Who is the grand empress dowager in this story?"),
    [pair("Bà của vua", "The emperor’s grandmother"), pair("Mẹ của vua", "The emperor’s mother"), pair("Chị của vua", "The emperor’s sister"), pair("Con gái của vua", "The emperor’s daughter")],
    pair("Hoàng thái hậu là mẹ vua, còn Thái hoàng thái hậu là bà của vua.", "The story distinguishes the emperor’s mother from his grandmother.")),
  question("meaning", "styles",
    pair("Vì sao các công trình trong cung có nhiều kiểu kiến trúc?", "Why are there several architectural styles within Diên Thọ?"),
    [pair("Chúng được xây và sửa qua nhiều thời kỳ", "Building and renovation spanned several periods"), pair("Các nhà được chuyển đến từ nhiều địa phương", "Buildings were brought in from different provinces"), pair("Mỗi nhà mô phỏng một nhà hát", "Each building was modelled on a theatre"), pair("Mỗi gian được dựng theo kiểu một cung khác", "Each bay was patterned after a different palace")],
    pair("Nhiều đời vua đã cho sửa sang và xây thêm các công trình.", "Successive reigns brought renovations and additions.")),
  question("meaning", "hall",
    pair("Hoàng thái hậu sử dụng chính điện Diên Thọ vào việc gì?", "How did the empress dowager use the main hall?"),
    [pair("Sinh hoạt và tiếp khách", "Daily life and receiving guests"), pair("Tổ chức thi cử", "Holding examinations"), pair("Đúc các đỉnh đồng", "Casting bronze urns"), pair("Tổ chức đại triều", "Holding grand audiences")],
    pair("Chính điện là nơi sinh hoạt và đón khách của Hoàng thái hậu.", "The hall served as a living and reception space.")),
  question("meaning", "breeze",
    pair("Vì sao các bà thái hậu đến tạ Trường Du?", "Why did the empress dowagers visit Trường Du Pavilion?"),
    [pair("Hóng mát và ngắm cảnh", "To catch the breeze and enjoy the view"), pair("Xem xướng danh", "To hear examination results"), pair("Làm lễ đăng quang", "To hold a coronation"), pair("Tập hát tuồng", "To rehearse tuồng")],
    pair("Tòa thủy tạ là nơi thư giãn bên mặt nước.", "The waterside pavilion was a place to relax.")),
  question("meaning", "welcome",
    pair("Hai không gian được giới thiệu lúc mở đầu giúp bạn tìm hiểu điều gì?", "What do the two places introduced at the start help you explore?"),
    [pair("Đời sống của phụ nữ trong hoàng gia", "Daily life for women of the imperial family"), pair("Kỹ thuật đúc đồng", "Bronze casting"), pair("Nghi thức xếp hàng của các quan", "How court officials lined up"), pair("Cách tổ chức kỳ thi", "How examinations were organized")],
    pair("Nơi tiếp khách và nơi hóng mát gợi hai sinh hoạt trong đời sống hoàng gia.", "Receiving guests and enjoying the breeze were both part of life here.")),
];

export const cungDienTho: Stop = {
  id: "dai-noi-hue.cung-dien-tho",
  order: 8,
  name: pair("Cung Diên Thọ", "Diên Thọ Palace"),
  summary: pair("Từ chính điện đến tạ Trường Du, tìm hiểu nơi tiếp khách và nghỉ ngơi của các bà thái hậu.", "From the main hall to Trường Du Pavilion, discover where the empress dowagers welcomed guests and relaxed."),
  story,
  facts: [
    {
      label: pair("Hai cung riêng biệt", "Two distinct residences"),
      value: pair("Cung Diên Thọ và cung Trường Sanh cùng thuộc khu vực dành cho các Hoàng thái hậu và Thái hoàng thái hậu.", "Diên Thọ and Trường Sanh were both residences for empress dowagers and grand empress dowagers."),
      sources: [heritage],
    },
    {
      label: pair("Từ chính điện đến thủy tạ", "From hall to waterside"),
      value: pair("Hoàng thái hậu tiếp khách ở chính điện và ra thủy tạ để ngắm cảnh, hóng mát.", "The empress dowager welcomed guests in the main hall and enjoyed the breeze at the waterside pavilion."),
      sources: [residence],
    },
    {
      label: pair("Trên nền nhà hát tuồng", "On the site of a theatre"),
      value: pair("Năm 1927, lầu Tịnh Minh được xây trên nền Thông Minh Đường, một nhà hát tuồng trong Đại Nội.", "In 1927, Tịnh Minh Tower was built on the site of Thông Minh Đường, a court theatre."),
      sources: [exhibition],
    },
  ],
  suggestedQuestions: [
    pair("Trường Thọ và Trường Sanh khác nhau thế nào?", "How do Trường Thọ and Trường Sanh differ?"),
    pair("Tạ Trường Du dùng để làm gì?", "What was Trường Du Pavilion used for?"),
    pair("Trước khi xây lầu Tịnh Minh, nơi đây có công trình gì?", "What stood on the site of Tịnh Minh Tower?"),
  ],
  quiz,
  coords: { latitude: 16.4688556, longitude: 107.5753417 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [heritage, residence, exhibition],
};
