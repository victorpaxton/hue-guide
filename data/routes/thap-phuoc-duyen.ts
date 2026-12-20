import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { bell, inscriptions } from "../thien-mu-sources";

const { story, storyCitations, question } = buildStory("thap-phuoc-duyen", {
  levels: pair(
    "Mời bạn chọn một chỗ không chắn lối đi rồi nhìn từ chân tháp Phước Duyên lên đỉnh. Bạn thử đếm chậm từng tầng. Trong bài bia về ngọn tháp, vua Thiệu Trị cũng đưa người đọc đi từ tầng thứ nhất lên tới tầng thứ bảy.",
    "Find a spot clear of the path and look up from the foot of Phước Duyên Tower. Count the levels slowly. In his inscription about the tower, Emperor Thiệu Trị takes his readers from the first storey all the way up to the seventh."
  ),
  construction: cited(
    "Trước khi theo lời vua lên từng tầng, hãy nghe ông kể về lúc xây tháp. Qua bản văn Phan Hứa Thụy giới thiệu, nhà vua nói chính mình định quy cách rồi giao Hoàng Văn Hậu lo việc xây cất. Công việc bắt đầu năm Giáp Thìn, tức 1844, và hoàn tất vào năm Ất Tị, 1845.[]",
    "Before following him upwards, listen to how he describes the building work. In the text presented by Phan Hứa Thụy, the emperor says he set the specifications himself and put Hoàng Văn Hậu in charge of construction. Work began in 1844, the year Giáp Thìn, and ended in 1845, the year Ất Tị.[]",
    inscriptions
  ),
  order: pair(
    "Nhà vua dẫn người đọc lên từng tầng để giải thích cách thờ Phật bên trong, mỗi tầng thờ một vị theo thứ tự trong kinh điển. Khi nhắc đến những pho tượng bằng vàng, ông còn hình dung ánh vàng của tượng và ánh trăng soi vào nhau.",
    "The emperor takes you up one level at a time to explain how the tower was arranged for worship, with each level honouring a Buddha in a sequence drawn from scripture. Writing about the gold statues, he imagines their gleam mingling with moonlight."
  ),
  top: pair(
    "Ở tầng đầu tiên, văn bia nhắc đến Phật Tỳ Bà Thi. Lên đến tầng thứ bảy là Phật Thích Ca Mâu Ni. Bạn có thể theo dõi cả hành trình ấy từ ngoài sân. Điều ta vừa hình dung là cách bài bia mô tả việc thờ tự thời Thiệu Trị.",
    "The first level in the inscription honours Vipassī Buddha. At the seventh we reach Śākyamuni Buddha. You can follow that journey from the courtyard. What we’ve pictured is the arrangement described in Thiệu Trị’s time."
  ),
  bronze: cited(
    "Đại Hồng Chung có trước ngọn tháp hơn một thế kỷ: chúa Nguyễn Phúc Chu cho đúc chuông năm 1710 để cúng dường đức Phật. Chuông cao hai mét rưỡi, với miệng rộng một mét bốn.[]",
    "The great bell, Đại Hồng Chung, predates the tower by well over a century: Lord Nguyễn Phúc Chu had it cast in 1710 as an offering to the Buddha. It stands two and a half metres tall and measures 1.4 metres across the mouth.[]",
    bell
  ),
  wishes: cited(
    "Nếu nhìn kỹ hoa văn trên thân chuông, bạn có thể thấy ở đó những lời cầu rất gần gũi: mưa thuận gió hòa, đất nước thái bình, người dân được yên ổn.[] Trước khi rời sân, bạn thử chọn một lời cầu để nhớ về quả chuông.",
    "Look closely at the bell’s decoration and you can read it as an expression of familiar hopes: favourable weather, peace in the land and security for its people.[] Before leaving the courtyard, choose one wish to remember the bell by.",
    bell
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
    pair("Hoa văn trên chuông gợi mong ước nào?", "What wish does the bell’s decoration suggest?"),
    [pair("Mưa thuận gió hòa", "Favourable weather"), pair("Mở rộng kinh thành", "A larger citadel"), pair("Xây thêm tháp", "More towers"), pair("Lập bến mới", "A new landing")],
    pair("Hoa văn chuông gợi ước nguyện mưa thuận gió hòa và thái bình.", "The bell’s decoration suggests hopes for favourable weather and peace.")),
];

export const thapPhuocDuyen: Stop = {
  id: "thien-mu-hue.thap-phuoc-duyen",
  order: 2,
  name: pair("Tháp Phước Duyên", "Phước Duyên Tower"),
  summary: pair("Đếm bảy tầng tháp theo văn bia và tìm hiểu quả chuông ra đời trước tháp.", "Count the tower’s seven levels through the inscription and meet the older bell."),
  story,
  storyCitations,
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
