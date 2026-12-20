import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, pair } from "../story";
import { archives, centre, study } from "../minh-mang-sources";

const { story, question } = buildStory("mm-bi-dinh", {
  court: pair(
    "Sau Đại Hồng Môn là sân Bái Đình. Bạn hãy nhìn từ mép sân đến nhà bia phía cuối, rồi thử so sánh khoảng cách ấy với bề ngang sân. Theo mô tả của Trung tâm Bảo tồn Di tích Cố đô Huế, hai chiều bằng nhau, mỗi chiều bốn mươi lăm mét.",
    "Beyond Đại Hồng Gate lies the ceremonial court, Bái Đình. Look from the edge of the court to the pavilion at the far end, then compare that distance with the width. The conservation centre gives the same measurement for both: forty-five metres."
  ),
  figures: pair(
    "Mặt sân lát gạch Bát Tràng. Hai bên là hai hàng tượng đá đứng chầu. Trong đó có quan văn, quan võ, có cả voi và ngựa. Mời bạn nhìn lần lượt từ hàng bên này sang hàng bên kia, rồi trở về khoảng trống ở giữa.",
    "Bát Tràng tiles pave the court. Two rows of stone figures stand in attendance, one on either side. Along with civil and military officials are elephants and horses. Look from one row to the other, then back to the open space between them."
  ),
  names: pair(
    "Cuối khoảng trống ấy là Bi Đình. Hai tên vừa nghe chỉ khác nhau một tiếng. Bái Đình là sân chầu mà bạn vừa đi qua. Bi Đình là tòa nhà che tấm bia đá hình chữ nhật mang tên Thánh đức thần công.",
    "At the far end stands Bi Đình. Listen for the difference between the two names. Bái Đình is the court you’ve just crossed. Bi Đình is the pavilion sheltering the rectangular stone stele called Thánh đức thần công."
  ),
  author: pair(
    "Người soạn văn bia là vua Thiệu Trị, con vua Minh Mạng. Ông viết về cuộc đời và công đức của cha. Vậy khi nhìn những dòng chữ này, bạn hãy nhớ đến hai người: một người được kể lại cuộc đời, một người chọn lời để kể.",
    "The author was Thiệu Trị, Minh Mạng’s son. He wrote about his father’s life and achievements. When you look at the lines of writing, think of two people: the one whose life is told and the one choosing the words."
  ),
  works: pair(
    "Thiệu Trị còn tiếp tục một công việc khác của cha. Khi Minh Mạng mất đầu năm 1841, lăng vẫn đang xây. Theo Trần Đức Anh Sơn, gần một vạn binh lính và thợ được huy động để tiếp tục làm theo họa đồ vua cha để lại.",
    "Thiệu Trị also took up another task his father had begun. When Minh Mạng died early in 1841, the tomb was still under construction. Trần Đức Anh Sơn records that nearly ten thousand soldiers and craftspeople were mobilised to continue work to his father’s plans."
  ),
  reading: pair(
    "Một bản họa đồ giúp người thợ biết cần xây gì. Bài văn bia cho chúng ta biết người kế vị muốn ghi nhớ những gì ở vua cha. Đó là hai cách rất khác nhau để hiểu mối liên hệ giữa hai cha con ở Hiếu Lăng. Bây giờ, mời bạn đi qua sân triều lễ về phía Hiển Đức Môn.",
    "A plan tells builders what to build. The inscription tells us what the successor wished to remember about his father. They offer two different ways to understand the link between father and son here. Now cross the next ceremonial space towards Hiển Đức Gate."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "court",
    pair("Sân Bái Đình có hình gì?", "What shape is the ceremonial court?"),
    [pair("Hình vuông", "Square"), pair("Hình tròn", "Circular"), pair("Hình bán nguyệt", "Crescent"), pair("Hình tam giác", "Triangular")],
    pair("Sân Bái Đình hình vuông, mỗi cạnh 45 mét.", "The ceremonial court is a square measuring 45 metres on each side.")),
  question("place", "figures",
    pair("Những con vật nào đứng chầu cùng tượng quan?", "Which animals accompany the officials?"),
    [pair("Voi và ngựa", "Elephants and horses"), pair("Rồng và hổ", "Dragons and tigers"), pair("Hươu và nai", "Deer and stags"), pair("Rùa và hạc", "Tortoises and cranes")],
    pair("Hai hàng tượng đá gồm quan văn võ, voi và ngựa.", "The two stone ranks include civil and military officials, elephants and horses.")),
  question("meaning", "names",
    pair("Bi Đình có chức năng gì?", "What is the purpose of Bi Đình?"),
    [pair("Che bia đá", "To shelter the stele"), pair("Giữ đồ tế", "To store ritual objects"), pair("Đón thuyền", "To receive boats"), pair("Làm sân chầu", "To serve as the court")],
    pair("Bi Đình che bia Thánh đức thần công, còn Bái Đình là sân chầu.", "Bi Đình shelters the stele, while Bái Đình is the court.")),
  question("history", "author",
    pair("Ai soạn văn bia ở Hiếu Lăng?", "Who composed the inscription here?"),
    [pair("Thiệu Trị", "Thiệu Trị"), pair("Minh Mạng", "Minh Mạng"), pair("Gia Long", "Gia Long"), pair("Tự Đức", "Tự Đức")],
    pair("Thiệu Trị viết về cuộc đời và công đức của cha mình là Minh Mạng.", "Thiệu Trị wrote about the life and achievements of his father Minh Mạng.")),
  question("history", "works",
    pair("Điều gì còn dang dở khi Minh Mạng mất?", "What was unfinished when Minh Mạng died?"),
    [pair("Việc xây lăng", "Construction of the tomb"), pair("Việc chọn tên núi", "Naming the hill"), pair("Việc chọn đất", "Selecting the site"), pair("Việc duyệt họa đồ", "Approving the plan")],
    pair("Thiệu Trị tiếp tục xây lăng theo họa đồ của Minh Mạng.", "Thiệu Trị continued construction to Minh Mạng’s plans.")),
  question("meaning", "reading",
    pair("Muốn tìm hiểu cách người con đánh giá vua cha, bạn tìm đọc gì?", "Which record conveys the son’s assessment of his father?"),
    [pair("Bài văn bia", "The inscription"), pair("Bản đồ địa hình", "The survey map"), pair("Họa đồ xây dựng", "The building plan"), pair("Danh sách thợ", "A list of workers")],
    pair("Văn bia là lời người kế vị kể về vua cha.", "The inscription is the successor’s account of his father.")),
];

export const biDinh: Stop = {
  id: "lang-minh-mang.bi-dinh",
  order: 2,
  name: pair("Bi Đình và sân Bái Đình", "Stele Pavilion and Ceremonial Court"),
  summary: pair("Từ hai hàng tượng đá đến lời người con viết về vua cha.", "From two rows of stone figures to a son’s account of his father."),
  story,
  facts: [
    {
      label: pair("Sân chầu", "Court"),
      value: pair("Sân Bái Đình hình vuông, mỗi cạnh 45 mét.", "The ceremonial court is a square measuring 45 metres on each side."),
      sources: [centre],
    },
    {
      label: pair("Người soạn", "Author"),
      value: pair("Thiệu Trị viết về cuộc đời và công đức của cha mình là Minh Mạng.", "Thiệu Trị wrote about the life and achievements of his father Minh Mạng."),
      sources: [centre, study],
    },
    {
      label: pair("Tiếp nối", "Succession"),
      value: pair("Thiệu Trị tiếp tục xây lăng theo họa đồ của Minh Mạng.", "Thiệu Trị continued construction to Minh Mạng’s plans."),
      sources: [centre, archives],
    },
  ],
  suggestedQuestions: [
    pair("Sân Bái Đình có hình gì?", "What shape is the ceremonial court?"),
    pair("Bi Đình có chức năng gì?", "What is the purpose of Bi Đình?"),
    pair("Điều gì còn dang dở khi Minh Mạng mất?", "What was unfinished when Minh Mạng died?"),
  ],
  quiz,
  coords: { latitude: 16.38753, longitude: 107.57024 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [centre, study, archives],
};
