import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { complex, cyark } from "../tu-duc-sources";

const { story, question } = buildStory("lang-khiem-tho", {
  path: pair(
    "Bạn đã đến điểm dừng cuối cùng, gần lăng Hoàng hậu Lệ Thiên Anh. Mời bạn nhớ lại con đường vừa đi. Trung tâm Bảo tồn Di tích Cố đô Huế mô tả một con đường lát gạch Bát Tràng, từ cửa Vụ Khiêm qua trước Khiêm Cung Môn, uốn quanh phía trước khu mộ rồi khuất giữa những hàng cây sứ lớn gần lăng bà.",
    "You’ve reached our last stop, near the tomb of Empress Lệ Thiên Anh. Think back to the path you followed. The Huế Monuments Conservation Centre describes a path paved with Bát Tràng bricks. It runs from Vụ Khiêm Gate past Khiêm Cung Gate, curves in front of the burial area and disappears among old frangipani trees near her tomb."
  ),
  hall: pair(
    "Để tìm nơi thờ bà, chúng ta lại phải trở về khu tẩm điện trong trí nhớ. Bạn hãy hình dung lại điện chính giữa, điện Hòa Khiêm, nơi thờ chung vua Tự Đức và Hoàng hậu Lệ Thiên Anh.",
    "To find where she is honoured, return in your mind to the palace halls. Picture the central hall, Hòa Khiêm Hall, where Tự Đức and Empress Lệ Thiên Anh are honoured together."
  ),
  scan: pair(
    "Có một chuyến đi khác đến đây mà tôi muốn kể trước khi chia tay. Mùa hè năm 2018, nhóm chuyên gia CyArk cùng Trung tâm Bảo tồn Di tích Cố đô Huế thực hiện một đợt ghi nhận di tích bằng công nghệ số. Lăng của Hoàng hậu Lệ Thiên Anh là một trong những nơi được chọn.",
    "Before we part, let me tell you about a different kind of visit. In the summer of 2018, specialists from CyArk and the Huế Monuments Conservation Centre documented parts of the complex digitally. The tomb of Empress Lệ Thiên Anh was one of the places selected."
  ),
  selection: pair(
    "Hai nơi khác trong đợt ghi nhận ở Khiêm Lăng là điện Hòa Khiêm và khu nhà bia. Đặt ba địa điểm ấy cạnh nhau, bạn sẽ nhận ra cuộc đời hoàng hậu hiện diện ở hai trong ba nơi, lăng riêng của bà và điện thờ chung với nhà vua.",
    "The other sites documented here included Hòa Khiêm Hall and the stele pavilion. Put the three places side by side and you can see how two of them tell the empress’s story: her own tomb and the hall she shares with the emperor."
  ),
  field: pair(
    "Nếu đi bên nhóm khảo sát hôm ấy, bạn sẽ thấy họ thu nhận nhiều góc nhìn khác nhau. Trong đợt khảo sát, họ chụp ảnh cả bên trong lẫn bên ngoài các công trình, dùng thiết bị bay để chụp từ trên cao và quét bằng máy laser. Một bức ảnh từ lối đi chỉ cho ta một góc nhìn. Hãy thử nghĩ xem khi nhìn từ trên xuống, bạn sẽ nhận ra thêm điều gì về con đường vừa đi.",
    "The survey team gathered many different views. During the project they photographed interiors and exteriors, used a drone for aerial images and scanned with a laser. A photograph from a path gives just one perspective. What else might you notice about the path we followed if you could look straight down on it?"
  ),
  close: pair(
    "Với người làm bảo tồn, bản ghi ấy là một mốc để so sánh khi công trình thay đổi theo thời gian. Còn với bạn, nếu chọn một hình ảnh để nhớ chuyến đi này, bạn sẽ chọn gì? Một mái tạ soi bóng xuống hồ, bầu trời sao của nhà hát, hay hai mặt đá đầy chữ của một vị vua tự kể đời mình? Cảm ơn bạn đã cùng tôi đi qua bảy điểm dừng ở Khiêm Lăng. Chúc bạn những ngày thật vui ở Huế.",
    "For the conservators, that record gives them a point of comparison as the buildings change over time. What one image would you keep from our walk? A roof reflected in the lake, the theatre’s starry sky, or two faces of stone filled with an emperor’s own words? Thank you for joining me at all seven stops in Khiêm Lăng. Enjoy the rest of your time in Huế."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "path",
    pair("Theo mô tả, đường khuất giữa hàng cây gì gần lăng bà?", "Which trees hide the path near the empress’s tomb in this account?"),
    [pair("Sứ", "Frangipani"), pair("Thông", "Pine"), pair("Tre", "Bamboo"), pair("Đa", "Banyan")],
    pair("Đường lát gạch Bát Tràng khuất giữa những cây sứ gần lăng hoàng hậu.", "The Bát Tràng brick path disappears among frangipani trees near the empress’s tomb.")),
  question("place", "hall",
    pair("Vua và hoàng hậu được thờ chung ở đâu?", "Where are the emperor and empress honoured together?"),
    [pair("Hòa Khiêm", "Hòa Khiêm"), pair("Lương Khiêm", "Lương Khiêm"), pair("Chấp Khiêm", "Chấp Khiêm"), pair("Ôn Khiêm", "Ôn Khiêm")],
    pair("Điện Hòa Khiêm là nơi thờ chung hai người.", "They share Hòa Khiêm as a place of worship.")),
  question("history", "scan",
    pair("Nhóm CyArk đến ghi nhận lăng hoàng hậu vào mùa hè năm nào?", "When did CyArk document the empress’s tomb?"),
    [pair("2018", "2018"), pair("1902", "1902"), pair("1885", "1885"), pair("2015", "2015")],
    pair("Công việc thực địa diễn ra mùa hè năm 2018.", "Fieldwork took place in summer 2018.")),
  question("meaning", "selection",
    pair("Hai nơi nào cùng giúp kể chuyện hoàng hậu?", "Which two places tell the empress’s story together?"),
    [pair("Lăng hoàng hậu và điện Hòa Khiêm", "The empress’s tomb and Hòa Khiêm Hall"), pair("Ôn Khiêm và Lương Khiêm", "Ôn Khiêm and Lương Khiêm"), pair("Xung Khiêm và Dũ Khiêm", "Xung Khiêm and Dũ Khiêm"), pair("Bái Đình và Bi Đình", "Bái Đình and Bi Đình")],
    pair("Một nơi an táng, một nơi thờ phụng.", "One is her burial place, the other a place of worship.")),
  question("history", "field",
    pair("Trong đợt khảo sát, nhóm dùng gì ngoài máy ảnh và thiết bị bay?", "What did the survey team use alongside cameras and a drone?"),
    [pair("Máy quét laser", "A laser scanner"), pair("Máy ghi âm", "An audio recorder"), pair("Kính thiên văn", "A telescope"), pair("Máy chiếu", "A projector")],
    pair("Nhóm kết hợp chụp ảnh với quét laser trong đợt khảo sát năm 2018.", "The 2018 survey combined photography and laser scanning.")),
  question("meaning", "close",
    pair("Bản ghi hiện trạng giúp ích gì về lâu dài?", "How can a record of present conditions help over time?"),
    [pair("So sánh những thay đổi", "Compare changes"), pair("Thay thế công trình", "Replace buildings"), pair("Đổi tên di tích", "Rename monuments"), pair("Xác định quan hệ gia đình", "Determine kinship")],
    pair("Người bảo tồn có mốc để đối chiếu.", "The record provides a baseline for conservation.")),
];

export const langKhiemTho: Stop = {
  id: "lang-tu-duc.lang-khiem-tho",
  order: 7,
  name: pair("Lăng Hoàng hậu Lệ Thiên Anh", "Tomb of Empress Lệ Thiên Anh"),
  summary: pair("Theo con đường lát gạch đến lăng hoàng hậu và tìm hiểu đợt ghi hình năm 2018.", "Follow the brick path to the empress’s tomb and explore the 2018 survey."),
  story,
  facts: [
    {
      label: pair("Đường gạch", "Brick path"),
      value: pair("Đường lát gạch Bát Tràng khuất giữa những cây sứ gần lăng hoàng hậu.", "The Bát Tràng brick path disappears among frangipani trees near the empress’s tomb."),
      sources: [complex],
    },
    {
      label: pair("Điện thờ", "Memorial hall"),
      value: pair("Điện Hòa Khiêm là nơi thờ chung hai người.", "They share Hòa Khiêm as a place of worship."),
      sources: [complex],
    },
    {
      label: pair("Khảo sát", "Survey"),
      value: pair("Nhóm kết hợp chụp ảnh với quét laser trong đợt khảo sát năm 2018.", "The 2018 survey combined photography and laser scanning."),
      sources: [cyark],
    },
  ],
  suggestedQuestions: [
    pair("Theo mô tả, đường khuất giữa hàng cây gì gần lăng bà?", "Which trees hide the path near the empress’s tomb in this account?"),
    pair("Nhóm CyArk đến ghi nhận lăng hoàng hậu vào mùa hè năm nào?", "When did CyArk document the empress’s tomb?"),
    pair("Trong đợt khảo sát, nhóm dùng gì ngoài máy ảnh và thiết bị bay?", "What did the survey team use alongside cameras and a drone?"),
  ],
  quiz,
  coords: { latitude: 16.43435, longitude: 107.56512 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [complex, cyark],
};
