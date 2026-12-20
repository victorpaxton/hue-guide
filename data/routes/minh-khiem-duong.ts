import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { complex, theatre } from "../tu-duc-sources";

const { story, storyCitations, question } = buildStory("minh-khiem-duong", {
  opening: pair(
    "Bạn đã bao giờ đến thăm một khu lăng mộ mà lại gặp cả sân khấu chưa? Ở Khiêm Cung, nhà hát là một phần trong những chuyến đi nghỉ của vua Tự Đức. Minh Khiêm Đường là nơi ông đến nghe nhạc, xem múa và xem hát bội.",
    "Have you ever visited a tomb and found a stage? At Khiêm Cung, the theatre was part of the emperor’s visits while he was alive. Tự Đức came to Minh Khiêm to hear music, watch dancing and enjoy hát bội, a traditional form of opera."
  ),
  plan: pair(
    "Dù hôm nay bạn có thể vào xem hay chỉ đứng ngoài, hãy thử hình dung không gian nhà hát từ dưới lên. Nền nhà được tôn cao, lát gạch Bát Tràng, mép nền bó đá thanh. Trên nền ấy là một ngôi nhà ba gian hai chái.",
    "Whether you can go in today or are looking from outside, picture the theatre from the ground up. A raised platform paved in Bát Tràng tiles has a stone edging. Above it stands a building with three main bays and two side wings."
  ),
  columns: cited(
    "Khi hình dung những hàng cột gỗ chạy dọc ngang nhà hát, bạn sẽ thấy vì sao Phan Thuận An chú ý đến gian giữa. Nếu giữ đều khoảng cách giữa các cột, nơi ấy sẽ có thêm hai cột, nhưng người thợ đã để trống cả hai chỗ để diễn viên có thể di chuyển.[]",
    "Picture the rows of wooden columns running along and across the theatre, and you’ll see why Phan Thuận An draws attention to the central bay. Regular spacing would have put two more columns there, but the builders left both positions open so performers could move.[]",
    theatre
  ),
  viewpoint: pair(
    "Từ sân khấu, hãy nhìn về phía chái gần điện Lương Khiêm. Nền ở đó cao hơn nền ba gian giữa hai mươi xăng-ti-mét. Chỉ một chút chênh lệch như thế cũng đủ để bạn nhận ra vị trí đặt ngự tọa, nơi vua ngồi xem.",
    "From the stage, look towards the wing nearest Lương Khiêm Hall. Its floor rises twenty centimetres above the three central bays. That small change in level marks the position of the ngự tọa, the emperor’s seat."
  ),
  stars: cited(
    "Phía trên cả người xem và người diễn là một bầu trời thu nhỏ. Phan Thuận An mô tả mặt trời, mây trắng và khoảng năm mươi vì sao trên trần gỗ. Mỗi ngôi sao được làm bằng khuy đồng bọc một hạt thủy tinh. Khi thắp đèn, ánh sáng phản chiếu theo nhiều góc khiến sao như nhấp nháy.[]",
    "Above spectators and performers was a sky in miniature. Phan Thuận An describes a sun, white clouds and about fifty stars on the wooden ceiling. Each star was a glass bead set in a brass button. When the lamps were lit, reflections at different angles made the stars appear to twinkle.[]",
    theatre
  ),
  scripts: cited(
    "Tự Đức không chỉ đến nhà hát để xem diễn. Phan Thuận An còn kể rằng nhà vua cùng các danh nho trong triều biên soạn và chỉnh lý tuồng.[]",
    "Tự Đức came here not just to watch performances. Phan Thuận An describes him working with court scholars to compile and revise operas.[]",
    theatre
  ),
  text: pair(
    "Ngay trong bài Khiêm Cung Ký, vua Tự Đức cũng nói đến Minh Khiêm Đường. Theo lời dịch được Phan Thuận An giới thiệu, nhà hát được chuẩn bị để khi đến chơi, nhà vua có thể nghe trình tấu âm nhạc. Chút nữa, ta sẽ đến nơi khắc bài viết ấy trên đá.",
    "Tự Đức even mentions Minh Khiêm in his own account, the Khiêm Cung Ký. In the translation cited by Phan Thuận An, the theatre was made ready so that he could listen to music on his visits. We’ll soon reach the stone that carries this text."
  ),
});

