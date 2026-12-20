import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { complex, cyark, stele } from "../tu-duc-sources";

const { story, question } = buildStory("buu-thanh", {
  lake: pair(
    "Từ Bi Đình đến Bửu Thành, mời bạn nhớ lại hai trụ biểu và khoảng nước cong như vầng trăng non sau nhà bia. Hồ này có tên là Tiểu Khiêm. Chúng ta đã rời hồ Lưu Khiêm với hai nhà tạ và đảo Tịnh Khiêm từ trước khi vào khu tẩm điện.",
    "On the way from the stele pavilion to Bửu Thành, recall the two pillars and the curve of water like a young moon beyond the pavilion. This is Tiểu Khiêm Lake. We left Lưu Khiêm Lake, with its two pavilions and island, before entering the palace precinct."
  ),
  water: pair(
    "Hồ Tiểu Khiêm hứng nước mưa. Theo cách lý giải của Trung tâm Bảo tồn Di tích Cố đô Huế, nước hồ mang ý nghĩa gột rửa lỗi lầm cho linh hồn nhà vua. Bạn thử đặt hình ảnh ấy cạnh lời tự nhận lỗi của vua trong bài ký vừa nghe. Một bên là lời viết trên đá, bên kia là một cách hiểu về cảnh quan.",
    "Tiểu Khiêm collects rainwater. The Huế Monuments Conservation Centre interprets the water as symbolically washing away the emperor’s faults after death. Think of that image alongside his admission of mistakes in the inscription. One is a statement carved in stone, the other an interpretation of the landscape."
  ),
  enclosure: pair(
    "Bên trong Bửu Thành là công trình bằng đá mà Trung tâm mô tả là nơi yên nghỉ của vua. Từ không gian thu lại quanh công trình ấy, giờ bạn hãy thử mở rộng tầm nhìn ra cả thung lũng.",
    "Inside Bửu Thành is the stone structure the centre describes as the emperor’s resting place. From this enclosed space, imagine widening your view to take in the whole valley."
  ),
  hills: pair(
    "Trong cách gọi của người xưa về thế đất của cả khu lăng, núi Giáng Khiêm ở phía trước, còn núi Dương Xuân ở phía sau. Bạn không cần nhận ra từng ngọn núi từ chỗ đứng. Điều đáng chú ý là cách người ta đưa cả những gì ngoài vòng thành vào bố cục bên trong.",
    "In the traditional description of the wider site, Giáng Khiêm Hill lies in front and Dương Xuân Hill behind. You don’t need to identify each hill from here. Notice how the plan takes account of land beyond the enclosing wall."
  ),
  terms: pair(
    "Bạn có thể gặp hai chữ tiền án và hậu chẩm trong sách giới thiệu lăng. Tiền án giống như tấm bình phong phía trước. Hậu chẩm là chỗ tựa phía sau. Hai ngọn núi vừa kể giữ hai vai trò ấy.",
    "You may come across the terms tiền án and hậu chẩm in descriptions of the tomb. The first is like a screen in front. The second is a support at the back. Those are the roles assigned to the two hills."
  ),
  account: pair(
    "Trong bài Khiêm Cung Ký soạn năm 1871, chính Tự Đức cũng mời người đọc hình dung một tầm nhìn từ trên cao. Ông nhắc đến đàn Nam Giao phía trước và chùa Linh Mụ phía sau. Đó là cách ông đặt nơi yên nghỉ của mình trong mối liên hệ với những nơi khác ở Huế, chứ không phải chỉ dẫn rằng từ đây bạn có thể trông thấy tất cả.",
    "In the Khiêm Cung Ký, written in 1871, Tự Đức himself invites the reader to imagine a view from high ground. He names the Nam Giao altar in front and Linh Mụ Pagoda behind. This is how he related his resting place to other sites in Huế, not a promise that you can see them all from here."
  ),
  death: pair(
    "Vua Tự Đức mất năm 1883. Từ đó, nơi ông từng lui tới dưới tên Khiêm Cung mang tên Khiêm Lăng. Khu điện từng đón nhà vua và đoàn tùy tùng trở thành nơi thờ phụng.",
    "Tự Đức died in 1883. The retreat he had visited as Khiêm Cung became Khiêm Lăng. The halls that had accommodated the ruler and his household became places of worship."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "lake",
    pair("Hồ hình trăng non mang tên gì?", "What is the crescent-shaped lake called?"),
    [pair("Tiểu Khiêm", "Tiểu Khiêm"), pair("Lưu Khiêm", "Lưu Khiêm"), pair("Tịnh Khiêm", "Tịnh Khiêm"), pair("Xung Khiêm", "Xung Khiêm")],
    pair("Hồ Tiểu Khiêm hình trăng non nằm sau nhà bia.", "Crescent-shaped Tiểu Khiêm Lake lies beyond the stele pavilion.")),
  question("meaning", "water",
    pair("Trung tâm giải thích nước hồ tượng trưng cho điều gì?", "What does the centre say the water symbolises?"),
    [pair("Gột rửa lỗi lầm", "Washing away faults"), pair("Mừng chiến thắng", "Celebrating victory"), pair("Cầu mùa", "Wishing for a harvest"), pair("Đón khách", "Welcoming guests")],
    pair("Trung tâm diễn giải nước mưa trong hồ như biểu tượng gột rửa lỗi lầm.", "The centre interprets the rainwater as a symbol of cleansing.")),
  question("place", "hills",
    pair("Ngọn núi nào làm chỗ tựa phía sau trong bố cục khu lăng?", "Which hill provides the backdrop to the complex?"),
    [pair("Dương Xuân", "Dương Xuân"), pair("Giáng Khiêm", "Giáng Khiêm"), pair("Ngự Bình", "Ngự Bình"), pair("Bạch Mã", "Bạch Mã")],
    pair("Giáng Khiêm phía trước, Dương Xuân phía sau.", "Giáng Khiêm is in front, Dương Xuân behind.")),
  question("meaning", "terms",
    pair("Tiền án được ví với vật gì?", "What is the tiền án compared to?"),
    [pair("Bình phong", "A screen"), pair("Tấm bia", "A stele"), pair("Chiếc thuyền", "A boat"), pair("Chiếc chuông", "A bell")],
    pair("Tiền án che phía trước như một bình phong.", "It forms a screen in front.")),
  question("history", "account",
    pair("Trong bài ký năm 1871, vua nhắc đến chùa nào ở phía sau?", "Which pagoda did the emperor place behind him in his 1871 account?"),
    [pair("Linh Mụ", "Linh Mụ"), pair("Từ Hiếu", "Từ Hiếu"), pair("Báo Quốc", "Báo Quốc"), pair("Từ Đàm", "Từ Đàm")],
    pair("Bài ký đặt đàn Nam Giao phía trước và chùa Linh Mụ phía sau.", "The inscription places the Nam Giao altar ahead and Linh Mụ Pagoda behind.")),
  question("history", "death",
    pair("Tên Khiêm Lăng gắn với sự thay đổi nào?", "What change accompanies the name Khiêm Lăng?"),
    [pair("Vua qua đời, khu điện chuyển sang thờ tự", "The emperor died and the halls became shrines"), pair("Bắt đầu đào hồ", "The lake was begun"), pair("Khởi công nhà hát", "The theatre was begun"), pair("Soạn văn bia", "The inscription was written")],
    pair("Công dụng của khu điện thay đổi sau năm 1883.", "The halls changed use after his death.")),
];

export const buuThanh: Stop = {
  id: "lang-tu-duc.buu-thanh",
  order: 6,
  name: pair("Bửu Thành", "Bửu Thành Enclosure"),
  summary: pair("Phân biệt hai hồ nước và nghe cách vua Tự Đức tả thế đất quanh lăng.", "Distinguish the two lakes and hear how Tự Đức described the wider landscape."),
  story,
  facts: [
    {
      label: pair("Trăng non", "Crescent"),
      value: pair("Hồ Tiểu Khiêm hình trăng non nằm sau nhà bia.", "Crescent-shaped Tiểu Khiêm Lake lies beyond the stele pavilion."),
      sources: [complex],
    },
    {
      label: pair("Thế núi", "Hills"),
      value: pair("Giáng Khiêm phía trước, Dương Xuân phía sau.", "Giáng Khiêm is in front, Dương Xuân behind."),
      sources: [complex],
    },
    {
      label: pair("Lời vua", "The emperor’s account"),
      value: pair("Bài ký đặt đàn Nam Giao phía trước và chùa Linh Mụ phía sau.", "The inscription places the Nam Giao altar ahead and Linh Mụ Pagoda behind."),
      sources: [stele],
    },
  ],
  suggestedQuestions: [
    pair("Hồ hình trăng non mang tên gì?", "What is the crescent-shaped lake called?"),
    pair("Ngọn núi nào làm chỗ tựa phía sau trong bố cục khu lăng?", "Which hill provides the backdrop to the complex?"),
    pair("Trong bài ký năm 1871, vua nhắc đến chùa nào ở phía sau?", "Which pagoda did the emperor place behind him in his 1871 account?"),
  ],
  quiz,
  coords: { latitude: 16.43308, longitude: 107.56456 },
  coordsVerified: false,
  triggerRadiusM: 35,
  sources: [complex, stele, cyark],
};
