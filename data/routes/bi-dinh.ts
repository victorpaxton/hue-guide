import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { complex, stele } from "../tu-duc-sources";

const { story, question } = buildStory("bi-dinh", {
  words: pair(
    "Ở điểm dừng này có hai tên rất dễ nghe lẫn, Bái Đình và Bi Đình. Bạn hãy thử đọc chậm từng tên. Bái Đình là sân chầu. Còn Bi Đình là nhà bia, nơi cất giữ lời tự thuật của vua Tự Đức trên đá.",
    "Two names here sound almost alike. Listen for the difference between Bái Đình and Bi Đình. Bái Đình is the ceremonial courtyard. Bi Đình is the pavilion sheltering the stone on which Tự Đức tells his own story."
  ),
  stone: pair(
    "Từ sân chầu với hai hàng tượng quan văn võ, mời bạn nhìn về phía nhà bia. Hãy bắt đầu từ dưới chân tấm bia hình chữ nhật. Cả bia và bệ cùng đặt trên một nền đá hai tầng, có bậc ở cả bốn phía. Trên mặt bệ, giữa những hình rồng và mây còn có cả mặt hổ phù.",
    "From the court with its two rows of civil and military officials in stone, look towards the pavilion. Start at the foot of the rectangular stele. Stone and pedestal stand together on a two-tier platform with steps on all four sides. Among the dragons and clouds on the pedestal is a mask known as hổ phù."
  ),
  faces: pair(
    "Bây giờ đến phần chữ. Bia có hai mặt trang trí giống nhau nhưng nội dung khắc trên hai mặt khác nhau. Theo Bảo tàng Cổ vật Cung đình Huế, tính cả hai mặt có bốn nghìn chín trăm ba mươi lăm chữ Hán.",
    "Now for the writing. The two faces have matching decoration but carry different text. The Huế Museum of Royal Antiquities counts four thousand nine hundred and thirty-five Chinese characters across the two faces."
  ),
  author: pair(
    "Ai là người viết về cuộc đời nhà vua? Ở đây, chính vua Tự Đức soạn văn bia. Ông viết bài Khiêm Cung Ký năm 1871, khi vẫn còn tại vị. Bạn đang đứng trước lời một người tự kể về mình và về những năm mình trị vì.",
    "Who wrote the account of the emperor’s life? In this case it was Tự Đức himself. He composed the Khiêm Cung Ký in 1871, while still on the throne. You’re looking at a ruler’s own account of himself and his reign."
  ),
  voice: pair(
    "Trong bài ký, ông kể cả chuyện dựng lăng lẫn những điều khiến mình day dứt khi trị nước. Có đoạn ông tự nhận đã không nhìn ra khả năng của người khác và dùng người không đúng chỗ. Khi nghe những lời ấy, bạn hãy nhớ ai đang kể chuyện. Đây là cách nhà vua nhìn lại việc mình làm, còn đánh giá công và tội, ông để cho người sau.",
    "He describes the building of the tomb and his regrets about governing. In one passage he faults himself for misjudging people and giving them the wrong responsibilities. Remember whose voice you’re hearing. This is how the emperor saw his own actions. He left it to later generations to judge his merits and faults."
  ),
  status: pair(
    "Năm 2015, bia Khiêm Cung Ký được công nhận là Bảo vật quốc gia. Khi đi tiếp về phía Bửu Thành, hãy thử giữ lại trong trí nhớ một câu chuyện bạn vừa nghe từ hai mặt đá này.",
    "In 2015 the Khiêm Cung Ký stele was recognised as a national treasure. As we continue towards Bửu Thành, take one of the stories from these two stone faces with you."
  ),
});

