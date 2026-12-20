import type { QuizQuestion, Stop } from "@/types/heritage";

import { buildStory, cited, pair } from "../story";
import { complex } from "../tu-duc-sources";

const { story, storyCitations, question } = buildStory("khiem-cung-mon", {
  steps: pair(
    "Từ hồ Lưu Khiêm, mời bạn nhìn lên phía Khiêm Cung Môn. Trước khi ngắm tầng trên, hãy bắt đầu ở chân cổng. Ba dãy tam cấp bằng đá thanh dẫn lên lối vào. Hãy thử lần theo những đường bậc đá bằng mắt, từ dưới lên trên.",
    "From Lưu Khiêm Lake, look up towards Khiêm Cung Gate. Before looking at the upper floor, start at the foot of the gate. Three flights of stone steps lead up to the entrance. Trace their lines with your eyes from bottom to top."
  ),
  gate: cited(
    "Với hai tầng nhìn ra khoảng hồ rộng, Khiêm Cung Môn có dáng một vọng lâu.[] Nếu đi lên, bạn nhớ chọn chỗ đứng an toàn rồi nhìn ngược ra hồ để thấy con đường vừa qua từ một góc khác.",
    "With its two storeys facing the broad lake, Khiêm Cung Gate resembles a lookout tower.[] If you go up, choose a safe place to look back over the water and see the route you just walked from another angle.",
    complex
  ),
  work: pair(
    "Nếu trở lại đây khi vua Tự Đức còn sống và muốn biết nơi ông làm việc, cái tên cần nhớ là điện Hòa Khiêm. Chúng ta vừa đi qua hồ sen và chỗ ngồi làm thơ. Ngay trong khu nghỉ ngơi ấy, nhà vua vẫn dành riêng một ngôi điện cho công việc.",
    "If we could visit in Tự Đức’s lifetime and ask where he worked, the name to remember would be Hòa Khiêm Hall. We’ve just come from the lotus lake and the pavilion where he wrote poetry. Here in the same retreat he had a hall for work."
  ),
  change: cited(
    "Sau khi vua qua đời, Hòa Khiêm trở thành nơi thờ vua Tự Đức và Hoàng hậu Lệ Thiên Anh. Cùng một ngôi điện, nhưng nếu đọc danh sách công trình ở hai thời điểm khác nhau, bạn có thể gặp hai lời giới thiệu khác hẳn nhau.[]",
    "After his death, Hòa Khiêm became a place of worship dedicated to Tự Đức and Empress Lệ Thiên Anh. Look up the same hall at two different moments in its history and you might find quite different descriptions.[]",
    complex
  ),
  layout: pair(
    "Hai bên điện Hòa Khiêm có Pháp Khiêm Vu và Lễ Khiêm Vu dành cho các quan văn võ theo hầu. Bạn hãy hình dung mình đi tiếp theo đường giữa, qua khỏi Hòa Khiêm để đến ngôi điện phía sau.",
    "On either side of Hòa Khiêm stood Pháp Khiêm Vu and Lễ Khiêm Vu for the attending civil and military officials. Picture continuing straight past Hòa Khiêm to the hall behind it."
  ),
  rest: cited(
    "Còn nơi nhà vua nghỉ ngơi lại là điện Lương Khiêm. Về sau, điện này dùng để thờ bà Từ Dũ, mẹ vua Tự Đức. Hai tên điện chỉ khác nhau ở tiếng đầu, Hòa và Lương, nhưng lại giúp ta nhớ đến những thành viên khác nhau trong gia đình.[]",
    "For rest the emperor used another hall, Lương Khiêm. Later it was dedicated to his mother, Từ Dũ. The names of the two halls differ only in the first syllable, Hòa and Lương, but lead us to different members of the family.[]",
    complex
  ),
  storage: pair(
    "Lấy điện Lương Khiêm làm mốc, bạn sẽ dễ nhớ hai tòa nhà bên cạnh. Bên phải là Ôn Khiêm Đường, nơi cất đồ ngự dụng. Còn bên trái, vua dành một không gian cho những buổi diễn. Đó là nhà hát Minh Khiêm, điểm dừng tiếp theo của chúng ta.",
    "Use Lương Khiêm as your landmark for the two buildings beside it. On the right is Ôn Khiêm Hall, where the emperor’s belongings were kept. On the left he had a space for performances. That is Minh Khiêm Theatre, our next stop."
  ),
});

