import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { bell, inscriptions } from "../thien-mu-sources";

const { story, question } = buildStory("thap-phuoc-duyen", {
  levels: pair(
    "Mời bạn chọn một chỗ không chắn lối đi rồi nhìn từ chân tháp Phước Duyên lên đỉnh. Bạn thử đếm chậm từng tầng. Trong bài bia về ngọn tháp, vua Thiệu Trị cũng đưa người đọc đi từ tầng thứ nhất lên tới tầng thứ bảy.",
    "Find a spot clear of the path and look up from the foot of Phước Duyên Tower. Count the levels slowly. In his inscription about the tower, Emperor Thiệu Trị takes his readers from the first storey all the way up to the seventh."
  ),
  construction: pair(
    "Trước khi theo lời vua lên từng tầng, hãy nghe ông kể về lúc xây tháp. Qua bản văn Phan Hứa Thụy giới thiệu, nhà vua nói chính mình định quy cách rồi giao Hoàng Văn Hậu lo việc xây cất. Công việc bắt đầu năm Giáp Thìn, tức 1844, và hoàn tất vào năm Ất Tị, 1845.",
    "Before following him upwards, listen to how he describes the building work. In the text presented by Phan Hứa Thụy, the emperor says he set the specifications himself and put Hoàng Văn Hậu in charge of construction. Work began in 1844, the year Giáp Thìn, and ended in 1845, the year Ất Tị."
  ),
  order: pair(
    "Vì sao nhà vua lại kể theo thứ tự từng tầng? Ông muốn nói rõ cách thờ Phật bên trong. Theo lời ông, mỗi tầng thờ một vị Phật theo thứ tự trong kinh điển. Khi nhắc đến những pho tượng bằng vàng, ông còn hình dung ánh vàng của tượng và ánh trăng soi vào nhau.",
    "Why does the emperor take the levels in order? He wants to explain how the tower was arranged for worship. In his account each level honours a Buddha in a sequence drawn from scripture. Describing the gold statues, he imagines the gleam of gold and the moonlight reflecting one another."
  ),
  top: pair(
    "Ở tầng đầu tiên, văn bia nhắc đến Phật Tỳ Bà Thi. Lên đến tầng thứ bảy là Phật Thích Ca Mâu Ni. Bạn có thể theo dõi cả hành trình ấy từ ngoài sân. Điều ta vừa hình dung là cách bài bia mô tả việc thờ tự thời Thiệu Trị.",
    "The first level in the inscription honours Vipassī Buddha. At the seventh we reach Śākyamuni Buddha. You can follow that journey from the courtyard. What we’ve pictured is the arrangement described in Thiệu Trị’s time."
  ),
  bronze: pair(
    "Có một hiện vật của chùa còn lâu đời hơn ngọn tháp hơn một thế kỷ. Đó là Đại Hồng Chung. Theo Bảo tàng Cổ vật Cung đình Huế, chúa Nguyễn Phúc Chu cho đúc quả chuông này năm 1710 để cúng dường đức Phật. Chuông cao hai mét rưỡi, đường kính miệng chuông một mét bốn.",
    "One object at the pagoda predates the tower by well over a century. It is the great bell, Đại Hồng Chung. The Huế Museum of Royal Antiquities records that Lord Nguyễn Phúc Chu had it cast in 1710 as an offering to the Buddha. It stands two and a half metres tall and measures 1.4 metres across the mouth."
  ),
  wishes: pair(
    "Bạn không cần chạm vào chuông để tìm hiểu về tiếng nói của người xưa. Theo cách đọc của bảo tàng, hoa văn trên thân chuông gửi gắm những mong ước rất gần gũi: mưa thuận gió hòa, đất nước thái bình, người dân được yên ổn. Trước khi rời sân, bạn thử chọn một trong những lời cầu ấy để nhớ về quả chuông.",
    "You don’t need to touch the bell to hear what people hoped for. The museum reads the decoration on its body as an expression of wishes for favourable weather, peace in the land and security for its people. Before leaving the courtyard, choose one of those wishes to remember the bell by."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "levels",
    pair("Bài bia mô tả tháp có mấy tầng?", "How many storeys does the inscription describe?"),
    [pair("7", "7"), pair("5", "5"), pair("9", "9"), pair("3", "3")],
    pair("Bài bia của Thiệu Trị mô tả bảy tầng tháp Phước Duyên.", "Thiệu Trị’s inscription describes seven storeys at Phước Duyên.")),
  question("history", "construction",
    pair("Theo văn bia, việc xây tháp hoàn tất năm nào?", "When was the tower completed according to the inscription?"),
    [pair("1845", "1845"), pair("1844", "1844"), pair("1846", "1846"), pair("1710", "1710")],
    pair("Văn bia ghi việc xây tháp bắt đầu năm 1844 và hoàn thành năm 1845.", "The inscription dates construction to 1844–1845.")),
  question("meaning", "order",
    pair("Thứ tự các tầng giúp vua giải thích điều gì?", "What does the sequence of storeys help the emperor explain?"),
    [pair("Cách thờ Phật", "The arrangement for worship"), pair("Cách nung gạch", "How bricks were fired"), pair("Cách đúc chuông", "How bells were cast"), pair("Đường đi của thuyền", "Boat routes")],
    pair("Theo văn bia, các tầng thờ những vị Phật theo thứ tự trong kinh điển.", "The inscription describes a sequence of Buddhas drawn from scripture.")),
  question("place", "top",
    pair("Văn bia nhắc đến vị Phật nào ở tầng thứ bảy?", "Which Buddha does the inscription associate with the seventh storey?"),
    [pair("Thích Ca Mâu Ni", "Śākyamuni"), pair("Tỳ Bà Thi", "Vipassī"), pair("Ca Diếp", "Kassapa"), pair("Thi Khí", "Sikhī")],
    pair("Bài bia đặt Phật Thích Ca Mâu Ni ở tầng thứ bảy.", "The inscription places Śākyamuni Buddha on the seventh storey.")),
  question("history", "bronze",
    pair("Ai cho đúc Đại Hồng Chung năm 1710?", "Who commissioned the great bell in 1710?"),
    [pair("Nguyễn Phúc Chu", "Nguyễn Phúc Chu"), pair("Thiệu Trị", "Thiệu Trị"), pair("Gia Long", "Gia Long"), pair("Nguyễn Hoàng", "Nguyễn Hoàng")],
    pair("Nguyễn Phúc Chu cho đúc Đại Hồng Chung năm 1710 để cúng dường đức Phật.", "Nguyễn Phúc Chu commissioned the great bell in 1710 as an offering to the Buddha.")),
  question("meaning", "wishes",
    pair("Bảo tàng đọc thấy mong ước nào trong hoa văn chuông?", "What wish does the museum read in the bell’s decoration?"),
    [pair("Mưa thuận gió hòa", "Favourable weather"), pair("Mở rộng kinh thành", "A larger citadel"), pair("Xây thêm tháp", "More towers"), pair("Lập bến mới", "A new landing")],
    pair("Bảo tàng liên hệ hoa văn chuông với ước nguyện mưa thuận gió hòa và thái bình.", "The museum links the bell’s decoration to hopes for favourable weather and peace.")),
];

export const thapPhuocDuyen: Stop = {
  id: "thien-mu-hue.thap-phuoc-duyen",
  order: 2,
  name: pair("Tháp Phước Duyên", "Phước Duyên Tower"),
  summary: pair("Đếm bảy tầng tháp theo văn bia và tìm hiểu quả chuông ra đời trước tháp.", "Count the tower’s seven levels through the inscription and meet the older bell."),
  story,
  facts: [
    {
      label: pair("Niên đại", "Construction"),
      value: pair("Văn bia ghi việc xây tháp bắt đầu năm 1844 và hoàn thành năm 1845.", "The inscription dates construction to 1844–1845."),
      sources: [inscriptions],
    },
    {
      label: pair("Tầng cao nhất", "Highest level"),
      value: pair("Bài bia đặt Phật Thích Ca Mâu Ni ở tầng thứ bảy.", "The inscription places Śākyamuni Buddha on the seventh storey."),
      sources: [inscriptions],
    },
    {
      label: pair("Đại Hồng Chung", "Great bell"),
      value: pair("Nguyễn Phúc Chu cho đúc Đại Hồng Chung năm 1710 để cúng dường đức Phật.", "Nguyễn Phúc Chu commissioned the great bell in 1710 as an offering to the Buddha."),
      sources: [bell],
    },
  ],
  suggestedQuestions: [
    pair("Bài bia mô tả tháp có mấy tầng?", "How many storeys does the inscription describe?"),
    pair("Thứ tự các tầng giúp vua giải thích điều gì?", "What does the sequence of storeys help the emperor explain?"),
    pair("Ai cho đúc Đại Hồng Chung năm 1710?", "Who commissioned the great bell in 1710?"),
  ],
  quiz,
  coords: { latitude: 16.45239, longitude: 107.54503 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [inscriptions, bell],
};