const quiz: QuizQuestion[] = [
  question("meaning", "opening",
    pair("Vì sao nhà hát có mặt trong khu lăng?", "Why was a theatre built in the tomb complex?"),
    [pair("Phục vụ vua khi đến nghỉ", "For the emperor’s visits"), pair("Làm nơi xét xử", "To hold trials"), pair("Để đặt bia", "To house the stele"), pair("Làm kho", "For storage")],
    pair("Vua thưởng thức nghệ thuật khi lên Khiêm Cung.", "The emperor came here for performances on his visits.")),
  question("place", "plan",
    pair("Nền nhà hát lát vật liệu nào?", "What paves the theatre floor?"),
    [pair("Gạch Bát Tràng", "Bát Tràng tiles"), pair("Ván tre", "Bamboo boards"), pair("Gạch kính", "Glass blocks"), pair("Tấm đồng", "Bronze plates")],
    pair("Gạch lát nền khác với đá bó vỉa quanh mép.", "The floor tiles are distinct from the stone edging.")),
  question("meaning", "columns",
    pair("Vì sao gian giữa được bớt hai cột?", "Why were two columns omitted from the central bay?"),
    [pair("Để sân khấu rộng hơn", "To give the stage more space"), pair("Để đặt bia", "To install a stele"), pair("Để mở cửa sổ", "To add windows"), pair("Để kê ngự tọa", "To fit the imperial seat")],
    pair("Khoảng trống giúp diễn viên di chuyển trên sân khấu.", "The gap gave performers room to move on stage.")),
  question("place", "viewpoint",
    pair("Chỗ ngồi của vua nằm ở chái gần điện nào?", "Which hall was nearest the wing with the emperor’s seat?"),
    [pair("Lương Khiêm", "Lương Khiêm"), pair("Hòa Khiêm", "Hòa Khiêm"), pair("Thái Hòa", "Thái Hòa"), pair("Kiến Trung", "Kiến Trung")],
    pair("Ngự tọa đặt ở phần nền cao hơn về phía điện Lương Khiêm.", "The imperial seat stood on the raised floor towards Lương Khiêm.")),
  question("history", "stars",
    pair("Người thợ đặt gì giữa khuy đồng để làm sao?", "What did the craftspeople set inside each metal button?"),
    [pair("Hạt thủy tinh", "A glass bead"), pair("Mảnh gỗ", "A wood chip"), pair("Sỏi", "A pebble"), pair("Vỏ ốc", "A shell")],
    pair("Những hạt thủy tinh trên trần phản chiếu ánh đèn.", "Glass beads on the ceiling reflected lamplight.")),
  question("history", "scripts",
    pair("Ngoài xem hát, vua còn tham gia công việc gì?", "Besides watching, what did the emperor do?"),
    [pair("Biên soạn và sửa tuồng", "Wrote and revised plays"), pair("Lát nền", "Laid tiles"), pair("Đúc chuông", "Cast bells"), pair("Lắp cửa", "Fitted doors")],
    pair("Ông làm việc cùng các danh nho trong triều.", "He worked on plays with court scholars.")),
];

export const minhKhiemDuong: Stop = {
  id: "lang-tu-duc.minh-khiem-duong",
  order: 4,
  name: pair("Minh Khiêm Đường", "Minh Khiêm Theatre"),
  summary: pair("Từ khoảng trống giữa hàng cột đến những vì sao trên trần nhà hát.", "From a gap in the columns to the stars on the theatre ceiling."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Nền nhà", "Floor"),
      value: pair("Gạch lát nền khác với đá bó vỉa quanh mép.", "The floor tiles are distinct from the stone edging."),
      sources: [theatre],
    },
    {
      label: pair("Sân khấu", "Stage"),
      value: pair("Khoảng trống giúp diễn viên di chuyển trên sân khấu.", "The gap gave performers room to move on stage."),
      sources: [theatre],
    },
    {
      label: pair("Trần gỗ", "Ceiling"),
      value: pair("Những hạt thủy tinh trên trần phản chiếu ánh đèn.", "Glass beads on the ceiling reflected lamplight."),
      sources: [theatre],
    },
  ],
  suggestedQuestions: [
    pair("Vì sao nhà hát có mặt trong khu lăng?", "Why was a theatre built in the tomb complex?"),
    pair("Vì sao gian giữa được bớt hai cột?", "Why were two columns omitted from the central bay?"),
    pair("Người thợ đặt gì giữa khuy đồng để làm sao?", "What did the craftspeople set inside each metal button?"),
  ],
  quiz,
  coords: { latitude: 16.43272, longitude: 107.56571 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [complex, theatre],
};