const quiz: QuizQuestion[] = [
  question("place", "steps",
    pair("Có mấy dãy tam cấp dẫn lên cổng?", "How many flights of steps lead to the gate?"),
    [pair("3", "3"), pair("2", "2"), pair("4", "4"), pair("5", "5")],
    pair("Ba dãy tam cấp bằng đá thanh dẫn lên Khiêm Cung Môn.", "Three flights of stone steps lead to Khiêm Cung Gate.")),
  question("place", "gate",
    pair("Cổng có dáng vọng lâu mấy tầng?", "How many storeys does the tower-like gate have?"),
    [pair("2", "2"), pair("1", "1"), pair("3", "3"), pair("4", "4")],
    pair("Khiêm Cung Môn có hai tầng, phía trước là hồ Lưu Khiêm.", "The two-storey gate faces Lưu Khiêm Lake.")),
  question("history", "work",
    pair("Khi còn sống vua làm việc ở điện nào?", "Which hall did the emperor use for work?"),
    [pair("Hòa Khiêm", "Hòa Khiêm"), pair("Lương Khiêm", "Lương Khiêm"), pair("Chấp Khiêm", "Chấp Khiêm"), pair("Minh Khiêm", "Minh Khiêm")],
    pair("Hòa Khiêm từng là nơi vua làm việc.", "Hòa Khiêm was his workplace.")),
  question("meaning", "change",
    pair("Sau khi vua mất, ai được thờ cùng ông ở Hòa Khiêm?", "Who was honoured alongside Tự Đức at Hòa Khiêm?"),
    [pair("Lệ Thiên Anh", "Lệ Thiên Anh"), pair("Từ Dũ", "Từ Dũ"), pair("Nam Phương", "Nam Phương"), pair("Từ Cung", "Từ Cung")],
    pair("Hoàng hậu được thờ chung với vua.", "The empress shares the hall with the emperor.")),
  question("history", "rest",
    pair("Lương Khiêm về sau thờ ai?", "Who was later honoured at Lương Khiêm?"),
    [pair("Từ Dũ", "Từ Dũ"), pair("Lệ Thiên Anh", "Lệ Thiên Anh"), pair("Thiệu Trị", "Thiệu Trị"), pair("Kiến Phúc", "Kiến Phúc")],
    pair("Nơi vua nghỉ trở thành nơi thờ mẹ ông.", "The rest hall became a shrine to his mother.")),
  question("meaning", "storage",
    pair("Ôn Khiêm Đường có công dụng gì?", "What was Ôn Khiêm Hall used for?"),
    [pair("Cất đồ ngự dụng", "Keeping imperial belongings"), pair("Xem hát", "Watching plays"), pair("Đặt bia", "Housing a stele"), pair("Thờ Sơn Thần", "Honouring the mountain deity")],
    pair("Ôn Khiêm Đường bên phải điện Lương Khiêm là nơi cất đồ ngự dụng.", "Ôn Khiêm Hall to the right of Lương Khiêm held the emperor’s belongings.")),
];

export const khiemCungMon: Stop = {
  id: "lang-tu-duc.khiem-cung-mon",
  order: 3,
  name: pair("Khiêm Cung Môn", "Khiêm Cung Gate"),
  summary: pair("Qua cổng hai tầng, tìm nơi vua làm việc và nơi ông nghỉ.", "Beyond the two-storey gate, find where the emperor worked and rested."),
  story,
  storyCitations,
  facts: [
    {
      label: pair("Vọng lâu", "Tower"),
      value: pair("Khiêm Cung Môn có hai tầng, phía trước là hồ Lưu Khiêm.", "The two-storey gate faces Lưu Khiêm Lake."),
      sources: [complex],
    },
    {
      label: pair("Điện Hòa Khiêm", "Hòa Khiêm Hall"),
      value: pair("Hoàng hậu được thờ chung với vua.", "The empress shares the hall with the emperor."),
      sources: [complex],
    },
    {
      label: pair("Điện Lương Khiêm", "Lương Khiêm Hall"),
      value: pair("Nơi vua nghỉ trở thành nơi thờ mẹ ông.", "The rest hall became a shrine to his mother."),
      sources: [complex],
    },
  ],
  suggestedQuestions: [
    pair("Có mấy dãy tam cấp dẫn lên cổng?", "How many flights of steps lead to the gate?"),
    pair("Khi còn sống vua làm việc ở điện nào?", "Which hall did the emperor use for work?"),
    pair("Lương Khiêm về sau thờ ai?", "Who was later honoured at Lương Khiêm?"),
  ],
  quiz,
  coords: { latitude: 16.43252, longitude: 107.56627 },
  coordsVerified: false,
  triggerRadiusM: 30,
  sources: [complex],
};
