import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { austin, grounds, life, memorial } from "../thien-mu-sources";

const { story, question } = buildStory("vuon-thap", {
  garden: pair(
    "Ở điểm dừng cuối, mời bạn đi chậm lại. Phía sau chính điện là một khu vườn rộng, có cây xanh và hoa. Giữa những khoảng xanh ấy, bạn có thể tìm thấy một hòn non bộ bên hồ cá Koi. Hãy dành một chút thời gian nhìn những tảng đá nhỏ bên mặt nước.",
    "For our last stop, slow your pace a little. Behind the main hall is a broad garden of trees and flowers. Among the greenery you may spot a miniature rock landscape beside a koi pond. Take a moment to look at the small rocks by the water."
  ),
  pines: pair(
    "Ở cuối khuôn viên chùa có một rừng thông. Gần những cây thông là mộ tháp của Hòa thượng Thích Đôn Hậu. Nếu lối đi có biển giới hạn, bạn cứ dừng ở phần dành cho khách. Từ đây, chúng ta sẽ nghe câu chuyện về một trong những vị trụ trì của chùa Thiên Mụ.",
    "At the far end of the grounds is a pine grove. Near the pines is the memorial stupa of Thích Đôn Hậu. If signs restrict access, stay in the area open to visitors. From here we’ll hear about one of the abbots of Thiên Mụ."
  ),
  teacher: pair(
    "Tên Thích Đôn Hậu có quen với bạn không? Ở gian nhà giữ chiếc Austin, chúng ta đã nghe kể về ông Trần Quang Thuận, người tặng xe cho chùa. Hòa thượng Thích Đôn Hậu chính là thầy của ông Thuận.",
    "Does the name Thích Đôn Hậu sound familiar? At the shelter housing the Austin, we heard about Trần Quang Thuận, who donated the car. Thích Đôn Hậu was his teacher."
  ),
  native: pair(
    "Muốn tìm về quê hương của ngài, ta phải rời Huế trong chốc lát. Theo tiểu sử đăng trên báo Giác Ngộ, ngài sinh năm 1905 tại làng Xuân An, thuộc phủ Triệu Phong, tỉnh Quảng Trị.",
    "To find his birthplace, we need to leave Huế for a moment. His biography in the Buddhist newspaper Giác Ngộ places his birth in 1905 in Xuân An village, in the Triệu Phong area of Quảng Trị Province."
  ),
  names: pair(
    "Trong vài dòng đầu tiểu sử, bạn sẽ gặp ba cái tên của cùng một người. Diệp Trương Thuần là thế danh, tức tên ngoài đời. Trừng Nguyên là pháp danh. Còn Đôn Hậu là hiệu mà chúng ta đã quen nghe suốt câu chuyện hôm nay.",
    "The opening lines of that biography give three names for the same person. Diệp Trương Thuần was his secular name, the name he used in ordinary life. Trừng Nguyên was his Dharma name. Đôn Hậu is the name by which we’ve come to know him on this walk."
  ),
  father: pair(
    "Cha ngài, cụ Diệp Văn Kỷ, vốn là một thầy thuốc. Về sau, cụ cũng xuất gia học Phật. Câu chuyện của hai cha con đưa ta từ một gia đình ở Quảng Trị đến những ngôi chùa nơi họ theo học.",
    "His father, Diệp Văn Kỷ, was a physician. He too eventually entered monastic life. Their family story takes us from a home in Quảng Trị to the temples where father and son pursued their studies."
  ),
  study: pair(
    "Năm 1923, được cha đồng ý, người con đến chùa Tây Thiên. Tại đây, ngài đến đảnh lễ Tổ Tâm Tịnh, xin được xuất gia. Bạn hãy nhớ tên Tây Thiên, bởi về sau ngài còn trở lại đây để tiếp tục con đường học tập.",
    "In 1923, with his father’s consent, the son went to Tây Thiên Pagoda. There he paid his respects to Master Tâm Tịnh and asked to enter monastic life. Remember the name Tây Thiên, because he would return there to study further."
  ),
  ordination: pair(
    "Một năm sau, ngài thọ giới tại chùa Từ Hiếu. Lần này cũng chính thầy của ngài là người chủ trì lễ truyền giới. Tây Thiên và Từ Hiếu, hai ngôi chùa gắn với hai bước đầu tiên trên con đường tu học ấy.",
    "A year later he received full ordination at Từ Hiếu Pagoda. His own teacher presided. Tây Thiên and Từ Hiếu mark two early stages in his life as a monk."
  ),
  school: pair(
    "Rồi việc học đưa ngài đến trường Phật học Thập Tháp ở Bình Định, nơi có Tổ Phước Huệ giảng dạy. Khi chương trình Phật học bậc đại học mở ở Tây Thiên, ngài lại tiếp tục theo học tại đây.",
    "His studies then took him to the Thập Tháp Buddhist school in Bình Định, where Master Phước Huệ taught. When an advanced programme in Buddhist studies opened at Tây Thiên, he continued his education there."
  ),
  abbot: pair(
    "Đến năm 1945, ngài nhận trách nhiệm trụ trì chùa Linh Mụ. Bạn còn nhớ tên này từ câu chuyện trên đồi Hà Khê chứ? Linh Mụ trong tiểu sử của ngài chính là Thiên Mụ, nơi chúng ta đang đứng.",
    "In 1945 he took on the responsibilities of abbot at Linh Mụ. Do you remember that name from the story on Hà Khê Hill? The Linh Mụ of his biography is Thiên Mụ, the very place where we’re standing."
  ),
  journal: pair(
    "Có một phần công việc của ngài mà nhìn quanh khu vườn này, ta khó lòng đoán ra. Năm 1956, ngài thành lập và làm chủ nhiệm Liên Hoa văn tập. Hai năm sau, ấn phẩm trở thành Liên Hoa nguyệt san, vẫn do ngài làm chủ nhiệm.",
    "One part of his work is hard to guess from this garden. In 1956 he founded and directed a publication called Liên Hoa văn tập. Two years later it became Liên Hoa nguyệt san, still under his direction."
  ),
  writing: pair(
    "Trong tiếng Việt, nguyệt san là một ấn phẩm ra hằng tháng. Thế là ngoài những người đến chùa nghe giảng, ta còn có thể nghĩ đến một nhóm người khác, những độc giả đón đọc Liên Hoa qua từng số báo.",
    "Nguyệt san means a monthly publication. So besides people who came to a temple to hear a teaching, we can think of another audience: the readers who encountered Liên Hoa issue by issue."
  ),
  movement: pair(
    "Năm 1963 mà chúng ta đã nghe ở điểm dừng bên chiếc xe cũng là một mốc trong cuộc đời ngài. Theo báo Giác Ngộ, Hòa thượng Thích Đôn Hậu tham gia lãnh đạo phong trào phản đối chính sách kỳ thị và đàn áp Phật giáo lúc bấy giờ.",
    "The year 1963, which we heard about beside the car, also figures in his biography. Giác Ngộ records that Thích Đôn Hậu took part in leading the movement against discrimination and repression directed at Buddhists."
  ),
  death: pair(
    "Hòa thượng viên tịch tại chùa ngày 23 tháng 4 năm 1992, tức ngày 21 tháng ba âm lịch. Ba mươi năm sau, vào năm 2022, các đệ tử của ngài trở về Thiên Mụ để tưởng niệm thầy.",
    "The abbot died here on 23 April 1992, the twenty-first day of the third lunar month. Thirty years later, in 2022, his disciples returned to Thiên Mụ to remember their teacher."
  ),
  ritual: pair(
    "Trong bài tường thuật buổi lễ, báo Giác Ngộ kể rằng chư tăng ni và Phật tử dâng hương rồi đi quanh bảo tháp để tưởng nhớ ngài. Năm 2025, báo lại ghi nhận cảnh tưởng niệm bên tháp, cùng di ảnh của ngài được đặt tại chính điện.",
    "Giác Ngộ describes monks, nuns and lay Buddhists offering incense and walking around the stupa in remembrance. In 2025 the newspaper again recorded a gathering at the stupa, with a portrait of the abbot displayed in the main hall."
  ),
  close: pair(
    "Lúc lên đồi, ta đã nhìn theo bảy tầng tháp Phước Duyên. Giờ đây, bên một ngôi tháp khác, ta vừa nghe câu chuyện về những người học trò trở lại thăm thầy. Trước khi ra về, mời bạn dành một chút yên lặng ở đây. Cảm ơn bạn đã cùng tôi đi qua năm điểm dừng ở chùa Thiên Mụ.",
    "As we came up the hill, we followed the seven levels of Phước Duyên Tower with our eyes. Now, beside a different tower, we’ve heard how pupils return to remember their teacher. Before you leave, take a quiet moment here. Thank you for joining me at all five stops at Thiên Mụ."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "garden",
    pair("Hòn non bộ trong vườn ở cạnh đâu?", "What lies beside the miniature rock landscape?"),
    [pair("Hồ cá Koi", "A koi pond"), pair("Bến đò", "A ferry landing"), pair("Cầu thang xoắn", "A spiral staircase"), pair("Nhà chuông", "The bell pavilion")],
    pair("Hồ cá và non bộ cùng nằm trong khu vườn sau điện.", "The pond and rock garden are behind the hall.")),
  question("place", "pines",
    pair("Loài cây nào được nhắc ở cuối khuôn viên?", "Which trees are mentioned at the far end of the grounds?"),
    [pair("Thông", "Pines"), pair("Dừa", "Coconut palms"), pair("Bàng", "Tropical almonds"), pair("Phượng", "Flame trees")],
    pair("Rừng thông là một dấu mốc gần mộ tháp.", "The pines are a landmark near the stupa.")),
  question("meaning", "teacher",
    pair("Hòa thượng Thích Đôn Hậu có quan hệ gì với người tặng xe?", "How was Thích Đôn Hậu connected to the car’s donor?"),
    [pair("Là thầy của ông Thuận", "He was Thuận’s teacher"), pair("Là người bán xe", "He sold him the car"), pair("Là người lái xe", "He was his driver"), pair("Là nhiếp ảnh gia", "He was his photographer")],
    pair("Ông Thuận từng theo học vị trụ trì này.", "Thuận was once a pupil of this abbot.")),
  question("place", "native",
    pair("Làng Xuân An quê ngài thuộc tỉnh nào?", "Which province was his home village of Xuân An in?"),
    [pair("Quảng Trị", "Quảng Trị"), pair("Khánh Hòa", "Khánh Hòa"), pair("Bình Định", "Bình Định"), pair("Quảng Nam", "Quảng Nam")],
    pair("Tiểu sử ghi quê ngài ở Triệu Phong, Quảng Trị.", "The biography places the village in Triệu Phong, Quảng Trị.")),
  question("meaning", "names",
    pair("Thế danh Diệp Trương Thuần nghĩa là gì trong tiểu sử?", "What does secular name mean in the biography?"),
    [pair("Tên ngoài đời", "His name in ordinary life"), pair("Tên ngôi chùa", "His temple’s name"), pair("Tên quê hương", "His village’s name"), pair("Tên tạp chí", "His journal’s name")],
    pair("Thế danh được phân biệt với pháp danh Trừng Nguyên.", "His secular name is distinct from his Dharma name, Trừng Nguyên.")),
  question("history", "father",
    pair("Trước khi xuất gia, thân phụ ngài làm nghề gì?", "What was his father’s profession before entering monastic life?"),
    [pair("Thầy thuốc", "Physician"), pair("Thợ in", "Printer"), pair("Thợ đúc", "Metal caster"), pair("Thợ mộc", "Carpenter")],
    pair("Cụ Diệp Văn Kỷ từng làm nghề thuốc.", "Diệp Văn Kỷ practised medicine.")),
  question("history", "study",
    pair("Năm 1923, ngài xin xuất gia với vị thầy nào?", "Which master did he approach in 1923?"),
    [pair("Tâm Tịnh", "Tâm Tịnh"), pair("Phước Huệ", "Phước Huệ"), pair("Giác Viên", "Giác Viên"), pair("Hải Thiệu", "Hải Thiệu")],
    pair("Ngài đến gặp Tổ Tâm Tịnh tại Tây Thiên.", "He approached Tâm Tịnh at Tây Thiên.")),
  question("place", "ordination",
    pair("Lễ thọ giới năm sau diễn ra ở đâu?", "Where did the ordination take place the following year?"),
    [pair("Từ Hiếu", "Từ Hiếu"), pair("Tây Thiên", "Tây Thiên"), pair("Thiên Mụ", "Thiên Mụ"), pair("Ấn Quang", "Ấn Quang")],
    pair("Ngài thọ giới tại Từ Hiếu năm 1924.", "He received ordination at Từ Hiếu in 1924.")),
  question("place", "school",
    pair("Trường Phật học nào đưa ngài đến Bình Định?", "Which Buddhist school took him to Bình Định?"),
    [pair("Thập Tháp", "Thập Tháp"), pair("Tây Thiên", "Tây Thiên"), pair("Từ Hiếu", "Từ Hiếu"), pair("Báo Quốc", "Báo Quốc")],
    pair("Ngài học tại Thập Tháp với Tổ Phước Huệ.", "He studied at Thập Tháp under Phước Huệ.")),
  question("history", "abbot",
    pair("Năm 1945, ngài nhận trách nhiệm gì tại Linh Mụ?", "What role did he take at Linh Mụ in 1945?"),
    [pair("Trụ trì", "Abbot"), pair("Học trò mới", "New pupil"), pair("Thầy thuốc", "Physician"), pair("Thợ xây", "Builder")],
    pair("Ngài trở thành trụ trì ngôi chùa này.", "He became abbot here.")),
  question("history", "journal",
    pair("Ngài sáng lập ấn phẩm nào năm 1956?", "Which publication did he found in 1956?"),
    [pair("Liên Hoa văn tập", "Liên Hoa văn tập"), pair("Ô châu cận lục", "Ô châu cận lục"), pair("Hải ngoại kỷ sự", "Hải ngoại kỷ sự"), pair("Đại Nam nhất thống chí", "Đại Nam nhất thống chí")],
    pair("Liên Hoa văn tập sau trở thành Liên Hoa nguyệt san.", "The publication later became Liên Hoa nguyệt san.")),
  question("meaning", "writing",
    pair("Chữ nguyệt san cho biết điều gì?", "What does nguyệt san tell us?"),
    [pair("Ấn phẩm ra hằng tháng", "It appeared monthly"), pair("Chỉ in một lần", "It appeared once"), pair("Chỉ viết tay", "It was handwritten"), pair("Ra mỗi ngày", "It appeared daily")],
    pair("Tên gọi cho biết kỳ xuất bản.", "The term tells us how often it appeared.")),
  question("meaning", "movement",
    pair("Điều gì nối tiểu sử vị trụ trì với bối cảnh năm 1963?", "What links the abbot’s biography to the events of 1963?"),
    [pair("Tham gia phong trào chống kỳ thị Phật giáo", "He joined the movement against religious discrimination"), pair("Lập tờ Liên Hoa", "He founded Liên Hoa"), pair("Bắt đầu đi học", "He began his studies"), pair("Nhận chức trụ trì", "He became abbot")],
    pair("Ngài tham gia lãnh đạo phong trào.", "He was among the movement’s leaders.")),
  question("history", "death",
    pair("Lễ tưởng niệm năm 2022 đánh dấu ba mươi năm kể từ sự kiện nào?", "What did the 2022 gathering mark thirty years since?"),
    [pair("Ngày ngài viên tịch", "His death"), pair("Ngày xuất gia", "His entry into monastic life"), pair("Ngày nhận chức", "His appointment"), pair("Ngày lập tạp chí", "The journal’s founding")],
    pair("Ngài viên tịch tại Thiên Mụ năm 1992.", "He died at Thiên Mụ in 1992.")),
  question("meaning", "ritual",
    pair("Việc dâng hương và đi quanh bảo tháp trong buổi lễ có ý nghĩa gì?", "Why did participants offer incense and walk around the stupa?"),
    [pair("Tưởng nhớ vị thầy", "To remember their teacher"), pair("Đo khu vườn", "To measure the garden"), pair("Đón khách mới", "To welcome visitors"), pair("Khánh thành tháp", "To inaugurate the stupa")],
    pair("Đệ tử trở về để tưởng niệm Hòa thượng Thích Đôn Hậu.", "The disciples returned in memory of Thích Đôn Hậu.")),
];

export const vuonThap: Stop = {
  id: "thien-mu-hue.vuon-thap",
  order: 5,
  name: pair("Vườn tháp", "The Stupa Garden"),
  summary: pair("Qua vườn cây đến bảo tháp Hòa thượng Thích Đôn Hậu, nghe chuyện một người thầy và những học trò trở về.", "Walk through the garden to the memorial stupa of Thích Đôn Hậu and hear how his pupils remember him."),
  story,
  facts: [
    {
      label: pair("Bên rừng thông", "By the pines"),
      value: pair("Phía cuối khuôn viên có rừng thông và mộ tháp của Hòa thượng Thích Đôn Hậu.", "The far end of the grounds holds a pine grove and the memorial stupa of Thích Đôn Hậu."),
      sources: [grounds],
    },
    {
      label: pair("Vị trụ trì", "The abbot"),
      value: pair("Năm 1945, ngài nhận chức trụ trì chùa Linh Mụ, tức Thiên Mụ.", "In 1945 he became abbot of Linh Mụ, another name for Thiên Mụ."),
      sources: [life, grounds],
    },
    {
      label: pair("Ngày tưởng niệm", "A day of remembrance"),
      value: pair("Năm 2025, tăng ni và Phật tử dâng hương và đi quanh bảo tháp để tưởng nhớ ngài.", "In 2025 monks, nuns and lay Buddhists offered incense and walked around the stupa in his memory."),
      sources: [memorial],
    },
  ],
  suggestedQuestions: [
    pair("Thầy của ông Trần Quang Thuận là ai?", "Who was Trần Quang Thuận’s teacher?"),
    pair("Hòa thượng từng học ở đâu?", "Where did the abbot study?"),
    pair("Lễ tưởng niệm diễn ra thế nào?", "How was the memorial observed?"),
  ],
  quiz,
  coords: { latitude: 16.45498, longitude: 107.54535 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [life, memorial, grounds, austin],
};