const quiz: QuizQuestion[] = [
  question("meaning", "words",
    pair("Bi Đình nghĩa là gì?", "What is Bi Đình?"),
    [pair("Nhà bia", "Stele pavilion"), pair("Sân chầu", "Ceremonial court"), pair("Nhà hát", "Theatre"), pair("Bến thuyền", "Landing")],
    pair("Bái Đình là sân, Bi Đình là nhà bia.", "Bái Đình is the court, Bi Đình the pavilion.")),
  question("place", "stone",
    pair("Nền đá dưới cả bia và bệ có mấy tầng?", "How many tiers support the stele and pedestal?"),
    [pair("2", "2"), pair("1", "1"), pair("3", "3"), pair("4", "4")],
    pair("Bia và bệ nằm trên nền đá hai tầng, có bậc ở bốn phía.", "The stele and pedestal stand on two tiers with steps on four sides.")),
  question("place", "faces",
    pair("Hai mặt bia giống nhau ở điểm nào?", "What matches on the two faces?"),
    [pair("Trang trí", "Decoration"), pair("Toàn bộ lời văn", "The entire text"), pair("Từng dòng chữ", "Every line"), pair("Cùng một câu lặp lại", "One repeated sentence")],
    pair("Hoa văn giống nhau, nội dung lại khác.", "The decoration matches but the wording differs.")),
  question("history", "author",
    pair("Ai soạn Khiêm Cung Ký?", "Who composed the Khiêm Cung Ký?"),
    [pair("Tự Đức", "Tự Đức"), pair("Thiệu Trị", "Thiệu Trị"), pair("Kiến Phúc", "Kiến Phúc"), pair("Đoàn Hữu Trưng", "Đoàn Hữu Trưng")],
    pair("Tự Đức viết bài này lúc còn tại vị.", "Tự Đức wrote it during his reign.")),
  question("meaning", "voice",
    pair("Vua tự nhận thiếu sót nào khi trị nước?", "What failure in governing does the emperor acknowledge?"),
    [pair("Dùng người không đúng chỗ", "Assigning people the wrong roles"), pair("Chọn sai đá", "Choosing the wrong stone"), pair("Đặt sai tên hồ", "Misnaming the lake"), pair("Viết nhầm ngày", "Recording the wrong date")],
    pair("Trong bài ký, vua tự phê bình cách mình xét và dùng người.", "The emperor criticises his own judgement and appointment of people.")),
  question("history", "status",
    pair("Bia được công nhận là Bảo vật quốc gia năm nào?", "When did the stele become a national treasure?"),
    [pair("2015", "2015"), pair("1871", "1871"), pair("2013", "2013"), pair("2018", "2018")],
    pair("Năm 1871 là năm soạn, năm 2015 là năm công nhận.", "The text dates to 1871, recognition to 2015.")),
];

export const biDinh: Stop = {
  id: "lang-tu-duc.bi-dinh",
  order: 5,
  name: pair("Bi Đình", "The Stele Pavilion"),
  summary: pair("Đọc lời tự thuật của Tự Đức và tìm những chi tiết khác nhau trên hai mặt bia.", "Explore Tự Đức’s own account and compare the two faces of the stele."),
  story,
  facts: [
    {
      label: pair("Bệ bia", "Pedestal"),
      value: pair("Bia và bệ nằm trên nền đá hai tầng, có bậc ở bốn phía.", "The stele and pedestal stand on two tiers with steps on four sides."),
      sources: [stele],
    },
    {
      label: pair("Hai mặt", "Two faces"),
      value: pair("Hoa văn giống nhau, nội dung lại khác.", "The decoration matches but the wording differs."),
      sources: [stele],
    },
    {
      label: pair("Bảo vật quốc gia", "National treasure"),
      value: pair("Năm 1871 là năm soạn, năm 2015 là năm công nhận.", "The text dates to 1871, recognition to 2015."),
      sources: [stele],
    },
  ],
  suggestedQuestions: [
    pair("Bi Đình nghĩa là gì?", "What is Bi Đình?"),
    pair("Hai mặt bia giống nhau ở điểm nào?", "What matches on the two faces?"),
    pair("Vua tự nhận thiếu sót nào khi trị nước?", "What failure in governing does the emperor acknowledge?"),
  ],
  quiz,
  coords: { latitude: 16.43319, longitude: 107.5654 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [complex, stele],
};
