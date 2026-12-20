import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { complex } from "../tu-duc-sources";

const { story, storyCitations, question } = buildStory("chi-khiem-duong", {
  approach: pair(
    "Chào bạn đến với lăng vua Tự Đức. Nếu đi từ cửa Vụ Khiêm qua miếu Sơn Thần, bạn sẽ gặp Chí Khiêm Đường bên trái đường chính. Trước khi đi tiếp về phía hồ, mời bạn dừng lại ở ngôi nhà này.",
    "Welcome to Tự Đức’s tomb. Coming from Vụ Khiêm Gate past the shrine of the mountain deity, you reach Chí Khiêm Hall on the left of the main path. Before heading towards the lake, pause here."
  ),
  shrine: cited(
    "Tên gọi lăng vua Tự Đức dễ khiến ta nghĩ cả khu này chỉ dành để tưởng nhớ một người. Nhưng ở Chí Khiêm Đường, những người được thờ là các bà vợ của vua. Lát nữa, ở điện Hòa Khiêm, bạn sẽ gặp một cách thờ khác, với bài vị của vua và hoàng hậu đặt cùng một nơi.[]",
    "The name Tự Đức’s tomb might suggest that the whole complex commemorates one person. Here at Chí Khiêm Hall, it is the emperor’s wives who are honoured. Later, at Hòa Khiêm Hall, you’ll find a different arrangement, with the memorial tablets of the emperor and empress together.[]",
    complex
  ),
  valley: pair(
    "Giờ bạn hãy nhìn xa hơn, về phía những sườn đồi. Khu lăng nằm trong một thung lũng hẹp ở làng Dương Xuân Thượng. Trong khoảng đất ấy, khu tẩm điện và khu lăng mộ trải dọc theo hai trục song song. Hôm nay chúng ta sẽ đi từ khu này sang khu kia.",
    "Now look beyond the hall towards the hills. The complex occupies a narrow valley in the village of Dương Xuân Thượng. Within it, the palace and burial areas extend along two parallel axes. Our walk will take us from one to the other."
  ),
  first: cited(
    "Để hiểu vì sao trong khu lăng lại có cả một khu cung điện, ta hãy trở về lúc vua Tự Đức đặt tên công trình là Vạn Niên Cơ. Ông không chỉ chuẩn bị nơi yên nghỉ mà còn muốn có một hành cung để lui về khi còn sống.[]",
    "To understand why there’s a palace here, go back to when Tự Đức named the site Vạn Niên Cơ. He was planning not just his resting place but also a retreat he could visit during his lifetime.[]",
    complex
  ),
  change: pair(
    "Một biến cố đánh dấu lần đổi tên đầu tiên. Sau khởi nghĩa Chày Vôi do anh em Đoàn Hữu Trưng khởi xướng, vua đổi tên công trình thành Khiêm Cung. Bạn hãy nhớ chữ Cung trong tên gọi này khi đi qua cổng vào khu nhà vua từng làm việc và nghỉ ngơi.",
    "An uprising marks the first change of name. After the Chày Vôi uprising initiated by Đoàn Hữu Trưng and his brothers, the emperor renamed the site Khiêm Cung. Listen for Cung, meaning palace, at the gate to the area where he once worked and rested."
  ),
  ending: pair(
    "Đến khi vua mất, nơi này mới được gọi là Khiêm Lăng. Có một cách để bạn tự lần theo câu chuyện đổi tên ấy trên đường đi. Hãy đọc tên ngôi nhà vừa dừng chân, rồi tên hồ Lưu Khiêm và tên cổng Khiêm Cung Môn. Bạn có nghe thấy chữ Khiêm lặp lại ở cả ba nơi không?",
    "Only after the emperor died did the site become known as Khiêm Lăng. You can trace that change in the names along our walk. Say the name of this hall, then Lưu Khiêm Lake and Khiêm Cung Gate. Can you hear Khiêm in all three?"
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "approach",
    pair("Từ cửa Vụ Khiêm, Chí Khiêm Đường nằm phía nào của đường chính?", "Approaching from Vụ Khiêm Gate, where is the hall?"),
    [pair("Bên trái", "On the left"), pair("Bên phải", "On the right"), pair("Giữa đường", "In the middle"), pair("Trên đảo", "On an island")],
    pair("Từ cửa Vụ Khiêm qua miếu Sơn Thần, bạn gặp Chí Khiêm Đường bên trái.", "Coming past the mountain shrine from Vụ Khiêm Gate, the hall is on the left.")),
  question("meaning", "shrine",
    pair("Chí Khiêm Đường thờ ai?", "Who is honoured at Chí Khiêm Hall?"),
    [pair("Các bà vợ vua", "The emperor’s wives"), pair("Các quan văn", "Civil officials"), pair("Các quan võ", "Military officials"), pair("Sơn Thần", "The mountain deity")],
    pair("Chí Khiêm Đường là nơi thờ các bà vợ vua Tự Đức.", "Chí Khiêm Hall honours Emperor Tự Đức’s wives.")),
  question("place", "valley",
    pair("Hai trục chính của khu lăng được bố trí thế nào?", "How are the two main axes arranged?"),
    [pair("Song song", "Parallel"), pair("Vuông góc", "At right angles"), pair("Nối thành một đường", "End to end"), pair("Cắt chéo nhau", "Crossing diagonally")],
    pair("Hai khu tẩm điện và lăng mộ nằm trên hai trục song song.", "The palace and burial areas follow parallel axes.")),
  question("history", "first",
    pair("Tên đầu tiên vua đặt là gì?", "What name did the emperor choose first?"),
    [pair("Vạn Niên Cơ", "Vạn Niên Cơ"), pair("Khiêm Cung", "Khiêm Cung"), pair("Khiêm Lăng", "Khiêm Lăng"), pair("Lưu Khiêm", "Lưu Khiêm")],
    pair("Khi khởi công, khu này mang tên Vạn Niên Cơ.", "The site was called Vạn Niên Cơ when work began.")),
  question("history", "change",
    pair("Biến cố nào có trước lần đổi tên thành Khiêm Cung?", "What preceded the change to Khiêm Cung?"),
    [pair("Khởi nghĩa Chày Vôi", "The Chày Vôi uprising"), pair("Vua qua đời", "The emperor’s death"), pair("Bia được công nhận bảo vật", "National recognition of the stele"), pair("Đợt quét laser", "A laser survey")],
    pair("Sau khởi nghĩa Chày Vôi, Vạn Niên Cơ được đổi tên thành Khiêm Cung.", "After the Chày Vôi uprising, Vạn Niên Cơ became Khiêm Cung.")),
  question("meaning", "ending",
    pair("Tên nào gắn với thời kỳ sau khi vua mất?", "Which name belongs to the period after the emperor’s death?"),
    [pair("Khiêm Lăng", "Khiêm Lăng"), pair("Khiêm Cung", "Khiêm Cung"), pair("Vạn Niên Cơ", "Vạn Niên Cơ"), pair("Chí Khiêm Đường", "Chí Khiêm Đường")],
    pair("Tên Khiêm Lăng được dùng sau khi vua Tự Đức mất.", "The name Khiêm Lăng came into use after Tự Đức died.")),
];

export const chiKhiemDuong: Stop = {
  id: "lang-tu-duc.chi-khiem-duong",
  order: 1,
  name: pair("Chí Khiêm Đường", "Chí Khiêm Hall"),
  summary: pair("Từ nơi thờ các bà vợ vua, lần theo ba tên gọi của khu lăng.", "Start at the hall honouring the emperor’s wives and trace the three names of the complex."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Nơi thờ", "Commemoration"),
      value: pair("Chí Khiêm Đường là nơi thờ các bà vợ vua Tự Đức.", "Chí Khiêm Hall honours Emperor Tự Đức’s wives."),
      sources: [complex],
    },
    {
      label: pair("Bố cục", "Layout"),
      value: pair("Hai khu tẩm điện và lăng mộ nằm trên hai trục song song.", "The palace and burial areas follow parallel axes."),
      sources: [complex],
    },
    {
      label: pair("Đổi tên", "A new name"),
      value: pair("Sau khởi nghĩa Chày Vôi, Vạn Niên Cơ được đổi tên thành Khiêm Cung.", "After the Chày Vôi uprising, Vạn Niên Cơ became Khiêm Cung."),
      sources: [complex],
    },
  ],
  suggestedQuestions: [
    pair("Từ cửa Vụ Khiêm, Chí Khiêm Đường nằm phía nào của đường chính?", "Approaching from Vụ Khiêm Gate, where is the hall?"),
    pair("Hai trục chính của khu lăng được bố trí thế nào?", "How are the two main axes arranged?"),
    pair("Biến cố nào có trước lần đổi tên thành Khiêm Cung?", "What preceded the change to Khiêm Cung?"),
  ],
  quiz,
  coords: { latitude: 16.43184, longitude: 107.56636 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [complex],
};
