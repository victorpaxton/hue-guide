import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { archives, centre } from "../minh-mang-sources";

const { story, storyCitations, question } = buildStory("mm-dai-hong-mon", {
  axis: cited(
    "Chào bạn đến với Hiếu Lăng, lăng vua Minh Mạng. Trước khi vào, mời bạn đứng lùi một chút để nhìn Đại Hồng Môn. Từ cổng chính này, một đường trục gọi là Thần đạo chạy suốt khu lăng, đến tận chân tường thành sau mộ vua.[]",
    "Welcome to Hiếu Lăng, the tomb of Emperor Minh Mạng. Step back a little to take in Đại Hồng Gate. From this main entrance an axis called the Thần đạo runs through the grounds to the foot of the outer wall behind the imperial tomb.[]",
    centre
  ),
  roof: cited(
    "Nhìn thẳng, bạn sẽ thấy ba lối đi, nhưng khi ngước lên theo những tầng mái cao thấp, bạn có thể hiểu vì sao Trần Đức Anh Sơn đếm được tới hai mươi bốn lá mái trên cùng một cổng. Trong các hình trang trí, hãy thử tìm cá chép hóa rồng và rồng giữa mây.[]",
    "Look straight ahead for the three passages, then raise your eyes to the roofs at different heights. Trần Đức Anh Sơn counts twenty-four roof sections on this one gate. Among the decorations, look for a carp turning into a dragon and dragons among clouds.[]",
    centre
  ),
  closed: cited(
    "Tuy có ba lối, cổng chính chỉ mở một lần để đưa quan tài nhà vua vào lăng rồi đóng lại.[] Việc ra vào diễn ra qua hai cửa bên, Tả Hồng Môn và Hữu Hồng Môn.",
    "Though there are three passages, the main gate opened only once, to admit the emperor’s coffin, and was then closed.[] Access is through the side gates, Tả Hồng and Hữu Hồng.",
    centre
  ),
  site: pair(
    "Trong lúc đi về phía cửa dành cho khách, bạn hãy thử hình dung vùng đất này trước khi có tường thành. Gần đây là ngã ba Bằng Lãng, nơi hai nguồn Tả Trạch và Hữu Trạch hợp lại thành sông Hương. Người có công tìm ra thế đất ở núi Cẩm Kê là Lê Văn Đức.",
    "As you make your way to the visitor entrance, picture this landscape before the walls went up. Nearby is Bằng Lãng, where the Tả Trạch and Hữu Trạch meet to form the Perfume River. Lê Văn Đức is credited with identifying the site at Cẩm Kê Hill."
  ),
  map: cited(
    "Năm 1840, vua Minh Mạng đổi tên núi Cẩm Kê thành Hiếu Sơn. Trương Đăng Quế và Bùi Công Huyên đưa người của vệ Giám thành đến đo đạc. Khi xem bản đồ dâng lên, nhà vua khen công việc kỹ càng và ban thưởng cho họ.[]",
    "In 1840 Minh Mạng renamed Cẩm Kê Hill Hiếu Sơn. Trương Đăng Quế and Bùi Công Huyên took members of the imperial surveying unit to measure the ground. The emperor praised the care taken over the map they presented and rewarded them.[]",
    archives
  ),
  plan: pair(
    "Bạn không cần cầm bản đồ mới nhận ra cách sắp đặt nơi này. Thử lấy đường Thần đạo làm nếp gấp giữa một tờ giấy. Nhiều công trình phụ nằm thành đôi, bên này có một nhà, bên kia lại có nhà tương ứng. Chút nữa, ta sẽ gặp cách sắp đặt ấy ngay ở khu điện thờ.",
    "You can read the plan without a map. Imagine the central axis as a crease down a sheet of paper. Many smaller buildings form pairs, with a counterpart across the crease. We’ll see that pattern in the worship precinct shortly."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "axis",
    pair("Thần đạo bắt đầu ở đâu?", "Where does the central axis begin?"),
    [pair("Đại Hồng Môn", "Đại Hồng Môn"), pair("Hiển Đức Môn", "Hiển Đức Môn"), pair("Minh Lâu", "Minh Lâu"), pair("Bửu Thành", "Bửu Thành")],
    pair("Đại Hồng Môn mở đầu trục Thần đạo của Hiếu Lăng.", "Đại Hồng Gate marks the start of the central axis of Hiếu Lăng.")),
  question("place", "roof",
    pair("Có bao nhiêu lối đi trong chính Đại Hồng Môn?", "How many passages are in Đại Hồng Gate itself?"),
    [pair("3", "3"), pair("2", "2"), pair("4", "4"), pair("5", "5")],
    pair("Cổng chính có ba lối đi và 24 lá mái.", "The main gate has three passages and 24 roof sections.")),
  question("meaning", "closed",
    pair("Cổng chính từng mở để làm gì theo Trung tâm?", "Why was the main gate opened according to the centre?"),
    [pair("Đưa quan tài vua vào lăng", "To admit the emperor’s coffin"), pair("Đón sứ thần", "To receive envoys"), pair("Mở hội xuân", "To open a festival"), pair("Đón khách dự yến", "To welcome banquet guests")],
    pair("Theo Trung tâm, sau khi đưa quan tài vua vào, cổng chính đóng lại.", "The centre records that the main gate was closed after the coffin passed through.")),
  question("history", "site",
    pair("Ai tìm ra cuộc đất ở núi Cẩm Kê?", "Who identified the site at Cẩm Kê?"),
    [pair("Lê Văn Đức", "Lê Văn Đức"), pair("Minh Mạng", "Minh Mạng"), pair("Thiệu Trị", "Thiệu Trị"), pair("Tạ Quang Cự", "Tạ Quang Cự")],
    pair("Triều đình ghi nhận công tìm đất của Lê Văn Đức.", "The court credited Lê Văn Đức with identifying the site.")),
  question("history", "map",
    pair("Năm 1840, núi Cẩm Kê được đổi tên thành gì?", "What name did Cẩm Kê receive in 1840?"),
    [pair("Hiếu Sơn", "Hiếu Sơn"), pair("Bình Sơn", "Bình Sơn"), pair("Thành Sơn", "Thành Sơn"), pair("Tịnh Sơn", "Tịnh Sơn")],
    pair("Minh Mạng đổi tên núi Cẩm Kê thành Hiếu Sơn năm 1840.", "Minh Mạng renamed Cẩm Kê Hill Hiếu Sơn in 1840.")),
  question("meaning", "plan",
    pair("Hình ảnh nếp gấp giúp bạn nhận ra điều gì?", "What does the image of a crease help you notice?"),
    [pair("Sự đối xứng hai bên trục", "Symmetry across the axis"), pair("Độ dốc của đường", "The slope of the path"), pair("Độ sâu của hồ", "The lake’s depth"), pair("Chiều cao của cổng", "The gate’s height")],
    pair("Nhiều công trình phụ được bố trí thành cặp hai bên Thần đạo.", "Many secondary structures are paired across the central axis.")),
];

export const daiHongMon: Stop = {
  id: "lang-minh-mang.dai-hong-mon",
  order: 1,
  name: pair("Đại Hồng Môn", "Đại Hồng Gate"),
  summary: pair("Vì sao cổng chính của Hiếu Lăng lại đóng?", "Why is the main gate of Hiếu Lăng closed?"),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Cổng chính", "Main gate"),
      value: pair("Cổng chính có ba lối đi và 24 lá mái.", "The main gate has three passages and 24 roof sections."),
      sources: [centre],
    },
    {
      label: pair("Chọn đất", "Choosing the site"),
      value: pair("Triều đình ghi nhận công tìm đất của Lê Văn Đức.", "The court credited Lê Văn Đức with identifying the site."),
      sources: [archives],
    },
    {
      label: pair("Tên núi", "Hill name"),
      value: pair("Minh Mạng đổi tên núi Cẩm Kê thành Hiếu Sơn năm 1840.", "Minh Mạng renamed Cẩm Kê Hill Hiếu Sơn in 1840."),
      sources: [archives],
    },
  ],
  suggestedQuestions: [
    pair("Thần đạo bắt đầu ở đâu?", "Where does the central axis begin?"),
    pair("Cổng chính từng mở để làm gì theo Trung tâm?", "Why was the main gate opened according to the centre?"),
    pair("Năm 1840, núi Cẩm Kê được đổi tên thành gì?", "What name did Cẩm Kê receive in 1840?"),
  ],
  quiz,
  coords: { latitude: 16.38746, longitude: 107.57072 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [centre, archives],
};
